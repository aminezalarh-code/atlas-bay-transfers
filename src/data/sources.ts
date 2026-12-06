import type { Source } from "@/types";

/**
 * Sources cited on public pages.
 * `checkedOn` stays null until a person has opened the page and confirmed the cited fact.
 * Pages show a "last checked" date only when checkedOn is set.
 * (2026-12-06: ONDA pages blocked automated access; facts came from the search preview only.)
 */
export const SOURCES: Source[] = [
  {
    id: "onda-aga",
    title: "Agadir Al Massira Airport",
    publisher: "ONDA (Office National Des Aéroports)",
    url: "https://www.onda.ma/en/Liste-des-aeroports/Agadir-Al-Massira-AIRPORT",
    checkedOn: null,
  },
  {
    id: "onda-rak",
    title: "Marrakech Menara Airport",
    publisher: "ONDA (Office National Des Aéroports)",
    url: "https://www.onda.ma/en/Liste-des-aeroports/Marrakech-M%C3%A9nara-Airport",
    checkedOn: null,
  },
];

export function getSource(id: string | undefined): Source | undefined {
  return SOURCES.find((s) => s.id === id);
}
