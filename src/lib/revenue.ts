import type { Locale } from "@/types";
import { LOCALES } from "@/types";
import { parseSubId } from "@/lib/attribution";
import { PAGES } from "@/lib/pages";

/**
 * Revenue reconciliation: organic landing page → partner commission.
 * Six metrics are kept SEPARATE per route direction and language (a click is never a booking,
 * a booking is never a completed ride):
 *   impressions (Search Console) · organic visits (analytics) · partner clicks (/go/ click log)
 *   · bookings (partner report) · completed rides (partner report) · commission (partner report).
 * Input formats are documented in README → "Revenue reconciliation". No personal data is read or kept.
 */

/** One referral click from the /go/ log (JSON line or Supabase referral_clicks export). */
export interface ClickRow {
  click_id: string;
  sub_id: string;
  route_id: string;
  lang: string;
  partner_id: string;
  booking_state: "live" | "demo";
  created_at: string;
}

export type BookingStatus = "booked" | "confirmed" | "completed" | "cancelled" | "refunded" | "no_show";
export type CommissionStatus = "none" | "pending" | "approved" | "paid" | "reversed";

/** One line of a partner report, mapped to our standard columns. */
export interface ReportRow {
  partner_id: string;
  partner_booking_ref: string;
  raw_sub_id: string;
  status: BookingStatus;
  commission_amount: number;
  commission_currency: string;
  commission_status: CommissionStatus;
  /** Report period or export date (YYYY-MM or YYYY-MM-DD): the latest line per booking wins. */
  report_period: string;
  /** True for the agreed attribution test bookings: reported separately, never counted as revenue. */
  is_test?: boolean;
}

/** Search Console page export (page URL or path, impressions, clicks). */
export interface SearchRow {
  page: string;
  impressions: number;
  clicks: number;
}

/** Analytics export of organic visits per page (visitors from search engines). */
export interface VisitRow {
  page: string;
  visits: number;
}

export interface PageFunnel {
  routeId: string;
  lang: string;
  impressions: number;
  organicVisits: number;
  partnerClicks: number;
  bookings: number;
  cancelled: number;
  completedRides: number;
  /** Commission on completed rides, approved or paid, per currency. */
  commission: Record<string, number>;
  commissionPaid: Record<string, number>;
}

export interface Reconciliation {
  pages: PageFunnel[];
  /** Report lines whose sub-ID is missing or not ours: never guessed. */
  unattributed: ReportRow[];
  /** Attributed bookings whose click ID is not in the click log (log gap or other device). */
  bookingsWithoutClick: ReportRow[];
  /** Agreed test bookings (attribution proof), excluded from the totals. */
  testBookings: (ReportRow & { routeId: string; lang: string; clickFound: boolean })[];
}

/** "/fr/transfert-aeroport-agadir-taghazout/" or a full URL → { routeId, lang }. */
export function routeForPage(page: string): { routeId: string; lang: Locale } | null {
  let path = page;
  try {
    path = new URL(page).pathname;
  } catch {
    /* already a path */
  }
  const parts = path.split("/").filter(Boolean);
  const lang = parts.find((p) => (LOCALES as readonly string[]).includes(p)) as Locale | undefined;
  const slug = parts[parts.length - 1];
  if (!lang || !slug) return null;
  const def = PAGES.find((p) => p.kind === "route" && p.slugs[lang] === slug);
  return def?.routeId ? { routeId: def.routeId, lang } : null;
}

const key = (routeId: string, lang: string) => `${routeId}|${lang}`;

