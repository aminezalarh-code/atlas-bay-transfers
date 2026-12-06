import type { Fare, Partner, Route } from "@/types";
import { FIXTURE_PARTNER, getPartner } from "@/data/partners";
import { SAMPLE_FARES, SAMPLE_ROUTE_PARAMS } from "@/data/fixtures";
import type { SiteConfig } from "@/lib/config";

/**
 * fixed_from → we have a confirmed starting fare per vehicle: "Check price and book".
 * live_quote → the partner only quotes live: "See the price with our partner".
 */
export type OfferMode = "fixed_from" | "live_quote";

interface Bookable {
  partner: Partner;
  fares: Fare[];
  routeParams: Record<string, string>;
  offer: OfferMode;
}

export type BookingState =
  | ({ state: "live" } & Bookable)
  | ({ state: "demo" } & Bookable)
  | { state: "unavailable" };

const offerFor = (fares: Fare[]): OfferMode => (fares.length > 0 ? "fixed_from" : "live_quote");

/**
 * Decide how a route can be booked.
 * live        → a verified partner covers this route.
 * demo        → no verified partner, DEMO_FIXTURES=true: fixture partner + SAMPLE fares.
 * unavailable → honest "not bookable yet" state.
 */
export function resolveBooking(route: Route, cfg: Pick<SiteConfig, "demoFixtures">): BookingState {
  const partner = getPartner(route.partnerId);
  if (partner && partner.status === "verified" && route.published) {
    const fares = route.fares.filter((f) => f.status === "verified");
    return { state: "live", partner, fares, routeParams: route.partnerRouteParams ?? {}, offer: offerFor(fares) };
  }
  if (cfg.demoFixtures && route.published) {
    const fares = SAMPLE_FARES[route.id] ?? [];
    return {
      state: "demo",
      partner: FIXTURE_PARTNER,
      fares,
      routeParams: SAMPLE_ROUTE_PARAMS[route.id] ?? {},
      offer: offerFor(fares),
    };
  }
  return { state: "unavailable" };
}
