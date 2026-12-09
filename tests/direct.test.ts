import { describe, expect, it } from "vitest";
import { withoutContent } from "./helpers/without-content";
import { readConfig } from "@/lib/config";
import { resolveBooking, isDirect } from "@/lib/booking";
import { isLaunched, isLinkable } from "@/lib/launch";
import { isPageIndexable } from "@/lib/indexability";
import { resolveFaq } from "@/lib/faq";
import { getPage } from "@/lib/pages";
import { ROUTES, getRoute } from "@/data/routes";
import { COMPANY, SERVED_AIRPORTS, VEHICLE_TYPES, whatsappHref } from "@/data/company";
import { routeContent } from "@/content/template";
import { ROUTE_CONTENT } from "@/content/routes";
import { UI } from "@/content/ui";
import { HOME, STATIC_PAGES } from "@/content/pages";

/** AtlasTaxiTransfers operates the rides itself from bases near AGA, RAK, CMN, RBA, TNG and FEZ airports. */
const prod = readConfig({ SITE_URL: "https://www.example.com", SITE_INDEXABLE: "true" });

describe("direct booking with AtlasTaxiTransfers", () => {
  it("covers every route: AtlasTaxiTransfers has a base at all six airports", () => {
    expect([...SERVED_AIRPORTS].sort()).toEqual(["AGA", "CMN", "FEZ", "RAK", "RBA", "TNG"]);
    for (const r of ROUTES) {
      expect(isDirect(r), r.id).toBe(true);
    }
  });

  it("is bookable, launched and linked in production, Fès included", () => {
    const agadir = getRoute("aga-agadir")!;
    expect(resolveBooking(agadir, prod).state).toBe("direct");
    expect(isLaunched(agadir)).toBe(true);
    expect(isLinkable(agadir, prod)).toBe(true);
    const fes = getRoute("fez-fes")!;
    expect(resolveBooking(fes, prod).state).toBe("direct");
    expect(isLinkable(fes, prod)).toBe(true);
    expect(resolveBooking(getRoute("fez-ifrane")!, prod).state).toBe("direct");
  });

  it("indexes hand-written pages only; template pages stay bookable but out of search", () => {
    expect(isPageIndexable(getPage("route:aga-taghazout")!, prod)).toBe(true);
    const tpl = getRoute("cmn-agadir")!;
    expect(resolveBooking(tpl, prod).state).toBe("direct");
    expect(isPageIndexable(getPage("route:cmn-agadir")!, prod)).toBe(true);
    withoutContent("cmn-agadir", () => {
      expect(resolveBooking(tpl, prod).state).toBe("direct");
      expect(isPageIndexable(getPage("route:cmn-agadir")!, prod)).toBe(false);
    });
    // Casablanca hub: hand-written (indexable); its return page has no search demand of its own.
    expect(isPageIndexable(getPage("route:cmn-casablanca")!, prod)).toBe(true);
    expect(isPageIndexable(getPage("route:casablanca-cmn")!, prod)).toBe(false);
    expect(resolveBooking(getRoute("casablanca-cmn")!, prod).state).toBe("direct");
    // Marrakech riad/hotel → airport: hand-written, bookable, out of search by design.
    expect(Object.keys(ROUTE_CONTENT)).toContain("marrakech-rak");
    expect(isPageIndexable(getPage("route:marrakech-rak")!, prod)).toBe(false);
    expect(isLinkable(getRoute("marrakech-rak")!, prod)).toBe(true);
  });

  it("builds a WhatsApp link to the company number with the trip prefilled", () => {
    const r = getRoute("aga-taghazout")!;
    const href = whatsappHref(UI.fr.direct.message(r.from.fr, r.to.fr));
    const u = new URL(href);
    expect(u.origin + u.pathname).toBe("https://wa.me/212688844148");
    const text = u.searchParams.get("text")!;
    expect(text).toContain(r.from.fr);
    expect(text).toContain(r.to.fr);
    expect(text).toContain("Type de véhicule");
    expect(COMPANY.phoneE164).toBe("+212688844148");
  });

  it("puts the WhatsApp action on the price question only", () => {
    const r = getRoute("aga-agadir")!;
    const faq = resolveFaq(routeContent(r, "en").faq, { state: "direct" }, "en");
    expect(faq.filter((f) => f.action).length).toBe(1);
  });

  it("offers the three vehicle types with example models", () => {
    expect(VEHICLE_TYPES.map((v) => v.id)).toEqual(["sedan", "minivan", "van"]);
    for (const v of VEHICLE_TYPES) expect(v.examples.length).toBeGreaterThan(0);
  });
});

describe("operator copy (no referral claims left)", () => {
  const referral = /partner|partenaire|commission|referral|mise en relation/i;
  const price = /[€$]\s?\d|\d\s?(€|eur\b|mad\b|dh\b)/i;

  it("route pages (hand-written and template) speak as the operator and show no amount", () => {
    for (const r of ROUTES) {
      for (const lang of ["en", "fr"] as const) {
        const c = routeContent(r, lang);
        const text = JSON.stringify(c);
        expect(referral.test(text), `${r.id} ${lang}`).toBe(false);
        expect(price.test(text), `${r.id} ${lang} amount`).toBe(false);
      }
    }
  });

  it("French copy elides \"de\" before a vowel (d'Agadir, d'Essaouira)", () => {
    for (const r of ROUTES) {
      const text = JSON.stringify(routeContent(r, "fr"));
      expect(text.match(/\bde [AEIOUÉ][a-zé]/g), r.id).toBeNull();
    }
  });

  it("home and static pages speak as the operator", () => {
    for (const lang of ["en", "fr"] as const) {
      expect(referral.test(JSON.stringify(HOME[lang]))).toBe(false);
      for (const page of Object.values(STATIC_PAGES)) expect(referral.test(JSON.stringify(page[lang]))).toBe(false);
      expect(referral.test(UI[lang].footer.tagline)).toBe(false);
      expect(referral.test(JSON.stringify(UI[lang].direct.title + UI[lang].direct.note + UI[lang].direct.operated))).toBe(false);
    }
  });
});
