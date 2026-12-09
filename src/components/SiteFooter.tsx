import Link from "next/link";
import type { Locale } from "@/types";
import { pathFor } from "@/lib/pages";
import { config } from "@/lib/config";
import { UI } from "@/content/ui";
import { AIRPORTS } from "@/data/airports";
import { airportLabel, hubPageId } from "@/lib/seo";
import { hubRoute } from "@/data/routes";
import { isLinkable } from "@/lib/launch";
import { COMPANY, telHref } from "@/data/company";
import { ChatIcon, ClockIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { TOWN_ROUTES } from "@/data/town-routes";
import { Logo } from "@/components/Logo";

export function SiteFooter({ locale }: { locale: Locale }) {
  const ui = UI[locale];
  const en = locale === "en";
  // Production links only to launched airport hubs; demo/staging link to all.
  const airports = AIRPORTS.filter((a) => isLinkable(hubRoute(a.code), config)).map((a) => ({ id: hubPageId(a.code), label: airportLabel(a.code, locale) }));
  const company = [
    { id: "destinations", label: en ? "Places to visit in Morocco" : "Que visiter au Maroc" },
    { id: "driver", label: en ? "Private driver between towns" : "Chauffeur privé entre villes" },
    { id: "how", label: ui.nav.how },
    { id: "about", label: ui.nav.about },
    { id: "contact", label: ui.nav.contact },
    { id: "privacy", label: ui.nav.privacy },
    { id: "legal", label: ui.nav.legal },
  ];
  const towns = TOWN_ROUTES.slice(0, 7).map((t) => ({ id: `town:${t.id}`, label: `${t.from[locale]} → ${t.to[locale]}` }));
  const linkClass = "inline-flex min-h-10 items-center text-sand-100/90 underline-offset-4 transition hover:text-white hover:underline";
  return (
    <footer className="relative mt-auto overflow-hidden bg-ocean-900 text-sand-100">
      <div aria-hidden="true" className="zellige-light absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-3 max-w-md text-sm leading-relaxed text-sand-200/90">{ui.footer.tagline}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={`https://wa.me/${COMPANY.phoneE164.replace(/^\+/, "")}`}
              rel="nofollow noopener"
              target="_blank"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-saffron-600 px-4 text-sm font-bold text-ink transition hover:bg-saffron-400"
            >
              <ChatIcon className="h-5 w-5" /> WhatsApp
            </a>
            <a href={telHref} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-4 text-sm font-bold text-white transition hover:bg-white/10">
              <PhoneIcon className="h-4 w-4" /> {COMPANY.phoneDisplay}
            </a>
          </div>
          <ul className="mt-5 grid gap-2 text-sm text-sand-200/90">
            <li className="flex items-center gap-2">
              <ClockIcon className="h-4 w-4 shrink-0 text-saffron-400" />
              {COMPANY.openingHours[locale]}
            </li>
            <li className="flex items-start gap-2">
              <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" />
              <span>
                {en ? "Agadir base: " : "Base d'Agadir : "}{COMPANY.agadirAddress}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-4 w-4 shrink-0 text-saffron-400" />
              {COMPANY.phoneDisplayIntl}
            </li>
          </ul>
        </div>
        <nav aria-labelledby="footer-airports">
          <p id="footer-airports" className="text-xs font-bold uppercase tracking-[0.18em] text-saffron-300">
            {en ? "Airports" : "Aéroports"}
          </p>
          <ul className="mt-3 grid gap-0.5 text-sm">
            {airports.map((l) => (
              <li key={l.id}>
                <Link href={pathFor(l.id, locale)} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={pathFor("flights", locale)} className={`${linkClass} font-bold text-saffron-300`}>
                {en ? "Live arrivals & departures" : "Arrivées et départs en direct"}
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-labelledby="footer-towns">
          <p id="footer-towns" className="text-xs font-bold uppercase tracking-[0.18em] text-saffron-300">
            {en ? "Between towns" : "Entre villes"}
          </p>
          <ul className="mt-3 grid gap-0.5 text-sm">
            {towns.map((l) => (
              <li key={l.id}>
                <Link href={pathFor(l.id, locale)} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-company">
          <p id="footer-company" className="text-xs font-bold uppercase tracking-[0.18em] text-saffron-300">
            AtlasTaxiTransfers
          </p>
          <ul className="mt-3 grid gap-0.5 text-sm">
            {company.map((l) => (
              <li key={l.id}>
                <Link href={pathFor(l.id, locale)} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="relative border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-sand-200/70">
          © {new Date().getFullYear()} {ui.footer.rights}
          {!config.indexable && <> · {ui.footer.staging}</>}
        </p>
      </div>
    </footer>
  );
}
