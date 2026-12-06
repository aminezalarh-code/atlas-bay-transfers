import Link from "next/link";
import type { Locale, Source } from "@/types";
import type { PageDef } from "@/lib/pages";
import { getRoute, PUBLISHED_ROUTES } from "@/data/routes";
import { getSource } from "@/data/sources";
import { ROUTE_CONTENT } from "@/content/routes";
import { UI } from "@/content/ui";
import { config } from "@/lib/config";
import { resolveBooking } from "@/lib/booking";
import { breadcrumbs, breadcrumbJsonLd } from "@/lib/seo";
import { routePath } from "@/lib/pages";
import { tripOptions, selectorLabels } from "@/lib/trips";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookingPanel, BookingCta } from "@/components/BookingPanel";
import { resolveFaq } from "@/lib/faq";
import { TripSelector } from "@/components/TripSelector";
import { FactsTable } from "@/components/FactsTable";
import { ContentSections } from "@/components/ContentSections";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { RouteViewTracker } from "@/components/RouteViewTracker";

export function RouteView({ page, locale }: { page: PageDef; locale: Locale }) {
  const route = getRoute(page.routeId)!;
  const content = ROUTE_CONTENT[route.id][locale];
  const ui = UI[locale];
  const booking = resolveBooking(route, config);
  const pageType = route.landing === "hub" ? "hub" : "route";
  const hubName = route.city === "agadir" ? ui.nav.agadir : ui.nav.marrakech;
  const crumbs = breadcrumbs(page, locale, pageType === "hub" ? hubName : route.shortName[locale]);
  const related = PUBLISHED_ROUTES.filter((r) => r.id !== route.id && r.direction === "from_airport");
  const sources = [...new Set(route.facts.map((f) => f.sourceId))]
    .map((id) => getSource(id))
    .filter((s): s is Source => s !== undefined);
  const isEn = locale === "en";

  return (
    <>
      <section className="bg-sand-100">
        <div className="mx-auto max-w-5xl px-4 pb-10 pt-4 sm:pt-8">
          <Breadcrumbs crumbs={crumbs} label={ui.nav.breadcrumb} />
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">{content.h1}</h1>
          <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_26rem] lg:items-start">
            {/* Direct answer comes first in the HTML; on mobile the trip + booking action is shown first. */}
            <p className="order-2 text-base leading-relaxed text-ink-soft sm:text-lg lg:order-1">{content.answer}</p>
            <div className="order-1 grid gap-3 lg:order-2">
              <TripSelector
                compact
                options={tripOptions(locale)}
                labels={selectorLabels(locale)}
                initial={{ airport: route.airportCode, routeId: route.id }}
              />
              <BookingPanel route={route} booking={booking} locale={locale} pageType={pageType} placement="hero" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand-50">
        <div className="mx-auto grid max-w-3xl gap-10 px-4 py-12">
          <FactsTable
            facts={route.facts}
            locale={locale}
            extraRows={[
              [isEn ? "Pickup" : "Prise en charge", route.from[locale]],
              [isEn ? "Drop-off" : "Dépose", route.to[locale]],
            ]}
          />
          <ContentSections sections={content.sections} />
        </div>
      </section>

      <section className="bg-sand-100">
        <div className="mx-auto max-w-3xl px-4 py-12">
          <Faq
            title={ui.faqTitle}
            items={resolveFaq(content.faq, route, booking, locale)}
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
                {ui.relatedTitle}
              </h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link
                      href={routePath(r, locale)}
                      className="flex min-h-11 items-center justify-between rounded-lg border border-sand-200 bg-white px-4 py-2 font-semibold text-ocean-800 hover:bg-ocean-50"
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

      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <RouteViewTracker routeId={route.id} lang={locale} pageType={pageType} bookingState={booking.state} />
    </>
  );
}
