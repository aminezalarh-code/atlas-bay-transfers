import type { Metadata } from "next";
import Link from "next/link";
import type { Locale } from "@/types";
import { getPage, pathFor } from "@/lib/pages";
import { buildMetadata, websiteJsonLd, HUB_PAGE_BY_CITY } from "@/lib/seo";
import { tripOptions, selectorLabels } from "@/lib/trips";
import { HOME } from "@/content/pages";
import { PageShell } from "@/components/PageShell";
import { TripSelector } from "@/components/TripSelector";
import { JsonLd } from "@/components/JsonLd";
import { PUBLISHED_ROUTES } from "@/data/routes";

type Params = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  return buildMetadata(getPage("home")!, lang, HOME[lang]);
}

export default async function HomePage({ params }: Params) {
  const { lang } = await params;
  const c = HOME[lang];
  const cities = [
    { id: "agadir" as const, name: "Agadir", code: "AGA", blurb: c.agadirBlurb },
    { id: "marrakech" as const, name: "Marrakech", code: "RAK", blurb: c.marrakechBlurb },
  ];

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
              const routes = PUBLISHED_ROUTES.filter((r) => r.city === city.id && r.direction === "from_airport");
              return (
                <article key={city.id} className="rounded-2xl border border-sand-200 bg-white p-6">
                  <p className="text-sm font-bold tracking-widest text-clay-600">{city.code}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold">
                    <Link href={pathFor(HUB_PAGE_BY_CITY[city.id], lang)} className="hover:underline">
                      {lang === "en" ? `${city.name} airport transfers` : `Transferts aéroport de ${city.name}`}
                    </Link>
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{city.blurb}</p>
                  <ul className="mt-4 grid gap-2">
                    {routes.map((r) => (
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
