import type { Locale } from "@/types";
import type { PageDef } from "@/lib/pages";
import type { StaticContent } from "@/content/pages";
import { UI } from "@/content/ui";
import { BRAND } from "@/lib/config";
import { breadcrumbs, breadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContentSections } from "@/components/ContentSections";
import { JsonLd } from "@/components/JsonLd";
import { CallToAction } from "@/components/CallToAction";
import { TownTripForm } from "@/components/TownTripForm";
import Link from "next/link";
import { TOWN_ROUTES } from "@/data/town-routes";
import { pathFor } from "@/lib/pages";
import { COMPANY, telHref } from "@/data/company";

export function StaticView({ page, locale, content }: { page: PageDef; locale: Locale; content: StaticContent }) {
  const crumbs = breadcrumbs(page, locale, content.h1);
  const introClass = content.draft
    ? "mt-4 rounded-lg border-2 border-dashed border-warn-700 bg-warn-50 p-3 font-semibold text-warn-700"
    : "mt-5 text-lg leading-relaxed text-ink-soft sm:text-xl";
  return (
    <>
      <section className="zellige relative overflow-hidden bg-sand-100">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-saffron-300/40 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4 pb-12 pt-5 sm:pt-8">
          <Breadcrumbs crumbs={crumbs} label={UI[locale].nav.breadcrumb} />
          <h1 className="mt-4 animate-rise font-display text-[2.1rem] font-semibold leading-[1.08] sm:text-5xl">{content.h1}</h1>
          <p className={introClass}>{content.intro}</p>
          {page.kind === "driver" && (
            <div className="mt-7 animate-rise [animation-delay:120ms]">
              <TownTripForm lang={locale} waBase={`https://wa.me/${COMPANY.phoneE164.replace(/^\+/, "")}`} telHref={telHref} />
            </div>
          )}
          {page.kind === "driver" && (
            <nav aria-labelledby="town-pages" className="mt-8">
              <h2 id="town-pages" className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                {locale === "en" ? "Private taxi pages for the most searched trips" : "Pages taxi privé des trajets les plus recherchés"}
              </h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {TOWN_ROUTES.map((t) => (
                  <li key={t.id}>
                    <Link
                      href={pathFor(`town:${t.id}`, locale)}
                      className="flex min-h-12 items-center justify-between gap-2 rounded-xl border border-sand-200 bg-white px-4 py-2.5 font-semibold text-ocean-800 shadow-soft transition hover:border-ocean-600 hover:bg-ocean-50"
                    >
                      {locale === "en" ? `${t.from.en} to ${t.to.en} taxi` : `Taxi ${t.from.fr} – ${t.to.fr}`}
                      <span aria-hidden="true" className="text-clay-500">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </section>
      <section className="bg-sand-50">
        <div className="mx-auto grid max-w-3xl gap-12 px-4 py-14">
          <ContentSections sections={content.sections} />
          {page.kind === "contact" && BRAND.contactEmail && (
            <p className="text-lg">
              <a href={`mailto:${BRAND.contactEmail}`} className="font-semibold text-ocean-700 underline">
                {BRAND.contactEmail}
              </a>
            </p>
          )}
        </div>
      </section>
      {page.kind !== "driver" && <CallToAction locale={locale} title={UI[locale].direct.title} body={UI[locale].direct.note} />}
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
