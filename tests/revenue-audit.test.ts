import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import { reconcile, type ClickRow, type ReportRow } from "@/lib/revenue";

/**
 * Audit of the revenue reconciliation (FIXTURE data only, invented):
 * 1. Search Console aggregated by landing page AND date, repeated rows not double-counted.
 * 2. Clicks joined to bookings by sub-ID (partner referral field) or by our click ID.
 * 3. Traffic and revenue reported together per route and language.
 * 4. Demo/testing clicks and test bookings excluded from business totals; unattributed rows kept.
 * 5. Repeated partner rows never double-count a ride or a commission.
 */
const click = (id: string, route: string, lang: string, date: string, state: ClickRow["booking_state"] = "live"): ClickRow => ({
  click_id: id,
  sub_id: `ab_${lang}_${route.replace(/-/g, "_")}_hero_${id}`,
  route_id: route,
  lang,
  partner_id: "p",
  booking_state: state,
  created_at: `${date}T10:00:00Z`,
});
const row = (ref: string, sub: string, status: ReportRow["status"], amount: number, cstatus: ReportRow["commission_status"], period: string, extra: Partial<ReportRow> = {}): ReportRow => ({
  partner_id: "p",
  partner_booking_ref: ref,
  raw_sub_id: sub,
  status,
  commission_amount: amount,
  commission_currency: "EUR",
  commission_status: cstatus,
  report_period: period,
  ...extra,
});

describe("1 — Search Console by landing page and date", () => {
  const r = reconcile({
    clicks: [],
    report: [],
    search: [
      { page: "https://www.example.com/en/agadir-airport-to-taghazout/", date: "2027-01-05", impressions: 700, clicks: 30 },
      { page: "https://www.example.com/en/agadir-airport-to-taghazout/", date: "2027-01-06", impressions: 500, clicks: 18 },
      { page: "https://www.example.com/en/agadir-airport-to-taghazout/", date: "2027-01-06", impressions: 500, clicks: 18 }, // re-imported row
      { page: "https://www.example.com/fr/transfert-aeroport-agadir-taghazout/", date: "2027-01-06", query: "taxi aeroport agadir taghazout", impressions: 80, clicks: 4 },
      { page: "https://www.example.com/fr/transfert-aeroport-agadir-taghazout/", date: "2027-01-06", query: "transfert aeroport agadir taghazout", impressions: 40, clicks: 1 },
      { page: "https://www.example.com/en/about/", date: "2027-01-06", impressions: 999, clicks: 9 }, // not a route page
    ],
  });

  it("does not double-count a repeated row, but sums distinct query rows", () => {
    const en = r.pages.find((p) => p.routeId === "aga-taghazout" && p.lang === "en")!;
    expect(en).toMatchObject({ impressions: 1200, googleClicks: 48 });
    const fr = r.pages.find((p) => p.routeId === "aga-taghazout" && p.lang === "fr")!;
    expect(fr).toMatchObject({ impressions: 120, googleClicks: 5 });
  });

  it("reports each landing page per day", () => {
    const en = r.daily.filter((d) => d.routeId === "aga-taghazout" && d.lang === "en");
    expect(en.map((d) => [d.date, d.impressions, d.googleClicks])).toEqual([
      ["2027-01-05", 700, 30],
      ["2027-01-06", 500, 18],
    ]);
  });

  it("filters a date range", () => {
    const one = reconcile({
      clicks: [],
      report: [],
      search: [
        { page: "/en/agadir-airport-to-taghazout/", date: "2027-01-05", impressions: 700, clicks: 30 },
        { page: "/en/agadir-airport-to-taghazout/", date: "2027-02-01", impressions: 50, clicks: 1 },
      ],
      from: "2027-01-01",
      to: "2027-01-31",
    });
    expect(one.pages[0].impressions).toBe(700);
  });
});

