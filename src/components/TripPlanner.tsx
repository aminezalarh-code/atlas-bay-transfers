"use client";

import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import type { PlannerData, PlannerPlace } from "@/lib/planner";
import { PLANNER_UI } from "@/content/planner";
import {
  ArrowIcon,
  ChatIcon,
  CheckIcon,
  ChevronIcon,
  PhoneIcon,
  PinIcon,
  PlaneIcon,
  SwapIcon,
} from "@/components/Icons";

interface Props {
  lang: "en" | "fr";
  data: PlannerData;
  /** wa.me base without text, e.g. https://wa.me/212… */
  waBase: string;
  telHref: string;
  pageType: "home" | "driver" | "attraction";
  /** Heading of the box (default: "Where do you want to go?"). */
  title?: string;
  initialFrom?: string;
  initialTo?: string;
  /** "bar": on large screens every field and the WhatsApp button sit in one horizontal row. */
  layout?: "stacked" | "bar";
}

const strip = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/**
 * A → B trip planner: pick (or type) a pickup and a drop-off, date, time and passengers, then one
 * button opens WhatsApp with the whole trip written. When we have a page for the pair, a link to it
 * appears. Nothing is sent to us until the traveler presses send in WhatsApp; analytics carry no
 * free text. Without JavaScript the link still opens WhatsApp with the empty template.
 */
