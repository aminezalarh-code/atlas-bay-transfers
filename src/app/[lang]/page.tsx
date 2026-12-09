import type { Metadata } from "next";
import Link from "next/link";
import type { Locale } from "@/types";
import { getPage, pathFor } from "@/lib/pages";
import { buildMetadata, websiteJsonLd, hubPageId } from "@/lib/seo";
import { tripOptions, selectorLabels } from "@/lib/trips";
import { HOME } from "@/content/pages";
import { UI } from "@/content/ui";
import { PageShell } from "@/components/PageShell";
import { TripSelector } from "@/components/TripSelector";
import { BasesMap } from "@/components/BasesMap";
import { CallToAction } from "@/components/CallToAction";
import { JsonLd } from "@/components/JsonLd";
import { ArrowIcon, ClockIcon, ShieldIcon, InfoIcon, PlaneIcon } from "@/components/Icons";
import { ROUTES, hubRoute } from "@/data/routes";
import { config } from "@/lib/config";
import { isLinkable } from "@/lib/launch";
import { AIRPORTS, DESTINATIONS } from "@/data/airports";
import { COMPANY } from "@/data/company";

type Params = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  return buildMetadata(getPage("home")!, lang, HOME[lang]);
}

const TRUST_ICONS = [ShieldIcon, ClockIcon, InfoIcon];