describe("2 + 3 — joins and route/language totals", () => {
  const clicks = [click("aaaaaaaaa1", "aga-taghazout", "en", "2027-01-05"), click("bbbbbbbbb2", "taghazout-aga", "fr", "2027-01-06")];
  const r = reconcile({
    clicks,
    report: [
      // Joined on the partner-supported referral field (our sub-ID, with the partner's marker prefix).
      row("B1", "12345.ab_en_aga_taghazout_hero_aaaaaaaaa1", "completed", 4, "approved", "2027-02"),
      // No sub-ID, but the partner returns our click ID in its own column.
      row("B2", "", "completed", 3, "paid", "2027-02", { click_id: "BBBBBBBBB2" }),
    ],
    search: [{ page: "/fr/transfert-taghazout-aeroport-agadir/", date: "2027-01-06", impressions: 90, clicks: 6 }],
    visits: [{ page: "/fr/transfert-taghazout-aeroport-agadir/", date: "2027-01-06", visits: 7 }],
  });

  it("joins by sub-ID or by click ID, and puts traffic and revenue on the same route/language line", () => {
    const back = r.pages.find((p) => p.routeId === "taghazout-aga" && p.lang === "fr")!;
    expect(back).toMatchObject({ impressions: 90, googleClicks: 6, organicVisits: 7, partnerClicks: 1, bookings: 1, completedRides: 1 });
    expect(back.commission).toEqual({ EUR: 3 });
    const out = r.pages.find((p) => p.routeId === "aga-taghazout" && p.lang === "en")!;
    expect(out).toMatchObject({ partnerClicks: 1, completedRides: 1 });
    expect(r.unattributed).toHaveLength(0);
  });
});

describe("4 — exclusions and preserved records", () => {
  const r = reconcile({
    clicks: [
      click("demo000001", "aga-taghazout", "en", "2027-01-05", "demo"),
      click("test000001", "aga-taghazout", "en", "2027-01-05", "testing"),
      click("ttttttttt1", "aga-taghazout", "en", "2027-01-05"),
    ],
    report: [
      row("T1", "ab_en_aga_taghazout_hero_ttttttttt1", "cancelled", 0, "none", "2027-01", { is_test: true }),
      row("X1", "", "completed", 9, "paid", "2027-01"),
      row("X2", "someone_else_123", "completed", 9, "paid", "2027-01"),
    ],
  });

  it("never counts demo clicks, testing-build clicks, or the test booking's click", () => {
    expect(r.pages.find((p) => p.routeId === "aga-taghazout")?.partnerClicks ?? 0).toBe(0);
  });
  it("lists the test booking separately and keeps it out of totals", () => {
    expect(r.testBookings.map((t) => t.partner_booking_ref)).toEqual(["T1"]);
    expect(r.pages.every((p) => p.bookings === 0)).toBe(true);
  });
  it("keeps every unattributed line instead of guessing", () => {
    expect(r.unattributed.map((u) => u.partner_booking_ref).sort()).toEqual(["X1", "X2"]);
  });
});

describe("5 — repeated partner rows never double-count", () => {
  const sub = "ab_fr_aga_taghazout_hero_ccccccccc3";
  const clicks = [click("ccccccccc3", "aga-taghazout", "fr", "2027-01-07"), click("ccccccccc3", "aga-taghazout", "fr", "2027-01-07")];
  const r = reconcile({
    clicks, // the same click logged twice (stdout + database export)
    report: [
      row("B9", sub, "confirmed", 0, "pending", "2027-01"),
      row("B9", sub, "completed", 5, "approved", "2027-02"),
      row("B9", sub, "completed", 5, "approved", "2027-02"), // exact duplicate in the same export
      row("B9", sub, "completed", 5, "paid", "2027-03"), // next month's report repeats the ride, now paid
    ],
  });
  const fr = r.pages.find((p) => p.routeId === "aga-taghazout" && p.lang === "fr")!;

  it("counts one click, one booking, one ride and the commission once", () => {
    expect(fr).toMatchObject({ partnerClicks: 1, bookings: 1, completedRides: 1 });
    expect(fr.commission).toEqual({ EUR: 5 });
    expect(fr.commissionPaid).toEqual({ EUR: 5 });
  });

  it("within one report period, a final status beats an earlier one regardless of row order", () => {
    const r2 = reconcile({
      clicks,
      report: [row("B9", sub, "completed", 5, "approved", "2027-02"), row("B9", sub, "confirmed", 0, "pending", "2027-02")],
    });
    expect(r2.pages[0]).toMatchObject({ completedRides: 1 });
  });
});

