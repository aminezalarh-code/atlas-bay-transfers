import Link from "next/link";
import type { Locale, Route, Source } from "@/types";
import type { PageDef } from "@/lib/pages";
import { getRoute, ROUTES } from "@/data/routes";
import { getAirport } from "@/data/airports";
import { getSource } from "@/data/sources";
import { routeContent } from "@/content/template";
import { UI } from "@/content/ui";
import { config } from "@/lib/config";
import { resolveBooking } from "@/lib/booking";
import { resolveFaq } from "@/lib/faq";
import { isLinkable } from "@/lib/launch";
import { airportLabel, breadcrumbs, breadcrumbJsonLd } from "@/lib/seo";
import { pathFor, routePath } from "@/lib/pages";
import { FlightBoard } from "@/components/FlightBoard";
import { getFlightAirport } from "@/data/morocco-airports";
import { tripOptions, selectorLabels } from "@/lib/trips";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookingPanel, BookingCta } from "@/components/BookingPanel";
import { DirectionSwitch } from "@/components/DirectionSwitch";
import { TripSelector } from "@/components/TripSelector";
import { FactsTable } from "@/components/FactsTable";
import { ContentSections } from "@/components/ContentSections";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { RouteViewTracker } from "@/components/RouteViewTracker";
import { ArrowIcon, ChevronIcon, PinIcon, PlaneIcon } from "@/components/Icons";

