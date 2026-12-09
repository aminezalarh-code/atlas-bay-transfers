import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { readConfig } from "@/lib/config";
import { isPageIndexable } from "@/lib/indexability";
import { PAGES, getPage, pagePath } from "@/lib/pages";
import { ROUTE_CONTENT } from "@/content/routes";
import { TOWN_CONTENT } from "@/content/town-routes";
import { TOWN_ROUTES } from "@/data/town-routes";
import { isSearchTarget } from "@/data/search-targets";
import { alternates, buildMetadata, fitTitle } from "@/lib/seo";
import { ROUTES, getRoute } from "@/data/routes";
import { AIRPORTS } from "@/data/airports";
import { routeContent } from "@/content/template";
import { STATIC_PAGES, HOME } from "@/content/pages";
import { airportFlightsContent } from "@/content/airport-flights";
import { getFlightAirport, FLIGHT_AIRPORTS } from "@/data/morocco-airports";
import { LOCALES } from "@/types";
import { destinationContent, DESTINATIONS_HUB } from "@/content/destinations";
import { MOROCCO_DESTINATIONS, getMoroccoDestination } from "@/data/destinations";
import { DESTINATION_PHOTOS } from "@/data/destination-photos";
import { ATTRACTIONS, getAttraction } from "@/data/attractions";
import { ATTRACTION_COPY } from "@/content/attraction-copy";
import { attractionExtras } from "@/content/attractions";
import { ATTRACTION_PHOTOS } from "@/data/attraction-photos";
import { ATTRACTION_VIDEOS } from "@/data/attraction-videos";

/** No prices, currencies, partner wording, Uber, distances or driving times on the tourist pages. */
const FORBIDDEN = /€|\bMAD\b|\bEUR\b|dirham|uber|commission|partner|partenaire|\d+\s?(km|h|min|heures?|hours?|minutes?)\b/i;
import { existsSync } from "node:fs";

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

