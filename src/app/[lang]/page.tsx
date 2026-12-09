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
import { AIRPORTS, DESTINATIONS } from "@/data/airports";
import { TOWN_ROUTES } from "@/data/town-routes";
import { COMPANY, telHref } from "@/data/company";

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

  return (
    <PageShell locale={lang} pageId="home">
      {/* HERO: taxi-yellow band, promise on the left, the A → B booking box on the right. */}
      <section className="relative bg-saffron-600 text-ink">
        <div aria-hidden="true" className="zellige absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl gap-6 px-4 pb-12 pt-7 sm:pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-x-12 lg:gap-y-5 lg:pb-16">
          <div className="animate-rise lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.2em] text-ink">
              <span className="h-2 w-2 rounded-full bg-ink" aria-hidden="true" />
              {COMPANY.openingHours[lang]} · {COMPANY.phoneDisplay}
            </p>
            <h1 className="mt-4 font-display text-[2.1rem] leading-[1.08] sm:text-5xl">{c.h1}</h1>
          </div>
          {/* Phones: the booking box comes right after the headline; the lead and ticks follow. */}
          <div className="animate-rise [animation-delay:120ms] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <TripPlanner lang={lang} data={planner} waBase={`https://wa.me/${COMPANY.phoneE164.replace(/^\+/, "")}`} telHref={telHref} pageType="home" />
          </div>
          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <p className="max-w-xl text-base font-medium leading-relaxed text-ink/80 sm:text-lg">{c.lead}</p>
            <ul className="mt-6 grid gap-2 text-[0.95rem] font-semibold sm:grid-cols-3 lg:grid-cols-1">
              {ticks.map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-sm font-extrabold text-saffron-600">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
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

      {/* AIRPORTS */}
      <section id="airports" aria-labelledby="cities" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 id="cities" className="font-display text-3xl sm:text-4xl">{c.citiesTitle}</h2>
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

      <CallToAction locale={lang} title={UI[lang].direct.title} body={UI[lang].direct.note} />
      <JsonLd data={websiteJsonLd(lang)} />
    </PageShell>
  );
}
