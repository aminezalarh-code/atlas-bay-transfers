import { describe, expect, it } from "vitest";
import { readConfig } from "@/lib/config";
import { resolveBooking } from "@/lib/booking";
import { resolveFaq } from "@/lib/faq";
import { isPageIndexable } from "@/lib/indexability";
import { getPage } from "@/lib/pages";
import { getRoute } from "@/data/routes";
import { isLinkable } from "@/lib/launch";
import { OFFERS } from "@/data/offers";
import { LAUNCH_APPROVALS, type LaunchApproval } from "@/data/launch";
import { VERIFIED_PARTNERS } from "@/data/partners";
import { ROUTE_CONTENT } from "@/content/routes";
import { routeContent } from "@/content/template";
import type { DirectionOffer, Partner } from "@/types";
import { withPartnerMode } from "./helpers/partner-mode";
import { withoutContent } from "./helpers/without-content";

// Partner-path tests: AtlasTaxiTransfers bases switched off (see tests/direct.test.ts for direct booking).
withPartnerMode();

const prod = readConfig({ SITE_URL: "https://www.example.com", SITE_INDEXABLE: "true" });
const demo = readConfig({ DEMO_FIXTURES: "true" });

const partner: Partner = {
  id: "verified-co",
  status: "verified",
  name: "Verified Co",
  termsUrl: "https://verified.example/terms",
  tracking: { subIdParam: "sub", subIdMaxLength: 64, permittedParams: ["sub"] },
  source: "test",
  verifiedOn: "2026-12-06",
};

const offer = (routeId: string, patch: Partial<DirectionOffer> = {}): DirectionOffer => ({
  routeId,
  partnerId: partner.id,
  status: "verified",
  bookingUrl: `https://verified.example/quote/${routeId}`,
  referral: { param: "aid", id: "ATLAS42" },
  priceMode: "fixed_from",
  pricingBasis: "per_vehicle",
  currency: "EUR",
  vehicles: [{ vehicle: { en: "Sedan", fr: "Berline" }, maxPassengers: 3, maxSuitcases: 3, fromPrice: 25 }],
  terms: {},
  verifiedOn: "2026-12-06",
  source: "test",
  ...patch,
});

/** Temporarily register partner + offers (data modules are plain arrays). */
/** Launch Lead sign-off with evidence for the five proofs (test double). */
const approve = (routeId: string): LaunchApproval => ({
  routeId,
  approvedOn: "2026-12-06",
  approvedBy: "test",
  evidence: { partnerCoversDirection: "t", fareOrQuoteWorks: "t", contentVerified: "t", attributionTested: "t", productionPreflight: "t" },
});

/** Verified offers are also launch-approved unless approved=false. */
function withOffers(offers: DirectionOffer[], fn: () => void, approved = true) {
  VERIFIED_PARTNERS.push(partner);
  OFFERS.push(...offers);
  if (approved) LAUNCH_APPROVALS.push(...offers.filter((o) => o.status === "verified").map((o) => approve(o.routeId)));
  try {
    fn();
  } finally {
    OFFERS.splice(0, OFFERS.length);
    VERIFIED_PARTNERS.pop();
    LAUNCH_APPROVALS.splice(0, LAUNCH_APPROVALS.length);
  }
}

const costAnswer = (routeId: string, locale: "en" | "fr", cfg = prod) => {
  const r = getRoute(routeId)!;
  return resolveFaq(routeContent(r, locale).faq, resolveBooking(r, cfg), locale).find((_, i) => routeContent(r, locale).faq[i].topic === "cost")!;
};

describe("per-direction offers", () => {
  it("stores and resolves each direction separately", () => {
    withOffers([offer("aga-taghazout", { currency: "MAD", vehicles: [{ vehicle: { en: "Van", fr: "Van" }, maxPassengers: 7, maxSuitcases: 7, fromPrice: 300 }] })], () => {
      const out = resolveBooking(getRoute("aga-taghazout")!, prod);
      const back = resolveBooking(getRoute("taghazout-aga")!, prod);
      expect(out.state).toBe("live");
      expect(out.state === "live" && out.offer.currency).toBe("MAD");
      expect(back.state).toBe("unavailable");
    });
  });

  it("keeps unverified offers hidden and their pages out of the index", () => {
    withOffers([offer("cmn-casablanca", { status: "unverified" })], () => {
      expect(resolveBooking(getRoute("cmn-casablanca")!, prod).state).toBe("unavailable");
      expect(isPageIndexable(getPage("route:cmn-casablanca")!, prod)).toBe(false);
    });
  });

  it("makes a verified direction indexable (and only that direction)", () => {
    withOffers([offer("rak-essaouira")], () => {
      expect(isPageIndexable(getPage("route:rak-essaouira")!, prod)).toBe(true);
      expect(isPageIndexable(getPage("route:essaouira-rak")!, prod)).toBe(false);
      expect(isPageIndexable(getPage("route:rak-essaouira")!, demo)).toBe(false);
    });
  });

  it("keeps a launched page on the generic template out of search until its own copy is written", () => {
    withOffers([offer("rak-imsouane")], () =>
      withoutContent("rak-imsouane", () => {
        expect(isLinkable(getRoute("rak-imsouane")!, prod)).toBe(true);
        expect(isPageIndexable(getPage("route:rak-imsouane")!, prod)).toBe(false);
      }),
    );
  });
});

