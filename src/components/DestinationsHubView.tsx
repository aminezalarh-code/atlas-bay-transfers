import type { Locale } from "@/types";
import type { PageDef } from "@/lib/pages";
import { UI } from "@/content/ui";
import { DESTINATIONS_HUB } from "@/content/destinations";
import { DESTINATIONS_THEMES, MOROCCO_DESTINATIONS } from "@/data/destinations";
import { breadcrumbs, breadcrumbJsonLd } from "@/lib/seo";
import { pathFor } from "@/lib/pages";
import { absoluteUrl } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallToAction } from "@/components/CallToAction";
import { JsonLd } from "@/components/JsonLd";
import { DestinationCard } from "@/components/DestinationCard";

/** "Places to visit in Morocco": the 20 destinations grouped by theme, each card leading to its page. */
export function DestinationsHubView({ page, locale }: { page: PageDef; locale: Locale }) {
  const c = DESTINATIONS_HUB[locale];
  const crumbs = breadcrumbs(page, locale, c.h1);
  // Backgrounds alternate: saffron hero, then white / sand / white theme sections, CTA on sand.
  const bgs = ["bg-white", "bg-sand-100", "bg-white"];
  return (
    <>
      <section className="zellige relative overflow-hidden bg-saffron-600">
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-5 sm:pt-8">
          <Breadcrumbs crumbs={crumbs} label={UI[locale].nav.breadcrumb} />
          <h1 className="mt-4 max-w-3xl animate-rise font-display text-[2.3rem] font-semibold leading-[1.05] sm:text-6xl">{c.h1}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/80">{c.intro}</p>
          <nav aria-label={locale === "en" ? "Themes" : "Thèmes"} className="mt-6 flex flex-wrap gap-2">
            {DESTINATIONS_THEMES.map((t) => (
              <a key={t.id} href={`#${t.id}`} className="inline-flex min-h-11 items-center rounded-full bg-ink px-4 text-sm font-bold text-white transition hover:bg-ocean-800">
                {t.title[locale]}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {DESTINATIONS_THEMES.map((t, i) => {
        const list = MOROCCO_DESTINATIONS.filter((d) => d.theme === t.id);
        return (
          <section key={t.id} id={t.id} aria-labelledby={`${t.id}-title`} className={`${bgs[i % bgs.length]} scroll-mt-28`}>
            <div className="mx-auto max-w-6xl px-4 py-14">
              <h2 id={`${t.id}-title`} className="font-display text-3xl font-semibold sm:text-4xl">{t.title[locale]}</h2>
              <p className="mt-2 max-w-2xl text-lg text-ink-soft">{t.body[locale]}</p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((d, j) => (
                  <li key={d.id}>
                    <DestinationCard d={d} locale={locale} eager={i === 0 && j < 3} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <CallToAction locale={locale} title={UI[locale].direct.title} body={UI[locale].direct.note} bg="bg-sand-100" />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: c.h1,
          itemListElement: MOROCCO_DESTINATIONS.map((d, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: d.name[locale],
            url: absoluteUrl(pathFor(`destination:${d.id}`, locale)),
          })),
        }}
      />
    </>
  );
}
