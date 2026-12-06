import type { Locale, Localized, Route } from "@/types";
import { LOCALES } from "@/types";
import { PUBLISHED_ROUTES } from "@/data/routes";

/**
 * Page registry: every URL of the site, with localized slugs.
 * The language switcher and hreflang both use `pageId` to find the equivalent page.
 */
export type PageKind = "home" | "route" | "about" | "how" | "contact" | "privacy" | "legal";

export interface PageDef {
  id: string;
  kind: PageKind;
  /** "" for the home page. */
  slugs: Localized;
  routeId?: string;
}

const STATIC_PAGES: PageDef[] = [
  { id: "home", kind: "home", slugs: { en: "", fr: "" } },
  { id: "about", kind: "about", slugs: { en: "about", fr: "a-propos" } },
  {
    id: "how",
    kind: "how",
    slugs: { en: "how-booking-works", fr: "comment-fonctionne-la-reservation" },
  },
  { id: "contact", kind: "contact", slugs: { en: "contact", fr: "contact" } },
  { id: "privacy", kind: "privacy", slugs: { en: "privacy", fr: "confidentialite" } },
  { id: "legal", kind: "legal", slugs: { en: "legal-notice", fr: "mentions-legales" } },
];

/** One page per published route with its own landing; hub routes share the hub page. */
function routePages(): PageDef[] {
  const seen = new Set<string>();
  const pages: PageDef[] = [];
  for (const route of PUBLISHED_ROUTES) {
    const key = route.slugs.en;
    if (seen.has(key)) continue; // a hub serves several routes with the same slug
    seen.add(key);
    pages.push({ id: `route:${route.id}`, kind: "route", slugs: route.slugs, routeId: route.id });
  }
  return pages;
}

export const PAGES: PageDef[] = [...STATIC_PAGES, ...routePages()];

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
