"use client";

import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import type { PlannerData, PlannerPlace } from "@/lib/planner";
import { PLANNER_UI } from "@/content/planner";
import { ArrowIcon, ChatIcon, PhoneIcon, PinIcon, PlaneIcon, SwapIcon } from "@/components/Icons";

interface Props {
  lang: "en" | "fr";
  data: PlannerData;
  /** wa.me base without text, e.g. https://wa.me/212… */
  waBase: string;
  telHref: string;
  pageType: "home" | "driver";
  initialFrom?: string;
  initialTo?: string;
}

const strip = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/**
 * A → B trip planner: pick (or type) a pickup and a drop-off, date, time and passengers, then one
 * button opens WhatsApp with the whole trip written. When we have a page for the pair, a link to it
 * appears. Nothing is sent to us until the traveler presses send in WhatsApp; analytics carry no
 * free text. Without JavaScript the link still opens WhatsApp with the empty template.
 */
export function TripPlanner({ lang, data, waBase, telHref, pageType, initialFrom = "", initialTo = "" }: Props) {
  const ui = PLANNER_UI[lang];
  const id = useId();
  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [passengers, setPassengers] = useState("");

  const byLabel = useMemo(() => new Map(data.places.map((p) => [strip(p.label), p])), [data.places]);
  const fromPlace = byLabel.get(strip(from));
  const toPlace = byLabel.get(strip(to));
  const details = fromPlace && toPlace ? data.links[`${fromPlace.key}>${toPlace.key}`] : undefined;

  const niceDate = date ? date.split("-").reverse().join("/") : "";
  const href = `${waBase}?text=${encodeURIComponent(ui.message({ from: from.trim(), to: to.trim(), date: niceDate, time, passengers }))}`;
  const meta = { route_id: "planner", lang, page_type: pageType, placement: "planner", booking_state: "direct" };
  const label = (key: string) => data.places.find((p) => p.key === key)?.label ?? "";

  const field =
    "min-h-12 w-full rounded-xl border border-sand-300 bg-white px-3.5 text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-soft/70 transition hover:border-ocean-600 focus:border-ocean-700 focus:outline-none focus:ring-4 focus:ring-ocean-100";
  const small = "grid gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-soft";

  return (
    <div className="rounded-2xl bg-white p-4 text-ink shadow-lift ring-1 ring-black/5 sm:p-6">
      <h2 className="text-lg font-extrabold text-ocean-800 sm:text-xl">{ui.title}</h2>

      <div className="mt-4 grid gap-2 md:grid-cols-[1fr_auto_1fr] md:items-end md:gap-3">
        <PlaceInput id={`${id}-from`} label={ui.from} value={from} onChange={setFrom} placeholder={ui.fromPlaceholder} places={data.places} ui={ui} tone="from" />
        <button
          type="button"
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
          aria-label={ui.swap}
          title={ui.swap}
          className="grid h-11 w-11 place-items-center justify-self-center rounded-full border border-sand-300 bg-white text-ocean-700 shadow-soft transition hover:border-ocean-700 hover:bg-ocean-50 md:mb-1.5"
        >
          <SwapIcon className="h-5 w-5 rotate-90 md:rotate-0" />
        </button>
        <PlaceInput id={`${id}-to`} label={ui.to} value={to} onChange={setTo} placeholder={ui.toPlaceholder} places={data.places} ui={ui} tone="to" />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3">
        <label className={small} htmlFor={`${id}-date`}>
          {ui.date}
          <input id={`${id}-date`} type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
        </label>
        <label className={small} htmlFor={`${id}-time`}>
          {ui.time}
          <input id={`${id}-time`} type="time" value={time} onChange={(e) => setTime(e.target.value)} className={field} />
        </label>
        <label className={`${small} col-span-2 sm:col-span-1`} htmlFor={`${id}-pax`}>
          {ui.passengers}
          <select id={`${id}-pax`} value={passengers} onChange={(e) => setPassengers(e.target.value)} className={field}>
            <option value="">–</option>
            {["1", "2", "3", "4", "5", "6", "7", "8", "9+"].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_auto]">
        <a
          href={href}
          rel="nofollow noopener"
          target="_blank"
          onClick={() => track("whatsapp_booking_clicked", meta)}
          className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-clay-600 px-6 text-lg font-extrabold text-white shadow-soft transition hover:bg-clay-700 active:scale-[0.99]"
        >
          <ChatIcon className="h-6 w-6 shrink-0" />
          {ui.whatsapp}
        </a>
        <a
          href={telHref}
          onClick={() => track("phone_booking_clicked", meta)}
          className="flex min-h-14 items-center justify-center gap-2 rounded-xl border-2 border-ocean-800 bg-white px-5 font-bold text-ocean-800 transition hover:bg-ocean-50"
        >
          <PhoneIcon className="h-5 w-5 shrink-0" />
          {ui.call}
        </a>
      </div>

      {details && (
        <Link href={details} className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-ocean-700 underline-offset-4 hover:underline">
          {ui.details}
          <ArrowIcon className="h-4 w-4" />
        </Link>
      )}
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{ui.note}</p>

      {data.popular.length > 0 && (
        <div className="mt-4 border-t border-sand-200 pt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">{ui.popular}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {data.popular.map((p) => (
              <li key={p.from + p.to}>
                <button
                  type="button"
                  onClick={() => {
                    setFrom(label(p.from));
                    setTo(label(p.to));
                  }}
                  className="inline-flex min-h-10 items-center rounded-full border border-sand-200 bg-sand-50 px-3.5 text-sm font-semibold text-ocean-800 transition hover:border-ocean-700 hover:bg-ocean-800 hover:text-white"
                >
                  {label(p.from).replace(/ \([A-Z]{3}\)$/, "")} → {label(p.to)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Text input with a suggestion list (airports, towns). Free text stays valid (hotel, address). */
function PlaceInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  places,
  ui,
  tone,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  places: PlannerPlace[];
  ui: (typeof PLANNER_UI)["en"];
  tone: "from" | "to";
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const q = strip(value);
  const matches = useMemo(() => {
    const exact = places.find((p) => strip(p.label) === q);
    if (exact || !q) return places.filter((p) => p.kind === "airport").concat(places.filter((p) => p.kind === "town").slice(0, 6));
    return places.filter((p) => strip(p.label).includes(q) || p.terms.includes(q)).slice(0, 8);
  }, [places, q]);
  const listId = `${id}-list`;
  const choose = (p: PlannerPlace) => {
    onChange(p.label);
    setOpen(false);
  };

  return (
    <div className="relative">
      <label htmlFor={id} className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-soft">
        <span className={`grid h-5 w-5 place-items-center rounded-full text-[0.65rem] font-extrabold ${tone === "from" ? "bg-saffron-600 text-ocean-900" : "bg-ocean-800 text-white"}`}>
          {tone === "from" ? "A" : "B"}
        </span>
        {label}
      </label>
      <input
        id={id}
        role="combobox"
        aria-expanded={open && matches.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && matches[active] ? `${listId}-${active}` : undefined}
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
          setActive(0);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => {
          blurTimer.current = setTimeout(() => setOpen(false), 120);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            setActive((a) => Math.min(a + 1, matches.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((a) => Math.max(a - 1, 0));
          } else if (e.key === "Enter" && open && matches[active]) {
            e.preventDefault();
            choose(matches[active]);
          } else if (e.key === "Escape") {
            setOpen(false);
          }
        }}
        className="min-h-14 w-full rounded-xl border border-sand-300 bg-white px-4 text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-soft/70 transition hover:border-ocean-600 focus:border-ocean-700 focus:outline-none focus:ring-4 focus:ring-ocean-100"
      />
      {open && matches.length > 0 && (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className="absolute inset-x-0 top-full z-30 mt-1 max-h-80 overflow-auto rounded-xl border border-sand-200 bg-white py-1 shadow-lift"
          onMouseDown={() => blurTimer.current && clearTimeout(blurTimer.current)}
        >
          {matches.map((p, i) => {
            const first = i === 0 || matches[i - 1].kind !== p.kind;
            return (
              <li key={p.key} role="presentation">
                {first && <p className="px-3.5 pb-1 pt-2 text-[0.68rem] font-bold uppercase tracking-wider text-ink-soft">{p.kind === "airport" ? ui.airports : ui.towns}</p>}
                <button
                  type="button"
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  tabIndex={-1}
                  onClick={() => choose(p)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left font-semibold ${i === active ? "bg-ocean-50 text-ocean-800" : "text-ink"}`}
                >
                  {p.kind === "airport" ? <PlaneIcon className="h-4 w-4 shrink-0 text-ocean-600" /> : <PinIcon className="h-4 w-4 shrink-0 text-gold-700" />}
                  {p.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
