import type { Locale, Partner } from "@/types";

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
  routeParams: Record<string, string>;
  ctx: ClickContext;
  /** Optional prefill values, only used if the partner declares support for them. */
  prefill?: { date?: string; passengers?: string; returnTrip?: string };
  /** Base URL ending in "/" used to resolve relative (fixture) URLs; may include a sub-path. */
  origin: string;
}

/**
 * Build the outgoing partner URL.
 * - Keeps every parameter already present in the partner's base URL (their attribution).
 * - Adds only parameters on the partner's allow-list.
 * - Never overwrites an existing partner parameter, except the sub-ID itself.
 */
export function buildPartnerUrl({ partner, routeParams, ctx, prefill, origin }: HandoffInput): URL {
  const { handoff } = partner;
  const url = new URL(handoff.baseUrl, origin);
  const allowed = new Set(handoff.permittedParams);
  const existing = new Set(url.searchParams.keys());

  const add = (key: string, value: string | undefined) => {
    if (!value || !allowed.has(key) || existing.has(key)) return;
    url.searchParams.set(key, value);
  };

  for (const [key, value] of Object.entries(routeParams)) add(key, value);
  add("lang", ctx.locale);

  if (prefill && handoff.prefill) {
    if (handoff.prefill.date && isIsoDate(prefill.date)) add(handoff.prefill.date, prefill.date);
    if (handoff.prefill.passengers && isPassengerCount(prefill.passengers))
      add(handoff.prefill.passengers, prefill.passengers);
    if (handoff.prefill.returnTrip && prefill.returnTrip === "1")
      add(handoff.prefill.returnTrip, "1");
  }

  // The sub-ID is ours: always set it (even if the base URL carried a placeholder).
  url.searchParams.set(handoff.subIdParam, buildSubId(ctx, handoff.subIdMaxLength));
  return url;
}

function isIsoDate(value: string | undefined): value is string {
  return !!value && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
}

function isPassengerCount(value: string | undefined): value is string {
  return !!value && /^\d{1,2}$/.test(value) && Number(value) >= 1 && Number(value) <= 16;
}
