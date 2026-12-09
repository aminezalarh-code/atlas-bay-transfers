import { describe, expect, it } from "vitest";
import { readConfig } from "@/lib/config";
import { resolveBooking } from "@/lib/booking";
import { isPageIndexable } from "@/lib/indexability";
import { getPage, routePath } from "@/lib/pages";
import { buildMetadata } from "@/lib/seo";
import { tripOptions } from "@/lib/trips";
import { getRoute } from "@/data/routes";
import { OFFERS } from "@/data/offers";
import { LAUNCH_APPROVALS, type LaunchApproval } from "@/data/launch";
import { VERIFIED_PARTNERS } from "@/data/partners";
import { sampleOffer } from "@/data/fixtures";
import { NOT_SEARCH_TARGETS } from "@/data/search-targets";
import { routeContent } from "@/content/template";
import type { DirectionOffer, Partner } from "@/types";
import { SLUG_PARTNER, slugOffer } from "./fixtures/slug-partner";
import { withPartnerMode } from "./helpers/partner-mode";

// Partner-path tests: AtlasTaxiTransfers bases switched off (see tests/direct.test.ts for direct booking).
withPartnerMode();

const prod = readConfig({ SITE_URL: "https://www.example.com", SITE_INDEXABLE: "true", DEMO_FIXTURES: "false" });
const demo = readConfig({ DEMO_FIXTURES: "true" });
const staging = readConfig({ SITE_URL: "https://staging.example.com", SITE_INDEXABLE: "false" });

/** Temporarily register a partner + offers (data modules are plain arrays). */
/** Launch Lead sign-off with evidence for the five proofs (test double). */
const approve = (routeId: string): LaunchApproval => ({
  routeId,
  approvedOn: "2026-12-06",
  approvedBy: "test",
  evidence: { partnerCoversDirection: "t", fareOrQuoteWorks: "t", contentVerified: "t", attributionTested: "t", productionPreflight: "t" },
});

/** Verified offers are also launch-approved unless approved=false. */
function withOffers(partner: Partner, offers: DirectionOffer[], fn: () => void, approved = true) {
  VERIFIED_PARTNERS.push(partner);
  OFFERS.push(...offers);
  if (approved) LAUNCH_APPROVALS.push(...offers.filter((o) => o.status === "verified").map((o) => approve(o.routeId)));
  try {
    fn();
  } finally {
    OFFERS.splice(0, OFFERS.length);
    VERIFIED_PARTNERS.splice(VERIFIED_PARTNERS.indexOf(partner), 1);
    LAUNCH_APPROVALS.splice(0, LAUNCH_APPROVALS.length);
  }
}

describe("Ifrane from Fes airport (draft only)", () => {
  it("creates both directions with the agreed URLs", () => {
    expect(getRoute("fez-ifrane")?.slugs).toEqual({ en: "fes-airport-to-ifrane", fr: "transfert-aeroport-fes-ifrane" });
    expect(getRoute("ifrane-fez")?.slugs).toEqual({ en: "ifrane-to-fes-airport", fr: "transfert-ifrane-aeroport-fes" });
    expect(getRoute("fez-ifrane")?.reverseId).toBe("ifrane-fez");
  });

  it("uses plain town copy (no medina or surf guidance) in both languages", () => {
    for (const locale of ["en", "fr"] as const) {
      const c = routeContent(getRoute("fez-ifrane")!, locale);
      const text = c.sections.map((s) => s.heading).join(" ");
      expect(text, locale).not.toMatch(/medina|riad|surf/i);
      expect(c.title.length).toBeLessThanOrEqual(70);
    }
  });

  it("stays unavailable and noindex everywhere, even in demo mode", () => {
    for (const id of ["fez-ifrane", "ifrane-fez"]) {
      expect(resolveBooking(getRoute(id)!, demo).state, id).toBe("unavailable");
      expect(resolveBooking(getRoute(id)!, prod).state, id).toBe("unavailable");
      expect(isPageIndexable(getPage(`route:${id}`)!, prod), id).toBe(false);
    }
  });

  it("opens only when a verified partner covers BOTH directions", () => {
    const one = slugOffer({ routeId: "fez-ifrane" });
    withOffers(SLUG_PARTNER, [one], () => {
      expect(resolveBooking(getRoute("fez-ifrane")!, prod).state).toBe("unavailable");
    });
    withOffers(SLUG_PARTNER, [one, slugOffer({ routeId: "ifrane-fez" })], () => {
      expect(resolveBooking(getRoute("fez-ifrane")!, prod).state).toBe("live");
      expect(resolveBooking(getRoute("ifrane-fez")!, prod).state).toBe("live");
    });
  });
});

