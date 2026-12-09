import Link from "next/link";
import type { Locale } from "@/types";
import type { PageDef } from "@/lib/pages";
import { pathFor, routePath } from "@/lib/pages";
import { getTownRoute, TOWN_ROUTES } from "@/data/town-routes";
import { getRoute } from "@/data/routes";
import { TOWN_CONTENT } from "@/content/town-routes";
import { DRIVER_UI } from "@/content/driver";
import { UI } from "@/content/ui";
import { COMPANY, VEHICLE_TYPES, telHref, whatsappHref } from "@/data/company";
import { breadcrumbs, breadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContentSections } from "@/components/ContentSections";
import { DirectBooking } from "@/components/DirectBooking";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { ArrowIcon, CarIcon, PinIcon, PlaneIcon } from "@/components/Icons";

/** Town-to-town private taxi page: one town pair, both directions, booked on WhatsApp or by phone. */
export function TownRouteView({ page, locale }: { page: PageDef; locale: Locale }) {
  const town = getTownRoute(page.townId)!;
  const content = TOWN_CONTENT[town.id][locale];
  const ui = UI[locale];
  const d = ui.direct;
  const en = locale === "en";
  const crumbs = breadcrumbs(page, locale, `${town.from[locale]} → ${town.to[locale]}`);
  const wa = whatsappHref(DRIVER_UI[locale].message(town.from[locale], town.to[locale]));
  const booking = (placement: string, compact?: boolean) => (
    <DirectBooking
      whatsappHref={wa}
      telHref={telHref}
      whatsappLabel={d.whatsapp}
      callLabel={d.call}
      routeId={`town-${town.id}`}
      lang={locale}
      pageType="town"
      placement={placement}
      compact={compact}
    />
  );
  const faq = content.faq.map((f) => ({ q: f.q, a: f.a, action: f.topic === "cost" }));
  const airportRoute = town.airportRouteId ? getRoute(town.airportRouteId) : undefined;
  // Related trips first: pairs that share a town with this one (start or end), then fill up to 8.
  const shares = (t: typeof town) => [t.from.en, t.to.en].some((x) => x === town.from.en || x === town.to.en);
  const rest = TOWN_ROUTES.filter((t) => t.id !== town.id);
  const others = [...rest.filter(shares), ...rest.filter((t) => !shares(t))].slice(0, 8);

  return (
    <>
      <section className="zellige relative overflow-hidden bg-saffron-600">
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-5 sm:pt-8">
          <Breadcrumbs crumbs={crumbs} label={ui.nav.breadcrumb} />
          <h1 className="mt-4 max-w-3xl animate-rise font-display text-[2.1rem] font-semibold leading-[1.08] sm:text-5xl">{content.h1}</h1>
          <div className="mt-6 grid max-w-3xl animate-rise overflow-hidden rounded-card border border-white/80 bg-white shadow-soft [animation-delay:100ms] sm:grid-cols-[1fr_auto_1fr]">
            {[
              { label: en ? "Pickup" : "Prise en charge", town: town.from[locale], tone: "bg-ocean-50 text-ocean-700" },
              null,
              { label: en ? "Drop-off" : "Dépose", town: town.to[locale], tone: "bg-clay-50 text-clay-600" },
            ].map((x, i) =>
              x ? (
                <div key={i} className="flex items-start gap-3 p-4 sm:p-5">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${x.tone}`}>
                    <PinIcon />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-ink-soft">{x.label}</span>
                    <span className="mt-0.5 block font-semibold leading-snug">
                      {x.town}
                      <span className="block text-sm font-normal text-ink-soft">{en ? "your hotel, riad or address" : "votre hôtel, riad ou adresse"}</span>
                    </span>
                  </span>
                </div>
              ) : (
                <div key={i} aria-hidden="true" className="relative flex items-center justify-center px-2 text-clay-500">
                  <span className="absolute inset-x-4 top-0 border-t-2 border-dashed border-sand-200 sm:inset-x-auto sm:inset-y-3 sm:left-1/2 sm:top-auto sm:border-l-2 sm:border-t-0" />
                  <span className="relative grid h-9 w-9 place-items-center rounded-full bg-clay-50">
                    <ArrowIcon className="h-5 w-5 rotate-90 sm:rotate-0" />
                  </span>
                </div>
              ),
            )}
          </div>
          <p className="mt-4 text-sm font-semibold text-ink-soft">
            {en ? `Also ${town.to.en} → ${town.from.en}: same booking, ask on WhatsApp.` : `Aussi ${town.to.fr} → ${town.from.fr} : même réservation, demandez sur WhatsApp.`}
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-x-12 px-4 lg:grid-cols-[minmax(0,1fr)_25rem]">
        <p className="pt-10 text-lg leading-relaxed text-ink lg:col-start-1 lg:text-xl lg:leading-relaxed">{content.answer}</p>

        <aside className="pt-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-10" aria-label={d.title}>
          <div className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-card border border-sand-200 bg-white shadow-lift">
              <div className="zellige-light bg-ocean-800 p-5 text-white">
                <p className="font-display text-xl font-semibold">{d.title}</p>
                <p className="mt-1 text-sm text-ocean-100">
                  {COMPANY.openingHours[locale]} · {COMPANY.phoneDisplay}
                </p>
              </div>
              <div className="p-5">
                {booking("hero")}
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{DRIVER_UI[locale].note}</p>
                <h2 className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">{d.vehiclesTitle}</h2>
                <ul className="mt-2 grid gap-2">
                  {VEHICLE_TYPES.map((v) => (
                    <li key={v.id} className="flex gap-3 rounded-xl bg-sand-50 px-3.5 py-2.5">
                      <CarIcon className="mt-0.5 h-5 w-5 shrink-0 text-ocean-700" />
                      <span>
                        <span className="font-semibold">{v.name[locale]}</span>
                        <span className="block text-sm text-ink-soft">{v.forWhom[locale]}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">{d.vehicleNote}</p>
              </div>
            </div>
          </div>
        </aside>

        <div className="grid min-w-0 gap-12 pb-16 pt-10 lg:col-start-1">
          <ContentSections sections={content.sections} />
          <Faq title={ui.faqTitle} items={faq} action={booking("faq")} />
          <nav aria-labelledby="town-related" className="grid gap-5">
            <h2 id="town-related" className="font-display text-2xl font-semibold sm:text-3xl">
              {en ? "Other trips" : "Autres trajets"}
            </h2>
            {airportRoute && (
              <Link
                href={routePath(airportRoute, locale)}
                className="group flex min-h-14 items-center gap-3 rounded-xl border border-sand-200 bg-white px-4 py-3 font-semibold text-ocean-800 shadow-soft transition hover:border-ocean-600 hover:bg-ocean-50"
              >
                <PlaneIcon className="h-5 w-5 shrink-0 text-clay-500" />
                <span className="flex-1">
                  {en ? "Arriving by plane? " : "Vous arrivez en avion ? "}
                  {airportRoute.name[locale]}
                </span>
                <ArrowIcon className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" />
              </Link>
            )}
            <ul className="flex flex-wrap gap-2">
              {others.map((t) => (
                <li key={t.id}>
                  <Link
                    href={pathFor(`town:${t.id}`, locale)}
                    className="inline-flex min-h-10 items-center rounded-full bg-ocean-50 px-3.5 text-sm font-semibold text-ocean-800 transition hover:bg-ocean-700 hover:text-white"
                  >
                    {t.from[locale]} → {t.to[locale]}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={pathFor("driver", locale)}
                  className="inline-flex min-h-10 items-center rounded-full border border-sand-300 px-3.5 text-sm font-semibold text-ink-soft transition hover:border-ocean-700 hover:text-ocean-800"
                >
                  {en ? "Another trip between towns" : "Un autre trajet entre villes"}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="h-24 lg:hidden" aria-hidden="true" />
      <div
        className="fixed inset-x-0 bottom-0 z-20 border-t border-sand-200 bg-white/90 px-4 pt-2.5 shadow-[0_-8px_24px_-12px_rgb(23_34_44/0.25)] backdrop-blur-md lg:hidden"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 0.5rem)" }}
      >
        {booking("sticky", true)}
      </div>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}