export function TripPlanner({
  lang,
  data,
  waBase,
  telHref,
  pageType,
  initialFrom = "",
  initialTo = "",
  layout = "stacked",
  title,
}: Props) {
  const bar = layout === "bar";
  // In the bar, the group wrappers dissolve (xl:contents) so every control becomes a cell of one row.
  const group = bar ? "xl:contents" : "";
  const ui = PLANNER_UI[lang];
  const id = useId();
  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [passengers, setPassengers] = useState("");

  const byLabel = useMemo(
    () => new Map(data.places.map((p) => [strip(p.label), p])),
    [data.places],
  );
  const fromPlace = byLabel.get(strip(from));
  const toPlace = byLabel.get(strip(to));
  const details =
    fromPlace && toPlace
      ? data.links[`${fromPlace.key}>${toPlace.key}`]
      : undefined;

  const niceDate = date ? date.split("-").reverse().join("/") : "";
  const href = `${waBase}?text=${encodeURIComponent(ui.message({ from: from.trim(), to: to.trim(), date: niceDate, time, passengers }))}`;
  const meta = {
    route_id: "planner",
    lang,
    page_type: pageType,
    placement: "planner",
    booking_state: "direct",
  };
  const label = (key: string) =>
    data.places.find((p) => p.key === key)?.label ?? "";

  const field =
    (bar ? "min-h-12 xl:min-h-14 " : "min-h-12 ") +
    "w-full min-w-0 rounded-xl border border-sand-300 bg-white px-3.5 text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-soft/70 transition hover:border-ocean-600 focus:border-ocean-700 focus:outline-none focus:ring-4 focus:ring-ocean-100";
  const small =
    "grid gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-soft";

  return (
    <div className="rounded-2xl bg-white p-4 text-ink shadow-lift ring-1 ring-black/5 sm:p-6">
      <h2 className="text-lg font-extrabold text-ocean-800 sm:text-xl">
        {title ?? ui.title}
      </h2>

      <div
        className={
          bar
            ? "xl:mt-4 xl:grid xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_10.5rem_8.75rem_6rem_auto] xl:items-end xl:gap-3"
            : ""
        }
      >
        <div
          className={`mt-4 grid gap-2 md:grid-cols-[1fr_auto_1fr] md:items-end md:gap-3 ${group}`}
        >
          <PlaceInput
            id={`${id}-from`}
            label={ui.from}
            value={from}
            onChange={setFrom}
            placeholder={bar ? ui.shortPlaceholder : ui.fromPlaceholder}
            places={data.places}
            ui={ui}
            tone="from"
          />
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
          <PlaceInput
            id={`${id}-to`}
            label={ui.to}
            value={to}
            onChange={setTo}
            placeholder={bar ? ui.shortPlaceholder : ui.toPlaceholder}
            places={data.places}
            ui={ui}
            tone="to"
          />
        </div>

        <div
          className={`mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 ${group}`}
        >
          <label className={small} htmlFor={`${id}-date`}>
            {ui.date}
            <input
              id={`${id}-date`}
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={field}
            />
          </label>
          <label className={small} htmlFor={`${id}-time`}>
            {ui.time}
            <input
              id={`${id}-time`}
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className={field}
            />
          </label>
          <label
            className={`${small} col-span-2 sm:col-span-1`}
            htmlFor={`${id}-pax`}
          >
            {ui.passengers}
            <select
              id={`${id}-pax`}
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              className={field}
            >
              <option value="">–</option>
              {["1", "2", "3", "4", "5", "6", "7", "8", "9+"].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className={`mt-4 grid gap-2 sm:grid-cols-[1fr_auto] ${group}`}>
          <a
            href={href}
            rel="nofollow noopener"
            target="_blank"
            onClick={() => track("whatsapp_booking_clicked", meta)}
            className={`flex min-h-14 items-center justify-center gap-2 rounded-xl bg-clay-600 px-6 text-lg font-extrabold text-white shadow-soft transition hover:bg-clay-700 active:scale-[0.99] ${bar ? "xl:whitespace-nowrap xl:px-5 xl:text-base" : ""}`}
          >
            <ChatIcon className="h-6 w-6 shrink-0" />
            {ui.whatsapp}
          </a>
          <a
            href={telHref}
            onClick={() => track("phone_booking_clicked", meta)}
            className={`flex min-h-14 items-center justify-center gap-2 rounded-xl border-2 border-ocean-800 bg-white px-5 font-bold text-ocean-800 transition hover:bg-ocean-50 ${bar ? "xl:hidden" : ""}`}
          >
            <PhoneIcon className="h-5 w-5 shrink-0" />
            {ui.call}
          </a>
        </div>
      </div>

      {details && (
        <Link
          href={details}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-ocean-700 underline-offset-4 hover:underline"
        >
          {ui.details}
          <ArrowIcon className="h-4 w-4" />
        </Link>
      )}
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        {ui.note}
        {bar && (
          <a
            href={telHref}
            onClick={() => track("phone_booking_clicked", meta)}
            className="ml-2 hidden items-center gap-1.5 font-bold text-ocean-800 underline-offset-4 hover:underline xl:inline-flex"
          >
            <PhoneIcon className="h-4 w-4 shrink-0" />
            {ui.call}
          </a>
        )}
      </p>

      {data.popular.length > 0 && (
        <div className="mt-4 border-t border-sand-200 pt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">
            {ui.popular}
          </p>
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

/**
 * Text input with a suggestion list. The ▾ button opens the full list (every airport and town);
 * typing filters it; anything else typed (a hotel, an address, a village) is kept as is, offered as
 * the first option "Use “…”" so travelers see that any place works.
 */
type Option =
  PlannerPlace | { key: "typed"; label: string; kind: "typed"; terms: string };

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
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const q = strip(value);
  // Matching towns and airports come first: the exact name (also "Taghazout" for "Taghazout &
  // Tamraght"), then names that start with the text, then the rest; towns before airports when equal.
  // The exact match gets a check mark, so travelers see at once that the name is right.
  const rank = (p: PlannerPlace) => {
    const l = strip(p.label);
    if (l === q || l.split(/\s*(?:&|,| et | and )\s*/).includes(q)) return 0;
    return l.startsWith(q) ? 1 : l.split(/[\s(-]+/).some((w) => w.startsWith(q)) ? 2 : 3;
  };
  const exactKey = q ? places.filter((p) => rank(p) === 0).sort((x, y) => Number(x.kind !== "town") - Number(y.kind !== "town"))[0]?.key : undefined;
  const options: Option[] = (() => {
    if (showAll || !q) return places;
    const found = places
      .filter((p) => strip(p.label).includes(q) || p.terms.includes(q))
      .map((p, i) => ({ p, i, r: rank(p), t: p.kind === "town" ? 0 : 1 }))
      .sort((x, y) => x.r - y.r || x.t - y.t || x.i - y.i)
      .map((x) => x.p);
    if (exactKey) return found;
    // Anything else (hotel, address, village) is still accepted, offered after the matching places.
    return [
      ...found,
      { key: "typed", label: value.trim(), kind: "typed", terms: "" } as Option,
    ];
  })();
  const listId = `${id}-list`;
  const close = () => {
    setOpen(false);
    setShowAll(false);
  };
  const choose = (o: Option) => {
    onChange(o.label);
    close();
  };
  const heading = (o: Option) =>
    o.kind === "airport" ? ui.airports : o.kind === "town" ? ui.towns : null;

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-soft"
      >
        <span
          className={`grid h-5 w-5 place-items-center rounded-full text-[0.65rem] font-extrabold ${tone === "from" ? "bg-saffron-600 text-ocean-900" : "bg-ocean-800 text-white"}`}
        >
          {tone === "from" ? "A" : "B"}
        </span>
        {label}
      </label>
      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={
            open && options[active] ? `${listId}-${active}` : undefined
          }
          autoComplete="off"
          value={value}
          placeholder={placeholder}
          onChange={(e) => {
            onChange(e.target.value);
            setShowAll(false);
            setOpen(true);
            setActive(0);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            blurTimer.current = setTimeout(close, 150);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
              setActive((a) => Math.min(a + 1, options.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter" && open && options[active]) {
              e.preventDefault();
              choose(options[active]);
            } else if (e.key === "Escape") {
              close();
            }
          }}
          className="min-h-14 w-full rounded-xl border border-sand-300 bg-white pl-4 pr-12 text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-soft/70 transition hover:border-ocean-600 focus:border-ocean-700 focus:outline-none focus:ring-4 focus:ring-ocean-100"
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label={ui.showAll}
          title={ui.showAll}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            const next = !(open && showAll);
            setShowAll(next);
            setOpen(next);
            setActive(0);
            inputRef.current?.focus();
          }}
          className="absolute inset-y-1.5 right-1.5 grid w-10 place-items-center rounded-lg text-ink-soft transition hover:bg-sand-100 hover:text-ink"
        >
          <ChevronIcon
            className={`h-5 w-5 transition ${open && showAll ? "rotate-180" : ""}`}
          />
        </button>
      </div>
      {open && options.length > 0 && (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className="absolute left-0 top-full z-30 mt-1 max-h-80 w-full min-w-[17rem] overflow-auto rounded-xl border border-sand-200 bg-white py-1 shadow-lift"
          onMouseDown={() =>
            blurTimer.current && clearTimeout(blurTimer.current)
          }
        >
          {options.map((o, i) => {
            const h = heading(o);
            const first = h && (i === 0 || options[i - 1].kind !== o.kind);
            return (
              <li key={o.key} role="presentation">
                {first && (
                  <p className="px-3.5 pb-1 pt-2 text-[0.68rem] font-bold uppercase tracking-wider text-ink-soft">
                    {h}
                  </p>
                )}
                <button
                  type="button"
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  tabIndex={-1}
                  onClick={() => choose(o)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left font-semibold ${i === active ? "bg-ocean-50 text-ocean-800" : "text-ink"} ${o.kind === "typed" && i > 0 ? "border-t border-sand-200" : ""}`}
                >
                  {o.kind === "airport" ? (
                    <PlaneIcon className="h-4 w-4 shrink-0 text-ocean-600" />
                  ) : o.kind === "town" ? (
                    <PinIcon className="h-4 w-4 shrink-0 text-gold-700" />
                  ) : (
                    <ArrowIcon className="h-4 w-4 shrink-0 text-ink-soft" />
                  )}
                  <span className="flex-1">{o.kind === "typed" ? ui.typed(o.label) : o.label}</span>
                  {o.key === exactKey && <CheckIcon className="h-5 w-5 shrink-0 text-ocean-700" />}
                </button>
              </li>
            );
          })}
          <li
            role="presentation"
            className="border-t border-sand-200 px-3.5 py-2 text-xs text-ink-soft"
          >
            {ui.anyPlace}
          </li>
        </ul>
      )}
    </div>
  );
}
