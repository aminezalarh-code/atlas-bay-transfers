"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export type TripDirection = "from_airport" | "to_airport";

export interface TripOption {
  airport: string;
  airportLabel: string;
  /** Airport hub page, or null when the hub is not open (production without a live offer). */
  hubHref: string | null;
  /** One entry per destination, with the page for each direction (null = direction not open). */
  destinations: { id: string; label: string; href: Record<TripDirection, string | null> }[];
}

interface Props {
  options: TripOption[];
  labels: {
    title: string;
    direction: string;
    fromAirport: string;
    toAirport: string;
    airport: string;
    destination: string;
    go: string;
    shortcuts: string;
    notOpen: string;
  };
  /** Preloaded trip on route pages. */
  initial?: { direction: TripDirection; airport: string; destinationId: string };
  /** Hide the heading and shortcuts when the selector sits inside a route hero. */
  compact?: boolean;
}

/**
 * Direction + airport + destination selector. Navigates to the matching route page.
 * Only directions with a page link are offered (in production: only live, verified offers).
 * Shortcut links work without JavaScript.
 */
export function TripSelector({ options, labels, initial, compact }: Props) {
  const router = useRouter();
  const id = useId();
  const [direction, setDirection] = useState<TripDirection>(initial?.direction ?? "from_airport");
  const [airport, setAirport] = useState(initial?.airport ?? options[0]?.airport ?? "");
  const current = options.find((o) => o.airport === airport) ?? options[0];
  const choices = current?.destinations.filter((d) => d.href[direction]) ?? [];
  const [destId, setDestId] = useState(initial?.destinationId ?? choices[0]?.id ?? "");
  const destination = choices.find((d) => d.id === destId) ?? choices[0];
  const target = destination?.href[direction] ?? null;
  const onCurrentPage =
    initial && destination?.id === initial.destinationId && airport === initial.airport && direction === initial.direction;
  const shortcuts = options.filter((o): o is TripOption & { hubHref: string } => o.hubHref !== null);

  const selectClass =
    "min-h-13 w-full appearance-none rounded-xl border border-sand-300 bg-sand-50 bg-[url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%230e5b63%27 stroke-width=%272%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E\")] bg-[length:1.1rem] bg-[right_0.85rem_center] bg-no-repeat pl-3.5 pr-10 text-base font-medium text-ink transition hover:border-ocean-600 focus:border-ocean-700 focus:bg-white";
  const notOpen = (
    <p role="status" className={`text-sm text-ink-soft ${compact ? "col-span-2" : "sm:col-span-2"}`}>
      {labels.notOpen}
    </p>
  );

  if (options.length === 0) {
    return (
      <div className={compact ? "px-4 pb-4 pt-1" : "rounded-card border border-white/80 bg-white p-4 shadow-lift sm:p-6"}>
        {!compact && <h2 className="mb-4 font-display text-xl font-semibold text-ocean-800">{labels.title}</h2>}
        <p role="status" className="text-sm text-ink-soft">
          {labels.notOpen}
        </p>
      </div>
    );
  }

  return (
    <div className={compact ? "px-4 pb-4 pt-1" : "rounded-card border border-white/80 bg-white p-4 shadow-lift sm:p-6"}>
      {!compact && <h2 className="mb-4 font-display text-xl font-semibold text-ocean-800">{labels.title}</h2>}
      <form
        className={compact ? "grid grid-cols-2 gap-3" : "grid gap-3 sm:grid-cols-2"}
        onSubmit={(e) => {
          e.preventDefault();
          if (target) router.push(target);
        }}
      >
        <fieldset className={`grid gap-1 text-sm font-semibold ${compact ? "col-span-2" : "sm:col-span-2"}`}>
          <legend className="mb-1.5 text-ink-soft">{labels.direction}</legend>
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-sand-100 p-1" role="radiogroup">
            {(["from_airport", "to_airport"] as const).map((dir) => (
              <label
                key={dir}
                className={`flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 text-center text-sm transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-saffron-600 ${
                  direction === dir ? "bg-ocean-700 font-bold text-white shadow-soft" : "font-semibold text-ink-soft hover:text-ink"
                }`}
              >
                <input
                  type="radio"
                  name={`${id}-dir`}
                  value={dir}
                  checked={direction === dir}
                  onChange={() => setDirection(dir)}
                  className="sr-only"
                />
                {dir === "from_airport" ? labels.fromAirport : labels.toAirport}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="grid gap-1.5 text-sm font-semibold text-ink-soft" htmlFor={`${id}-airport`}>
          {labels.airport}
          <select
            id={`${id}-airport`}
            value={current?.airport ?? ""}
            onChange={(e) => {
              const next = options.find((o) => o.airport === e.target.value);
              setAirport(e.target.value);
              setDestId(next?.destinations.find((d) => d.href[direction])?.id ?? "");
            }}
            className={selectClass}
          >
            {options.map((o) => (
              <option key={o.airport} value={o.airport}>
                {o.airportLabel}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-semibold text-ink-soft" htmlFor={`${id}-dest`}>
          {labels.destination}
          <select
            id={`${id}-dest`}
            value={destination?.id ?? ""}
            onChange={(e) => setDestId(e.target.value)}
            disabled={choices.length === 0}
            className={selectClass}
          >
            {choices.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>
        </label>
        {!target
          ? notOpen
          : !onCurrentPage && (
              <button
                type="submit"
                className={`inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-clay-600 px-6 text-base font-bold text-white shadow-soft transition hover:bg-clay-700 active:scale-[0.99] ${compact ? "col-span-2" : "sm:col-span-2"}`}
              >
                {labels.go}
              </button>
            )}
      </form>
      {!compact && shortcuts.length > 0 && (
        <div className="mt-5 border-t border-sand-200 pt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">{labels.shortcuts}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {shortcuts.map((o) => (
              <li key={o.airport}>
                <Link
                  href={o.hubHref}
                  className="inline-flex min-h-10 items-center rounded-full border border-sand-200 px-3.5 text-sm font-semibold text-ocean-800 transition hover:border-ocean-700 hover:bg-ocean-700 hover:text-white"
                >
                  {o.airportLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