describe("command line (FIXTURE files)", () => {
  it("runs npm run revenue end to end on the fixture exports", () => {
    const md = execFileSync(
      process.execPath,
      [
        "node_modules/tsx/dist/cli.mjs",
        "scripts/revenue/reconcile.ts",
        "--clicks", "tests/fixtures/revenue/clicks.jsonl",
        "--report", "tests/fixtures/revenue/partner-report.csv",
        "--search", "tests/fixtures/revenue/search-console.csv",
        "--visits", "tests/fixtures/revenue/organic-visits.csv",
      ],
      { encoding: "utf8" },
    );
    expect(md).toContain("| aga-taghazout | en | 1200 | 48 | 51 | 2 | 3 | 0 | 2 | 8.00 EUR | 3.80 EUR |");
    expect(md).toContain("| 2027-01-06 | aga-taghazout | en | 500 | 18 | 21 |");
    expect(md).toContain("Unattributed partner lines (sub-ID missing or not ours): 1");
  });
});

describe("QA follow-up (FIXTURE data)", () => {
  const sub = "ab_en_aga_taghazout_hero_ddddddddd4";
  const clicks = [click("ddddddddd4", "aga-taghazout", "en", "2027-01-08")];

  it("reads a partner marker joined with a hyphen", () => {
    const r = reconcile({ clicks, report: [row("H1", `AWIN-${sub.toUpperCase()}`, "completed", 2, "approved", "2027-02")] });
    expect(r.unattributed).toHaveLength(0);
    expect(r.pages[0]).toMatchObject({ routeId: "aga-taghazout", lang: "en", completedRides: 1 });
  });

  it("completed + cancelled in the same period: same result in any order, no revenue, listed as a conflict", () => {
    const a = row("C1", sub, "completed", 5, "approved", "2027-02");
    const b = row("C1", sub, "cancelled", 0, "reversed", "2027-02");
    for (const report of [[a, b], [b, a]]) {
      const r = reconcile({ clicks, report });
      expect(r.pages[0]).toMatchObject({ completedRides: 0, cancelled: 1 });
      expect(r.pages[0].commission).toEqual({});
      expect(r.conflicts.map((c) => c.partner_booking_ref)).toEqual(["C1"]);
    }
  });

  it("never counts QA fixture clicks", () => {
    const r = reconcile({ clicks: [click("eeeeeeeee5", "aga-taghazout", "en", "2027-01-08", "fixture")], report: [] });
    expect(r.pages).toHaveLength(0);
  });
});

describe("Agadir hub pages (FIXTURE data)", () => {
  it("maps the hub's Search Console URLs and joins a return-page booking by sub-ID", () => {
    const r = reconcile({
      clicks: [click("fffffffff6", "agadir-aga", "fr", "2027-01-09")],
      report: [row("A1", "ab_fr_agadir_aga_sticky_fffffffff6", "completed", 3, "approved", "2027-02")],
      search: [
        { page: "https://www.example.com/en/agadir-airport-transfer/", date: "2027-01-09", impressions: 300, clicks: 12 },
        { page: "https://www.example.com/fr/transfert-aeroport-agadir/", date: "2027-01-09", impressions: 200, clicks: 9 },
      ],
    });
    expect(r.pages.find((p) => p.routeId === "aga-agadir" && p.lang === "en")).toMatchObject({ impressions: 300, googleClicks: 12 });
    expect(r.pages.find((p) => p.routeId === "aga-agadir" && p.lang === "fr")).toMatchObject({ impressions: 200, googleClicks: 9 });
    expect(r.pages.find((p) => p.routeId === "agadir-aga" && p.lang === "fr")).toMatchObject({ partnerClicks: 1, completedRides: 1 });
  });
});
