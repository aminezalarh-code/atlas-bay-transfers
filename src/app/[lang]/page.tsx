import type { Metadata } from "next";
import Link from "next/link";
import type { Locale } from "@/types";
import { getPage, pathFor } from "@/lib/pages";
import { buildMetadata, websiteJsonLd, hubPageId } from "@/lib/seo";
import { plannerData } from "@/lib/planner";
import { HOME } from "@/content/pages";
import { UI } from "@/content/ui";
import { PageShell } from "@/components/PageShell";
import { TripPlanner } from "@/components/TripPlanner";
import { CallToAction } from "@/components/CallToAction";
import { JsonLd } from "@/components/JsonLd";
import { ArrowIcon, CarIcon, ChatIcon, ClockIcon, InfoIcon, PinIcon, PlaneIcon, ShieldIcon } from "@/components/Icons";
import { ROUTES, hubRoute } from "@/data/routes";
import { config } from "@/lib/config";
import { isLinkable } from "@/lib/launch";
import { AIRPORTS, DESTINATIONS, getAirport } from "@/data/airports";
import { TOWN_ROUTES } from "@/data/town-routes";
import { COMPANY, VEHICLE_TYPES, telHref } from "@/data/company";
import { BASES_ORDER, BASES_UI, FLEET_UI, HOME_FAQ } from "@/content/home-extra";
import { Faq } from "@/components/Faq";
import { DestinationCard } from "@/components/DestinationCard";
import { MOROCCO_DESTINATIONS, getMoroccoDestination } from "@/data/destinations";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

/** Destinations shown on the home page (most searched first). */
const HOME_DESTINATIONS = ["marrakech", "chefchaouen", "merzouga", "fes", "essaouira", "taghazout"];

type Params = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  return buildMetadata(getPage("home")!, lang, HOME[lang]);
}

const STEP_ICONS = [PinIcon, ChatIcon, CarIcon];
const TRUST_ICONS = [ShieldIcon, ClockIcon, InfoIcon];

