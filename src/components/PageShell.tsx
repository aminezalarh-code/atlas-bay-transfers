import type { Locale } from "@/types";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { organizationJsonLd } from "@/lib/seo";
import { config } from "@/lib/config";

export function PageShell({ locale, pageId, children }: { locale: Locale; pageId: string; children: React.ReactNode }) {
  return (
    <>
      {(config.testingOffers || config.qaFixtureLaunch) && (
        <div className="bg-warn-700 px-4 py-1.5 text-center text-xs font-bold uppercase tracking-wider text-white">
          {config.qaFixtureLaunch
            ? locale === "en" ? "QA fixture build — fake partner on a test domain" : "Version QA — partenaire fictif sur un domaine de test"
            : locale === "en" ? "Test build — internal attribution test links" : "Version de test — liens de suivi internes"}
        </div>
      )}
      {config.demoFixtures && (
        <div className="bg-warn-700 px-4 py-1.5 text-center text-xs font-bold uppercase tracking-wider text-white">
          {locale === "en" ? "Demo build — sample data, not a live booking site" : "Version démo — données d'exemple, réservation non active"}
        </div>
      )}
      <SiteHeader locale={locale} pageId={pageId} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter locale={locale} />
      <JsonLd data={organizationJsonLd(locale)} />
    </>
  );
}
