import type { Metadata } from "next";
import Link from "next/link";
import type { Locale } from "@/types";
import { getPage, pathFor } from "@/lib/pages";
import { buildMetadata, websiteJsonLd, hubPageId } from "@/lib/seo";
import { tripOptions, selectorLabels } from "@/lib/trips";
import { HOME } from "@/content/pages";
import { PageShell } from "@/components/PageShell";
import { TripSelector } from "@/components/TripSelector";
import { JsonLd } from "@/components/JsonLd";
import { ROUTES, hubRoute } from "@/data/routes";
import { config } from "@/lib/config";
import { isLinkable } from "@/lib/launch";
import { AIRPORTS, DESTINATIONS } from "@/data/airports";

type Params = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  return buildMetadata(getPage("home")!, lang, HOME[lang]);
}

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
    return { code: a.code, title: en ? `${a.city.en} airport transfers` : `Transferts aéroport ${a.cityOf.fr}`, blurb: blurbs[a.code] ?? generic };
  });

  return (
    <PageShell locale={lang} pageId="home">
      <section className="bg-sand-100">
        <div className="mx-auto max-w-5xl px-4 pb-8 pt-6 sm:pt-12">
          <h1 className="font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">{c.h1}</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{c.lead}</p>
          <div className="mt-5">
            <TripSelector options={tripOptions(lang)} labels={selectorLabels(lang)} />
          </div>
        </div>
      </section>

      <section className="bg-sand-50" aria-labelledby="cities">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <h2 id="cities" className="font-display text-3xl font-bold">{c.citiesTitle}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {cities.map((city) => {
              // Production links only to launched directions; demo/staging show the whole network.
              const outbound = ROUTES.filter((r) => r.airport === city.code && r.direction === "from_airport" && isLinkable(r, config));
              const hubOpen = isLinkable(hubRoute(city.code), config);
              const isCity = (id: string) => DESTINATIONS.some((d) => d.airport === city.code && d.id === id && d.traits.includes("big_city"));
              const local = outbound.filter((r) => !isCity(r.destinationId));
              const cityRoutes = outbound.filter((r) => isCity(r.destinationId));
              return (
                <article key={city.code} className="rounded-2xl border border-sand-200 bg-white p-6">
                  <p className="text-sm font-bold tracking-widest text-clay-600">{city.code}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold">
                    {hubOpen ? (
                      <Link href={pathFor(hubPageId(city.code), lang)} className="hover:underline">
                        {city.title}
                      </Link>
                    ) : (
                      city.title
                    )}
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{city.blurb}</p>
                  <ul className="mt-4 grid gap-2">
                    {local.map((r) => (
                      <li key={r.id}>
                        <Link
                          href={`/${lang}/${r.slugs[lang]}/`}
                          className="flex min-h-11 items-center justify-between rounded-lg bg-sand-50 px-4 font-semibold text-ocean-800 hover:bg-ocean-50"
                        >
                          {r.name[lang]} <span aria-hidden="true">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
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
                              className="inline-flex min-h-11 items-center rounded-full border border-sand-200 px-4 text-sm font-semibold text-ocean-800 hover:bg-ocean-50"
                            >
                              {r.shortName[lang]}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-ocean-800 text-white" aria-labelledby="how">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <h2 id="how" className="font-display text-3xl font-bold">{c.howTitle}</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {c.howSteps.map((s, i) => (
              <li key={s.title}>
                <span className="text-sm font-bold text-sand-200">0{i + 1}</span>
                <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
                <p className="mt-1 leading-relaxed text-sand-100">{s.body}</p>
              </li>
            ))}
          </ol>
          <Link href={pathFor("how", lang)} className="mt-6 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            {lang === "en" ? "Read how booking and commission work" : "Lire comment fonctionnent la réservation et la commission"}
          </Link>
        </div>
      </section>

      <section className="bg-sand-100" aria-labelledby="trust">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <h2 id="trust" className="font-display text-3xl font-bold">{c.trustTitle}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {c.trustPoints.map((p) => (
              <li key={p} className="rounded-2xl bg-white p-5 leading-relaxed text-ink-soft">{p}</li>
            ))}
          </ul>
        </div>
      </section>
      <JsonLd data={websiteJsonLd(lang)} />
    </PageShell>
  );
}