describe("routes and URLs", () => {
  it("keeps the launch URLs exactly", () => {
    const expected: Record<string, [string, string]> = {
      "aga-agadir": ["agadir-airport-transfer", "transfert-aeroport-agadir"],
      "aga-taghazout": ["agadir-airport-to-taghazout", "transfert-aeroport-agadir-taghazout"],
      "rak-marrakech": ["marrakech-airport-transfer", "transfert-aeroport-marrakech"],
    };
    for (const [id, [en, fr]] of Object.entries(expected)) {
      expect(getRoute(id)?.slugs).toEqual({ en, fr });
    }
  });

  it("has a hub for each of the six airports", () => {
    expect(AIRPORTS.map((a) => a.code).sort()).toEqual(["AGA", "CMN", "FEZ", "RAK", "RBA", "TNG"]);
    for (const a of AIRPORTS) expect(ROUTES.filter((r) => r.airport === a.code && r.isHub)).toHaveLength(1);
    expect(getRoute("cmn-casablanca")?.slugs).toEqual({ en: "casablanca-airport-transfer", fr: "transfert-aeroport-casablanca" });
    expect(getRoute("tng-tangier")?.slugs).toEqual({ en: "tangier-airport-transfer", fr: "transfert-aeroport-tanger" });
  });

  it("links every airport to every other big city, both ways", () => {
    for (const a of AIRPORTS) {
      for (const city of AIRPORTS.filter((c) => c.code !== a.code)) {
        const cityId = ROUTES.find((r) => r.airport === city.code && r.isHub)!.destinationId;
        const out = ROUTES.find((r) => r.airport === a.code && r.destinationId === cityId && r.direction === "from_airport");
        expect(out, `${a.code} → ${cityId}`).toBeDefined();
        expect(getRoute(out!.reverseId)).toBeDefined();
      }
    }
    expect(getRoute("cmn-agadir")?.slugs).toEqual({ en: "casablanca-airport-to-agadir", fr: "transfert-aeroport-casablanca-agadir" });
    expect(getRoute("agadir-rba")?.slugs).toEqual({ en: "agadir-to-rabat-airport", fr: "transfert-agadir-aeroport-rabat" });
  });

  it("treats Taghazout and Tamraght as one place and serves Imsouane from AGA, RAK and CMN", () => {
    expect(ROUTES.some((r) => r.destinationId === "tamraght")).toBe(false);
    expect(getRoute("aga-taghazout")?.shortName.en).toBe("Taghazout & Tamraght");
    for (const code of ["aga", "rak", "cmn"]) {
      expect(getRoute(`${code}-imsouane`), code).toBeDefined();
      expect(getRoute(`imsouane-${code}`), code).toBeDefined();
    }
  });

  it("covers the routes found in keyword research", () => {
    const expected: Record<string, [string, string]> = {
      "aga-essaouira": ["agadir-airport-to-essaouira", "transfert-aeroport-agadir-essaouira"],
      "essaouira-aga": ["essaouira-to-agadir-airport", "transfert-essaouira-aeroport-agadir"],
      "rak-taghazout": ["marrakech-airport-to-taghazout", "transfert-aeroport-marrakech-taghazout"],
      "taghazout-rak": ["taghazout-to-marrakech-airport", "transfert-taghazout-aeroport-marrakech"],
      "fez-chefchaouen": ["fes-airport-to-chefchaouen", "transfert-aeroport-fes-chefchaouen"],
      "chefchaouen-fez": ["chefchaouen-to-fes-airport", "transfert-chefchaouen-aeroport-fes"],
    };
    for (const [id, [en, fr]] of Object.entries(expected)) expect(getRoute(id)?.slugs, id).toEqual({ en, fr });
  });

  it("gives every route a reverse route in the opposite direction", () => {
    for (const r of ROUTES) {
      const rev = getRoute(r.reverseId);
      expect(rev, r.id).toBeDefined();
      expect(rev!.reverseId).toBe(r.id);
      expect(rev!.direction).not.toBe(r.direction);
      expect(rev!.airport).toBe(r.airport);
    }
  });

  it("has unique IDs and unique slugs per language", () => {
    expect(new Set(ROUTES.map((r) => r.id)).size).toBe(ROUTES.length);
    for (const l of LOCALES) {
      const slugs = PAGES.map((p) => p.slugs[l]);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });

  it("has complete content in both languages for every route", () => {
    for (const r of ROUTES) {
      for (const l of LOCALES) {
        const c = routeContent(r, l);
        expect(c.faq.length, `${r.id} ${l}`).toBeGreaterThanOrEqual(4);
        expect(c.faq.some((f) => f.topic === "cost"), `${r.id} ${l}`).toBe(true);
        expect(c.answer.length).toBeGreaterThan(150);
      }
    }
  });
});

describe("indexability", () => {
  const home = getPage("home")!;
  const how = getPage("how")!;
  const privacy = getPage("privacy")!;

  it("noindexes everything on staging and in demo mode", () => {
    for (const p of PAGES) {
      expect(isPageIndexable(p, staging)).toBe(false);
      expect(isPageIndexable(p, demo)).toBe(false);
    }
  });
  it("indexes evergreen pages, and only hand-written route pages AtlasTaxiTransfers runs, in production", () => {
    expect(isPageIndexable(home, prod)).toBe(true);
    expect(isPageIndexable(how, prod)).toBe(true);
    expect(isPageIndexable(privacy, prod)).toBe(false);
    // Town-to-town private driver page (2026-12-09): evergreen, indexable.
    expect(isPageIndexable(getPage("driver")!, prod)).toBe(true);
    const indexed = PAGES.filter((x) => x.kind === "route" && isPageIndexable(x, prod)).map((x) => x.routeId).sort();
    // Every hand-written route page that is a search target, and nothing else.
    const expected = Object.keys(ROUTE_CONTENT).filter((id) => isSearchTarget(id)).sort();
    expect(indexed).toEqual(expected);
    expect(indexed.length).toBe(120);
    for (const id of ["cmn-rabat", "rak-agadir", "tng-chefchaouen", "aga-essaouira", "aga-tangier", "fes-tng"]) expect(indexed).toContain(id);
    // Every route has hand-written copy (2026-12-09).
    expect(ROUTES.every((r) => r.id in ROUTE_CONTENT)).toBe(true);
    // Not indexed: return pages without demand of their own (NOT_SEARCH_TARGETS). Fès (base since 2026-12-09) is indexed.
    expect(isPageIndexable(getPage("route:agadir-aga")!, prod)).toBe(false);
    expect(isPageIndexable(getPage("route:fez-fes")!, prod)).toBe(true);
    expect(isPageIndexable(getPage("route:fes-fez")!, prod)).toBe(false);
  });
});

describe("SEO metadata", () => {
  it("gives every page a unique title (≤ 70 chars) and description per language", () => {
    for (const l of LOCALES) {
      const texts = PAGES.map((p) =>
        p.kind === "home"
          ? HOME[l]
          : p.kind === "route"
            ? routeContent(getRoute(p.routeId)!, l)
            : p.kind === "town"
              ? TOWN_CONTENT[p.townId!][l]
              : p.kind === "airport-flights"
                ? airportFlightsContent(getFlightAirport(p.flightCode!)!, l)
                : p.kind === "destination"
                  ? destinationContent(getMoroccoDestination(p.destinationId)!, l)
                  : p.kind === "attraction"
                    ? ATTRACTION_COPY[p.attractionId!][l]
                    : p.kind === "destinations"
                    ? DESTINATIONS_HUB[l]
                    : STATIC_PAGES[p.kind as keyof typeof STATIC_PAGES][l],
      );
      const titles = texts.map((t) => fitTitle(t.title));
      expect(new Set(titles).size).toBe(titles.length);
      expect(new Set(texts.map((t) => t.description)).size).toBe(texts.length);
      for (const t of titles) expect(t.length, t).toBeLessThanOrEqual(70);
    }
  });

  it("uses reciprocal hreflang with x-default and self-referencing canonicals", () => {
    for (const page of PAGES) {
      const alt = alternates(page);
      expect(Object.keys(alt).sort()).toEqual(["en", "fr", "x-default"]);
      for (const l of LOCALES) {
        const meta = buildMetadata(page, l, { title: "t", description: "d" }, prod);
        expect(String(meta.alternates?.canonical)).toBe(alt[l]);
        expect(alt[l].endsWith(pagePath(page, l))).toBe(true);
      }
    }
  });
});

describe("internal data stays internal", () => {
  it("keeps competitor prices out of the repo and out of site code", () => {
    expect(readFileSync(".gitignore", "utf8")).toMatch(/^\/internal\/$/m);
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const f of readdirSync(dir)) {
        const p = join(dir, f);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.(tsx?|mjs)$/.test(f)) files.push(p);
      }
    };
    ["src"].forEach(walk);
    for (const f of files) expect(readFileSync(f, "utf8"), f).not.toMatch(/from ["'][^"']*(internal\/|data\/benchmarks)|readFileSync\([^)]*internal\//);
  });
});