describe("production trip selector", () => {
  it("lists nothing and links nothing while no offer is verified", () => {
    expect(tripOptions("en", prod)).toEqual([]);
    expect(tripOptions("fr", prod)).toEqual([]);
  });

  it("keeps the full network in demo and staging", () => {
    for (const cfg of [demo, staging]) {
      const fez = tripOptions("en", cfg).find((o) => o.airport === "FEZ")!;
      expect(fez.hubHref).toBe("/en/fes-airport-transfer/");
      expect(fez.destinations.find((d) => d.id === "ifrane")?.href).toEqual({
        from_airport: "/en/fes-airport-to-ifrane/",
        to_airport: "/en/ifrane-to-fes-airport/",
      });
      expect(tripOptions("en", cfg)).toHaveLength(6);
    }
  });

  it("offers only the directions a verified partner fulfils (no RAK/CMN → Imsouane without one)", () => {
    withOffers(SLUG_PARTNER, [slugOffer({ routeId: "aga-imsouane" })], () => {
      const opts = tripOptions("en", prod);
      expect(opts.map((o) => o.airport)).toEqual(["AGA"]);
      const aga = opts[0];
      expect(aga.hubHref).toBeNull();
      expect(aga.destinations).toEqual([
        { id: "imsouane", label: "Imsouane", href: { from_airport: "/en/agadir-airport-to-imsouane/", to_airport: null } },
      ]);
    });
  });

  it("opens the page AND the offer of the selected direction", () => {
    withOffers(SLUG_PARTNER, [slugOffer({ routeId: "aga-taghazout" }), slugOffer({ routeId: "taghazout-aga", bookingUrl: "https://slug-partner.example/en/transfer/taghazout-tamraght/agadir-airport-aga/" })], () => {
      const dest = tripOptions("fr", prod)[0].destinations.find((d) => d.id === "taghazout")!;
      for (const dir of ["from_airport", "to_airport"] as const) {
        const route = [getRoute("aga-taghazout")!, getRoute("taghazout-aga")!].find((r) => r.direction === dir)!;
        expect(dest.href[dir]).toBe(routePath(route, "fr"));
        const b = resolveBooking(route, prod);
        expect(b.state === "live" && b.offer.routeId).toBe(route.id);
      }
    });
  });
});

describe("live-quote partner deep link (QA fixture)", () => {
  it("makes the direction live with the route page link and a live quote (no fare shown)", () => {
    withOffers(SLUG_PARTNER, [slugOffer()], () => {
      const b = resolveBooking(getRoute("aga-taghazout")!, prod);
      expect(b.state).toBe("live");
      if (b.state !== "live") return;
      expect(b.offer.priceMode).toBe("live_quote");
      expect(b.offer.vehicles.every((v) => v.fromPrice === undefined)).toBe(true);
      expect(new URL(b.offer.bookingUrl).pathname).toContain("/taghazout-tamraght/");
      expect(isPageIndexable(getPage("route:aga-taghazout")!, prod)).toBe(true);
      expect(isPageIndexable(getPage("route:taghazout-aga")!, prod)).toBe(false);
    });
  });
});

describe("hub return pages (searchTarget:false)", () => {
  it("keep a self canonical and stay noindex even when live, until their own content is verified", () => {
    expect(Object.keys(NOT_SEARCH_TARGETS).sort()).toEqual(["agadir-aga", "casablanca-cmn", "fes-fez", "marrakech-rak", "rabat-rba", "tangier-tng"]);
    withOffers(SLUG_PARTNER, [slugOffer({ routeId: "agadir-aga" }), slugOffer({ routeId: "aga-agadir" })], () => {
      expect(resolveBooking(getRoute("agadir-aga")!, prod).state).toBe("live");
      expect(isPageIndexable(getPage("route:agadir-aga")!, prod)).toBe(false);
      expect(isPageIndexable(getPage("route:aga-agadir")!, prod)).toBe(true);
      const meta = buildMetadata(getPage("route:agadir-aga")!, "en", { title: "t", description: "d" }, prod);
      expect(String(meta.alternates?.canonical).endsWith("/en/agadir-hotel-to-airport-transfer/")).toBe(true);
      expect(String(meta.alternates?.canonical)).not.toContain("/en/agadir-airport-transfer/");
      expect(meta.robots).toEqual({ index: false, follow: true });
      // Still bookable and offered in the selector.
      const agadir = tripOptions("en", prod)[0].destinations.find((d) => d.id === "agadir")!;
      expect(agadir.href.to_airport).toBe("/en/agadir-hotel-to-airport-transfer/");
    });
  });
});

describe("demo fixtures", () => {
  it("use obviously fake sample fares", () => {
    for (const id of ["aga-taghazout", "aga-agadir"]) {
      const o = sampleOffer(getRoute(id)!);
      expect(o.status).toBe("sample");
      for (const v of o.vehicles) expect(v.fromPrice, id).toBe(9999);
    }
  });
});
