import Link from "next/link";
import type { Locale } from "@/types";
import type { MoroccoDestination } from "@/data/destinations";
import type { EventProps } from "@/lib/analytics";
import { pathFor, routePath } from "@/lib/pages";
import { ROUTES } from "@/data/routes";
import { TOWN_ROUTES } from "@/data/town-routes";
import { config } from "@/lib/config";
import { isLinkable } from "@/lib/launch";
import { TrackedWhatsApp } from "@/components/TrackedWhatsApp";
import { ArrowIcon, CarIcon, ChatIcon, PhoneIcon, PlaneIcon } from "@/components/Icons";
import { COMPANY, telHref } from "@/data/company";

/**
 * "Getting there with a private driver" band (dark): our base(s), the WhatsApp button and our airport and
 * town-to-town trips that go to the destination. Used by destination and place pages.
 */
export function GettingThere({
  d,
  locale,
  title,
  text,
  wa,
  event,
}: {
  d: MoroccoDestination;
  locale: Locale;
  title: string;
  text: string;
  wa: string;
  event: EventProps;
}) {
  const en = locale === "en";
  // Airport transfers (nearest base first), then town-to-town taxis.
  const airportTrips = ROUTES.filter((r) => d.routeDestIds.includes(r.destinationId) && r.direction === "from_airport" && isLinkable(r, config))
    .sort((x, y) => {
      const bx = d.bases.indexOf(x.airport),
        by = d.bases.indexOf(y.airport);
      return (bx < 0 ? 99 : bx) - (by < 0 ? 99 : by) || d.routeDestIds.indexOf(x.destinationId) - d.routeDestIds.indexOf(y.destinationId);
    })
    .slice(0, 6);
  const townTrips = TOWN_ROUTES.filter((t) => d.townIds.includes(t.id));
  // No trip page goes there: the right column shows how booking works, so the band is never half empty.
  const steps = d.noLocalService
    ? en
      ? ["We do not offer taxis in this town: your hotel or kite camp can arrange local transport.", "For the rest of your trip in Morocco, send us your pickup, drop-off, date and group size on WhatsApp.", "We confirm the vehicle and the price before the ride."]
      : ["Nous ne proposons pas de taxi dans cette ville : votre hôtel ou votre camp de kite peut organiser vos déplacements sur place.", "Pour le reste de votre voyage au Maroc, envoyez-nous départ, arrivée, date et nombre de personnes sur WhatsApp.", "Nous confirmons le véhicule et le prix avant le trajet."]
    : en
    ? ["Send us your pickup, the place, the date and how many you are on WhatsApp.", "We confirm the vehicle and the price before the ride.", "Your private driver takes your group there, in a car for you only."]
    : ["Envoyez-nous sur WhatsApp le départ, le lieu, la date et le nombre de personnes.", "Nous confirmons le véhicule et le prix avant le trajet.", "Votre chauffeur privé emmène votre groupe, dans une voiture rien que pour vous."];

  return (
    <section aria-labelledby="getting-there" className="bg-ocean-800 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div>
          <h2 id="getting-there" className="font-display text-2xl font-semibold sm:text-3xl">
            {title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/85">{text}</p>
          <TrackedWhatsApp
            href={wa}
            event={{ ...event, placement: `${event.page_type}_getting_there` }}
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-saffron-600 px-5 font-extrabold text-ink transition hover:bg-saffron-400"
          >
            <ChatIcon className="h-5 w-5" /> {en ? "Send my trip on WhatsApp" : "Envoyer mon trajet sur WhatsApp"}
          </TrackedWhatsApp>
        </div>
        {airportTrips.length === 0 && townTrips.length === 0 ? (
          <div className="rounded-2xl bg-white/10 p-6 sm:p-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-saffron-400">{d.noLocalService ? (en ? "Good to know" : "Bon à savoir") : en ? "How booking works" : "Comment réserver"}</h3>
            <ol className="mt-4 grid gap-4">
              {steps.map((st, i) => (
                <li key={st} className="flex gap-4">
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-saffron-600 font-display font-semibold text-ink">{i + 1}</span>
                  <span className="pt-1 leading-relaxed text-white/90">{st}</span>
                </li>
              ))}
            </ol>
            <a href={telHref} className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/30 px-5 font-bold transition hover:bg-white/10">
              <PhoneIcon className="h-5 w-5" /> {en ? "Or call" : "Ou appelez le"} {COMPANY.phoneDisplay}
            </a>
          </div>
        ) : (
          <div className="grid gap-6">
            {airportTrips.length > 0 && (
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-saffron-400">{en ? "Airport transfers" : "Transferts aéroport"}</h3>
                <ul className="mt-3 grid gap-2">
                  {airportTrips.map((r) => (
                    <li key={r.id}>
                      <Link href={routePath(r, locale)} className="group flex min-h-12 items-center gap-3 rounded-xl bg-white/10 px-4 py-2.5 font-semibold transition hover:bg-white/20">
                        <PlaneIcon className="h-4 w-4 shrink-0 text-saffron-400" />
                        <span className="flex-1">{r.name[locale]}</span>
                        <ArrowIcon className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {townTrips.length > 0 && (
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-saffron-400">{en ? "Taxi between towns" : "Taxi entre villes"}</h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {townTrips.map((t) => (
                    <li key={t.id}>
                      <Link href={pathFor(`town:${t.id}`, locale)} className="group flex min-h-12 items-center gap-3 rounded-xl bg-white/10 px-4 py-2.5 font-semibold transition hover:bg-white/20">
                        <CarIcon className="h-4 w-4 shrink-0 text-saffron-400" />
                        <span className="flex-1">
                          {t.from[locale]} – {t.to[locale]}
                        </span>
                        <ArrowIcon className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
