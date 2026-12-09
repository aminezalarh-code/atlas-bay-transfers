"use client";

import { useState } from "react";
import { FLIGHT_AIRPORTS, getFlightAirport } from "@/data/morocco-airports";
import Link from "next/link";
import { track } from "@/lib/analytics";
import { ArrowIcon, ChatIcon, PlaneIcon } from "@/components/Icons";

/**
 * Live arrivals / departures board of a Moroccan airport. The board itself is Avionio's free widget
 * (an iframe that refreshes on its own; no key, no data stored by us). Their credit line is kept,
 * as their embed code asks. `picker`: show the airport list (the "all airports" page).
 */
type Kind = "arrivals" | "departures";

const UI = {
  en: {
    arrivals: "Arrivals",
    departures: "Departures",
    bases: "Our bases",
    others: "Other airports",
    live: "live",
    credit: "Flight times by",
    book: (c: string) => `Landing at ${c}? Book your private transfer`,
    bookBody:
      "Send us your flight number: we confirm the vehicle and the price before the ride.",
    wa: "Book on WhatsApp",
    hub: (c: string) => `${c} airport transfers`,
    msg: (
      c: string,
      code: string,
    ) => `Hello AtlasTaxiTransfers, I would like to book a private taxi from ${c} airport (${code}).
Flight number:
Date:
Drop-off address:
Passengers:
Luggage:`,
    check: "Times can change: always check with your airline.",
  },
  fr: {
    arrivals: "Arrivées",
    departures: "Départs",
    bases: "Nos bases",
    others: "Autres aéroports",
    live: "en direct",
    credit: "Horaires des vols par",
    book: (c: string) =>
      `Vous atterrissez à ${c} ? Réservez votre transfert privé`,
    bookBody:
      "Envoyez-nous votre numéro de vol : nous confirmons le véhicule et le prix avant le trajet.",
    wa: "Réserver sur WhatsApp",
    hub: (c: string) => `Transferts aéroport ${c}`,
    msg: (
      c: string,
      code: string,
    ) => `Bonjour AtlasTaxiTransfers, je voudrais réserver un taxi privé depuis l'aéroport de ${c} (${code}).
Numéro de vol :
Date :
Adresse d'arrivée :
Passagers :
Bagages :`,
    check:
      "Les horaires peuvent changer : vérifiez toujours auprès de votre compagnie.",
  },
};

export function FlightBoard({
  lang,
  code: initial,
  picker = false,
  book,
}: {
  lang: "en" | "fr";
  code: string;
  picker?: boolean;
  /** Booking bar under the board: wa.me base and the airport pages we have (code → path). */
  book?: {
    waBase: string;
    hubs: Record<string, string>;
    pageType: "hub" | "driver";
  };
}) {
  const ui = UI[lang];
  const [code, setCode] = useState(initial);
  const [kind, setKind] = useState<Kind>("arrivals");
  const airport = getFlightAirport(code)!;
  const lower = code.toLowerCase();
  const tab = (k: Kind) =>
    `inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-extrabold transition ${
      kind === k
        ? "bg-ink text-saffron-600 shadow-soft"
        : "text-ink hover:bg-white/70"
    }`;
  const chip = (c: string) =>
    `inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-sm font-semibold transition ${
      c === code
        ? "border-ink bg-ink text-white"
        : "border-sand-200 bg-white text-ocean-800 hover:border-ocean-700"
    }`;

  return (
    <div>
      {picker && (
        <div className="grid gap-4">
          {[true, false].map((base) => (
            <div key={String(base)}>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                {base ? ui.bases : ui.others}
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {FLIGHT_AIRPORTS.filter((x) => x.base === base).map((x) => (
                  <li key={x.code}>
                    <button
                      type="button"
                      onClick={() => setCode(x.code)}
                      aria-pressed={x.code === code}
                      className={chip(x.code)}
                    >
                      {x.city[lang]}{" "}
                      <span className="opacity-60">{x.code}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <div
        className={`overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-lift ${picker ? "mt-6" : ""}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 bg-saffron-600 px-4 py-3">
          <p className="flex items-center gap-2.5 font-extrabold text-ink">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-saffron-600">
              <PlaneIcon className="h-5 w-5" />
            </span>
            <span>
              {airport.city[lang]}{" "}
              {airport.name !== airport.city.en && (
                <span className="font-semibold">· {airport.name}</span>
              )}{" "}
              ({code})
              <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-ink/10 px-2 py-0.5 align-middle text-[0.7rem] font-bold uppercase tracking-wider">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-600" />{" "}
                {ui.live}
              </span>
            </span>
          </p>
          <div role="tablist" className="flex gap-1 rounded-xl bg-white/50 p-1">
            {(["arrivals", "departures"] as Kind[]).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={kind === k}
                onClick={() => setKind(k)}
                className={tab(k)}
              >
                <PlaneIcon
                  className={`h-4 w-4 ${k === "arrivals" ? "rotate-90" : ""}`}
                />
                {ui[k]}
              </button>
            ))}
          </div>
        </div>
        <iframe
          key={`${code}-${kind}`}
          title={`${airport.city[lang]} (${code}) — ${ui[kind]}`}
          src={`https://www.avionio.com/widget/${lang}/${lower}/${kind}?style=3`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="block h-[650px] w-full border-0"
        />
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sand-200 px-4 py-2.5 text-xs text-ink-soft">
          <span>{ui.check}</span>
          <span>
            {ui.credit}{" "}
            <a
              href={`https://www.avionio.com/${lang}/airport/${lower}/${kind}`}
              target="_blank"
              rel="noopener"
              className="font-semibold text-ink underline-offset-2 hover:underline"
            >
              {code} {ui[kind]}
            </a>{" "}
            <span className="text-[#FD6150]">♥</span>{" "}
            <a
              href={`https://www.avionio.com/${lang}`}
              target="_blank"
              rel="noopener"
              className="font-semibold text-ink underline-offset-2 hover:underline"
            >
              Avionio.com
            </a>
          </span>
        </div>
      </div>

      {book && (
        <div className="mt-4 flex flex-col gap-4 rounded-2xl bg-ink p-5 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-extrabold">
              {ui.book(airport.city[lang])}
            </p>
            <p className="mt-1 text-sm text-white/75">{ui.bookBody}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={`${book.waBase}?text=${encodeURIComponent(ui.msg(airport.city[lang], code))}`}
              target="_blank"
              rel="nofollow noopener"
              onClick={() =>
                track("whatsapp_booking_clicked", {
                  route_id: `flights:${code}`,
                  lang,
                  page_type: book.pageType,
                  placement: "flight_board",
                  booking_state: "direct",
                })
              }
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-saffron-600 px-5 font-extrabold text-ink transition hover:bg-saffron-400"
            >
              <ChatIcon className="h-5 w-5" /> {ui.wa}
            </a>
            {book.hubs[code] && (
              <Link
                href={book.hubs[code]}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/30 px-4 font-bold transition hover:bg-white/10"
              >
                {ui.hub(airport.city[lang])} <ArrowIcon className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
