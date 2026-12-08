import type { DirectionOffer, Partner } from "@/types";
import type { LaunchApproval } from "@/data/launch";

/**
 * QA FIXTURE — NOT A REAL PARTNER, OFFER OR APPROVAL.
 * Loaded only when QA_FIXTURE_LAUNCH=true AND SITE_URL is a reserved test domain (see isReservedTestOrigin
 * in src/lib/config.ts). Lets QA verify the APPROVED production state of the Taghazout and Agadir pairs: indexable page,
 * canonical + hreflang, sitemap entry, navigation links, and the /go/ handoff to a per-language tracked link.
 * All links point to partner.example (reserved, cannot resolve to a real business).
 */
export const QA_FIXTURE_PARTNER: Partner = {
  id: "qa-fixture-partner",
  status: "verified",
  name: "QA FIXTURE PARTNER (test only)",
  tracking: { subIdParam: "sub_id", subIdMaxLength: 4096, subIdFormat: "alnum_underscore", permittedParams: ["sub_id"] },
  source: "QA fixture (src/data/qa-fixture.ts)",
  verifiedOn: null,
};

const fixtureOffer = (routeId: string, en: string, fr: string): DirectionOffer => ({
  routeId,
  partnerId: QA_FIXTURE_PARTNER.id,
  status: "verified",
  bookingUrl: en,
  bookingUrlByLocale: { en, fr },
  priceMode: "live_quote",
  pricingBasis: "per_vehicle",
  currency: "EUR",
  vehicles: [
    { vehicle: { en: "FIXTURE car", fr: "Voiture FIXTURE" }, maxPassengers: 4, maxSuitcases: 3 },
  ],
  terms: {
    coverage: { en: "FIXTURE TERMS — not a real partner.", fr: "CONDITIONS FIXTURE — pas un vrai partenaire." },
    surfboards: { en: "FIXTURE TERMS — not a real partner.", fr: "CONDITIONS FIXTURE — pas un vrai partenaire." },
  },
  termsSource: "QA fixture",
  verifiedOn: null,
  source: "QA fixture",
});

export const QA_FIXTURE_OFFERS: DirectionOffer[] = [
  fixtureOffer("aga-taghazout", "https://partner.example/en/aga-taghazout", "https://partner.example/fr/aga-taghazout"),
  fixtureOffer("taghazout-aga", "https://partner.example/en/taghazout-aga", "https://partner.example/fr/taghazout-aga"),
  fixtureOffer("aga-agadir", "https://partner.example/en/aga-agadir", "https://partner.example/fr/aga-agadir"),
  fixtureOffer("agadir-aga", "https://partner.example/en/agadir-aga", "https://partner.example/fr/agadir-aga"),
];

const evidence = "QA FIXTURE — not real evidence";
export const QA_FIXTURE_APPROVALS: LaunchApproval[] = ["aga-taghazout", "taghazout-aga", "aga-agadir", "agadir-aga"].map((routeId) => ({
  routeId,
  approvedOn: "fixture",
  approvedBy: "QA fixture",
  evidence: {
    partnerCoversDirection: evidence,
    fareOrQuoteWorks: evidence,
    contentVerified: evidence,
    attributionTested: evidence,
    productionPreflight: evidence,
  },
}));
