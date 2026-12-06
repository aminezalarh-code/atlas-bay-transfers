import type { DirectionOffer, Locale, Partner, SubIdFormat } from "@/types";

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

/** A click ID we accept from the browser (same shape as newClickId). */
export function isClickId(value: string | null | undefined): value is string {
  return !!value && /^[a-z0-9]{10}$/.test(value);
}

/**
 * Sub-ID formats (per partner, `Partner.tracking.subIdFormat`):
 *   dotted (default)  ab.<lang>.<routeId>.<placement>.<clickId>      e.g. ab.fr.aga-taghazout.hero.abc123xyz0
 *   alnum_underscore  ab_<lang>_<route_id>_<placement>_<clickId>     e.g. ab_fr_aga_taghazout_hero_abc123xyz0
 * Both are parsable in partner reports to recover route + language (= which page earned money)
 * and the click ID (= join key with our click log and analytics event).
 */
export function buildSubId(ctx: ClickContext, maxLength = 64, format: SubIdFormat = "dotted"): string {
  const underscore = format === "alnum_underscore";
  const sep = underscore ? "_" : ".";
  const cleanRoute = (s: string) =>
    underscore ? s.toLowerCase().replace(/-/g, "_").replace(/[^a-z0-9_]/g, "") : s.toLowerCase().replace(/[^a-z0-9-]/g, "");
  const cleanId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const parts = (route: string) => ["ab", ctx.locale, route, ctx.placement, cleanId(ctx.clickId)].join(sep);
  const full = parts(cleanRoute(ctx.routeId));
  if (full.length <= maxLength) return full;
  // Keep lang + clickId (needed for reconciliation); shorten the route part.
  const room = Math.max(0, maxLength - parts("").length);
  return parts(cleanRoute(ctx.routeId).slice(0, room).replace(/[_-]+$/, "")).slice(0, maxLength);
}

export interface ParsedSubId {
  locale: string;
  routeId: string;
  placement: string;
  clickId: string;
}

const UNDERSCORE_RE = new RegExp(`^ab_([a-z]{2})_([a-z0-9_]*)_(${PLACEMENTS.join("|")})_([a-z0-9]+)$`);

/** Reverses buildSubId for both formats. Route IDs never contain "_", so "_" → "-" is lossless. */
export function parseSubId(raw: string): ParsedSubId | null {
  // Partner reports may prefix our value with their own marker, e.g. "12345.ab_fr_aga_taghazout_hero_x".
  // Keep only the part starting at our "ab" prefix.
  // Partners may also upper-case it or join their code with "_" or "-" (e.g. "12345_AB_FR_…", "AWIN-AB_…").
  const lower = raw.trim().toLowerCase();
  const start = lower.search(/(?:^|[._-])ab[._]/);
  if (start < 0) return null;
  const subId = start === 0 && lower.startsWith("ab") ? lower : lower.slice(start + 1);
  if (subId.startsWith("ab_")) {
    const m = UNDERSCORE_RE.exec(subId);
    if (!m) return null;
    const [, locale, route, placement, clickId] = m;
    return { locale, routeId: route.replace(/_/g, "-"), placement, clickId };
  }
  const parts = subId.split(".");
  if (parts.length !== 5 || parts[0] !== "ab") return null;
  const [, locale, routeId, placement, clickId] = parts;
  return { locale, routeId, placement, clickId };
}

export interface HandoffInput {
  partner: Partner;
  /** The offer for this route direction: route-specific link + referral ID (+ currency, optional). */
  offer: Pick<DirectionOffer, "bookingUrl"> & Partial<Pick<DirectionOffer, "referral" | "currency" | "bookingUrlByLocale">>;
  ctx: ClickContext;
  /** Optional prefill values, only used if the partner declares support for them. */
  prefill?: { date?: string; passengers?: string; returnTrip?: string };
  /** Base URL ending in "/" used to resolve relative (fixture) URLs; may include a sub-path. */
  origin: string;
}

/** The sub-ID this partner receives for a click (same value as in the outgoing link). */
export function partnerSubId(tracking: Pick<Partner["tracking"], "subIdMaxLength" | "subIdFormat">, ctx: ClickContext): string {
  return buildSubId(ctx, tracking.subIdMaxLength, tracking.subIdFormat);
}

/**
 * Build the outgoing partner URL for one route direction.
 * - Starts from the offer's route-specific booking/quote link (path and slug kept exactly).
 * - Keeps every parameter already in that link (the partner's own attribution, currency…).
 * - Adds the referral ID if the link does not carry it yet.
 * - Adds only parameters on the partner's allow-list; never overwrites theirs, except our sub-ID.
 */
export function buildPartnerUrl({ partner, offer, ctx, prefill, origin }: HandoffInput): URL {
  const { tracking } = partner;
  // The page language picks the partner link when the partner has one per language.
  const url = new URL(offer.bookingUrlByLocale?.[ctx.locale] ?? offer.bookingUrl, origin);
  const allowed = new Set(tracking.permittedParams);
  const existing = new Set(url.searchParams.keys());

  if (offer.referral && !existing.has(offer.referral.param)) url.searchParams.set(offer.referral.param, offer.referral.id);

  const add = (key: string, value: string | undefined) => {
    if (!value || !allowed.has(key) || existing.has(key)) return;
    url.searchParams.set(key, value);
  };
  add("lang", ctx.locale);
  if (tracking.currencyParam && offer.currency && /^[A-Z]{3}$/.test(offer.currency)) add(tracking.currencyParam, offer.currency);

  if (prefill && tracking.prefill) {
    if (tracking.prefill.date && isIsoDate(prefill.date)) add(tracking.prefill.date, prefill.date);
    if (tracking.prefill.passengers && isPassengerCount(prefill.passengers))
      add(tracking.prefill.passengers, prefill.passengers);
    if (tracking.prefill.returnTrip && prefill.returnTrip === "1") add(tracking.prefill.returnTrip, "1");
  }

  // The sub-ID is ours: always set it (even if the link carried a placeholder).
  url.searchParams.set(tracking.subIdParam, partnerSubId(tracking, ctx));
  return url;
}

function isIsoDate(value: string | undefined): value is string {
  return !!value && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
}

function isPassengerCount(value: string | undefined): value is string {
  return !!value && /^\d{1,2}$/.test(value) && Number(value) >= 1 && Number(value) <= 16;
}
