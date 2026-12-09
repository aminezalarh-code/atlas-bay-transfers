import { afterEach, describe, expect, it, vi } from "vitest";
import { readConfig, isReservedTestOrigin } from "@/lib/config";
import { resolveBooking } from "@/lib/booking";
import { isLaunched, isLinkable } from "@/lib/launch";
import { isPageIndexable } from "@/lib/indexability";
import { getPage } from "@/lib/pages";
import { getRoute } from "@/data/routes";
import { OFFERS } from "@/data/offers";
import { VERIFIED_PARTNERS } from "@/data/partners";
import { LAUNCH_APPROVALS, isLaunchApproved, type LaunchApproval } from "@/data/launch";
import sitemap from "@/app/sitemap";
import type { DirectionOffer, Partner } from "@/types";
import { withPartnerMode } from "./helpers/partner-mode";

// Partner-path tests: AtlasTaxiTransfers bases switched off (see tests/direct.test.ts for direct booking).
withPartnerMode();

/**
 * The launch sequence must have no circular step:
 * testing link → attribution test → verified offer → production preflight (still noindex)
 * → approval → indexable + sitemap → Google indexing recorded afterwards.
 */
const prod = readConfig({ SITE_URL: "https://www.example.com", SITE_INDEXABLE: "true" });
const testingBuild = readConfig({ SITE_URL: "https://www.example.com", SITE_INDEXABLE: "true", TESTING_OFFERS: "true" });

const partner: Partner = {
  id: "flow-co",
  status: "testing",
  name: "Flow Co",
  tracking: { subIdParam: "sub_id", subIdMaxLength: 4096, subIdFormat: "alnum_underscore", permittedParams: ["sub_id"] },
  source: "test",
  verifiedOn: null,
};
const offer = (routeId: string, status: DirectionOffer["status"]): DirectionOffer => ({
  routeId,
  partnerId: partner.id,
  status,
  bookingUrl: `https://short.example/${routeId}`,
  priceMode: "live_quote",
  pricingBasis: "per_vehicle",
  currency: "EUR",
  vehicles: [],
  terms: {},
  verifiedOn: null,
  source: "test",
});
const approval = (routeId: string): LaunchApproval => ({
  routeId,
  approvedOn: "2027-01-20",
  approvedBy: "test",
  evidence: { partnerCoversDirection: "a", fareOrQuoteWorks: "b", contentVerified: "c", attributionTested: "d", productionPreflight: "e" },
});

function setup(p: Partner, offers: DirectionOffer[], approvals: LaunchApproval[], fn: () => void) {
  VERIFIED_PARTNERS.push(p);
  OFFERS.push(...offers);
  LAUNCH_APPROVALS.push(...approvals);
  try {
    fn();
  } finally {
    OFFERS.splice(0, OFFERS.length);
    LAUNCH_APPROVALS.splice(0, LAUNCH_APPROVALS.length);
    VERIFIED_PARTNERS.splice(VERIFIED_PARTNERS.indexOf(p), 1);
  }
}

afterEach(() => vi.unstubAllEnvs());

/** A production environment, independent of the shell that runs the tests (CI sets preview/demo variables). */
function stubProduction() {
  vi.stubEnv("SITE_URL", "https://www.example.com");
  vi.stubEnv("SITE_INDEXABLE", "true");
  vi.stubEnv("DEMO_FIXTURES", "false");
  vi.stubEnv("TESTING_OFFERS", "false");
  vi.stubEnv("QA_FIXTURE_LAUNCH", "false");
}

const out = getRoute("aga-taghazout")!;
const page = getPage("route:aga-taghazout")!;

describe("step 1 — testing link (attribution test through the site)", () => {
  it("is bookable only in a TESTING_OFFERS build, which is never indexable", () => {
    setup(partner, [offer("aga-taghazout", "testing")], [], () => {
      expect(resolveBooking(out, testingBuild).state).toBe("testing");
      expect(testingBuild.indexable).toBe(false);
      expect(resolveBooking(out, prod).state).toBe("unavailable"); // never on the public production build
      expect(isLaunched(out)).toBe(false);
    });
  });
});

describe("step 2–3 — verified offer, production preflight before approval", () => {
  it("is bookable on the production build but noindex, out of the sitemap and not linked", () => {
    const verified = { ...partner, status: "verified" as const };
    setup(verified, [offer("aga-taghazout", "verified")], [], () => {
      expect(resolveBooking(out, prod).state).toBe("live"); // preflight can test the real handoff
      expect(isPageIndexable(page, prod)).toBe(false);
      expect(isLinkable(out, prod)).toBe(false);
      stubProduction();
      expect(sitemap().some((e) => e.url.endsWith("/en/agadir-airport-to-taghazout/"))).toBe(false);
    });
  });
});

