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
import { ChatIcon, PhoneIcon } from "@/components/Icons";

export function SiteFooter({ locale }: { locale: Locale }) {
  const ui = UI[locale];
  const en = locale === "en";
  // Production links only to launched airport hubs; demo/staging link to all.
  const airports = AIRPORTS.filter((a) => isLinkable(hubRoute(a.code), config)).map((a) => ({ id: hubPageId(a.code), label: airportLabel(a.code, locale) }));
  const company = [
    { id: "driver", label: en ? "Private driver between towns" : "Chauffeur privé entre villes" },
    { id: "how", label: ui.nav.how },
    { id: "about", label: ui.nav.about },
    { id: "contact", label: ui.nav.contact },
    { id: "privacy", label: ui.nav.privacy },
    { id: "legal", label: ui.nav.legal },
  ];
  const linkClass = "inline-flex min-h-10 items-center text-sand-100/90 underline-offset-4 transition hover:text-white hover:underline";
  return (
    <footer className="relative mt-auto overflow-hidden bg-ocean-900 text-sand-100">
      <div aria-hidden="true" className="zellige-light absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG */}
          <img src={`${config.basePath}/brand/logo-mark.svg`} alt="" width={48} height={48} className="h-12 w-12" />
          <p className="mt-3 font-display text-2xl font-semibold text-white">Atlas Bay Transfers</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-sand-200/90">{ui.footer.tagline}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={`https://wa.me/${COMPANY.phoneE164.replace(/^\+/, "")}`}
              rel="nofollow noopener"
              target="_blank"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-clay-600 px-4 text-sm font-bold text-white transition hover:bg-clay-500"
            >
              <ChatIcon className="h-5 w-5" /> WhatsApp
            </a>
            <a href={telHref} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-4 text-sm font-bold text-white transition hover:bg-white/10">
              <PhoneIcon className="h-4 w-4" /> {COMPANY.phoneDisplay}
            </a>
          </div>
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
          </ul>
        </nav>
        <nav aria-labelledby="footer-company">
          <p id="footer-company" className="text-xs font-bold uppercase tracking-[0.18em] text-saffron-300">
            Atlas Bay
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
          <p className="mt-4 text-sm text-sand-200/80">{COMPANY.openingHours[locale]}</p>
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
