import type { DirectionOffer, Partner, Route } from "@/types";
import { FIXTURE_PARTNER, getPartner } from "@/data/partners";
import { OFFERS, getOffer } from "@/data/offers";
import { DRAFT_ONLY_ROUTES, sampleOffer } from "@/data/fixtures";
import type { SiteConfig } from "@/lib/config";

export type BookingState =
  | { state: "live"; partner: Partner; offer: DirectionOffer }
  | { state: "demo"; partner: Partner; offer: DirectionOffer }
  | { state: "unavailable" };

export type Bookable = Exclude<BookingState, { state: "unavailable" }>;

/**
 * Decide how ONE direction of a route can be booked.
 * live        → a verified offer for this direction from a verified partner.
 * demo        → no live offer and DEMO_FIXTURES=true: fixture partner + SAMPLE offer
 *               (except draft-only routes, see DRAFT_ONLY_ROUTES).
 * unavailable → honest "not bookable yet" state (also for "unverified" offers).
 * Draft-only routes (DRAFT_ONLY_ROUTES) become live only when both directions are verified.
 */
export function resolveBooking(
  route: Route,
  cfg: Pick<SiteConfig, "demoFixtures">,
  offers: DirectionOffer[] = OFFERS,
): BookingState {
  const live = liveOffer(route.id, offers);
  // Draft-only routes open only when BOTH directions have a verified offer.
  if (live && (!DRAFT_ONLY_ROUTES.has(route.id) || liveOffer(route.reverseId, offers))) {
    return { state: "live", ...live };
  }
  if (cfg.demoFixtures && !DRAFT_ONLY_ROUTES.has(route.id)) {
    return { state: "demo", partner: FIXTURE_PARTNER, offer: sampleOffer(route) };
  }
  return { state: "unavailable" };
}

function liveOffer(routeId: string, offers: DirectionOffer[]): { partner: Partner; offer: DirectionOffer } | null {
  const offer = getOffer(routeId, offers);
  const partner = getPartner(offer?.partnerId);
  return offer && offer.status === "verified" && partner?.status === "verified" ? { partner, offer } : null;
}

/** True when this direction is bookable through a verified partner (ignores demo fixtures). */
export function hasLiveOffer(route: Route, offers: DirectionOffer[] = OFFERS): boolean {
  return resolveBooking(route, { demoFixtures: false }, offers).state === "live";
}
