import type { Fare } from "@/types";

/**
 * SAMPLE DATA — FOR DEMO / TESTING ONLY.
 * Applied only when DEMO_FIXTURES=true and always rendered with a visible "SAMPLE" label.
 * These numbers are invented placeholders, not Atlas Bay or partner prices.
 */
export const SAMPLE_FARES: Record<string, Fare[]> = {
  "aga-agadir": [
    {
      vehicle: { en: "Sedan", fr: "Berline" },
      maxPassengers: 3,
      maxSuitcases: 3,
      fromPrice: 99,
      status: "sample",
    },
    {
      vehicle: { en: "Minivan", fr: "Minivan" },
      maxPassengers: 7,
      maxSuitcases: 7,
      fromPrice: 199,
      status: "sample",
    },
  ],
  "aga-taghazout": [
    {
      vehicle: { en: "Minivan (surfboards on request)", fr: "Minivan (planches sur demande)" },
      maxPassengers: 7,
      maxSuitcases: 7,
      fromPrice: 299,
      status: "sample",
    },
  ],
  "rak-marrakech": [
    {
      vehicle: { en: "Sedan", fr: "Berline" },
      maxPassengers: 3,
      maxSuitcases: 3,
      fromPrice: 99,
      status: "sample",
    },
  ],
};

/** Demo deep-link params per route (fixture partner only). */
export const SAMPLE_ROUTE_PARAMS: Record<string, Record<string, string>> = {
  "aga-agadir": { pickup: "AGA", dropoff: "agadir" },
  "aga-taghazout": { pickup: "AGA", dropoff: "taghazout" },
  "rak-marrakech": { pickup: "RAK", dropoff: "marrakech" },
};
