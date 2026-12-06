import type { Metadata } from "next";
import type { CityId, Locale } from "@/types";
import { LOCALES } from "@/types";
import { config, origin, BRAND, type SiteConfig } from "@/lib/config";
import { getPage, pagePath, type PageDef } from "@/lib/pages";
import { isPageIndexable } from "@/lib/indexability";
import { getRoute } from "@/data/routes";
import { UI } from "@/content/ui";

export const HUB_PAGE_BY_CITY: Record<CityId, string> = {
  agadir: "route:aga-agadir",
  marrakech: "route:rak-marrakech",
};

/** `path` starts with "/"; the base may include a sub-path (GitHub Pages). */
export function absoluteUrl(path: string): string {
  return origin() + path;
}

/** hreflang map: every locale + x-default (English). */
export function alternates(page: PageDef): Record<string, string> {
  const langs: Record<string, string> = {};
  for (const l of LOCALES) langs[l] = absoluteUrl(pagePath(page, l));
  langs["x-default"] = absoluteUrl(pagePath(page, "en"));
  return langs;
}

export function buildMetadata(
  page: PageDef,
  locale: Locale,
  text: { title: string; description: string },
  cfg: SiteConfig = config,
): Metadata {
  const indexable = isPageIndexable(page, cfg);
  const canonical = absoluteUrl(pagePath(page, locale));
  return {
    title: text.title,
    description: text.description,
    alternates: { canonical, languages: alternates(page) },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: cfg.indexable },
    openGraph: {
      title: text.title,
      description: text.description,
      url: canonical,
      siteName: BRAND.name,
      locale: locale === "en" ? "en_GB" : "fr_FR",
      alternateLocale: locale === "en" ? ["fr_FR"] : ["en_GB"],
      type: "website",
    },
  };
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbs(page: PageDef, locale: Locale, currentName: string): Crumb[] {
  const ui = UI[locale];
  const home = getPage("home")!;
  const crumbs: Crumb[] = [{ name: ui.nav.home, path: pagePath(home, locale) }];
  if (page.kind === "home") return crumbs;
  if (page.kind === "route") {
    const route = getRoute(page.routeId);
    const hubId = route ? HUB_PAGE_BY_CITY[route.city] : undefined;
    const hub = hubId && hubId !== page.id ? getPage(hubId) : undefined;
    if (hub && route) {
      crumbs.push({
        name: route.city === "agadir" ? ui.nav.agadir : ui.nav.marrakech,
        path: pagePath(hub, locale),
      });
    }
  }
  crumbs.push({ name: currentName, path: pagePath(page, locale) });
  return crumbs;
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** Only facts visible on the site: no address, rating or credentials until confirmed. */
export function organizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: BRAND.name,
    url: absoluteUrl(`/${locale}/`),
    description:
      locale === "en"
        ? "Referral website for private airport transfers in Agadir and Marrakech, Morocco. Rides are operated by licensed partner companies."
        : "Site de mise en relation pour les transferts aéroport privés à Agadir et Marrakech (Maroc). Les trajets sont assurés par des sociétés partenaires agréées.",
    ...(BRAND.contactEmail ? { email: BRAND.contactEmail } : {}),
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND.name,
    url: absoluteUrl(`/${locale}/`),
    inLanguage: locale === "en" ? "en-GB" : "fr-FR",
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}
