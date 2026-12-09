import type { Metadata } from "next";
import type { AirportCode, Locale } from "@/types";
import { LOCALES } from "@/types";
import { config, origin, BRAND, type SiteConfig } from "@/lib/config";
import { getPage, pagePath, type PageDef } from "@/lib/pages";
import { isPageIndexable } from "@/lib/indexability";
import { isLinkable } from "@/lib/launch";
import { getRoute, hubRoute } from "@/data/routes";
import { getAirport } from "@/data/airports";
import { UI } from "@/content/ui";
import { COMPANY } from "@/data/company";
import { getAttraction } from "@/data/attractions";
import { getMoroccoDestination } from "@/data/destinations";

/** Page ID of an airport hub (the airport → its own city route). */
export function hubPageId(code: AirportCode): string {
  return `route:${hubRoute(code).id}`;
}

/** "Agadir airport" / "Aéroport d'Agadir" — used in breadcrumbs and navigation. */
export function airportLabel(code: AirportCode, locale: Locale): string {
  const a = getAirport(code);
  return locale === "en" ? `${a.city.en} airport` : `Aéroport ${a.cityOf.fr}`;
}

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

const BRAND_SUFFIX = " | AtlasTaxiTransfers";
/** Picture shown when a page link is shared (WhatsApp, Facebook…): public/media/og-image*.jpg, made by scripts/og-image.cjs. */
const SHARE_ALT: Record<Locale, string> = {
  en: "AtlasTaxiTransfers: private taxi and airport transfers in Morocco",
  fr: "AtlasTaxiTransfers : taxi privé et transferts aéroport au Maroc",
};
/** Page title with the brand suffix only when it fits (≤ 65 chars); otherwise the search words win. */
export function fitTitle(title: string): string {
  if (title.length <= 65 || !title.endsWith(BRAND_SUFFIX)) return title;
  return title.slice(0, -BRAND_SUFFIX.length);
}

export function buildMetadata(
  page: PageDef,
  locale: Locale,
  text: { title: string; description: string; image?: { path: string; width: number; height: number; alt: string } },
  cfg: SiteConfig = config,
): Metadata {
  const indexable = isPageIndexable(page, cfg);
  const canonical = absoluteUrl(pagePath(page, locale));
  return {
    title: fitTitle(text.title),
    description: text.description,
    alternates: { canonical, languages: alternates(page) },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: cfg.indexable },
    openGraph: {
      title: fitTitle(text.title),
      description: text.description,
      url: canonical,
      siteName: BRAND.name,
      locale: locale === "en" ? "en_GB" : "fr_FR",
      alternateLocale: locale === "en" ? ["fr_FR"] : ["en_GB"],
      type: "website",
      images: [
        text.image
          ? { url: absoluteUrl(text.image.path), width: text.image.width, height: text.image.height, alt: text.image.alt }
          : { url: absoluteUrl(locale === "en" ? "/media/og-image.jpg" : "/media/og-image-fr.jpg"), width: 1200, height: 630, alt: SHARE_ALT[locale] },
      ],
    },
    twitter: { card: "summary_large_image" },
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
    // Production breadcrumbs skip an airport hub that is not launched (no links to unproven pages).
    const hubLinkable = route ? isLinkable(hubRoute(route.airport), config) : false;
    const hub = route && !route.isHub && hubLinkable ? getPage(hubPageId(route.airport)) : undefined;
    if (hub && route) crumbs.push({ name: airportLabel(route.airport, locale), path: pagePath(hub, locale) });
  }
  if (page.kind === "airport-flights") crumbs.push({ name: locale === "en" ? "Live flights" : "Vols en direct", path: pagePath(getPage("flights")!, locale) });
  if (page.kind === "destination") crumbs.push({ name: locale === "en" ? "Places to visit" : "Que visiter", path: pagePath(getPage("destinations")!, locale) });
  if (page.kind === "attraction") {
    const at = getAttraction(page.attractionId);
    const dest = getMoroccoDestination(at?.destinationId);
    crumbs.push({ name: locale === "en" ? "Places to visit" : "Que visiter", path: pagePath(getPage("destinations")!, locale) });
    if (dest) crumbs.push({ name: dest.name[locale], path: pagePath(getPage(`destination:${dest.id}`)!, locale) });
  }
  if (page.kind === "town") crumbs.push({ name: UI[locale].nav.driver, path: pagePath(getPage("driver")!, locale) });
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

/** Only facts confirmed by the owner and shown on the site and the Google Business Profile (no rating or price). */
export function organizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": absoluteUrl("/#organization"),
    name: BRAND.name,
    url: absoluteUrl(`/${locale}/`),
    telephone: COMPANY.phoneE164,
    description:
      locale === "en"
        ? "Tourist-transport company: private airport transfers with our own drivers from Agadir, Marrakech, Casablanca, Rabat, Tangier and Fes airports."
        : "Société de transport touristique : transferts aéroport privés avec nos chauffeurs depuis les aéroports d'Agadir, Marrakech, Casablanca, Rabat, Tanger et Fès.",
    address: { "@type": "PostalAddress", streetAddress: "Bloc G1 B5 Dakhla", addressLocality: "Agadir", postalCode: "80000", addressCountry: "MA" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: ["Agadir", "Marrakech", "Casablanca", "Rabat", "Tangier", "Fes"],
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
