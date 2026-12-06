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
  booking_state: "live" | "demo" | "testing" | "fixture";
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
  /**
   * Our click ID when the partner returns it in its own field instead of the sub-ID
   * (fallback join: the click log then gives the route and language).
   */
  click_id?: string;
}

/**
 * Search Console Performance export, one row per page (and date, and optionally query).
 * Rows are de-duplicated on page + date + query, then aggregated by landing page and date.
 */
export interface SearchRow {
  page: string;
  /** YYYY-MM-DD. Optional for a single-period export. */
  date?: string;
  /** Present when the export includes the query dimension (each query row is distinct). */
  query?: string;
  impressions: number;
  clicks: number;
}

/** Analytics export of organic visits per landing page (and date), from search engines. */
export interface VisitRow {
  page: string;
  date?: string;
  visits: number;
}

/** Traffic per landing page and day (revenue is reported per route and language, see PageFunnel). */
export interface DailyRow {
  date: string;
  routeId: string;
  lang: string;
  impressions: number;
  googleClicks: number;
  organicVisits: number;
  partnerClicks: number;
}

export interface PageFunnel {
  routeId: string;
  lang: string;
  impressions: number;
  /** Clicks from Google search results (Search Console), not partner clicks. */
  googleClicks: number;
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
  /** Traffic and partner clicks by landing page and date. */
  daily: DailyRow[];
  /** Report lines whose sub-ID is missing or not ours: never guessed. */
  unattributed: ReportRow[];
  /** Attributed bookings whose click ID is not in the click log (log gap or other device). */
  bookingsWithoutClick: ReportRow[];
  /** Bookings reported as both completed and cancelled/refunded in the same period: counted conservatively, check with the partner. */
  conflicts: ReportRow[];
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
  /** Inclusive date range (YYYY-MM-DD) applied to Search Console, visits and clicks. */
  from?: string;
  to?: string;
}): Reconciliation {
  const inRange = (date?: string) => !date || ((!input.from || date >= input.from) && (!input.to || date <= input.to));
  const pages = new Map<string, PageFunnel>();
  const page = (routeId: string, lang: string) => {
    const k = key(routeId, lang);
    if (!pages.has(k))
      pages.set(k, { routeId, lang, impressions: 0, googleClicks: 0, organicVisits: 0, partnerClicks: 0, bookings: 0, cancelled: 0, completedRides: 0, commission: {}, commissionPaid: {} });
    return pages.get(k)!;
  };
  const daily = new Map<string, DailyRow>();
  const day = (date: string | undefined, routeId: string, lang: string) => {
    const d = date ?? "undated";
    const k = `${d}|${routeId}|${lang}`;
    if (!daily.has(k)) daily.set(k, { date: d, routeId, lang, impressions: 0, googleClicks: 0, organicVisits: 0, partnerClicks: 0 });
    return daily.get(k)!;
  };

  // Search Console: one value per page + date + query (a re-imported or repeated row replaces, never adds).
  const searchRows = new Map<string, SearchRow>();
  for (const s of input.search ?? []) if (inRange(s.date)) searchRows.set(`${s.page}|${s.date ?? ""}|${s.query ?? ""}`, s);
  for (const s of searchRows.values()) {
    const r = routeForPage(s.page);
    if (!r) continue;
    const p = page(r.routeId, r.lang);
    p.impressions += s.impressions;
    p.googleClicks += s.clicks;
    const d = day(s.date, r.routeId, r.lang);
    d.impressions += s.impressions;
    d.googleClicks += s.clicks;
  }
  const visitRows = new Map<string, VisitRow>();
  for (const v of input.visits ?? []) if (inRange(v.date)) visitRows.set(`${v.page}|${v.date ?? ""}`, v);
  for (const v of visitRows.values()) {
    const r = routeForPage(v.page);
    if (!r) continue;
    page(r.routeId, r.lang).organicVisits += v.visits;
    day(v.date, r.routeId, r.lang).organicVisits += v.visits;
  }

  // Test bookings: their clicks are excluded from partner clicks (sub-ID or click_id fallback).
  const testClickIds = new Set(
    input.report
      .filter((r) => r.is_test)
      .map((r) => parseSubId(r.raw_sub_id ?? "")?.clickId ?? r.click_id?.toLowerCase())
      .filter(Boolean),
  );
  // Only live clicks count (demo and testing builds never do). One click per click ID, even if logged twice.
  const clicksById = new Map<string, ClickRow>();
  for (const c of input.clicks) if (c.booking_state === "live" && !clicksById.has(c.click_id)) clicksById.set(c.click_id, c);
  for (const c of clicksById.values()) {
    const date = c.created_at?.slice(0, 10);
    if (testClickIds.has(c.click_id) || !inRange(date)) continue;
    page(c.route_id, c.lang).partnerClicks++;
    day(date, c.route_id, c.lang).partnerClicks++;
  }

  // One line per booking: the latest report period wins; within the same period the most advanced status wins,
  // so repeated or re-imported rows never count a ride or a commission twice.
  // Conservative: within one period a cancellation / no-show / refund beats "completed", so revenue is never
  // overstated; the contradiction is listed in `conflicts` for a manual check with the partner.
  const rank: Record<BookingStatus, number> = { booked: 0, confirmed: 1, completed: 2, no_show: 3, cancelled: 3, refunded: 4 };
  const latest = new Map<string, ReportRow>();
  const conflictRefs = new Set<string>();
  for (const row of input.report) {
    const k = `${row.partner_id}|${row.partner_booking_ref}`;
    const prev = latest.get(k);
    const samePeriod = !!prev && row.report_period === prev.report_period;
    if (samePeriod && prev.status !== row.status && [prev.status, row.status].includes("completed")) conflictRefs.add(k);
    const newer = !prev || row.report_period > prev.report_period || (samePeriod && (rank[row.status] ?? 0) >= (rank[prev.status] ?? 0));
    if (newer) latest.set(k, row);
  }

  const result: Reconciliation = { pages: [], daily: [], unattributed: [], bookingsWithoutClick: [], testBookings: [], conflicts: [] };
  for (const k of conflictRefs) result.conflicts.push(latest.get(k)!);
  for (const row of latest.values()) {
    // Join on the partner-supported referral field (our sub-ID), else on our click ID if the partner returns it.
    const sub = parseSubId(row.raw_sub_id ?? "");
    const fallbackClick = !sub && row.click_id ? clicksById.get(row.click_id.toLowerCase()) : undefined;
    const attribution = sub
      ? { routeId: sub.routeId, lang: sub.locale, clickId: sub.clickId }
      : fallbackClick
        ? { routeId: fallbackClick.route_id, lang: fallbackClick.lang, clickId: fallbackClick.click_id }
        : null;
    if (!attribution) {
      result.unattributed.push(row);
      continue;
    }
    const clickFound = clicksById.has(attribution.clickId);
    if (row.is_test) {
      result.testBookings.push({ ...row, routeId: attribution.routeId, lang: attribution.lang, clickFound });
      continue;
    }
    if (!clickFound) result.bookingsWithoutClick.push(row);
    const p = page(attribution.routeId, attribution.lang);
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
  result.daily = [...daily.values()].sort((a, b) => a.date.localeCompare(b.date) || a.routeId.localeCompare(b.routeId) || a.lang.localeCompare(b.lang));
  return result;
}

/** Markdown report for the monthly review. */
export function toMarkdown(r: Reconciliation, title: string): string {
  const money = (m: Record<string, number>) =>
    Object.entries(m).map(([c, v]) => `${v.toFixed(2)} ${c}`).join(" + ") || "0";
  const lines = [
    `# ${title}`,
    "",
    "| Route | Lang | Impressions | Google clicks | Organic visits | Partner clicks | Bookings | Cancelled | Completed rides | Commission (approved+paid) | Paid |",
    "|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
    ...r.pages.map((p) =>
      `| ${p.routeId} | ${p.lang} | ${p.impressions} | ${p.googleClicks} | ${p.organicVisits} | ${p.partnerClicks} | ${p.bookings} | ${p.cancelled} | ${p.completedRides} | ${money(p.commission)} | ${money(p.commissionPaid)} |`,
    ),
    "",
    "## Traffic by landing page and date",
    "",
    "| Date | Route | Lang | Impressions | Google clicks | Organic visits | Partner clicks |",
    "|---|---|---|---:|---:|---:|---:|",
    ...r.daily.map((d) => `| ${d.date} | ${d.routeId} | ${d.lang} | ${d.impressions} | ${d.googleClicks} | ${d.organicVisits} | ${d.partnerClicks} |`),
    "",
    `Unattributed partner lines (sub-ID missing or not ours): ${r.unattributed.length}`,
    `Attributed bookings with no matching click in our log: ${r.bookingsWithoutClick.length}`,
    `Bookings with contradictory statuses in one report period (counted as not completed; check with the partner): ${r.conflicts.length}`,
    "",
    "## Attribution test bookings (not counted as revenue)",
    "",
    "| Partner | Booking ref | Route | Lang | Status | Click found in our log | Commission status |",
    "|---|---|---|---|---|---|---|",
    ...r.testBookings.map((t) => `| ${t.partner_id} | ${t.partner_booking_ref} | ${t.routeId} | ${t.lang} | ${t.status} | ${t.clickFound ? "yes" : "NO"} | ${t.commission_status} |`),
  ];
  return lines.join("\n") + "\n";
}
