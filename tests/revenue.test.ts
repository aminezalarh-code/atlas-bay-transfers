import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { reconcile, routeForPage, type ClickRow, type ReportRow } from "@/lib/revenue";

// FIXTURE data only (tests/fixtures/revenue): invented clicks and partner lines.
const clicks: ClickRow[] = readFileSync("tests/fixtures/revenue/clicks.jsonl", "utf8").trim().split("\n").map((l) => JSON.parse(l));
const report: ReportRow[] = readFileSync("tests/fixtures/revenue/partner-report.csv", "utf8")
  .trim()
  .split("\n")
  .filter((l) => !l.startsWith("#"))
  .slice(1)
  .map((l) => {
    const [partner_id, partner_booking_ref, raw_sub_id, status, amount, cur, cstatus, period, test] = l.split(",");
    return {
      partner_id,
      partner_booking_ref,
      raw_sub_id,
      status: status as ReportRow["status"],
      commission_amount: Number(amount),
      commission_currency: cur,
      commission_status: cstatus as ReportRow["commission_status"],
      report_period: period,
      is_test: test === "true",
    };
  });

describe("revenue reconciliation (fixtures)", () => {
  const r = reconcile({
    clicks,
    report,
    search: [
      { page: "https://www.example.com/en/agadir-airport-to-taghazout/", impressions: 1200, clicks: 48 },
      { page: "https://www.example.com/fr/transfert-taghazout-aeroport-agadir/", impressions: 300, clicks: 9 },
    ],
    visits: [
      { page: "/en/agadir-airport-to-taghazout/", visits: 51 },
      { page: "/fr/transfert-taghazout-aeroport-agadir/", visits: 10 },
    ],
  });
  const out = r.pages.find((p) => p.routeId === "aga-taghazout" && p.lang === "en")!;
  const back = r.pages.find((p) => p.routeId === "taghazout-aga" && p.lang === "fr")!;

  it("keeps impressions, visits, clicks, bookings, rides and commission as separate numbers", () => {
    expect(out).toMatchObject({ impressions: 1200, organicVisits: 51, partnerClicks: 2, bookings: 3, completedRides: 2, cancelled: 0 });
    expect(out.commission).toEqual({ EUR: 8 }); // 4.20 approved + 3.80 paid
    expect(out.commissionPaid).toEqual({ EUR: 3.8 });
  });

  it("counts each direction and language on its own page", () => {
    // The test booking's click (t3st000001) is excluded from clicks and its booking from revenue.
    expect(back).toMatchObject({ impressions: 300, organicVisits: 10, partnerClicks: 1, bookings: 1, cancelled: 1, completedRides: 0 });
    expect(back.commission).toEqual({});
  });

  it("uses only the latest status of a booking", () => {
    expect(out.completedRides).toBe(2); // B-100 was confirmed, then completed: counted once, as completed
  });

  it("never guesses: lines without our sub-ID stay unattributed", () => {
    expect(r.unattributed.map((x) => x.partner_booking_ref)).toEqual(["B-103"]);
    expect(r.bookingsWithoutClick.map((x) => x.partner_booking_ref)).toEqual(["B-104"]);
  });

  it("ignores demo clicks and reports the attribution test booking separately", () => {
    expect(clicks.some((c) => c.booking_state === "demo")).toBe(true);
    expect(r.testBookings).toHaveLength(1);
    expect(r.testBookings[0]).toMatchObject({ routeId: "taghazout-aga", lang: "fr", status: "cancelled", clickFound: true });
  });

  it("maps landing page URLs to route directions", () => {
    expect(routeForPage("/fr/transfert-aeroport-agadir-taghazout/")).toEqual({ routeId: "aga-taghazout", lang: "fr" });
    expect(routeForPage("https://www.example.com/en/taghazout-to-agadir-airport/")).toEqual({ routeId: "taghazout-aga", lang: "en" });
    expect(routeForPage("/en/about/")).toBeNull();
  });
});
