import type { DirectionOffer, Partner, Route } from "@/types";
import { FIXTURE_PARTNER, getPartner } from "@/data/partners";
import { OFFERS, getOffer } from "@/data/offers";
import { sampleOffer } from "@/data/fixtures";
import type { SiteConfig } from "@/lib/config";

export type BookingState =
  | { state: "live"; partner: Partner; offer: DirectionOffer }
  | { state: "demo"; partner: Partner; offer: DirectionOffer }
  | { state: "unavailable" };

export type Bookable = Exclude<BookingState, { state: "unavailable" }>;

/**
 * Decide how ONE direction of a route can be booked.
 * live        → a verified offer for this direction from a verified partner.
 * demo        → no live offer and DEMO_FIXTURES=true: fixture partner + SAMPLE offer.
 * unavailable → honest "not bookable yet" state (also for "unverified" offers).
 */
export function resolveBooking(
  route: Route,
  cfg: Pick<SiteConfig, "demoFixtures">,
  offers: DirectionOffer[] = OFFERS,
): BookingState {
  const offer = getOffer(route.id, offers);
  const partner = getPartner(offer?.partnerId);
  if (offer && offer.status === "verified" && partner?.status === "verified") {
    return { state: "live", partner, offer };
  }
  if (cfg.demoFixtures) {
    return { state: "demo", partner: FIXTURE_PARTNER, offer: sampleOffer(route) };
  }
  return { state: "unavailable" };
}