describe("step 4–5 — approval, then Google status recorded afterwards", () => {
  it("approval needs the pre-launch preflight but NOT a Google indexing record", () => {
    expect(isLaunchApproved("aga-taghazout", [approval("aga-taghazout")])).toBe(true);
    const noPreflight = approval("aga-taghazout");
    noPreflight.evidence.productionPreflight = "";
    expect(isLaunchApproved("aga-taghazout", [noPreflight])).toBe(false);
    // A record missing a field at runtime (e.g. hand-edited JSON) never passes.
    const missing = approval("aga-taghazout") as unknown as { evidence: Record<string, string> };
    delete missing.evidence.attributionTested;
    expect(isLaunchApproved("aga-taghazout", [missing as unknown as LaunchApproval])).toBe(false);
  });

  it("an approved, verified direction is indexable, in the sitemap with both languages, and linked", () => {
    const verified = { ...partner, status: "verified" as const };
    setup(verified, [offer("aga-taghazout", "verified")], [approval("aga-taghazout")], () => {
      expect(isPageIndexable(page, prod)).toBe(true);
      expect(isLinkable(out, prod)).toBe(true);
      stubProduction();
      const entries = sitemap().filter((e) => /agadir-airport-to-taghazout|transfert-aeroport-agadir-taghazout/.test(e.url));
      expect(entries).toHaveLength(2);
      for (const e of entries) {
        expect(Object.keys(e.alternates!.languages!).sort()).toEqual(["en", "fr", "x-default"]);
      }
      // The reverse direction is not approved: still out of the sitemap.
      expect(sitemap().some((e) => e.url.includes("taghazout-to-agadir-airport"))).toBe(false);
    });
  });
});

describe("QA fixture build guard", () => {
  it("loads only on reserved test domains, never on a real domain", () => {
    expect(readConfig({ SITE_URL: "https://www.example.com", QA_FIXTURE_LAUNCH: "true" }).qaFixtureLaunch).toBe(true);
    expect(readConfig({ SITE_URL: "https://atlasbay.test", QA_FIXTURE_LAUNCH: "true" }).qaFixtureLaunch).toBe(true);
    expect(readConfig({ SITE_URL: "https://www.atlasbaytransfers.com", QA_FIXTURE_LAUNCH: "true" }).qaFixtureLaunch).toBe(false);
    expect(readConfig({ QA_FIXTURE_LAUNCH: "true" }).qaFixtureLaunch).toBe(false);
    expect(isReservedTestOrigin("https://example.com.evil.com")).toBe(false);
  });

  it("ships with no real offers, partners or approvals", () => {
    expect(OFFERS).toHaveLength(0);
    expect(VERIFIED_PARTNERS).toHaveLength(0);
    expect(LAUNCH_APPROVALS).toHaveLength(0);
  });
});

describe("Agadir hub pair (aga-agadir / agadir-aga)", () => {
  const hub = getRoute("aga-agadir")!;
  const back = getRoute("agadir-aga")!;
  const hubPage = getPage("route:aga-agadir")!;
  const backPage = getPage("route:agadir-aga")!;
  const verified = { ...partner, status: "verified" as const };

  it("unapproved: hidden from Google and from production navigation", () => {
    setup(verified, [offer("aga-agadir", "verified"), offer("agadir-aga", "verified")], [], () => {
      expect(isPageIndexable(hubPage, prod)).toBe(false);
      expect(isLinkable(hub, prod)).toBe(false);
      expect(isLinkable(back, prod)).toBe(false);
      stubProduction();
      expect(sitemap().some((e) => /agadir-airport-transfer\/|transfert-aeroport-agadir\/|hotel-agadir|agadir-hotel/.test(e.url))).toBe(false);
    });
  });

  it("approved: the hub is indexable and in the sitemap; the return page is linked and bookable but stays out of search", () => {
    setup(verified, [offer("aga-agadir", "verified"), offer("agadir-aga", "verified")], [approval("aga-agadir"), approval("agadir-aga")], () => {
      expect(isPageIndexable(hubPage, prod)).toBe(true);
      expect(isLinkable(back, prod)).toBe(true);
      expect(resolveBooking(back, prod).state).toBe("live");
      expect(isPageIndexable(backPage, prod)).toBe(false); // no search demand of its own (search-targets.ts)
      stubProduction();
      const urls = sitemap().map((e) => e.url);
      expect(urls.filter((u) => /\/en\/agadir-airport-transfer\/$|\/fr\/transfert-aeroport-agadir\/$/.test(u))).toHaveLength(2);
      expect(urls.some((u) => /agadir-hotel-to-airport|transfert-hotel-agadir/.test(u))).toBe(false);
    });
  });
});
