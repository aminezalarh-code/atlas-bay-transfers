import type { Fare, Partner, Route } from "@/types";
import { FIXTURE_PARTNER, getPartner } from "@/data/partners";
import { SAMPLE_FARES, SAMPLE_ROUTE_PARAMS } from "@/data/fixtures";
import type { SiteConfig } from "@/lib/config";

export type BookingState =
  | { state: "live"; partner: Partner; fares: Fare[]; routeParams: Record<string, string> }
  | { state: "demo"; partner: Partner; fares: Fare[]; routeParams: Record<string, string> }
  | { state: "unavailable" };

/**
 * Decide how a route can be booked.
 * live        → a verified partner covers this route.
 * demo        → no verified partner, DEMO_FIXTURES=true: fixture partner + SAMPLE fares.
 * unavailable → honest "not bookable yet" state.
 */
export function resolveBooking(route: Route, cfg: Pick<SiteConfig, "demoFixtures">): BookingState {
  const partner = getPartner(route.partnerId);
  if (partner && partner.status === "verified" && route.published) {
    return {
      state: "live",
      partner,
      fares: route.fares.filter((f) => f.status === "verified"),
      routeParams: route.partnerRouteParams ?? {},
    };
  }
  if (cfg.demoFixtures && route.published) {
    return {
      state: "demo",
      partner: FIXTURE_PARTNER,
      fares: SAMPLE_FARES[route.id] ?? [],
      routeParams: SAMPLE_ROUTE_PARAMS[route.id] ?? {},
    };
  }
  return { state: "unavailable" };
}
