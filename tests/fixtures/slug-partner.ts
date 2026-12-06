import type { DirectionOffer, Partner } from "@/types";

/**
 * QA FIXTURE — NOT A REAL PARTNER OR PRICE.
 * Models a live-quote partner whose deep link is a route page identified by a slug in the PATH
 * (route pages with the trip in the path), sold through an affiliate network that accepts only
 * letters, digits and underscores in its sub-ID.
 * Domain, parameter names and IDs are placeholders: replace them with the values the partner
 * confirms in writing before any real offer is added to src/data/offers.ts.
 */
export const SLUG_PARTNER: Partner = {
  id: "qa-slug-partner",
  status: "verified",
  name: "QA Slug Partner (test fixture)",
  tracking: {
    subIdParam: "sub_id",
    subIdMaxLength: 64,
    subIdFormat: "alnum_underscore",
    currencyParam: "cur",
    permittedParams: ["sub_id", "cur"],
  },
  source: "Test fixture (tests/fixtures/slug-partner.ts)",
  verifiedOn: null,
};

export const SLUG_OFFER_URL = "https://slug-partner.example/en/transfer/agadir-airport-aga/taghazout-tamraght/";

export const slugOffer = (patch: Partial<DirectionOffer> = {}): DirectionOffer => ({
  routeId: "aga-taghazout",
  partnerId: SLUG_PARTNER.id,
  status: "verified",
  bookingUrl: SLUG_OFFER_URL,
  referral: { param: "marker", id: "QA-MARKER" },
  priceMode: "live_quote",
  pricingBasis: "per_vehicle",
  currency: "EUR",
  vehicles: [{ vehicle: { en: "Minivan", fr: "Minivan" }, maxPassengers: 7, maxSuitcases: 7 }],
  terms: {},
  verifiedOn: null,
  source: "QA fixture",
  ...patch,
});
