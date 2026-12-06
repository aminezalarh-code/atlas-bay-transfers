import type { Partner } from "@/types";
import { config } from "@/lib/config";
import { QA_FIXTURE_PARTNER } from "@/data/qa-fixture";

/**
 * VERIFIED PARTNERS (company-level data only).
 * Route-specific data — booking link, referral ID, fares, capacity, terms — is stored
 * per direction in src/data/offers.ts.
 *
 * Add a partner only after a human has confirmed, in writing: the company and operator
 * licence, how it reads our sub-ID, and its booking terms. See docs/workflows.md §2.
 *
 * Template:
 * {
 *   id: "partner-slug",
 *   status: "verified",
 *   name: "Brand name shown to travelers",
 *   operator: { legalName: "Legal operator name", licence: "Licence no.", country: "MA" },
 *   termsUrl: "https://partner.example/terms",
 *   supportContact: { email: "support@partner.example" },
 *   tracking: { subIdParam: "subid", subIdMaxLength: 64, permittedParams: ["subid", "lang"] },
 *   source: "Partner agreement signed 2027-01-12",
 *   verifiedOn: "2027-01-12",
 * }
 *
 * Currently empty: no partner agreement has been confirmed yet.
 */
const REAL_PARTNERS: Partner[] = [];

/** The QA fixture partner loads only in a QA_FIXTURE_LAUNCH build on a reserved test domain. */
export const VERIFIED_PARTNERS: Partner[] = [...REAL_PARTNERS, ...(config.qaFixtureLaunch ? [QA_FIXTURE_PARTNER] : [])];

/**
 * TEST FIXTURE — NOT A REAL COMPANY.
 * Its offers (src/data/fixtures.ts) point to the local /demo-partner/ page so the handoff
 * and attribution can be tested end to end. Used only when DEMO_FIXTURES=true (forces noindex).
 */
export const FIXTURE_PARTNER: Partner = {
  id: "demo-partner",
  status: "fixture",
  name: "DEMO Partner (test fixture)",
  tracking: {
    subIdParam: "sub_id",
    subIdMaxLength: 64,
    permittedParams: ["sub_id", "lang", "date", "passengers", "return"],
  },
  source: "Fixture defined in code for testing",
  verifiedOn: null,
};

export function getPartner(id: string | null | undefined): Partner | undefined {
  if (!id) return undefined;
  return [...VERIFIED_PARTNERS, FIXTURE_PARTNER].find((p) => p.id === id);
}
