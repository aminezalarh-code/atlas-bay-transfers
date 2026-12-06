import type { DirectionOffer, Route, VehicleOption } from "@/types";
import { FIXTURE_PARTNER } from "@/data/partners";

/**
 * SAMPLE OFFERS — FOR DEMO / TESTING ONLY (DEMO_FIXTURES=true, always labelled, forces noindex).
 * Prices are invented placeholders, not Atlas Bay, partner or competitor prices.
 * Two routes show the fixed-fare mode; every other route shows the live-quote mode.
 */
const SAMPLE_FIXED_FARES: Record<string, VehicleOption[]> = {
  "aga-agadir": [
    { vehicle: { en: "Sedan", fr: "Berline" }, maxPassengers: 3, maxSuitcases: 3, fromPrice: 99 },
    { vehicle: { en: "Minivan", fr: "Minivan" }, maxPassengers: 7, maxSuitcases: 7, fromPrice: 199 },
  ],
  "aga-taghazout": [
    {
      vehicle: { en: "Minivan (surfboards on request)", fr: "Minivan (planches sur demande)" },
      maxPassengers: 7,
      maxSuitcases: 7,
      fromPrice: 299,
    },
  ],
};

const SAMPLE_CAPACITY: VehicleOption[] = [
  { vehicle: { en: "Sedan", fr: "Berline" }, maxPassengers: 3, maxSuitcases: 3 },
  { vehicle: { en: "Minivan", fr: "Minivan" }, maxPassengers: 7, maxSuitcases: 7 },
];

export function sampleOffer(route: Route): DirectionOffer {
  const fixed = SAMPLE_FIXED_FARES[route.id];
  return {
    routeId: route.id,
    partnerId: FIXTURE_PARTNER.id,
    status: "sample",
    // Route-specific quote link on the local demo page; relative so it works under a sub-path.
    bookingUrl: `demo-partner/?route=${route.id}&from=${encodeURIComponent(route.from.en)}&to=${encodeURIComponent(route.to.en)}`,
    referral: { param: "aid", id: "ATLASBAY-DEMO" },
    priceMode: fixed ? "fixed_from" : "live_quote",
    pricingBasis: "per_vehicle",
    currency: "EUR",
    vehicles: fixed ?? SAMPLE_CAPACITY,
    terms: {},
    verifiedOn: null,
    source: "Demo fixture",
  };
}
