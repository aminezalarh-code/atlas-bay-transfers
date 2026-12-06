"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export interface TripOption {
  airport: string;
  airportLabel: string;
  hubHref: string;
  destinations: { routeId: string; label: string; href: string }[];
}

interface Props {
  options: TripOption[];
  labels: { title: string; airport: string; destination: string; go: string; shortcuts: string };
  /** Preloaded trip on route pages. */
  initial?: { airport: string; routeId: string };
  /** Hide the heading when the selector sits inside a route hero. */
  compact?: boolean;
}

/**
 * Airport + destination selector. Navigates to the matching route page.
 * Shortcut links work without JavaScript.
 */
export function TripSelector({ options, labels, initial, compact }: Props) {
  const router = useRouter();
  const id = useId();
  const [airport, setAirport] = useState(initial?.airport ?? options[0]?.airport ?? "");
  const current = options.find((o) => o.airport === airport) ?? options[0];
  const [routeId, setRouteId] = useState(initial?.routeId ?? current?.destinations[0]?.routeId ?? "");
  const destination = current?.destinations.find((d) => d.routeId === routeId) ?? current?.destinations[0];
  const onCurrentPage = initial && destination?.routeId === initial.routeId;

  return (
    <div className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm sm:p-5">
      {!compact && <h2 className="mb-3 text-lg font-bold">{labels.title}</h2>}
      <form
        className={
          compact
            ? "grid grid-cols-2 gap-3 sm:items-end"
            : "grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
        }
        onSubmit={(e) => {
          e.preventDefault();
          if (destination) router.push(destination.href);
        }}
      >
        <label className="grid gap-1 text-sm font-semibold" htmlFor={`${id}-airport`}>
          {labels.airport}
          <select
            id={`${id}-airport`}
            value={airport}
            onChange={(e) => {
              const next = options.find((o) => o.airport === e.target.value);
              setAirport(e.target.value);
              setRouteId(next?.destinations[0]?.routeId ?? "");
            }}
            className="min-h-12 rounded-lg border border-ink/25 bg-sand-50 px-3 text-base font-normal"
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
            value={destination?.routeId ?? ""}
            onChange={(e) => setRouteId(e.target.value)}
            className="min-h-12 rounded-lg border border-ink/25 bg-sand-50 px-3 text-base font-normal"
          >
            {current?.destinations.map((d) => (
              <option key={d.routeId} value={d.routeId}>
                {d.label}
              </option>
            ))}
          </select>
        </label>
        {!onCurrentPage && (
          <button
            type="submit"
            className={`min-h-12 rounded-lg bg-ocean-700 px-5 font-semibold text-white hover:bg-ocean-800 ${compact ? "col-span-2" : ""}`}
          >
            {labels.go}
          </button>
        )}
      </form>
      {!compact && (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{labels.shortcuts}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {options.map((o) => (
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
