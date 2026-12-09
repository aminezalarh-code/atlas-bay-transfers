"use client";

import { useId, useState } from "react";
import { track } from "@/lib/analytics";
import { ChatIcon, PhoneIcon, SwapIcon } from "@/components/Icons";
import { DRIVER_UI } from "@/content/driver";

interface Props {
  lang: "en" | "fr";
  /** wa.me base without text, e.g. https://wa.me/212… */
  waBase: string;
  telHref: string;
}

/**
 * Town-to-town request: two free-text towns → a prefilled WhatsApp message. Nothing is sent to us
 * until the traveler presses send in WhatsApp. Without JavaScript the link still opens WhatsApp
 * with the generic message. Analytics carry no free text (only page metadata).
 */
export function TownTripForm({ lang, waBase, telHref }: Props) {
  const labels = DRIVER_UI[lang];
  const popular = labels.trips;
  const id = useId();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const href = `${waBase}?text=${encodeURIComponent(labels.message(from.trim(), to.trim()))}`;
  const meta = { route_id: "town-to-town", lang, page_type: "driver" as const, placement: "form", booking_state: "direct" };
  const input =
    "min-h-13 w-full rounded-xl border border-sand-300 bg-sand-50 px-3.5 text-base font-medium text-ink placeholder:font-normal placeholder:text-ink-soft/70 transition hover:border-ocean-600 focus:border-ocean-700 focus:bg-white";

  return (
    <div className="rounded-card border border-white/80 bg-white p-5 shadow-lift sm:p-6">
      <h2 className="font-display text-xl font-semibold text-ocean-800">{labels.title}</h2>
      <div className="mt-4 grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <label className="grid gap-1.5 text-sm font-semibold text-ink-soft" htmlFor={`${id}-from`}>
          {labels.from}
          <input id={`${id}-from`} value={from} onChange={(e) => setFrom(e.target.value)} placeholder={labels.fromPlaceholder} autoComplete="off" className={input} />
        </label>
        <button
          type="button"
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
          aria-label={labels.swap}
          className="grid h-11 w-11 place-items-center justify-self-center rounded-full border border-sand-300 text-ocean-700 transition hover:border-ocean-700 hover:bg-ocean-50 sm:mb-1"
        >
          <SwapIcon className="h-5 w-5" />
        </button>
        <label className="grid gap-1.5 text-sm font-semibold text-ink-soft" htmlFor={`${id}-to`}>
          {labels.to}
          <input id={`${id}-to`} value={to} onChange={(e) => setTo(e.target.value)} placeholder={labels.toPlaceholder} autoComplete="off" className={input} />
        </label>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_auto]">
        <a
          href={href}
          rel="nofollow noopener"
          target="_blank"
          onClick={() => track("whatsapp_booking_clicked", meta)}
          className="flex min-h-13 items-center justify-center gap-2 rounded-xl bg-clay-600 px-5 text-lg font-bold text-white shadow-soft transition hover:bg-clay-700 active:scale-[0.99]"
        >
          <ChatIcon className="h-5 w-5 shrink-0" />
          {labels.whatsapp}
        </a>
        <a
          href={telHref}
          onClick={() => track("phone_booking_clicked", meta)}
          className="flex min-h-13 items-center justify-center gap-2 rounded-xl border-2 border-ocean-700 bg-white px-5 text-lg font-bold text-ocean-800 transition hover:bg-ocean-50"
        >
          <PhoneIcon className="h-5 w-5 shrink-0" />
          {labels.call}
        </a>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{labels.note}</p>

      {popular.length > 0 && (
        <div className="mt-5 border-t border-sand-200 pt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">{labels.popular}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {popular.map((p) => (
              <li key={p.from + p.to}>
                <button
                  type="button"
                  onClick={() => {
                    setFrom(p.from);
                    setTo(p.to);
                  }}
                  className="inline-flex min-h-10 items-center rounded-full bg-ocean-50 px-3.5 text-sm font-semibold text-ocean-800 transition hover:bg-ocean-700 hover:text-white"
                >
                  {p.from} → {p.to}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
