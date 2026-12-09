import Link from "next/link";
import type { Locale } from "@/types";
import type { PageDef } from "@/lib/pages";
import { pathFor, routePath } from "@/lib/pages";
import { UI } from "@/content/ui";
import { destinationContent, shortName } from "@/content/destinations";
import { DESTINATIONS_THEMES, MOROCCO_DESTINATIONS, getMoroccoDestination } from "@/data/destinations";
import { DESTINATION_PHOTOS } from "@/data/destination-photos";
import { ROUTES } from "@/data/routes";
import { TOWN_ROUTES } from "@/data/town-routes";
import { COMPANY } from "@/data/company";
import { config } from "@/lib/config";
import { isLinkable } from "@/lib/launch";
import { absoluteUrl, breadcrumbs, breadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { CallToAction } from "@/components/CallToAction";
import { JsonLd } from "@/components/JsonLd";
import { TrackedWhatsApp } from "@/components/TrackedWhatsApp";
import { PhotoCredit } from "@/components/PhotoCredit";
import { DestinationCard } from "@/components/DestinationCard";
import { ArrowIcon, CarIcon, ChatIcon, PlaneIcon } from "@/components/Icons";

/**
 * "Things to do in X" page: photo, the places to see (our own words), how to get there with our drivers
 * (WhatsApp booking + our airport and town trips to that place), FAQ and the other destinations.
 * Built to catch "que faire à X / things to do in X" searches and turn them into transfer bookings.
 */
export function DestinationView({ page, locale }: { page: PageDef; locale: Locale }) {
  const d = getMoroccoDestination(page.destinationId)!;
  const c = destinationContent(d, locale);
  const en = locale === "en";
  const photo = DESTINATION_PHOTOS[d.id];
  const crumbs = breadcrumbs(page, locale, d.name[locale]);
  const theme = DESTINATIONS_THEMES.find((t) => t.id === d.theme)!;
  const wa = `https://wa.me/${COMPANY.phoneE164.slice(1)}?text=${encodeURIComponent(c.waMessage)}`;
  const event = { route_id: page.id, lang: locale, page_type: "destination" as const, booking_state: "direct" };

  // Our trips to this place: airport transfers (nearest base first), then town-to-town taxis.
  const airportTrips = ROUTES.filter(
    (r) => d.routeDestIds.includes(r.destinationId) && r.direction === "from_airport" && isLinkable(r, config),
  )
    .sort((x, y) => {
      const bx = d.bases.indexOf(x.airport), by = d.bases.indexOf(y.airport);
      return (bx < 0 ? 99 : bx) - (by < 0 ? 99 : by) || d.routeDestIds.indexOf(x.destinationId) - d.routeDestIds.indexOf(y.destinationId);
    })
    .slice(0, 6);
  const townTrips = TOWN_ROUTES.filter((t) => d.townIds.includes(t.id));
  const others = [
    ...MOROCCO_DESTINATIONS.filter((x) => x.id !== d.id && x.theme === d.theme),
    ...MOROCCO_DESTINATIONS.filter((x) => x.id !== d.id && x.theme !== d.theme),
  ].slice(0, 6);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ocean-900 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, image already sized */}
        <img
          src={`${config.basePath}/media/destinations/${d.id}.jpg`}
          alt={d.alt[locale]}
          width={1600}
          height={900}
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ocean-900 via-ocean-900/55 to-ocean-900/10" />
        <div className="mx-auto flex min-h-[25rem] max-w-6xl flex-col justify-end px-4 pb-8 pt-24 sm:min-h-[32rem]">
          <p className="w-fit rounded-full bg-saffron-600 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink">{theme.title[locale]}</p>
          <h1 className="mt-4 max-w-3xl animate-rise font-display text-[2.3rem] font-semibold leading-[1.05] sm:text-6xl">{c.h1}</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/85">{d.tagline[locale]}</p>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <TrackedWhatsApp
              href={wa}
              event={{ ...event, placement: "destination_hero" }}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-saffron-600 px-5 font-extrabold text-ink shadow-soft transition hover:bg-saffron-400"
            >
              <ChatIcon className="h-5 w-5" /> {en ? `Book a taxi to ${shortName(d, "en")}` : `Réserver un taxi pour ${shortName(d, "fr")}`}
            </TrackedWhatsApp>
            {photo && <PhotoCredit credit={photo} locale={locale} className="text-white/70" />}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-6">
          <Breadcrumbs crumbs={crumbs} label={UI[locale].nav.breadcrumb} />
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink">{c.intro}</p>
          <h2 className="mt-12 font-display text-2xl font-semibold sm:text-3xl">{c.placesTitle}</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {d.places.map((pl, i) => (
              <li key={pl.name.en} className="flex gap-4 rounded-2xl border border-sand-200 bg-sand-50 p-5">
                <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-display text-lg font-semibold text-saffron-400">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-ink">{pl.name[locale]}</h3>
                  <p className="mt-1 leading-relaxed text-ink-soft">{pl.text[locale]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="getting-there" className="bg-ocean-800 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <h2 id="getting-there" className="font-display text-2xl font-semibold sm:text-3xl">{c.gettingThereTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/85">{c.gettingThere}</p>
            <TrackedWhatsApp
              href={wa}
              event={{ ...event, placement: "destination_getting_there" }}
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-saffron-600 px-5 font-extrabold text-ink transition hover:bg-saffron-400"
            >
              <ChatIcon className="h-5 w-5" /> {en ? "Send my trip on WhatsApp" : "Envoyer mon trajet sur WhatsApp"}
            </TrackedWhatsApp>
          </div>
          {(airportTrips.length > 0 || townTrips.length > 0) && (
            <div className="grid gap-6">
              {airportTrips.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-saffron-400">{en ? "Airport transfers" : "Transferts aéroport"}</h3>
                  <ul className="mt-3 grid gap-2">
                    {airportTrips.map((r) => (
                      <li key={r.id}>
                        <Link href={routePath(r, locale)} className="group flex min-h-12 items-center gap-3 rounded-xl bg-white/10 px-4 py-2.5 font-semibold transition hover:bg-white/20">
                          <PlaneIcon className="h-4 w-4 shrink-0 text-saffron-400" />
                          <span className="flex-1">{r.name[locale]}</span>
                          <ArrowIcon className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {townTrips.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-saffron-400">{en ? "Taxi between towns" : "Taxi entre villes"}</h3>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {townTrips.map((t) => (
                      <li key={t.id}>
                        <Link href={pathFor(`town:${t.id}`, locale)} className="group flex min-h-12 items-center gap-3 rounded-xl bg-white/10 px-4 py-2.5 font-semibold transition hover:bg-white/20">
                          <CarIcon className="h-4 w-4 shrink-0 text-saffron-400" />
                          <span className="flex-1">
                            {t.from[locale]} – {t.to[locale]}
                          </span>
                          <ArrowIcon className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="bg-sand-50">
        <div className="mx-auto grid max-w-6xl gap-14 px-4 py-14">
          <div className="max-w-3xl">
            <Faq title={UI[locale].faqTitle} items={c.faq.map((f) => ({ ...f, action: false }))} />
          </div>
          <nav aria-labelledby="more-destinations">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="more-destinations" className="font-display text-2xl font-semibold sm:text-3xl">
                {en ? "More places to visit in Morocco" : "Autres lieux à visiter au Maroc"}
              </h2>
              <Link href={pathFor("destinations", locale)} className="inline-flex min-h-11 items-center gap-2 font-bold text-ocean-700 underline-offset-4 hover:underline">
                {en ? "All destinations" : "Toutes les destinations"} <ArrowIcon className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((x) => (
                <li key={x.id}>
                  <DestinationCard d={x} locale={locale} />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <CallToAction locale={locale} title={UI[locale].direct.title} body={UI[locale].direct.note} bg="bg-white" />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristDestination",
          name: d.name[locale],
          description: c.intro,
          image: absoluteUrl(`/media/destinations/${d.id}.jpg`),
          includesAttraction: d.places.map((pl) => ({ "@type": "TouristAttraction", name: pl.name[locale], description: pl.text[locale] })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
