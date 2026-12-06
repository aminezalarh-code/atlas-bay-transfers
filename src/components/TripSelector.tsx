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

  const selectClass = "min-h-12 w-full rounded-lg border border-ink/25 bg-sand-50 px-3 text-base font-normal";
  const notOpen = (
    <p role="status" className={`text-sm text-ink-soft ${compact ? "col-span-2" : "sm:col-span-4"}`}>
      {labels.notOpen}
    </p>
  );

  if (options.length === 0) {
    return (
      <div className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm sm:p-5">
        {!compact && <h2 className="mb-3 text-lg font-bold">{labels.title}</h2>}
        <p role="status" className="text-sm text-ink-soft">
          {labels.notOpen}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm sm:p-5">
      {!compact && <h2 className="mb-3 text-lg font-bold">{labels.title}</h2>}
      <form
        className={compact ? "grid grid-cols-2 gap-3" : "grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end"}
        onSubmit={(e) => {
          e.preventDefault();
          if (target) router.push(target);
        }}
      >
        <fieldset className={`grid gap-1 text-sm font-semibold ${compact ? "col-span-2" : ""}`}>
          <legend className="mb-1">{labels.direction}</legend>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-sand-100 p-1" role="radiogroup">
            {(["from_airport", "to_airport"] as const).map((dir) => (
              <label
                key={dir}
                className={`flex min-h-10 cursor-pointer items-center justify-center rounded-md px-2 text-center text-sm ${
                  direction === dir ? "bg-white font-bold text-ocean-800 shadow-sm" : "font-medium text-ink-soft"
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
        <label className="grid gap-1 text-sm font-semibold" htmlFor={`${id}-airport`}>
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
        <label className="grid gap-1 text-sm font-semibold" htmlFor={`${id}-dest`}>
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
                className={`min-h-12 rounded-lg bg-ocean-700 px-5 font-semibold text-white hover:bg-ocean-800 ${compact ? "col-span-2" : ""}`}
              >
                {labels.go}
              </button>
            )}
      </form>
      {!compact && shortcuts.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{labels.shortcuts}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {shortcuts.map((o) => (
              <li key={o.airport}>
                <Link
                  href={o.hubHref}
                  className="inline-flex min-h-11 items-center rounded-full bg-ocean-50 px-4 text-sm font-semibold text-ocean-800 hover:bg-ocean-700 hover:text-white"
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