describe("fare answer", () => {
  it("gives the confirmed starting fare per vehicle with capacity and conditions", () => {
    withOffers([offer("aga-agadir")], () => {
      const en = costAnswer("aga-agadir", "en");
      expect(en.a).toContain("from €25 per vehicle");
      expect(en.a).toContain("up to 3 passengers");
      expect(en.action).toBe(true);
      expect(costAnswer("aga-agadir", "fr").a).toContain("par véhicule");
    });
  });

  it("puts the route-specific live-quote link in the answer when the partner quotes live", () => {
    withOffers([offer("rak-marrakech", { priceMode: "live_quote", vehicles: [{ vehicle: { en: "Sedan", fr: "Berline" }, maxPassengers: 3, maxSuitcases: 3 }] })], () => {
      const b = resolveBooking(getRoute("rak-marrakech")!, prod);
      expect(b.state === "live" && b.offer.bookingUrl).toBe("https://verified.example/quote/rak-marrakech");
      const fr = costAnswer("rak-marrakech", "fr");
      expect(fr.a).toContain("Verified Co calcule le prix en direct");
      expect(fr.action).toBe(true);
    });
  });

  it("falls back to honest copy with no link when the direction is not bookable", () => {
    const en = costAnswer("aga-agadir", "en");
    expect(en.action).toBe(false);
    expect(en.a).toContain("we confirm a fixed price before the ride");
  });

  it("labels demo fares as samples and gives every demo route a route-specific link", () => {
    expect(costAnswer("aga-agadir", "en", demo).a).toMatch(/^SAMPLE prices/);
    const b = resolveBooking(getRoute("chefchaouen-tng")!, demo);
    expect(b.state === "demo" && b.offer.priceMode).toBe("live_quote");
    expect(b.state === "demo" && b.offer.bookingUrl).toContain("route=chefchaouen-tng");
  });
});

describe("operator terms", () => {
  it("answers the meeting point from the verified terms of that direction, citing the operator", () => {
    withOffers(
      [offer("rak-marrakech", { terms: { meetingPoint: { en: "Public arrivals hall, driver holds a name sign.", fr: "Hall public des arrivées, pancarte à votre nom." } } })],
      () => {
        const r = getRoute("rak-marrakech")!;
        const faq = resolveFaq(routeContent(r, "en").faq, resolveBooking(r, prod), "en");
        const meeting = faq.find((f) => f.q.startsWith("Where is the meeting point"))!;
        expect(meeting.a).toContain("driver holds a name sign");
        expect(meeting.a).toContain("operator's booking terms");
      },
    );
  });

  it("answers Taghazout coverage and surfboard questions from the operator terms of that direction", () => {
    withOffers(
      [
        offer("aga-taghazout", {
          terms: {
            coverage: { en: "Taghazout village, Taghazout Bay and Tamraght at one fare.", fr: "Village de Taghazout, Taghazout Bay et Tamraght au même tarif." },
            surfboards: { en: "Up to 2 boards free in a minivan.", fr: "Jusqu'à 2 planches gratuites en minivan." },
          },
        }),
      ],
      () => {
        const r = getRoute("aga-taghazout")!;
        const fr = resolveFaq(routeContent(r, "fr").faq, resolveBooking(r, prod), "fr");
        expect(fr.find((f) => f.q.startsWith("Quels hôtels"))!.a).toContain("au même tarif. (Selon les conditions");
        expect(fr.find((f) => f.q.startsWith("Puis-je emporter"))!.a).toContain("2 planches gratuites");
        // The return direction has no terms: honest fallback, no promise.
        const back = getRoute("taghazout-aga")!;
        const en = resolveFaq(routeContent(back, "en").faq, resolveBooking(back, prod), "en");
        expect(en.find((f) => f.q.startsWith("Can the driver collect me"))!.a).toContain("we confirm the pickup point and the price");
      },
    );
  });

  it("never promises operator behaviour in editorial or template copy", () => {
    const promise = /name sign|sign (with|showing) your name|pancarte|waits? (for you )?in the (public )?arrivals|vous attend dans le hall/i;
    const ids = new Set([...Object.keys(ROUTE_CONTENT), "cmn-casablanca", "casablanca-cmn", "tng-chefchaouen", "fes-fez", "cmn-agadir", "agadir-rba", "rak-imsouane"]);
    for (const id of ids) {
      for (const locale of ["en", "fr"] as const) {
        const c = routeContent(getRoute(id)!, locale);
        const text = [c.answer, ...c.sections.flatMap((s) => [...s.paragraphs, ...(s.list ?? [])]), ...c.faq.map((f) => f.a)].join(" ");
        expect(text, `${id} ${locale}`).not.toMatch(promise);
      }
    }
  });
});