export default async function HomePage({ params }: Params) {
  const { lang } = await params;
  const c = HOME[lang];
  const en = lang === "en";
  const planner = plannerData(lang);
  const placeLabel = (key: string) => planner.places.find((p) => p.key === key)?.label ?? "";

  const ticks = en
    ? ["Your own car and driver", "Price confirmed before the ride", "Open 24/7"]
    : ["Votre voiture et votre chauffeur", "Prix confirmé avant le trajet", "Ouvert 24h/24, 7j/7"];

  // Popular trips as cards: only pairs that have a page.
  const popular = planner.popular
    .map((p) => ({ ...p, href: planner.links[`${p.from}>${p.to}`] }))
    .filter((p): p is typeof p & { href: string } => Boolean(p.href))
    .slice(0, 6);

  const cities = AIRPORTS.map((a) => {
    const hubOpen = isLinkable(hubRoute(a.code), config);
    const outbound = ROUTES.filter((r) => r.airport === a.code && r.direction === "from_airport" && isLinkable(r, config));
    const isCity = (id: string) => DESTINATIONS.some((d) => d.airport === a.code && d.id === id && d.traits.includes("big_city"));
    return {
      code: a.code,
      title: en ? `${a.city.en} Airport` : `Aéroport ${a.cityOf.fr}`,
      name: a.name[lang],
      hubHref: hubOpen ? pathFor(hubPageId(a.code), lang) : null,
      local: outbound.filter((r) => !isCity(r.destinationId) && !r.isHub),
    };
  });

  const towns = TOWN_ROUTES.slice(0, 12);
  const fleet = FLEET_UI[lang];
  const basesUi = BASES_UI[lang];
  const bases = BASES_ORDER.map((code) => ({ code, city: getAirport(code).city[lang] }));
  const faq = HOME_FAQ[lang];
  const wa = `https://wa.me/${COMPANY.phoneE164.slice(1)}`;
  const media = `${config.basePath}/media`;
  const places = "Sahara · Chefchaouen · Marrakech · Essaouira · Atlas";

  return (
    <PageShell locale={lang} pageId="home">
      {/* HERO: a silent loop of Morocco (Sahara, Chefchaouen, Marrakech, Essaouira, Atlas) behind the
          promise; the A → B booking box sits right under it. Free Pexels footage, credits in docs/media-credits.md.
          People who ask for less motion get the still poster only. */}
      <section className="relative isolate overflow-hidden bg-ocean-900 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, already-sized poster */}
        <img src={`${media}/morocco-hero.jpg`} alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <video
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover motion-reduce:hidden"
          src={`${media}/morocco-hero.mp4`}
          poster={`${media}/morocco-hero.jpg`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/40 to-black/70" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-saffron-600" />
        <div className="relative mx-auto flex min-h-[26rem] max-w-4xl flex-col items-center justify-center px-4 pb-28 pt-14 text-center sm:pb-32 xl:pb-44 sm:min-h-[30rem] lg:min-h-[34rem]">
          <h1 className="animate-rise font-display text-[2.1rem] leading-[1.08] drop-shadow-sm sm:text-5xl lg:text-6xl">{c.h1}</h1>
          <p aria-hidden="true" className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-saffron-400">{places}</p>
          <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-white/90 sm:text-lg">{c.lead}</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.95rem] font-semibold">
            {ticks.map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-saffron-600 text-sm font-extrabold text-ink">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* BOOKING BOX: straddles the edge of the video, one horizontal row on computers, stacked on phones. */}
      <section className="relative z-10 flow-root bg-sand-100">
        <div className="animate-rise mx-auto -mt-20 max-w-7xl px-4 pb-10 [animation-delay:120ms] sm:-mt-24 sm:pb-12 xl:-mt-32">
          <TripPlanner lang={lang} data={planner} waBase={`https://wa.me/${COMPANY.phoneE164.replace(/^\+/, "")}`} telHref={telHref} pageType="home" layout="bar" />
        </div>
      </section>

      {/* HOW IT WORKS: three steps. */}
      <section aria-labelledby="how" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 id="how" className="font-display text-3xl sm:text-4xl">{c.howTitle}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {c.howSteps.map((s, i) => {
              const Icon = STEP_ICONS[i % STEP_ICONS.length];
              return (
                <li key={s.title} className="rounded-2xl border border-sand-200 bg-sand-50 p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-saffron-600 text-ink">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-extrabold uppercase tracking-wider text-gold-700">{en ? `Step ${i + 1}` : `Étape ${i + 1}`}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* POPULAR TRIPS */}
      {popular.length > 0 && (
        <section aria-labelledby="popular" className="bg-sand-100">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <h2 id="popular" className="font-display text-3xl sm:text-4xl">{en ? "Popular trips" : "Trajets populaires"}</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {popular.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="group flex min-h-20 items-center gap-4 rounded-2xl border border-sand-200 bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-ocean-600 hover:shadow-lift"
                  >
                    <span className="grid gap-1 text-[0.95rem] font-bold leading-snug">
                      <span className="flex items-center gap-2">
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-saffron-600 text-[0.65rem] font-extrabold text-ocean-900">A</span>
                        {placeLabel(p.from)}
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ocean-800 text-[0.65rem] font-extrabold text-white">B</span>
                        {placeLabel(p.to)}
                      </span>
                    </span>
                    <ArrowIcon className="ml-auto h-5 w-5 shrink-0 text-ocean-700 transition group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FLEET: the three vehicle types (no capacities or prices until the owner confirms them). */}
      <section aria-labelledby="fleet" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 id="fleet" className="font-display text-3xl sm:text-4xl">{fleet.title}</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{fleet.intro}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {VEHICLE_TYPES.map((v, i) => (
              <li key={v.id} className="flex flex-col rounded-2xl border border-sand-200 bg-sand-50 p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-ocean-900 text-saffron-600">
                    <CarIcon className="h-6 w-6" />
                  </span>
                  <span aria-hidden="true" className="flex gap-1">
                    {Array.from({ length: 3 }, (_, k) => (
                      <span key={k} className={`h-2 w-5 rounded-full ${k <= i ? "bg-saffron-600" : "bg-sand-200"}`} />
                    ))}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-extrabold">{v.name[lang]}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-soft">{v.forWhom[lang]}</p>
                <p className="mt-auto border-t border-sand-200 pt-4 text-sm">
                  <span className="font-bold uppercase tracking-wider text-gold-700">{fleet.examples}</span>
                  <br />
                  <span className="font-semibold">{v.examples}</span> <span className="text-ink-soft">{en ? "or similar" : "ou similaire"}</span>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-start gap-2 text-ink-soft">
            <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" />
            {fleet.note}
          </p>
        </div>
      </section>

      {/* BASES: the six bases north → south, like a map. */}
      <section aria-labelledby="bases" className="relative overflow-hidden bg-saffron-600 text-ink">
        <div aria-hidden="true" className="zellige absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 py-12">
          <div className="grid gap-3 md:grid-cols-[1fr_1.2fr] md:items-end">
            <h2 id="bases" className="font-display text-3xl sm:text-4xl">{basesUi.title}</h2>
            <p className="max-w-xl font-medium leading-relaxed text-ink/80">{basesUi.body}</p>
          </div>
          <ol className="relative mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0">
            <span aria-hidden="true" className="absolute left-[8%] right-[8%] top-7 hidden border-t-2 border-dashed border-ink/40 lg:block" />
            {bases.map((b) => (
              <li key={b.code} className="relative flex items-center gap-3 rounded-2xl bg-white/90 p-3 shadow-soft lg:flex-col lg:gap-2 lg:bg-transparent lg:p-0 lg:text-center lg:shadow-none">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-saffron-600 ring-4 ring-saffron-600 lg:h-14 lg:w-14">
                  <PlaneIcon className="h-6 w-6" />
                </span>
                <span className="grid leading-tight">
                  <span className="font-extrabold">{b.city}</span>
                  <span className="text-sm font-semibold text-ink/70">{basesUi.base} · {b.code}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* AIRPORTS */}
      <section id="airports" aria-labelledby="cities" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="cities" className="font-display text-3xl sm:text-4xl">{c.citiesTitle}</h2>
            <Link href={pathFor("flights", lang)} className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-ink px-4 font-bold transition hover:bg-ink hover:text-saffron-600">
              <PlaneIcon className="h-4 w-4" /> {en ? "Live arrivals & departures" : "Arrivées et départs en direct"}
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {cities.map((city) => (
              <article key={city.code} className="flex flex-col rounded-2xl border border-sand-200 bg-white p-5 shadow-soft">
                <div className="flex items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ocean-50 text-ocean-700">
                    <PlaneIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold leading-tight">
                      {city.title} <span className="text-ink-soft">({city.code})</span>
                    </h3>
                    <p className="text-sm text-ink-soft">{city.name}</p>
                  </div>
                </div>
                {city.local.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {city.local.map((r) => (
                      <li key={r.id}>
                        <Link
                          href={`/${lang}/${r.slugs[lang]}/`}
                          className="inline-flex min-h-9 items-center rounded-lg bg-sand-100 px-3 text-sm font-semibold text-ocean-800 transition hover:bg-ocean-800 hover:text-white"
                        >
                          {r.shortName[lang]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {city.hubHref && (
                  <Link
                    href={city.hubHref}
                    className="group mt-auto flex min-h-12 items-center justify-between gap-2 border-t border-sand-200 pt-3 font-bold text-ocean-700 transition hover:text-ocean-900"
                    style={{ marginTop: city.local.length ? undefined : "1rem" }}
                  >
                    {en ? "All transfers from this airport" : "Tous les transferts depuis cet aéroport"}
                    <ArrowIcon className="h-5 w-5 transition group-hover:translate-x-1" />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BETWEEN TOWNS */}
      <section aria-labelledby="towns" className="bg-ocean-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <h2 id="towns" className="font-display text-3xl sm:text-4xl">{en ? "Taxi between towns" : "Taxi entre villes"}</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-ocean-100">
                {en
                  ? "Not going to the airport? Our drivers take you from one town to another, door to door, in a car for your group only."
                  : "Vous n'allez pas à l'aéroport ? Nos chauffeurs vous conduisent d'une ville à l'autre, de porte à porte, dans une voiture pour votre groupe seulement."}
              </p>
            </div>
            <Link
              href={pathFor("driver", lang)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-saffron-600 px-5 font-extrabold text-ocean-900 transition hover:bg-saffron-400"
            >
              {en ? "All trips between towns" : "Tous les trajets entre villes"}
              <ArrowIcon className="h-5 w-5" />
            </Link>
          </div>
          <ul className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {towns.map((t) => (
              <li key={t.id}>
                <Link
                  href={pathFor(`town:${t.id}`, lang)}
                  className="flex min-h-12 items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/5 px-4 font-semibold transition hover:border-saffron-400 hover:bg-white/10"
                >
                  {t.from[lang]} → {t.to[lang]}
                  <ArrowIcon className="h-4 w-4 shrink-0 text-saffron-400" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PLACES TO VISIT: six favourite destinations, each page leading to a transfer booking. */}
      <section aria-labelledby="visit" className="bg-sand-100">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <h2 id="visit" className="font-display text-3xl sm:text-4xl">{en ? "Places to visit in Morocco" : "Que visiter au Maroc"}</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
                {en
                  ? "Ideas for your trip, from the blue town to the Sahara dunes. We drive you there from the airport or your hotel."
                  : "Des idées pour votre voyage, de la ville bleue aux dunes du Sahara. Nous vous y conduisons depuis l'aéroport ou votre hôtel."}
              </p>
            </div>
            <Link
              href={pathFor("destinations", lang)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-clay-600 px-5 font-extrabold text-white transition hover:bg-clay-700"
            >
              {en ? `All ${MOROCCO_DESTINATIONS.length} destinations` : `Les ${MOROCCO_DESTINATIONS.length} destinations`}
              <ArrowIcon className="h-5 w-5" />
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_DESTINATIONS.map((id) => (
              <li key={id}>
                <DestinationCard d={getMoroccoDestination(id)!} locale={lang} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROMISES */}
      <section aria-labelledby="trust" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 id="trust" className="font-display text-3xl sm:text-4xl">{c.trustTitle}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {c.trustPoints.map((p, i) => {
              const Icon = TRUST_ICONS[i % TRUST_ICONS.length];
              return (
                <li key={p} className="flex gap-4 rounded-2xl border border-sand-200 bg-sand-50 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-saffron-600/15 text-ocean-800">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="leading-relaxed">{p}</p>
                </li>
              );
            })}
          </ul>
          <Link href={pathFor("how", lang)} className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-ocean-700 underline-offset-4 hover:underline">
            {en ? "Read how booking works" : "Lire comment fonctionne la réservation"}
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* FAQ: confirmed facts only (see src/content/home-extra.ts). */}
      <section className="bg-sand-100">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <Faq title={faq.title} items={faq.items.map((f) => ({ ...f, action: false }))} />
        </div>
      </section>

      <CallToAction locale={lang} title={UI[lang].direct.title} body={UI[lang].direct.note} bg="bg-white" />
      <FloatingWhatsApp href={wa} label={en ? "Book on WhatsApp" : "Réserver sur WhatsApp"} lang={lang} pageType="home" />
      <JsonLd data={websiteJsonLd(lang)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </PageShell>
  );
}
