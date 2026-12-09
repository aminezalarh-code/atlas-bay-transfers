import Link from "next/link";
import type { AirportCode, Locale } from "@/types";
import type { PageDef } from "@/lib/pages";
import { pathFor, routePath } from "@/lib/pages";
import { UI } from "@/content/ui";
import { airportFlightsContent, deFr } from "@/content/airport-flights";
import { FLIGHT_AIRPORTS, getFlightAirport } from "@/data/morocco-airports";
import { ROUTES } from "@/data/routes";
import { COMPANY } from "@/data/company";
import { config } from "@/lib/config";
import { isLinkable } from "@/lib/launch";
import { flightHubs } from "@/lib/flights";
import { breadcrumbs, breadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContentSections } from "@/components/ContentSections";
import { Faq } from "@/components/Faq";
import { FlightBoard } from "@/components/FlightBoard";
import { CallToAction } from "@/components/CallToAction";
import { JsonLd } from "@/components/JsonLd";
import { ArrowIcon, PlaneIcon } from "@/components/Icons";

/**
 * "Departures and arrivals today" page of one Moroccan airport: live board (Avionio), the booking bar for
 * a taxi from that airport, short answers, and links to our transfers from that airport and to the
 * other airports. Built to catch "aéroport X départ / arrivée" searches and turn them into bookings.
 */
export function AirportFlightsView({ page, locale }: { page: PageDef; locale: Locale }) {
  const airport = getFlightAirport(page.flightCode!)!;
  const content = airportFlightsContent(airport, locale);
  const en = locale === "en";
  const crumbs = breadcrumbs(page, locale, content.h1);
  const hubs = flightHubs(locale);
  // Our transfers from this airport (bases only), most useful first: hub, then destinations.
  const transfers = airport.base
    ? ROUTES.filter((r) => r.airport === (airport.code as AirportCode) && r.direction === "from_airport" && isLinkable(r, config))
        .sort((x, y) => Number(y.isHub) - Number(x.isHub))
        .slice(0, 8)
    : [];
  const others = FLIGHT_AIRPORTS.filter((x) => x.code !== airport.code);

  return (
    <>
      <section className="zellige relative overflow-hidden bg-saffron-600">
        <div className="relative mx-auto max-w-5xl px-4 pb-10 pt-5 sm:pt-8">
          <Breadcrumbs crumbs={crumbs} label={UI[locale].nav.breadcrumb} />
          <h1 className="mt-4 max-w-3xl animate-rise font-display text-[2.1rem] font-semibold leading-[1.08] sm:text-5xl">{content.h1}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/80">{content.intro}</p>
        </div>
      </section>

      <section aria-label={content.boardTitle} className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10">
          <FlightBoard
            lang={locale}
            code={airport.code}
            book={{ waBase: `https://wa.me/${COMPANY.phoneE164.slice(1)}`, hubs, pageType: airport.base ? "hub" : "driver" }}
          />
        </div>
      </section>

      <section className="bg-sand-50">
        <div className="mx-auto grid max-w-3xl gap-12 px-4 py-14">
          <ContentSections sections={content.sections} />
          {transfers.length > 0 && (
            <nav aria-labelledby="transfers-title">
              <h2 id="transfers-title" className="font-display text-2xl font-semibold sm:text-3xl">
                {en ? `Private transfers from ${airport.city.en} airport` : `Transferts privés depuis l'aéroport ${deFr(airport.city.fr)}`}
              </h2>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {transfers.map((r) => (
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
          <Faq title={UI[locale].faqTitle} items={content.faq.map((f) => ({ ...f, action: false }))} />
          <nav aria-labelledby="other-airports">
            <h2 id="other-airports" className="font-display text-2xl font-semibold sm:text-3xl">
              {en ? "Live flights at other Moroccan airports" : "Vols en direct des autres aéroports du Maroc"}
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {others.map((x) => (
                <li key={x.code}>
                  <Link
                    href={pathFor(`flights:${x.code}`, locale)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-sand-200 bg-white px-3.5 text-sm font-semibold text-ocean-800 transition hover:border-ocean-700"
                  >
                    <PlaneIcon className="h-3.5 w-3.5 text-gold-700" /> {x.city[locale]} <span className="text-ink-soft">{x.code}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={pathFor("flights", locale)} className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-ocean-700 underline-offset-4 hover:underline">
              {en ? "All Moroccan airports" : "Tous les aéroports du Maroc"} <ArrowIcon className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      </section>

      <CallToAction locale={locale} title={UI[locale].direct.title} body={UI[locale].direct.note} bg="bg-white" />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: content.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
