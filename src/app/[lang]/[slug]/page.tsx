import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/types";
import { LOCALES } from "@/types";
import { PAGES, findPageBySlug, type PageDef } from "@/lib/pages";
import { buildMetadata } from "@/lib/seo";
import { routeContent } from "@/content/template";
import { getRoute } from "@/data/routes";
import { STATIC_PAGES } from "@/content/pages";
import { PageShell } from "@/components/PageShell";
import { RouteView } from "@/components/RouteView";
import { StaticView } from "@/components/StaticView";
import { TownRouteView } from "@/components/TownRouteView";
import { TOWN_CONTENT } from "@/content/town-routes";
import { AirportFlightsView } from "@/components/AirportFlightsView";
import { airportFlightsContent } from "@/content/airport-flights";
import { getFlightAirport } from "@/data/morocco-airports";
import { DestinationView } from "@/components/DestinationView";
import { DestinationsHubView } from "@/components/DestinationsHubView";
import { destinationContent, DESTINATIONS_HUB } from "@/content/destinations";
import { getMoroccoDestination } from "@/data/destinations";
import { AttractionView, attractionImage } from "@/components/AttractionView";
import { ATTRACTION_COPY } from "@/content/attraction-copy";
import { ATTRACTION_PHOTOS } from "@/data/attraction-photos";
import { getAttraction } from "@/data/attractions";

export const dynamicParams = false;

type Params = { params: Promise<{ lang: Locale; slug: string }> };
type StaticKind = keyof typeof STATIC_PAGES;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    PAGES.filter((p) => p.kind !== "home").map((p) => ({ lang, slug: p.slugs[lang] })),
  );
}

function resolve(lang: Locale, slug: string): PageDef {
  const page = findPageBySlug(lang, slug);
  if (!page) notFound();
  return page;
}

function staticContent(page: PageDef, lang: Locale) {
  return STATIC_PAGES[page.kind as StaticKind][lang];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = resolve(lang, slug);
  if (page.kind === "destination") {
    const d = getMoroccoDestination(page.destinationId)!;
    const c = destinationContent(d, lang);
    return buildMetadata(page, lang, { ...c, image: { path: `/media/destinations/${d.id}.jpg`, width: 1600, height: 900, alt: d.alt[lang] } });
  }
  if (page.kind === "attraction") {
    const at = getAttraction(page.attractionId)!;
    const alt = ATTRACTION_PHOTOS[at.id]?.alt[lang] ?? getMoroccoDestination(at.destinationId)!.alt[lang];
    return buildMetadata(page, lang, { ...ATTRACTION_COPY[at.id][lang], image: { path: attractionImage(at.id).path, width: 1600, height: 900, alt } });
  }
  if (page.kind === "destinations") return buildMetadata(page, lang, DESTINATIONS_HUB[lang]);
  const text =
    page.kind === "route"
      ? routeContent(getRoute(page.routeId)!, lang)
      : page.kind === "town"
        ? TOWN_CONTENT[page.townId!][lang]
        : page.kind === "airport-flights"
          ? airportFlightsContent(getFlightAirport(page.flightCode!)!, lang)
          : staticContent(page, lang);
  return buildMetadata(page, lang, text);
}

export default async function Page({ params }: Params) {
  const { lang, slug } = await params;
  const page = resolve(lang, slug);
  return (
    <PageShell locale={lang} pageId={page.id}>
      {page.kind === "route" ? (
        <RouteView page={page} locale={lang} />
      ) : page.kind === "town" ? (
        <TownRouteView page={page} locale={lang} />
      ) : page.kind === "airport-flights" ? (
        <AirportFlightsView page={page} locale={lang} />
      ) : page.kind === "destination" ? (
        <DestinationView page={page} locale={lang} />
      ) : page.kind === "attraction" ? (
        <AttractionView page={page} locale={lang} />
      ) : page.kind === "destinations" ? (
        <DestinationsHubView page={page} locale={lang} />
      ) : (
        <StaticView page={page} locale={lang} content={staticContent(page, lang)} />
      )}
    </PageShell>
  );
}
