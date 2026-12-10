import Link from "next/link";
import type { Locale } from "@/types";
import type { PageDef } from "@/lib/pages";
import { pathFor } from "@/lib/pages";
import { UI } from "@/content/ui";
import { ATTRACTION_COPY } from "@/content/place-copy";
import { attractionExtras } from "@/content/attractions";
import { ATTRACTIONS, getAttraction } from "@/data/attractions";
import { ATTRACTION_PHOTOS } from "@/data/attraction-photos";
import { ATTRACTION_VIDEOS } from "@/data/attraction-videos";
import { getMoroccoDestination } from "@/data/destinations";
import { DESTINATION_PHOTOS } from "@/data/destination-photos";
import { COMPANY, telHref } from "@/data/company";
import { plannerData } from "@/lib/planner";
import { shortName } from "@/content/destinations";
import { getAirport } from "@/data/airports";
import { TripPlanner } from "@/components/TripPlanner";
import { config } from "@/lib/config";
import { absoluteUrl, breadcrumbs, breadcrumbJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { CallToAction } from "@/components/CallToAction";
import { JsonLd } from "@/components/JsonLd";
import { TrackedWhatsApp } from "@/components/TrackedWhatsApp";
import { PhotoCredit } from "@/components/PhotoCredit";
import { GettingThere } from "@/components/GettingThere";
import { VideoFacade } from "@/components/VideoFacade";
import { ArrowIcon, ChatIcon } from "@/components/Icons";

/** Image of a place page: its own photo, or the destination photo when the place has none. */
export function attractionImage(id: string): { path: string; card: string; own: boolean } {
  const at = getAttraction(id)!;
  const own = Boolean(ATTRACTION_PHOTOS[id]);
  return own
    ? { path: `/media/places/${id}.jpg`, card: `/media/places/${id}-card.jpg`, own }
    : { path: `/media/destinations/${at.destinationId}.jpg`, card: `/media/destinations/${at.destinationId}-card.jpg`, own };
}

/**
 * Page of one famous place: photo, our own guide text, a YouTube video (loaded on click), how to get there
 * with our drivers, FAQ and the other places of the same destination. Built to catch searches like
 * "jardin majorelle marrakech" and turn them into taxi bookings.
 */
export function AttractionView({ page, locale }: { page: PageDef; locale: Locale }) {
  const at = getAttraction(page.attractionId)!;
  const d = getMoroccoDestination(at.destinationId)!;
  const c = ATTRACTION_COPY[at.id][locale];
  const x = attractionExtras(at, locale);
  const en = locale === "en";
  const img = attractionImage(at.id);
  const credit = ATTRACTION_PHOTOS[at.id] ?? DESTINATION_PHOTOS[d.id];
  const alt = ATTRACTION_PHOTOS[at.id]?.alt[locale] ?? d.alt[locale];
  const video = ATTRACTION_VIDEOS[at.id];
  const crumbs = breadcrumbs(page, locale, c.name);
  const wa = `https://wa.me/${COMPANY.phoneE164.slice(1)}?text=${encodeURIComponent(x.waMessage)}`;
  const event = { route_id: page.id, lang: locale, page_type: "attraction" as const, booking_state: "direct" };
  const siblings = ATTRACTIONS.filter((o) => o.destinationId === d.id && o.id !== at.id);
  const faq = [...c.faq, x.taxiFaq];
  // Drop-off for the booking box: the place and its town ("Kasbah de Taourirt, Ouarzazate").
  const city = shortName(d, locale);
  // Pickup: our nearest base town ("Marrakech" for Imlil, "Agadir" for Timlalin), when the place has one.
  const base = d.bases[0] ? getAirport(d.bases[0]) : undefined;
  const pickUp = base ? base.city[locale] : "";
  const dropOff = c.name.toLowerCase().includes(city.toLowerCase()) ? c.name : `${c.name}, ${city}`;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ocean-900 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, image already sized */}
        <img src={`${config.basePath}${img.path}`} alt={alt} width={1600} height={900} fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ocean-900 via-ocean-900/55 to-ocean-900/10" />
        <div className="mx-auto flex min-h-[25rem] max-w-6xl flex-col justify-end px-4 pb-8 pt-24 sm:min-h-[32rem]">
          <Link
            href={pathFor(`destination:${d.id}`, locale)}
            className="w-fit rounded-full bg-saffron-600 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink transition hover:bg-saffron-400"
          >
            {d.name[locale]}
          </Link>
          <h1 className="mt-4 max-w-3xl animate-rise font-display text-[2.3rem] font-semibold leading-[1.05] sm:text-6xl">{c.h1}</h1>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <TrackedWhatsApp
              href={wa}
              event={{ ...event, placement: "attraction_hero" }}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-saffron-600 px-5 font-extrabold text-ink shadow-soft transition hover:bg-saffron-400"
            >
              <ChatIcon className="h-5 w-5" /> {x.bookLabel}
            </TrackedWhatsApp>
            {credit && <PhotoCredit credit={credit} locale={locale} className="text-white/70" />}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 pb-14 pt-6">
          <Breadcrumbs crumbs={crumbs} label={UI[locale].nav.breadcrumb} />
          <p className="mt-6 text-xl leading-relaxed text-ink">{c.intro}</p>
          {c.sections.map((s, i) => (
            <div key={s.heading}>
              <section className="mt-10">
                <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">{s.heading}</h2>
                <div className="mt-3 grid gap-3 text-[1.05rem] leading-relaxed text-ink-soft">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
              {i === 0 && video && (
                <div className="mt-10">
                  <h2 className="sr-only">{en ? "Video" : "Vidéo"}</h2>
                  <VideoFacade
                    youtubeId={video.youtubeId}
                    title={video.title}
                    channel={video.channel}
                    poster={`${config.basePath}${img.card.replace("-card", "")}`}
                    playLabel={en ? "Play the video" : "Lire la vidéo"}
                    byLabel={en ? "Video by" : "Vidéo de"}
                  />
                </div>
              )}
              {/* Booking box inside the article, drop-off already set to this place. */}
              {i === Math.min(1, c.sections.length - 1) && !d.noLocalService && (
                <div id="book" className="mt-10 scroll-mt-24">
                  <TripPlanner
                    lang={locale}
                    data={plannerData(locale)}
                    waBase={`https://wa.me/${COMPANY.phoneE164.replace(/^\+/, "")}`}
                    telHref={telHref}
                    pageType="attraction"
                    initialFrom={pickUp}
                    initialTo={dropOff}
                    title={pickUp ? (en ? `Book your taxi from ${pickUp} to ${c.name}` : `Réservez votre taxi ${base!.cityOf.fr} vers ${c.name}`) : en ? `Book a taxi to ${c.name}` : `Réservez votre taxi : ${c.name}`}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <GettingThere d={d} locale={locale} title={x.gettingThereTitle} text={x.gettingThere} wa={wa} event={event} />

      <section className="bg-sand-50">
        <div className="mx-auto grid max-w-6xl gap-14 px-4 py-14">
          <div className="max-w-3xl">
            <Faq title={UI[locale].faqTitle} items={faq.map((f) => ({ ...f, action: false }))} />
          </div>
          <nav aria-labelledby="more-places">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="more-places" className="font-display text-2xl font-semibold sm:text-3xl">
                {en ? `More to see in ${d.name.en}` : `À voir aussi : ${d.name.fr}`}
              </h2>
              <Link href={pathFor(`destination:${d.id}`, locale)} className="inline-flex min-h-11 items-center gap-2 font-bold text-ocean-700 underline-offset-4 hover:underline">
                {en ? `All of ${d.name.en}` : `Tout ${d.name.fr}`} <ArrowIcon className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {siblings.map((o) => (
                <li key={o.id}>
                  <Link
                    href={pathFor(`attraction:${o.id}`, locale)}
                    className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-2xl bg-ocean-900 text-white shadow-soft"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- static export, image already sized */}
                    <img
                      src={`${config.basePath}${attractionImage(o.id).card}`}
                      alt=""
                      width={640}
                      height={420}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                    <span className="relative flex items-center justify-between gap-2 p-5 font-display text-2xl font-semibold leading-tight">
                      {ATTRACTION_COPY[o.id][locale].name}
                      <ArrowIcon className="h-5 w-5 shrink-0 text-saffron-400 transition group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <CallToAction locale={locale} title={UI[locale].direct.title} body={UI[locale].direct.note} bg="bg-white" />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristAttraction",
          name: c.name,
          description: c.intro,
          image: absoluteUrl(img.path),
          containedInPlace: { "@type": "TouristDestination", name: d.name[locale], url: absoluteUrl(pathFor(`destination:${d.id}`, locale)) },
        }}
      />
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
