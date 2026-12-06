import type { DirectionOffer, Locale, Partner } from "@/types";

/**
 * Attribution helpers for the partner handoff.
 * No personal data ever goes into a sub-ID: only page type, language, route and a random click ID.
 */

export const PLACEMENTS = ["hero", "panel", "sticky", "faq", "hub_list", "home"] as const;
export type Placement = (typeof PLACEMENTS)[number];

export interface ClickContext {
  routeId: string;
  locale: Locale;
  placement: Placement;
  clickId: string;
}

/** Short, partner-safe click ID (base36, 10 chars). */
export function newClickId(random: () => number = Math.random): string {
  let id = "";
  while (id.length < 10) id += Math.floor(random() * 36).toString(36);
  return id;
}

/**
 * Sub-ID format: ab.<lang>.<routeId>.<placement>.<clickId>
 * Parsable in partner reports to recover route + language (= which page earned money).
 */
export function buildSubId(ctx: ClickContext, maxLength = 64): string {
  const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9-]/g, "");
  const full = ["ab", ctx.locale, clean(ctx.routeId), ctx.placement, clean(ctx.clickId)].join(".");
  if (full.length <= maxLength) return full;
  // Keep lang + clickId (needed for reconciliation); shorten the route part.
  const fixed = ["ab", ctx.locale, "", ctx.placement, clean(ctx.clickId)].join(".").length;
  const room = Math.max(0, maxLength - fixed);
  return ["ab", ctx.locale, clean(ctx.routeId).slice(0, room), ctx.placement, clean(ctx.clickId)]
    .join(".")
    .slice(0, maxLength);
}

export function parseSubId(subId: string):
  | { locale: string; routeId: string; placement: string; clickId: string }
  | null {
  const parts = subId.split(".");
  if (parts.length !== 5 || parts[0] !== "ab") return null;
  const [, locale, routeId, placement, clickId] = parts;
  return { locale, routeId, placement, clickId };
}

export interface HandoffInput {
  partner: Partner;
  /** The offer for this route direction: route-specific link + referral ID. */
  offer: Pick<DirectionOffer, "bookingUrl" | "referral">;
  ctx: ClickContext;
  /** Optional prefill values, only used if the partner declares support for them. */
  prefill?: { date?: string; passengers?: string; returnTrip?: string };
  /** Base URL ending in "/" used to resolve relative (fixture) URLs; may include a sub-path. */
  origin: string;
}

/**
 * Build the outgoing partner URL for one route direction.
 * - Starts from the offer's route-specific booking/quote link.
 * - Keeps every parameter already in that link (the partner's own attribution).
 * - Adds the referral ID if the link does not carry it yet.
 * - Adds only parameters on the partner's allow-list; never overwrites theirs, except our sub-ID.
 */
export function buildPartnerUrl({ partner, offer, ctx, prefill, origin }: HandoffInput): URL {
  const { tracking } = partner;
  const url = new URL(offer.bookingUrl, origin);
  const allowed = new Set(tracking.permittedParams);
  const existing = new Set(url.searchParams.keys());

  if (!existing.has(offer.referral.param)) url.searchParams.set(offer.referral.param, offer.referral.id);

  const add = (key: string, value: string | undefined) => {
    if (!value || !allowed.has(key) || existing.has(key)) return;
    url.searchParams.set(key, value);
  };
  add("lang", ctx.locale);

  if (prefill && tracking.prefill) {
    if (tracking.prefill.date && isIsoDate(prefill.date)) add(tracking.prefill.date, prefill.date);
    if (tracking.prefill.passengers && isPassengerCount(prefill.passengers))
      add(tracking.prefill.passengers, prefill.passengers);
    if (tracking.prefill.returnTrip && prefill.returnTrip === "1") add(tracking.prefill.returnTrip, "1");
  }

  // The sub-ID is ours: always set it (even if the link carried a placeholder).
  url.searchParams.set(tracking.subIdParam, buildSubId(ctx, tracking.subIdMaxLength));
  return url;
}

function isIsoDate(value: string | undefined): value is string {
  return !!value && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
}

function isPassengerCount(value: string | undefined): value is string {
  return !!value && /^\d{1,2}$/.test(value) && Number(value) >= 1 && Number(value) <= 16;
}