describe("town-to-town pages", () => {
  it("every town pair has hand-written EN/FR copy with a cost FAQ, a unique slug and is indexable in production", () => {
    for (const t of TOWN_ROUTES) {
      for (const l of ["en", "fr"] as const) {
        const c = TOWN_CONTENT[t.id]?.[l];
        expect(c, `${t.id} ${l}`).toBeDefined();
        expect(fitTitle(c!.title).length, `${t.id} ${l} title`).toBeLessThanOrEqual(70);
        expect(c!.faq.some((f) => f.topic === "cost"), `${t.id} ${l} cost FAQ`).toBe(true);
        expect(c!.faq.some((f) => f.topic === "return"), `${t.id} ${l} return FAQ`).toBe(true);
      }
      expect(isPageIndexable(getPage(`town:${t.id}`)!, prod)).toBe(true);
    }
    for (const l of ["en", "fr"] as const) {
      const slugs = PAGES.map((p) => p.slugs[l]).filter(Boolean);
      expect(new Set(slugs).size, l).toBe(slugs.length);
    }
  });
});

describe("airport flights pages", () => {
  it("has one page per airport with keyword titles and no unconfirmed claims", () => {
    for (const a of FLIGHT_AIRPORTS) {
      for (const l of LOCALES) {
        const c = airportFlightsContent(a, l);
        expect(c.title).toContain(a.code);
        expect(l === "en" ? /arrivals & departures/i.test(c.title) : /départs et arrivées/.test(c.title)).toBe(true);
        expect(c.description.length).toBeGreaterThanOrEqual(110);
        expect(c.description.length).toBeLessThanOrEqual(175);
        expect(/€|\bMAD\b|\bEUR\b|dirham|\buber\b/i.test(JSON.stringify(c))).toBe(false);
      }
    }
  });
});

