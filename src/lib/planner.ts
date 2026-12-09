import type { Locale } from "@/types";
import { AIRPORTS, DESTINATIONS, getAirport } from "@/data/airports";
import { ROUTES } from "@/data/routes";
import { TOWN_ROUTES } from "@/data/town-routes";
import { TOWN_CONTENT } from "@/content/town-routes";
import { config, type SiteConfig } from "@/lib/config";
import { isLinkable } from "@/lib/launch";
import { pathFor, routePath } from "@/lib/pages";

/**
 * Data for the A → B trip planner (src/components/TripPlanner.tsx), built on the server and passed
 * as plain props: every place a traveler can pick (six airports + every town we have a page for),
 * and the page that describes a given pair, when one exists. Free text (a hotel, an address) is
 * always allowed: the trip is confirmed on WhatsApp, not by the form.
 */
export interface PlannerPlace {
  key: string;
  label: string;
  kind: "airport" | "town";
  /** Extra words to match while typing (airport code, other spelling). */
  terms: string;
}

export interface PlannerData {
  places: PlannerPlace[];
  /** `${fromKey}>${toKey}` → page path. */
  links: Record<string, string>;
  popular: { from: string; to: string }[];
}

const t = (en: string, fr: string = en) => ({ en, fr });
const EXTRA_TOWNS = [
  t("Agafay Desert", "Désert d'Agafay"), t("Al Hoceima"), t("Azrou"), t("Beni Mellal"), t("Dakhla"), t("El Jadida"),
  t("Ifrane"), t("Imsouane"), t("Inezgane"), t("Kenitra", "Kénitra"), t("Laayoune", "Laâyoune"), t("Larache"),
  t("Martil"), t("Mirleft"), t("Mohammedia"), t("Nador"), t("Oualidia"), t("Oujda"), t("Ouzoud Waterfalls", "Cascades d'Ouzoud"),
  t("Safi"), t("Saidia", "Saïdia"), t("Sidi Ifni"), t("Taroudant"), t("Tafraout"), t("Tiznit"), t("Zagora"),
];

const strip = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function plannerData(locale: Locale, cfg: Pick<SiteConfig, "indexable"> = config): PlannerData {
  const en = locale === "en";
  const places: PlannerPlace[] = AIRPORTS.map((a) => ({
    key: `airport:${a.code}`,
    label: en ? `${a.city.en} Airport (${a.code})` : `Aéroport ${a.cityOf.fr} (${a.code})`,
    kind: "airport" as const,
    terms: strip(`${a.code} ${a.name.en} ${a.name.fr} ${a.city.en} ${a.city.fr} airport aeroport`),
  }));

  // Towns: destination names (hub destinations take the airport's city name), then town-page ends.
  const towns = new Map<string, { en: string; fr: string }>();
  for (const d of DESTINATIONS) {
    if (towns.has(d.id)) continue;
    towns.set(d.id, d.isAirportCity ? getAirport(d.airport).city : d.name);
  }
  for (const t of TOWN_ROUTES) {
    const [a, b] = t.id.split("-");
    if (!towns.has(a)) towns.set(a, t.from);
    if (!towns.has(b)) towns.set(b, t.to);
  }
  // More Moroccan towns travelers ask for: names only (no page, no claim), so the list covers the country.
  const known = new Set([...towns.values()].flatMap((n) => [strip(n.en), strip(n.fr)]));
  for (const name of EXTRA_TOWNS) {
    const id = strip(name.en).replace(/[^a-z]+/g, "-");
    if (!known.has(strip(name.en)) && !towns.has(id)) towns.set(id, name);
  }
  const townPlaces = [...towns.entries()]
    .map(([id, name]) => ({ key: `town:${id}`, label: name[locale].charAt(0).toUpperCase() + name[locale].slice(1), kind: "town" as const, terms: strip(`${name.en} ${name.fr}`) }))
    .sort((x, y) => x.label.localeCompare(y.label, locale));
  places.push(...townPlaces);

  const links: Record<string, string> = {};
  for (const r of ROUTES) {
    if (!isLinkable(r, cfg)) continue;
    const air = `airport:${r.airport}`;
    const town = `town:${r.destinationId}`;
    links[r.direction === "from_airport" ? `${air}>${town}` : `${town}>${air}`] = routePath(r, locale);
  }
  for (const t of TOWN_ROUTES) {
    if (!(t.id in TOWN_CONTENT)) continue;
    const [a, b] = t.id.split("-");
    const href = pathFor(`town:${t.id}`, locale);
    links[`town:${a}>town:${b}`] = href;
    links[`town:${b}>town:${a}`] ??= href;
  }

  const popular = [
    ["airport:RAK", "town:marrakech"],
    ["airport:AGA", "town:taghazout"],
    ["town:marrakech", "town:essaouira"],
    ["airport:CMN", "town:casablanca"],
    ["town:casablanca", "town:rabat"],
    ["town:tangier", "town:chefchaouen"],
    ["town:marrakech", "town:agadir"],
    ["town:fes", "town:chefchaouen"],
  ]
    .filter(([f, t]) => places.some((p) => p.key === f) && places.some((p) => p.key === t))
    .map(([from, to]) => ({ from, to }));

  return { places, links, popular };
}