export default async function HomePage({ params }: Params) {
  const { lang } = await params;
  const c = HOME[lang];
  const en = lang === "en";
  const blurbs: Record<string, string> = { AGA: c.agadirBlurb, RAK: c.marrakechBlurb };
  const cities = AIRPORTS.map((a) => {
    const others = DESTINATIONS.filter((d) => d.airport === a.code && !d.isAirportCity && !d.traits.includes("big_city")).map((d) => d.name[lang]);
    const generic = en
      ? `${a.name.en}. Transfers to ${a.city.en} hotels${others.length ? `, ${others.join(", ")}` : ""} and Morocco's other big cities, and back to the airport.`
      : `${a.name.fr}. Transferts vers les hôtels ${a.cityOf.fr}${others.length ? `, ${others.join(", ")}` : ""} et les autres grandes villes du Maroc, et retour à l'aéroport.`;
    const hubOpen = isLinkable(hubRoute(a.code), config);
    return {
      code: a.code,
      city: a.city[lang],
      allLabel: en ? `All ${a.city.en} airport transfers` : `Tous les transferts aéroport ${a.cityOf.fr}`,
      title: en ? `${a.city.en} airport transfers` : `Transferts aéroport ${a.cityOf.fr}`,
      blurb: blurbs[a.code] ?? generic,
      hubHref: hubOpen ? pathFor(hubPageId(a.code), lang) : null,
    };
  });

  return (
    <PageShell locale={lang} pageId="home">
      {/* HERO: promise + trip finder on the left, the six bases on the right. */}
      <section className="zellige relative overflow-hidden bg-sand-100">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-saffron-300/40 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-4 pb-14 pt-8 sm:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-clay-600 shadow-soft">
              <span className="h-2 w-2 rounded-full bg-clay-500" aria-hidden="true" />
              {COMPANY.openingHours[lang]} · {COMPANY.phoneDisplay}
            </p>
            <h1 className="mt-4 font-display text-[2.4rem] font-semibold leading-[1.05] text-ink sm:text-6xl">{c.h1}</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">{c.lead}</p>
            <div className="mt-7">
              <TripSelector options={tripOptions(lang)} labels={selectorLabels(lang)} />
            </div>
          </div>
          <div className="animate-rise [animation-delay:150ms] mx-auto w-full max-w-sm lg:max-w-none">
            <div className="rounded-card border border-white/70 bg-white/60 p-4 shadow-lift backdrop-blur-sm">
              <p className="px-2 pt-1 font-display text-lg font-semibold text-ocean-800">{en ? "Our six bases" : "Nos six bases"}</p>
              <BasesMap
                locale={lang}
                title={en ? "Map of our bases near six Moroccan airports" : "Carte de nos bases près de six aéroports marocains"}
                bases={cities.map((x) => ({ code: x.code, label: x.city, href: x.hubHref }))}
              />
            </div>
          </div>
        </div>
      </section>

      {/* PROMISES */}
      <section aria-labelledby="trust" className="bg-sand-50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 id="trust" className="font-display text-3xl font-semibold sm:text-4xl">{c.trustTitle}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {c.trustPoints.map((p, i) => {
              const Icon = TRUST_ICONS[i % TRUST_ICONS.length];
              return (
                <li key={p} className="flex gap-4 rounded-card border border-sand-200 bg-white p-6 shadow-soft">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ocean-50 text-ocean-700">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="leading-relaxed text-ink">{p}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* AIRPORTS */}
      <section id="airports" aria-labelledby="cities" className="bg-sand-100">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 id="cities" className="font-display text-3xl font-semibold sm:text-4xl">{c.citiesTitle}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cities.map((city) => {
              // Production links only to launched directions; demo/staging show the whole network.
              const outbound = ROUTES.filter((r) => r.airport === city.code && r.direction === "from_airport" && isLinkable(r, config));
              const isCity = (id: string) => DESTINATIONS.some((d) => d.airport === city.code && d.id === id && d.traits.includes("big_city"));
              const local = outbound.filter((r) => !isCity(r.destinationId) && !r.isHub);
              const cityRoutes = outbound.filter((r) => isCity(r.destinationId));
              return (
                <article key={city.code} className="group flex flex-col rounded-card border border-sand-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
                  <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-clay-50 px-2.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-clay-600">
                    <PlaneIcon className="h-3.5 w-3.5" /> {city.code}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight">{city.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{city.blurb}</p>
                  {local.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {local.map((r) => (
                        <li key={r.id}>
                          <Link
                            href={`/${lang}/${r.slugs[lang]}/`}
                            className="inline-flex min-h-10 items-center rounded-full bg-ocean-50 px-3.5 text-sm font-semibold text-ocean-800 transition hover:bg-ocean-700 hover:text-white"
                          >
                            {r.shortName[lang]}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {cityRoutes.length > 0 && (
                    <>
                      <p className="mt-4 text-xs font-bold uppercase tracking-wider text-ink-soft">
                        {en ? "To other big cities" : "Vers les autres grandes villes"}
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {cityRoutes.map((r) => (
                          <li key={r.id}>
                            <Link
                              href={`/${lang}/${r.slugs[lang]}/`}
                              className="inline-flex min-h-10 items-center rounded-full border border-sand-200 px-3.5 text-sm font-semibold text-ink-soft transition hover:border-ocean-700 hover:text-ocean-800"
                            >
                              {r.shortName[lang]}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {city.hubHref && (
                    <Link
                      href={city.hubHref}
                      className="mt-auto inline-flex min-h-12 items-center justify-between gap-2 border-t border-sand-200 pt-4 font-bold text-clay-600 transition hover:text-clay-700"
                    >
                      {city.allLabel}
                      <ArrowIcon className="h-5 w-5 transition group-hover:translate-x-1" />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TOWN TO TOWN */}
      <section aria-labelledby="towns" className="bg-sand-50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="grid gap-6 rounded-card border border-sand-200 bg-white p-6 shadow-soft sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 id="towns" className="font-display text-3xl font-semibold">
                {en ? "Not going to the airport?" : "Vous n'allez pas à l'aéroport ?"}
              </h2>
              <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">
                {en
                  ? "Our drivers also take you from one town to another: Taghazout to Essaouira, Chefchaouen to Akchour, Meknes to Ifrane and more."
                  : "Nos chauffeurs vous conduisent aussi d'une ville à l'autre : Taghazout–Essaouira, Chefchaouen–Akchour, Meknès–Ifrane et plus."}
              </p>
            </div>
            <Link
              href={pathFor("driver", lang)}
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-ocean-700 px-6 font-bold text-white shadow-soft transition hover:bg-ocean-800"
            >
              {en ? "Private driver between towns" : "Chauffeur privé entre villes"}
              <ArrowIcon className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section aria-labelledby="how" className="relative overflow-hidden bg-ocean-800 text-white">
        <div aria-hidden="true" className="zellige-light absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 py-16">
          <h2 id="how" className="font-display text-3xl font-semibold sm:text-4xl">{c.howTitle}</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
            {c.howSteps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="font-display text-6xl font-semibold leading-none text-saffron-400/90">{i + 1}</span>
                <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ocean-100">{s.body}</p>
              </li>
            ))}
          </ol>
          <Link
            href={pathFor("how", lang)}
            className="mt-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-5 font-semibold transition hover:bg-white hover:text-ocean-800"
          >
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
