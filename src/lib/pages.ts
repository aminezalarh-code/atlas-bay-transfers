import type { Locale, Localized, Route } from "@/types";
import { LOCALES } from "@/types";
import { ROUTES } from "@/data/routes";
import { TOWN_ROUTES } from "@/data/town-routes";
import { FLIGHT_AIRPORTS } from "@/data/morocco-airports";
import { MOROCCO_DESTINATIONS } from "@/data/destinations";
import { ATTRACTIONS } from "@/data/attractions";
import { ATTRACTION_SLUGS } from "@/content/attraction-copy";

/**
 * Page registry: every URL of the site, with localized slugs.
 * The language switcher and hreflang both use `pageId` to find the equivalent page.
 */
export type PageKind = "home" | "route" | "town" | "driver" | "about" | "how" | "contact" | "privacy" | "legal" | "flights" | "airport-flights" | "destinations" | "destination" | "attraction";

export interface PageDef {
  id: string;
  kind: PageKind;
  /** "" for the home page. */
  slugs: Localized;
  routeId?: string;
  /** Town-to-town page: ID in src/data/town-routes.ts. */
  townId?: string;
  /** Airport departures/arrivals page: IATA code in src/data/morocco-airports.ts. */
  flightCode?: string;
  /** Places-to-visit page: ID in src/data/destinations.ts. */
  destinationId?: string;
  /** Place page: ID in src/data/attractions.ts. */
  attractionId?: string;
}

const STATIC_PAGES: PageDef[] = [
  { id: "home", kind: "home", slugs: { en: "", fr: "" } },
  // Town-to-town private driver (no airport): searches like "taxi Taghazout Essaouira" (keyword research 2026-12-06).
  { id: "driver", kind: "driver", slugs: { en: "private-driver-between-towns", fr: "chauffeur-prive-entre-villes" } },
  { id: "about", kind: "about", slugs: { en: "about", fr: "a-propos" } },
  {
    id: "how",
    kind: "how",
    slugs: { en: "how-booking-works", fr: "comment-fonctionne-la-reservation" },
  },
  // Live arrivals and departures of every Moroccan airport (Avionio widget), with the transfer booking under it.
  { id: "flights", kind: "flights", slugs: { en: "morocco-airports-arrivals-departures", fr: "aeroports-maroc-arrivees-departs" } },
  // Places to visit in Morocco (list of the national tourism office), each page leading to a transfer booking.
  { id: "destinations", kind: "destinations", slugs: { en: "places-to-visit-in-morocco", fr: "que-visiter-au-maroc" } },
  { id: "contact", kind: "contact", slugs: { en: "contact", fr: "contact" } },
  { id: "privacy", kind: "privacy", slugs: { en: "privacy", fr: "confidentialite" } },
  { id: "legal", kind: "legal", slugs: { en: "legal-notice", fr: "mentions-legales" } },
];

/**
 * One page per route direction (all airports, both directions). Pages without a verified offer
 * are drafts: rendered with an honest unavailable state, noindex, and left out of the sitemap.
 */
function routePages(): PageDef[] {
  return ROUTES.map((route) => ({ id: `route:${route.id}`, kind: "route", slugs: route.slugs, routeId: route.id }));
}

/** One page per town pair (private taxi between two towns, no airport). */
function townPages(): PageDef[] {
  return TOWN_ROUTES.map((t) => ({ id: `town:${t.id}`, kind: "town", slugs: t.slugs, townId: t.id }));
}

const slugPart = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z]+/g, "-");

/** One "departures and arrivals today" page per Moroccan airport (searches like "aéroport agadir départ"). */
function flightPages(): PageDef[] {
  return FLIGHT_AIRPORTS.map((a) => ({
    id: `flights:${a.code}`,
    kind: "airport-flights",
    slugs: { en: `${slugPart(a.city.en)}-airport-arrivals-departures`, fr: `aeroport-${slugPart(a.city.fr)}-depart-arrivee` },
    flightCode: a.code,
  }));
}

/** One "things to do in X" page per destination. */
function destinationPages(): PageDef[] {
  return MOROCCO_DESTINATIONS.map((d) => ({ id: `destination:${d.id}`, kind: "destination", slugs: d.slugs, destinationId: d.id }));
}

/** One page per famous place (photos, video, tips, taxi booking). */
function attractionPages(): PageDef[] {
  return ATTRACTIONS.map((x) => ({ id: `attraction:${x.id}`, kind: "attraction", slugs: ATTRACTION_SLUGS[x.id], attractionId: x.id }));
}

export const PAGES: PageDef[] = [...STATIC_PAGES, ...routePages(), ...townPages(), ...flightPages(), ...destinationPages(), ...attractionPages()];

export function getPage(id: string): PageDef | undefined {
  return PAGES.find((p) => p.id === id);
}

export function findPageBySlug(locale: Locale, slug: string): PageDef | undefined {
  return PAGES.find((p) => p.slugs[locale] === slug && p.kind !== "home");
}

export function pagePath(page: PageDef, locale: Locale): string {
  const slug = page.slugs[locale];
  return slug ? `/${locale}/${slug}/` : `/${locale}/`;
}

export function routePath(route: Route, locale: Locale): string {
  return `/${locale}/${route.slugs[locale]}/`;
}

export function pathFor(pageId: string, locale: Locale): string {
  const page = getPage(pageId);
  if (!page) throw new Error(`Unknown page ${pageId}`);
  return pagePath(page, locale);
}

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
