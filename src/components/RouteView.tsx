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
import { routePath } from "@/lib/pages";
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
      <section className="bg-sand-100">
        <div className="mx-auto max-w-5xl px-4 pb-10 pt-4 sm:pt-8">
          <Breadcrumbs crumbs={crumbs} label={ui.nav.breadcrumb} />
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">{content.h1}</h1>
          <DirectionSwitch route={route} locale={locale} />
          <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_26rem] lg:items-start">
            {/* Direct answer comes first in the HTML; on mobile the trip + booking action is shown first. */}
            <p className="order-2 text-base leading-relaxed text-ink-soft sm:text-lg lg:order-1">{content.answer}</p>
            {/* The booking action comes first so it is visible on a phone without scrolling;
                the trip is already preloaded here, so changing it is secondary. */}
            <div className="order-1 grid gap-3 lg:order-2">
              <BookingPanel route={route} booking={booking} locale={locale} pageType={pageType} placement="hero" />
              <TripSelector
                compact
                options={tripOptions(locale)}
                labels={selectorLabels(locale)}
                initial={{ direction: route.direction, airport: route.airport, destinationId: route.destinationId }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand-50">
        <div className="mx-auto grid max-w-3xl gap-10 px-4 py-12">
          <FactsTable
            facts={facts}
            locale={locale}
            extraRows={[
              [en ? "Pickup" : "Prise en charge", route.from[locale]],
              [en ? "Drop-off" : "Dépose", route.to[locale]],
            ]}
          />
          <ContentSections sections={content.sections} />
        </div>
      </section>

      <section className="bg-sand-100">
        <div className="mx-auto max-w-3xl px-4 py-12">
          <Faq
            title={ui.faqTitle}
            items={faq}
            action={
              booking.state !== "unavailable" && (
                <BookingCta route={route} booking={booking} locale={locale} pageType={pageType} placement="faq" />
              )
            }
          />
        </div>
      </section>

      <section className="bg-sand-50">
        <div className="mx-auto grid max-w-3xl gap-8 px-4 py-12">
          {related.length > 0 && (
            <nav aria-labelledby="related-title">
              <h2 id="related-title" className="font-display text-2xl font-bold">
                {relatedTitle}
              </h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link
                      href={routePath(r, locale)}
                      className="flex min-h-11 items-center justify-between gap-2 rounded-lg border border-sand-200 bg-white px-4 py-2 font-semibold text-ocean-800 hover:bg-ocean-50"
                    >
                      {r.name[locale]} <span aria-hidden="true">→</span>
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
      </section>

      {/* Mobile: the booking action stays on screen (tracked as placement "sticky"). Only when bookable. */}
      {booking.state !== "unavailable" && (
        <>
          <div className="h-24 lg:hidden" aria-hidden="true" />
          <div
            className="fixed inset-x-0 bottom-0 z-20 border-t border-sand-200 bg-white/95 px-4 pt-2 backdrop-blur lg:hidden"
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