/** Reusable route template: one direction of one trip, from any airport. */
export function RouteView({ page, locale }: { page: PageDef; locale: Locale }) {
  const route = getRoute(page.routeId)!;
  const airport = getAirport(route.airport);
  const content = routeContent(route, locale);
  const ui = UI[locale];
  const en = locale === "en";
  const booking = resolveBooking(route, config);
  const faq = resolveFaq(content.faq, booking, locale);
  const pageType = route.isHub ? "hub" : "route";
  const crumbs = breadcrumbs(page, locale, route.isHub ? airportLabel(route.airport, locale) : route.name[locale]);
  const facts = route.isHub || (route.direction === "to_airport" && getRoute(route.reverseId)?.isHub) ? airport.facts : [];
  const sources = [...new Set(facts.map((f) => f.sourceId))].map((id) => getSource(id)).filter((s): s is Source => s !== undefined);

  // Other trips from/to the same airport in the same direction, plus the hub.
  const sameAirport = ROUTES.filter((r) => r.airport === route.airport && r.id !== route.id && r.id !== route.reverseId);
  // Production links only to launched directions (src/lib/launch.ts); demo/staging link to all.
  const related: Route[] = sameAirport.filter((r) => (r.direction === route.direction || r.isHub) && isLinkable(r, config));
  const relatedTitle = route.isHub
    ? en
      ? `Transfers from and to ${airport.city.en} airport`
      : `Transferts depuis et vers l'aéroport ${airport.cityOf.fr}`
    : ui.relatedTitle;

  return (
    <>
      <section className="zellige relative overflow-hidden bg-saffron-600">
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-5 sm:pt-8">
          <Breadcrumbs crumbs={crumbs} label={ui.nav.breadcrumb} />
          <h1 className="mt-4 max-w-3xl animate-rise font-display text-[2.1rem] font-semibold leading-[1.08] sm:text-5xl">{content.h1}</h1>
          {/* Trip "ticket": where the ride starts and ends. */}
          <div className="mt-6 grid max-w-3xl animate-rise gap-0 overflow-hidden rounded-card border border-white/80 bg-white shadow-soft [animation-delay:100ms] sm:grid-cols-[1fr_auto_1fr]">
            <div className="flex items-start gap-3 p-4 sm:p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ocean-50 text-ocean-700">
                {route.direction === "from_airport" ? <PlaneIcon /> : <PinIcon />}
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-wider text-ink-soft">{en ? "Pickup" : "Prise en charge"}</span>
                <span className="mt-0.5 block font-semibold leading-snug">{route.from[locale]}</span>
              </span>
            </div>
            <div aria-hidden="true" className="relative flex items-center justify-center px-2 text-clay-500">
              <span className="absolute inset-x-4 top-0 border-t-2 border-dashed border-sand-200 sm:inset-x-auto sm:inset-y-3 sm:left-1/2 sm:top-auto sm:border-l-2 sm:border-t-0" />
              <span className="relative grid h-9 w-9 -translate-y-px place-items-center rounded-full bg-clay-50 sm:translate-y-0">
                <ArrowIcon className="h-5 w-5 rotate-90 sm:rotate-0" />
              </span>
            </div>
            <div className="flex items-start gap-3 p-4 sm:p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-clay-50 text-clay-600">
                {route.direction === "from_airport" ? <PinIcon /> : <PlaneIcon />}
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-wider text-ink-soft">{en ? "Drop-off" : "Dépose"}</span>
                <span className="mt-0.5 block font-semibold leading-snug">{route.to[locale]}</span>
              </span>
            </div>
          </div>
          <DirectionSwitch route={route} locale={locale} />
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-x-12 px-4 lg:grid-cols-[minmax(0,1fr)_25rem]">
        {/* Direct answer first; on a phone the booking card follows it, on a desktop it sits beside the page. */}
        <p className="pt-10 text-lg leading-relaxed text-ink lg:col-start-1 lg:text-xl lg:leading-relaxed">{content.answer}</p>

        <aside className="pt-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-10" aria-label={ui.direct.title}>
          <div className="grid gap-4 lg:sticky lg:top-24">
            <BookingPanel route={route} booking={booking} locale={locale} pageType={pageType} placement="hero" />
            <details className="group rounded-card border border-sand-200 bg-white shadow-soft">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 px-5 font-semibold text-ocean-800">
                {en ? "Change your trip" : "Changer de trajet"}
                <ChevronIcon className="h-5 w-5 transition group-open:rotate-180" />
              </summary>
              <div className="px-1 pb-1">
                <TripSelector
                  compact
                  options={tripOptions(locale)}
                  labels={selectorLabels(locale)}
                  initial={{ direction: route.direction, airport: route.airport, destinationId: route.destinationId }}
                />
              </div>
            </details>
          </div>
        </aside>

        <div className="grid min-w-0 gap-12 pb-16 pt-10 lg:col-start-1">
          <FactsTable facts={facts} locale={locale} />
          {route.isHub && getFlightAirport(route.airport) && (
            <section aria-labelledby="flights-title">
              <h2 id="flights-title" className="font-display text-2xl font-semibold sm:text-3xl">
                {en ? `${airport.city.en} airport: live arrivals and departures` : `Aéroport ${airport.cityOf.fr} : arrivées et départs en direct`}
              </h2>
              <div className="mt-5">
                <FlightBoard lang={locale} code={route.airport} />
              </div>
              <Link href={pathFor(`flights:${route.airport}`, locale)} className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-ocean-700 underline-offset-4 hover:underline">
                {en ? `${airport.city.en} airport departures and arrivals today` : `Aéroport ${airport.cityOf.fr} : départs et arrivées du jour`}
                <ArrowIcon className="h-4 w-4" />
              </Link>
            </section>
          )}
          <ContentSections sections={content.sections} />
          <Faq
            title={ui.faqTitle}
            items={faq}
            action={
              booking.state !== "unavailable" && (
                <BookingCta route={route} booking={booking} locale={locale} pageType={pageType} placement="faq" />
              )
            }
          />
          {related.length > 0 && (
            <nav aria-labelledby="related-title">
              <h2 id="related-title" className="font-display text-2xl font-semibold sm:text-3xl">
                {relatedTitle}
              </h2>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link
                      href={routePath(r, locale)}
                      className="group flex min-h-12 items-center justify-between gap-2 rounded-xl border border-sand-200 bg-white px-4 py-2.5 font-semibold text-ocean-800 shadow-soft transition hover:border-ocean-600 hover:bg-ocean-50"
                    >
                      {r.name[locale]} <ArrowIcon className="h-4 w-4 shrink-0 text-clay-500 transition group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {sources.length > 0 && (
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-ink-soft">{ui.sourcesTitle}</h2>
              <ul className="mt-2 text-sm text-ink-soft">
                {sources.map((s) => (
                  <li key={s.id}>
                    <a href={s.url} rel="noopener" className="underline underline-offset-2">
                      {s.publisher} — {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Mobile: the booking action stays on screen (tracked as placement "sticky"). Only when bookable. */}
      {booking.state !== "unavailable" && (
        <>
          <div className="h-24 lg:hidden" aria-hidden="true" />
          <div
            className="fixed inset-x-0 bottom-0 z-20 border-t border-sand-200 bg-white/90 px-4 pt-2.5 shadow-[0_-8px_24px_-12px_rgb(23_34_44/0.25)] backdrop-blur-md lg:hidden"
            style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 0.5rem)" }}
          >
            <BookingCta route={route} booking={booking} locale={locale} pageType={pageType} placement="sticky" compact />
          </div>
        </>
      )}
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      {/* Mirrors the visible FAQ text exactly (no extra claims). */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <RouteViewTracker routeId={route.id} lang={locale} pageType={pageType} bookingState={booking.state} />
    </>
  );
}