describe("places to visit pages", () => {
  it("has every destination with a credited photo, valid links and no unconfirmed claims", () => {
    expect(MOROCCO_DESTINATIONS.length).toBe(22);
    for (const d of MOROCCO_DESTINATIONS) {
      expect(DESTINATION_PHOTOS[d.id], d.id).toBeDefined();
      expect(existsSync(`public/media/destinations/${d.id}.jpg`), d.id).toBe(true);
      expect(existsSync(`public/media/destinations/${d.id}-card.jpg`), d.id).toBe(true);
      expect(d.places.length).toBeGreaterThanOrEqual(4);
      for (const id of d.townIds) expect(getPage(`town:${id}`), id).toBeDefined();
      for (const id of d.routeDestIds) expect(ROUTES.some((r) => r.destinationId === id), id).toBe(true);
      for (const l of LOCALES) {
        const c = destinationContent(d, l);
        expect(c.description.length, c.description).toBeGreaterThanOrEqual(110);
        expect(c.description.length, c.description).toBeLessThanOrEqual(175);
        // No prices, currencies, partner wording, distances or driving times.
        expect(FORBIDDEN.test(JSON.stringify(c) + JSON.stringify(d)), d.id).toBe(false);
      }
    }
    expect(new Set(Object.keys(DESTINATION_PHOTOS))).toEqual(new Set(MOROCCO_DESTINATIONS.map((d) => d.id)));
  });

  it("has a page for each of the 44 famous places, linked from its destination, with our own copy", () => {
    expect(ATTRACTIONS.length).toBe(44);
    expect(new Set(Object.keys(ATTRACTION_COPY))).toEqual(new Set(ATTRACTIONS.map((a) => a.id)));
    for (const at of ATTRACTIONS) {
      const d = getMoroccoDestination(at.destinationId)!;
      expect(d.places.some((p) => p.name.en === at.place), at.id).toBe(true);
      expect(getPage(`attraction:${at.id}`), at.id).toBeDefined();
      if (ATTRACTION_PHOTOS[at.id]) {
        expect(existsSync(`public/media/places/${at.id}.jpg`), at.id).toBe(true);
        expect(existsSync(`public/media/places/${at.id}-card.jpg`), at.id).toBe(true);
      }
      for (const l of LOCALES) {
        const c = ATTRACTION_COPY[at.id][l];
        expect(c.description.length, c.description).toBeGreaterThanOrEqual(110);
        expect(c.description.length, c.description).toBeLessThanOrEqual(175);
        expect(c.sections.length, at.id).toBeGreaterThanOrEqual(2);
        expect(FORBIDDEN.test(JSON.stringify(c) + JSON.stringify(attractionExtras(at, l))), `${at.id} ${l}`).toBe(false);
      }
    }
    for (const id of Object.keys(ATTRACTION_VIDEOS)) expect(getAttraction(id), id).toBeDefined();
    for (const v of Object.values(ATTRACTION_VIDEOS)) expect(v.youtubeId).toMatch(/^[\w-]{11}$/);
  });
});
