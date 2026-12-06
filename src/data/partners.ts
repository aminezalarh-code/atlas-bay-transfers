import type { Partner } from "@/types";

/**
 * VERIFIED PARTNERS
 * Add a partner here only after a human has confirmed, in writing:
 * route coverage, booking link/widget, attribution (sub-ID) support,
 * operator terms and public support contact. See docs/workflows.md.
 *
 * Currently empty: no partner agreement has been confirmed yet.
 *
 * Template (copy, fill with confirmed values only):
 * {
 *   id: "partner-slug",
 *   status: "verified",
 *   name: "Brand name shown to travelers",
 *   operator: { legalName: "Legal operator name", licence: "Licence no.", country: "MA" },
 *   pricingModel: "per_vehicle",
 *   currency: "EUR",
 *   supportsReturnTrip: true,
 *   termsUrl: "https://partner.example/terms",          // operator's booking terms (source for route.terms)
 *   supportContact: { email: "support@partner.example" },
 *   handoff: {
 *     type: "deep_link",
 *     baseUrl: "https://partner.example/book?aid=OUR_AFFILIATE_ID",   // keeps their attribution
 *     subIdParam: "subid",                                           // the param their reports return
 *     subIdMaxLength: 64,
 *     permittedParams: ["subid", "from", "to", "lang"],
 *   },
 *   source: "Partner agreement + email from <name>, 2027-01-12",
 *   verifiedOn: "2027-01-12",
 * }
 * Then on each route: partnerId, partnerRouteParams, fares (status "verified") — or no fares
 * for a live-quote partner — terms + termsSource, verifiedOn, source. See README "Make a route bookable".
 */
export const VERIFIED_PARTNERS: Partner[] = [];

/**
 * TEST FIXTURE — NOT A REAL COMPANY.
 * Points to the local /demo-partner/ page so the handoff and attribution can be
 * tested end to end. Used only when DEMO_FIXTURES=true (which also forces noindex).
 */
export const FIXTURE_PARTNER: Partner = {
  id: "demo-partner",
  status: "fixture",
  name: "DEMO Partner (test fixture)",
  pricingModel: "per_vehicle",
  currency: "EUR",
  supportsReturnTrip: true,
  handoff: {
    type: "deep_link",
    // Existing partner attribution (aid) must survive the handoff — tested in tests/attribution.test.ts
    // Relative (no leading slash) so it resolves under a sub-path on GitHub Pages too.
    baseUrl: "demo-partner/?aid=ATLASBAY-DEMO",
    subIdParam: "sub_id",
    subIdMaxLength: 64,
    permittedParams: ["sub_id", "pickup", "dropoff", "lang", "date", "passengers", "return"],
    prefill: undefined,
  },
  source: "Fixture defined in code for testing",
  verifiedOn: null,
};

export function getPartner(id: string | null | undefined): Partner | undefined {
  if (!id) return undefined;
  return [...VERIFIED_PARTNERS, FIXTURE_PARTNER].find((p) => p.id === id);
}
