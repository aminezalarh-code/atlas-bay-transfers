import type { DirectionOffer } from "@/types";
import { config } from "@/lib/config";
import { QA_FIXTURE_OFFERS } from "@/data/qa-fixture";

/**
 * PARTNER OFFERS — one entry per route DIRECTION (keyed by route ID).
 * AGA → Taghazout ("aga-taghazout") and Taghazout → AGA ("taghazout-aga") are separate entries,
 * each with its own partner, booking link, referral ID, fares, currency, capacity and status.
 *
 * Status:
 *   "unverified" → entered from a partner's rate card / link, NOT yet checked: not shown, page stays draft.
 *   "verified"   → checked by a person (link opens the right trip, referral + sub-ID survive,
 *                  fares and terms match the operator's terms): route becomes bookable and indexable.
 *
 * Template (fixed starting fare):
 * {
 *   routeId: "aga-taghazout",
 *   partnerId: "partner-slug",
 *   status: "unverified",
 *   bookingUrl: "https://partner.example/transfer/agadir-airport/taghazout",
 *   referral: { param: "aid", id: "OUR_AFFILIATE_ID" },
 *   priceMode: "fixed_from",
 *   pricingBasis: "per_vehicle",
 *   currency: "EUR",
 *   vehicles: [{ vehicle: { en: "Minivan", fr: "Minivan" }, maxPassengers: 7, maxSuitcases: 7, fromPrice: 35 }],
 *   terms: { meetingPoint: { en: "...", fr: "..." } },
 *   termsSource: "https://partner.example/terms (2027-01-12)",
 *   verifiedOn: null,
 *   source: "Partner rate card 2027, email 2027-01-12",
 * }
 * For a live-quote partner: priceMode "live_quote", vehicles without fromPrice, and a bookingUrl that
 * opens the quote for this exact trip ("Voir le tarif chez notre partenaire").
 *
 * Currently empty: no partner offer has been confirmed yet.
 */
const REAL_OFFERS: DirectionOffer[] = [];

/** QA fixture offers load only in a QA_FIXTURE_LAUNCH build on a reserved test domain (src/data/qa-fixture.ts). */
export const OFFERS: DirectionOffer[] = [...REAL_OFFERS, ...(config.qaFixtureLaunch ? QA_FIXTURE_OFFERS : [])];

export function getOffer(routeId: string, offers: DirectionOffer[] = OFFERS): DirectionOffer | undefined {
  return offers.find((o) => o.routeId === routeId);
}