export function reconcile(input: {
  clicks: ClickRow[];
  report: ReportRow[];
  search?: SearchRow[];
  visits?: VisitRow[];
}): Reconciliation {
  const pages = new Map<string, PageFunnel>();
  const page = (routeId: string, lang: string) => {
    const k = key(routeId, lang);
    if (!pages.has(k))
      pages.set(k, { routeId, lang, impressions: 0, organicVisits: 0, partnerClicks: 0, bookings: 0, cancelled: 0, completedRides: 0, commission: {}, commissionPaid: {} });
    return pages.get(k)!;
  };

  for (const s of input.search ?? []) {
    const r = routeForPage(s.page);
    if (r) page(r.routeId, r.lang).impressions += s.impressions;
  }
  for (const v of input.visits ?? []) {
    const r = routeForPage(v.page);
    if (r) page(r.routeId, r.lang).organicVisits += v.visits;
  }

  // Demo/fixture clicks never count, and neither do the clicks of agreed test bookings.
  const testClickIds = new Set(
    input.report.filter((r) => r.is_test).map((r) => parseSubId(r.raw_sub_id ?? "")?.clickId).filter(Boolean),
  );
  const liveClicks = input.clicks.filter((c) => c.booking_state === "live");
  const clickIds = new Set(liveClicks.map((c) => c.click_id));
  for (const c of liveClicks) if (!testClickIds.has(c.click_id)) page(c.route_id, c.lang).partnerClicks++;

  // Latest line per booking (partners re-report a booking when its status changes).
  const latest = new Map<string, ReportRow>();
  for (const row of [...input.report].sort((a, b) => a.report_period.localeCompare(b.report_period))) {
    latest.set(`${row.partner_id}|${row.partner_booking_ref}`, row);
  }

  const result: Reconciliation = { pages: [], unattributed: [], bookingsWithoutClick: [], testBookings: [] };
  for (const row of latest.values()) {
    const sub = parseSubId(row.raw_sub_id ?? "");
    if (!sub) {
      result.unattributed.push(row);
      continue;
    }
    const clickFound = clickIds.has(sub.clickId);
    if (row.is_test) {
      result.testBookings.push({ ...row, routeId: sub.routeId, lang: sub.locale, clickFound });
      continue;
    }
    if (!clickFound) result.bookingsWithoutClick.push(row);
    const p = page(sub.routeId, sub.locale);
    p.bookings++;
    if (row.status === "cancelled" || row.status === "refunded" || row.status === "no_show") p.cancelled++;
    if (row.status === "completed") {
      p.completedRides++;
      if (row.commission_status === "approved" || row.commission_status === "paid") {
        p.commission[row.commission_currency] = (p.commission[row.commission_currency] ?? 0) + row.commission_amount;
      }
      if (row.commission_status === "paid") {
        p.commissionPaid[row.commission_currency] = (p.commissionPaid[row.commission_currency] ?? 0) + row.commission_amount;
      }
    }
  }

  result.pages = [...pages.values()].sort((a, b) => a.routeId.localeCompare(b.routeId) || a.lang.localeCompare(b.lang));
  return result;
}

/** Markdown report for the monthly review. */
export function toMarkdown(r: Reconciliation, title: string): string {
  const money = (m: Record<string, number>) =>
    Object.entries(m).map(([c, v]) => `${v.toFixed(2)} ${c}`).join(" + ") || "0";
  const lines = [
    `# ${title}`,
    "",
    "| Route | Lang | Impressions | Organic visits | Partner clicks | Bookings | Cancelled | Completed rides | Commission (approved+paid) | Paid |",
    "|---|---|---:|---:|---:|---:|---:|---:|---:|---:|",
    ...r.pages.map((p) =>
      `| ${p.routeId} | ${p.lang} | ${p.impressions} | ${p.organicVisits} | ${p.partnerClicks} | ${p.bookings} | ${p.cancelled} | ${p.completedRides} | ${money(p.commission)} | ${money(p.commissionPaid)} |`,
    ),
    "",
    `Unattributed partner lines (sub-ID missing or not ours): ${r.unattributed.length}`,
    `Attributed bookings with no matching click in our log: ${r.bookingsWithoutClick.length}`,
    "",
    "## Attribution test bookings (not counted as revenue)",
    "",
    "| Partner | Booking ref | Route | Lang | Status | Click found in our log | Commission status |",
    "|---|---|---|---|---|---|---|",
    ...r.testBookings.map((t) => `| ${t.partner_id} | ${t.partner_booking_ref} | ${t.routeId} | ${t.lang} | ${t.status} | ${t.clickFound ? "yes" : "NO"} | ${t.commission_status} |`),
  ];
  return lines.join("\n") + "\n";
}
