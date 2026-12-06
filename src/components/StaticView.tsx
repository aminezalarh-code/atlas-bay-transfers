import type { Locale } from "@/types";
import type { PageDef } from "@/lib/pages";
import type { StaticContent } from "@/content/pages";
import { UI } from "@/content/ui";
import { BRAND } from "@/lib/config";
import { breadcrumbs, breadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContentSections } from "@/components/ContentSections";
import { JsonLd } from "@/components/JsonLd";

export function StaticView({ page, locale, content }: { page: PageDef; locale: Locale; content: StaticContent }) {
  const crumbs = breadcrumbs(page, locale, content.h1);
  const introClass = content.draft
    ? "mt-4 rounded-lg border-2 border-dashed border-warn-700 bg-warn-50 p-3 font-semibold text-warn-700"
    : "mt-4 text-lg leading-relaxed text-ink-soft";
  return (
    <>
      <section className="bg-sand-100">
        <div className="mx-auto max-w-3xl px-4 pb-10 pt-4 sm:pt-8">
          <Breadcrumbs crumbs={crumbs} label={UI[locale].nav.breadcrumb} />
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">{content.h1}</h1>
          <p className={introClass}>{content.intro}</p>
        </div>
      </section>
      <section className="bg-sand-50">
        <div className="mx-auto grid max-w-3xl gap-10 px-4 py-12">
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
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
