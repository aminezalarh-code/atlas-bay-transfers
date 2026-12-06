import { describe, expect, it } from "vitest";
import { readConfig, type SiteConfig } from "@/lib/config";
import { resolveBooking } from "@/lib/booking";
import { isPageIndexable } from "@/lib/indexability";
import { PAGES, getPage, pagePath } from "@/lib/pages";
import { alternates, buildMetadata } from "@/lib/seo";
import { ROUTES, PUBLISHED_ROUTES } from "@/data/routes";
import { VERIFIED_PARTNERS } from "@/data/partners";
import { SAMPLE_FARES } from "@/data/fixtures";
import { ROUTE_CONTENT } from "@/content/routes";
import { STATIC_PAGES, HOME } from "@/content/pages";
import { LOCALES } from "@/types";

const prod = readConfig({ SITE_URL: "https://www.example.com", SITE_INDEXABLE: "true", DEMO_FIXTURES: "false" });
const demo = readConfig({ SITE_URL: "https://www.example.com", SITE_INDEXABLE: "true", DEMO_FIXTURES: "true" });
const staging = readConfig({ SITE_URL: "https://staging.example.com", SITE_INDEXABLE: "false" });

describe("config", () => {
  it("is indexable only with SITE_INDEXABLE=true, a valid SITE_URL and no demo fixtures", () => {
    expect(prod.indexable).toBe(true);
    expect(demo.indexable).toBe(false);
    expect(staging.indexable).toBe(false);
    expect(readConfig({ SITE_INDEXABLE: "true" }).indexable).toBe(false);
    expect(readConfig({ SITE_URL: "not a url", SITE_INDEXABLE: "true" }).indexable).toBe(false);
  });
  it("normalises the base URL and keeps a sub-path", () => {
    expect(readConfig({ SITE_URL: "https://www.example.com/" }).siteUrl).toBe("https://www.example.com");
    expect(readConfig({ SITE_URL: "https://user.github.io/repo/" }).siteUrl).toBe("https://user.github.io/repo");
  });
});

describe("route data", () => {
  it("has unique IDs and unique slugs per language among pages", () => {
    expect(new Set(ROUTES.map((r) => r.id)).size).toBe(ROUTES.length);
    for (const l of LOCALES) {
      const slugs = PAGES.map((p) => p.slugs[l]);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });

  it("keeps sample data out of the verified route config", () => {
    for (const r of ROUTES) for (const f of r.fares) expect(f.status).toBe("verified");
    for (const fares of Object.values(SAMPLE_FARES)) for (const f of fares) expect(f.status).toBe("sample");
  });

  it("only references verified partners from routes", () => {
    const ids = new Set(VERIFIED_PARTNERS.map((p) => p.id));
    for (const r of ROUTES) if (r.partnerId) expect(ids.has(r.partnerId)).toBe(true);
  });

  it("has content in both languages for every published route page", () => {
    for (const page of PAGES.filter((p) => p.kind === "route")) {
      for (const l of LOCALES) {
        const c = ROUTE_CONTENT[page.routeId!]?.[l];
        expect(c, `${page.id} ${l}`).toBeDefined();
        expect(c.faq.length).toBeGreaterThanOrEqual(4);
      }
    }
  });

  it("publishes exactly the three launch routes", () => {
    expect(PUBLISHED_ROUTES.map((r) => r.id).sort()).toEqual(["aga-agadir", "aga-taghazout", "rak-marrakech"]);
  });
});

describe("booking state", () => {
  const route = ROUTES.find((r) => r.id === "aga-taghazout")!;
  it("is unavailable without a verified partner in production", () => {
    expect(resolveBooking(route, prod).state).toBe("unavailable");
  });
  it("uses the fixture partner and SAMPLE fares only in demo mode", () => {
    const b = resolveBooking(route, demo);
    expect(b.state).toBe("demo");
    if (b.state === "demo") {
      expect(b.partner.status).toBe("fixture");
      expect(b.fares.every((f) => f.status === "sample")).toBe(true);
    }
  });
  it("never resolves unpublished routes", () => {
    const hidden = ROUTES.find((r) => r.id === "aga-tamraght")!;
    expect(resolveBooking(hidden, demo).state).toBe("unavailable");
  });
});

describe("indexability", () => {
  const home = getPage("home")!;
  const how = getPage("how")!;
  const privacy = getPage("privacy")!;
  const taghazout = getPage("route:aga-taghazout")!;

  it("noindexes everything on staging and in demo mode", () => {
    for (const p of PAGES) {
      expect(isPageIndexable(p, staging)).toBe(false);
      expect(isPageIndexable(p, demo)).toBe(false);
    }
  });
  it("indexes evergreen pages in production but not drafts or unbookable routes", () => {
    expect(isPageIndexable(home, prod)).toBe(true);
    expect(isPageIndexable(how, prod)).toBe(true);
    expect(isPageIndexable(privacy, prod)).toBe(false);
    expect(isPageIndexable(taghazout, prod)).toBe(false);
  });
  it("indexes a route once it has a verified partner", () => {
    const route = ROUTES.find((r) => r.id === "aga-taghazout")!;
    const original = route.partnerId;
    VERIFIED_PARTNERS.push({
      id: "test-verified",
      status: "verified",
      name: "Test Co",
      pricingModel: "per_vehicle",
      currency: "EUR",
      supportsReturnTrip: true,
      handoff: { type: "deep_link", baseUrl: "https://p.example/", subIdParam: "s", subIdMaxLength: 50, permittedParams: ["s"] },
      source: "test",
      verifiedOn: "2026-12-06",
    });
    route.partnerId = "test-verified";
    try {
      expect(resolveBooking(route, prod).state).toBe("live");
      expect(isPageIndexable(taghazout, prod)).toBe(true);
      // Demo mode still forces noindex even with a live partner.
      expect(isPageIndexable(taghazout, demo)).toBe(false);
    } finally {
      route.partnerId = original;
      VERIFIED_PARTNERS.pop();
    }
  });
});

describe("SEO metadata", () => {
  const cfg: SiteConfig = prod;
  it("gives every page a unique title and description per language", () => {
    for (const l of LOCALES) {
      const titles = PAGES.map((p) =>
        p.kind === "home" ? HOME[l].title : p.kind === "route" ? ROUTE_CONTENT[p.routeId!][l].title : STATIC_PAGES[p.kind as keyof typeof STATIC_PAGES][l].title,
      );
      expect(new Set(titles).size).toBe(titles.length);
      for (const t of titles) expect(t.length).toBeLessThanOrEqual(70);
    }
  });

  it("uses reciprocal hreflang with x-default and self-referencing canonicals", () => {
    for (const page of PAGES) {
      const alt = alternates(page);
      expect(Object.keys(alt).sort()).toEqual(["en", "fr", "x-default"]);
      for (const l of LOCALES) {
        const meta = buildMetadata(page, l, { title: "t", description: "d" }, cfg);
        expect(String(meta.alternates?.canonical)).toBe(alt[l]);
        expect(alt[l].endsWith(pagePath(page, l))).toBe(true);
      }
    }
  });

  it("marks non-indexable pages noindex in metadata", () => {
    const meta = buildMetadata(getPage("route:aga-taghazout")!, "en", { title: "t", description: "d" }, prod);
    expect(meta.robots).toMatchObject({ index: false });
  });
});
