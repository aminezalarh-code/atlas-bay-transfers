import { describe, expect, it } from "vitest";
import { readConfig } from "@/lib/config";
import { resolveBooking } from "@/lib/booking";
import { resolveFaq } from "@/lib/faq";
import { ROUTES } from "@/data/routes";
import { VERIFIED_PARTNERS } from "@/data/partners";
import { ROUTE_CONTENT } from "@/content/routes";
import type { Partner, Route } from "@/types";

const prod = readConfig({ SITE_URL: "https://www.example.com", SITE_INDEXABLE: "true" });
const demo = readConfig({ DEMO_FIXTURES: "true" });

const partner: Partner = {
  id: "verified-co",
  status: "verified",
  name: "Verified Co",
  pricingModel: "per_vehicle",
  currency: "EUR",
  supportsReturnTrip: true,
  termsUrl: "https://verified.example/terms",
  handoff: { type: "deep_link", baseUrl: "https://verified.example/book?aid=1", subIdParam: "sub", subIdMaxLength: 64, permittedParams: ["sub"] },
  source: "test",
  verifiedOn: "2026-12-06",
};

function withPartner(route: Route, patch: Partial<Route>, fn: (r: Route) => void) {
  const backup = { ...route };
  VERIFIED_PARTNERS.push(partner);
  Object.assign(route, { partnerId: partner.id, ...patch });
  try {
    fn(route);
  } finally {
    Object.assign(route, backup);
    VERIFIED_PARTNERS.pop();
  }
}

const costQ = (r: Route, locale: "en" | "fr", b = resolveBooking(r, prod)) =>
  resolveFaq(ROUTE_CONTENT[r.id][locale].faq, r, b, locale).find((_, i) => ROUTE_CONTENT[r.id][locale].faq[i].topic === "cost")!;

describe("offer mode", () => {
  const agadir = ROUTES.find((r) => r.id === "aga-agadir")!;

  it("gives a concrete per-vehicle starting fare with conditions when a fare is verified", () => {
    withPartner(
      agadir,
      { fares: [{ vehicle: { en: "Sedan", fr: "Berline" }, maxPassengers: 3, maxSuitcases: 3, fromPrice: 25, status: "verified" }] },
      (r) => {
        const b = resolveBooking(r, prod);
        expect(b.state === "live" && b.offer).toBe("fixed_from");
        const en = costQ(r, "en");
        expect(en.a).toContain("from €25 per vehicle");
        expect(en.a).toContain("up to 3 passengers");
        expect(en.action).toBe(true);
        expect(costQ(r, "fr").a).toContain("par véhicule");
      },
    );
  });

  it("puts the live-quote link in the answer when the partner only quotes live", () => {
    withPartner(agadir, { fares: [] }, (r) => {
      const b = resolveBooking(r, prod);
      expect(b.state === "live" && b.offer).toBe("live_quote");
      const en = costQ(r, "en");
      expect(en.a).toContain("quoted live by Verified Co");
      expect(en.action).toBe(true);
    });
  });

  it("falls back to honest copy with no link when the route is not bookable", () => {
    const en = costQ(agadir, "en");
    expect(en.action).toBe(false);
    expect(en.a).toContain("No partner fare is confirmed");
  });

  it("labels demo fares as samples in the FAQ", () => {
    const b = resolveBooking(agadir, demo);
    expect(costQ(agadir, "en", b).a).toMatch(/^SAMPLE prices/);
  });

  it("demonstrates live-quote mode on the Marrakech demo", () => {
    const rak = ROUTES.find((r) => r.id === "rak-marrakech")!;
    const b = resolveBooking(rak, demo);
    expect(b.state === "demo" && b.offer).toBe("live_quote");
  });
});

describe("operator terms", () => {
  const rak = ROUTES.find((r) => r.id === "rak-marrakech")!;

  it("answers meeting point and delay from verified terms, citing the operator", () => {
    withPartner(
      rak,
      {
        terms: {
          meetingPoint: { en: "Public arrivals hall, driver holds a name sign.", fr: "Hall public des arrivées, pancarte à votre nom." },
          waitingTime: { en: "60 minutes after landing", fr: "60 minutes après l'atterrissage" },
        },
      },
      (r) => {
        const faq = resolveFaq(ROUTE_CONTENT[r.id].en.faq, r, resolveBooking(r, prod), "en");
        const meeting = faq.find((f) => f.q.startsWith("Where is the meeting point"))!;
        expect(meeting.a).toContain("driver holds a name sign");
        expect(meeting.a).toContain("operator's booking terms");
      },
    );
  });

  it("never promises operator behaviour in the editorial copy", () => {
    const promise = /name sign|sign (with|showing) your name|pancarte|waits? (for you )?in the (public )?arrivals hall|vous attend dans le hall/i;
    for (const [id, content] of Object.entries(ROUTE_CONTENT)) {
      for (const locale of ["en", "fr"] as const) {
        const c = content[locale];
        const text = [c.answer, ...c.sections.flatMap((s) => [...s.paragraphs, ...(s.list ?? [])]), ...c.faq.map((f) => f.a)].join(" ");
        expect(text, `${id} ${locale}`).not.toMatch(promise);
      }
    }
  });
});
