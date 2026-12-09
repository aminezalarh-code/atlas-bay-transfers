import { describe, expect, it } from "vitest";
import { readConfig } from "@/lib/config";
import { isLaunched, isLinkable } from "@/lib/launch";
import { isPageIndexable } from "@/lib/indexability";
import { getPage } from "@/lib/pages";
import { tripOptions } from "@/lib/trips";
import { getRoute } from "@/data/routes";
import { OFFERS } from "@/data/offers";
import { VERIFIED_PARTNERS } from "@/data/partners";
import { LAUNCH_APPROVALS, isLaunchApproved, type LaunchApproval } from "@/data/launch";
import type { DirectionOffer, Partner } from "@/types";
import { withPartnerMode } from "./helpers/partner-mode";

// Partner-path tests: AtlasTaxiTransfers bases switched off (see tests/direct.test.ts for direct booking).
withPartnerMode();

const prod = readConfig({ SITE_URL: "https://www.example.com", SITE_INDEXABLE: "true" });
const staging = readConfig({ SITE_URL: "https://staging.example.com", SITE_INDEXABLE: "false" });

const partner: Partner = {
  id: "gate-co",
  status: "verified",
  name: "Gate Co",
  tracking: { subIdParam: "sub_id", subIdMaxLength: 64, permittedParams: ["sub_id"] },
  source: "test",
  verifiedOn: "2026-12-06",
};
const offer = (routeId: string): DirectionOffer => ({
  routeId,
  partnerId: partner.id,
  status: "verified",
  bookingUrl: `https://partner.example/quote/${routeId}`,
  referral: { param: "marker", id: "TEST" },
  priceMode: "live_quote",
  pricingBasis: "per_vehicle",
  currency: "EUR",
  vehicles: [],
  terms: {},
  verifiedOn: "2026-12-06",
  source: "test",
});
const approval = (routeId: string, evidence: Partial<LaunchApproval["evidence"]> = {}): LaunchApproval => ({
  routeId,
  approvedOn: "2026-12-06",
  approvedBy: "test",
  evidence: {
    partnerCoversDirection: "e1",
    fareOrQuoteWorks: "e2",
    contentVerified: "e3",
    attributionTested: "e4",
    productionPreflight: "e5",
    ...evidence,
  },
});

function setup(offers: DirectionOffer[], approvals: LaunchApproval[], fn: () => void) {
  VERIFIED_PARTNERS.push(partner);
  OFFERS.push(...offers);
  LAUNCH_APPROVALS.push(...approvals);
  try {
    fn();
  } finally {
    OFFERS.splice(0, OFFERS.length);
    LAUNCH_APPROVALS.splice(0, LAUNCH_APPROVALS.length);
    VERIFIED_PARTNERS.splice(VERIFIED_PARTNERS.indexOf(partner), 1);
  }
}

describe("launch gate (five proofs)", () => {
  const out = getRoute("aga-taghazout")!;
  const back = getRoute("taghazout-aga")!;

  it("ships with no launched direction", () => {
    expect(LAUNCH_APPROVALS).toHaveLength(0);
  });

  it("keeps a verified offer WITHOUT approval out of the index, sitemap and production links", () => {
    setup([offer("aga-taghazout")], [], () => {
      expect(isLaunched(out)).toBe(false);
      expect(isPageIndexable(getPage("route:aga-taghazout")!, prod)).toBe(false);
      expect(isLinkable(out, prod)).toBe(false);
      expect(isLinkable(out, staging)).toBe(true); // previews still show the whole network
      expect(tripOptions("en", prod)).toEqual([]);
    });
  });

  it("does not count an approval with any proof missing", () => {
    expect(isLaunchApproved("aga-taghazout", [approval("aga-taghazout", { attributionTested: " " })])).toBe(false);
    expect(isLaunchApproved("aga-taghazout", [approval("aga-taghazout")])).toBe(true);
  });

  it("does not launch an approved direction that has no verified offer", () => {
    setup([], [approval("aga-taghazout")], () => {
      expect(isLaunched(out)).toBe(false);
      expect(isPageIndexable(getPage("route:aga-taghazout")!, prod)).toBe(false);
    });
  });

  it("launches each direction separately", () => {
    setup([offer("aga-taghazout"), offer("taghazout-aga")], [approval("aga-taghazout")], () => {
      expect(isPageIndexable(getPage("route:aga-taghazout")!, prod)).toBe(true);
      expect(isPageIndexable(getPage("route:taghazout-aga")!, prod)).toBe(false);
      expect(isLinkable(back, prod)).toBe(false);
      const dest = tripOptions("fr", prod)[0].destinations.find((d) => d.id === "taghazout")!;
      expect(dest.href.from_airport).toBe("/fr/transfert-aeroport-agadir-taghazout/");
      expect(dest.href.to_airport).toBeNull();
    });
  });
});
