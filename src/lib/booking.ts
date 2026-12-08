import type { DirectionOffer, Partner, Route } from "@/types";
import { FIXTURE_PARTNER, getPartner } from "@/data/partners";
import { OFFERS, getOffer } from "@/data/offers";
import { DRAFT_ONLY_ROUTES, sampleOffer } from "@/data/fixtures";
import { SERVED_AIRPORTS } from "@/data/company";
import type { SiteConfig } from "@/lib/config";

export type PartnerBooking =
  | { state: "live"; partner: Partner; offer: DirectionOffer }
  | { state: "demo"; partner: Partner; offer: DirectionOffer }
  | { state: "testing"; partner: Partner; offer: DirectionOffer };

export type BookingState = { state: "direct" } | PartnerBooking | { state: "unavailable" };

export type Bookable = Exclude<BookingState, { state: "unavailable" }>;

/** Atlas Bay runs this direction itself: the route starts or ends at an airport where it has a base. */
export function isDirect(route: Route): boolean {
  return SERVED_AIRPORTS.has(route.airport) && !DRAFT_ONLY_ROUTES.has(route.id);
}

/**
 * Decide how ONE direction of a route can be booked.
 * direct      → Atlas Bay operates it (base near this airport): book on WhatsApp or by phone.
 * live        → otherwise, a verified offer for this direction from a verified partner.
 * demo        → no live offer and DEMO_FIXTURES=true: fixture partner + SAMPLE offer
 *               (except draft-only routes, see DRAFT_ONLY_ROUTES).
 * testing     → TESTING_OFFERS build only: an offer with status "testing" (attribution test).
 * unavailable → honest "not bookable yet" state (also for "unverified" offers).
 * Draft-only routes (DRAFT_ONLY_ROUTES) become live only when both directions are verified.
 */
export function resolveBooking(
  route: Route,
  cfg: Pick<SiteConfig, "demoFixtures"> & Partial<Pick<SiteConfig, "testingOffers">>,
  offers: DirectionOffer[] = OFFERS,
): BookingState {
  if (isDirect(route)) return { state: "direct" };
  const live = liveOffer(route.id, offers);
  // Draft-only routes open only when BOTH directions have a verified offer.
  if (live && (!DRAFT_ONLY_ROUTES.has(route.id) || liveOffer(route.reverseId, offers))) {
    return { state: "live", ...live };
  }
  // Attribution-test build only (TESTING_OFFERS=true, always noindex): real tracked links, labelled as a test.
  if (cfg.testingOffers) {
    const testing = testingOffer(route.id, offers);
    if (testing) return { state: "testing", ...testing };
  }
  if (cfg.demoFixtures && !DRAFT_ONLY_ROUTES.has(route.id)) {
    return { state: "demo", partner: FIXTURE_PARTNER, offer: sampleOffer(route) };
  }
  return { state: "unavailable" };
}

function testingOffer(routeId: string, offers: DirectionOffer[]): { partner: Partner; offer: DirectionOffer } | null {
  const offer = getOffer(routeId, offers);
  const partner = getPartner(offer?.partnerId);
  const partnerOk = partner?.status === "verified" || partner?.status === "testing";
  return offer && offer.status === "testing" && partnerOk ? { partner, offer } : null;
}

function liveOffer(routeId: string, offers: DirectionOffer[]): { partner: Partner; offer: DirectionOffer } | null {
  const offer = getOffer(routeId, offers);
  const partner = getPartner(offer?.partnerId);
  return offer && offer.status === "verified" && partner?.status === "verified" ? { partner, offer } : null;
}

/** True when this direction is bookable through a verified partner (ignores demo fixtures and direct routes). */
export function hasLiveOffer(route: Route, offers: DirectionOffer[] = OFFERS): boolean {
  return resolveBooking(route, { demoFixtures: false }, offers).state === "live";
}
