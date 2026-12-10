import type { Locale } from "@/types";
import { MOROCCO_DESTINATIONS, type MoroccoDestination } from "@/data/destinations";

const N = MOROCCO_DESTINATIONS.length;
import { getAirport } from "@/data/airports";
import { AIRPORTS } from "@/data/airports";

/**
 * Copy of the "places to visit" pages, built for the searches tourists make before a trip
 * ("things to do in Marrakech", "que faire à Chefchaouen", "que visiter au Maroc"), then turned into
 * transfer bookings. Facts on our service only: our six bases, WhatsApp booking, vehicle and price
 * confirmed before the ride. No distances, driving times, prices or stops.
 */
export interface DestinationContent {
  title: string;
  description: string;
  h1: string;
  intro: string;
  placesTitle: string;
  gettingThereTitle: string;
  gettingThere: string;
  waMessage: string;
  faq: { q: string; a: string }[];
}

/** Short name for titles: "Ouarzazate, Aït Benhaddou…" → "Ouarzazate", "Agadir and Taghazout" → "Agadir". */
export function shortName(d: MoroccoDestination, locale: Locale): string {
  return d.name[locale].split(/,| and | et /)[0].trim();
}

/** French "à X" / "aux X" for places that start with a plural noun ("Cascades d'Ouzoud"). */
function aFr(name: string): string {
  return /^Cascades/.test(name) ? `aux ${name.replace(/^Cascades/, "cascades")}` : `à ${name}`;
}

/** First wording that fits a search snippet (110–175 characters), else the shortest one. */
function fitDescription(options: string[]): string {
  return options.find((o) => o.length >= 110 && o.length <= 175) ?? options[options.length - 1];
}

/**
 * Inside a sentence, common nouns lose their capital: "The souks" → "the souks", "Place Jemaa el-Fna" →
 * "place Jemaa el-Fna", "Cedar forest" → "cedar forest". Proper names ("Koutoubia Mosque") are kept.
 */
const COMMON_FIRST_WORD: Record<Locale, RegExp> = {
  en: /^(?:The|A|Cedar|Potters')(?=[\s'])/,
  fr: /^(?:(?:La|Le|Les|Une|Place|Mosquée|Tannerie|Médersa|Embouchure|Monts|Forêt|Plage|Parc|Vallée|Pont|Cascades|Musée|Kasbah|Tour|Grottes|Gorges|Lac|École)(?=[\s'])|L')/,
};

function list(raw: string[], locale: Locale): string {
  const names = raw.map((name) => name.replace(COMMON_FIRST_WORD[locale], (m) => m.toLowerCase()));
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} ${locale === "en" ? "and" : "et"} ${names[names.length - 1]}`;
}

export function baseCities(d: MoroccoDestination, locale: Locale): string {
  return list(d.bases.map((c) => getAirport(c).city[locale]), locale);
}

const ALL_BASES = (locale: Locale) => list(AIRPORTS.map((a) => a.city[locale]), locale);

export function destinationContent(d: MoroccoDestination, locale: Locale): DestinationContent {
  const short = shortName(d, locale);
  // Ouzoud: the falls are the page itself, so the summary lists what is around them.
  const isFalls = d.id === "ouzoud-azilal";
  const top = d.places.slice(isFalls ? 1 : 0, isFalls ? 4 : 3).map((p) => p.name[locale]);
  const where = isFalls ? "around the Ouzoud Falls" : `in ${short}`;
  const to = isFalls ? "the Ouzoud Falls" : short;
  const whereFr = isFalls ? "autour des cascades d'Ouzoud" : aFr(short);
  const hasTrips = d.routeDestIds.length + d.townIds.length > 0;

  if (d.noLocalService) return noServiceContent(d, locale, short, top);

  if (locale === "en") {
    const gettingThere =
      d.bases.length === 0
        ? `Our drivers start from our bases in ${ALL_BASES("en")}; ${short} is far from them. Send us your trip on WhatsApp anyway: we tell you quickly if we can do it, then confirm the vehicle and the price before the ride.`
        : `Our nearest ${d.bases.length > 1 ? "bases are" : "base is"} in ${baseCities(d, "en")}. Book a private taxi from the airport, your hotel or another town, in a car for your group only. ${hasTrips ? "Pick a trip below or send" : "Send"} us your trip on WhatsApp: we confirm the vehicle and the price before the ride.`;
    return {
      title: isFalls
        ? "Ouzoud Falls: What to See and How to Get There | AtlasTaxiTransfers"
        : `Things to Do in ${short}: Top Places to Visit | AtlasTaxiTransfers`,
      description: fitDescription([
        `What to see ${where}: ${list(top, "en")}. Our short guide, then book your private taxi or transfer on WhatsApp, price confirmed before the ride.`,
        `What to see ${where}: ${list(top, "en")}. Our short guide, then book your private taxi on WhatsApp.`,
        `What to see ${where}: ${list(top.slice(0, 2), "en")}. Our short guide, then book your private taxi on WhatsApp.`,
      ]),
      h1: isFalls ? "Ouzoud Falls and Azilal: what to see" : `Things to do in ${d.name.en}`,
      intro: d.intro.en,
      placesTitle: `Places to visit ${where}`,
      gettingThereTitle: `Getting to ${to} with a private driver`,
      gettingThere,
      waMessage: `Hello AtlasTaxiTransfers, I would like a private taxi to ${d.name.en}.
From (airport, hotel or town):
Date and time:
Passengers:
Luggage:`,
      faq: [
        {
          q: `What are the best places to visit ${where}?`,
          a: `Start with ${list(d.places.slice(0, 4).map((p) => p.name.en), "en")}.`,
        },
        {
          q: `How do I get to ${to} with a private driver?`,
          a: gettingThere,
        },
        {
          q: "Is the price confirmed before the trip?",
          a: "Yes. Tell us your trip on WhatsApp: we confirm the vehicle and the price before the ride. The car is for your group only.",
        },
      ],
    };
  }

  const gettingThere =
    d.bases.length === 0
      ? `Nos chauffeurs partent de nos six bases (${ALL_BASES("fr")}) ; ${short} en est loin. Envoyez-nous quand même votre trajet sur WhatsApp : nous vous disons vite si nous pouvons le faire, puis nous confirmons le véhicule et le prix avant le trajet.`
      : `${d.bases.length > 1 ? "Nos bases les plus proches sont" : "Notre base la plus proche est"} à ${baseCities(d, "fr")}. Réservez un taxi privé depuis l'aéroport, votre hôtel ou une autre ville, dans une voiture pour votre groupe seulement. ${hasTrips ? "Choisissez un trajet ci-dessous ou envoyez" : "Envoyez"}-nous votre trajet sur WhatsApp : nous confirmons le véhicule et le prix avant le trajet.`;
  return {
    title: isFalls
      ? "Cascades d'Ouzoud : que voir et comment y aller | AtlasTaxiTransfers"
      : `Que faire ${aFr(short)} : les lieux à visiter | AtlasTaxiTransfers`,
    description: fitDescription([
      `Que voir ${whereFr} : ${list(top, "fr")}. Notre petit guide, puis réservez votre taxi privé ou transfert sur WhatsApp, prix confirmé avant le trajet.`,
      `Que voir ${whereFr} : ${list(top, "fr")}. Notre petit guide, puis réservez votre taxi privé sur WhatsApp.`,
      `Que voir ${whereFr} : ${list(top.slice(0, 2), "fr")}. Notre petit guide, puis réservez votre taxi privé sur WhatsApp.`,
    ]),
    h1: isFalls ? "Cascades d'Ouzoud et Azilal : que voir" : `Que faire ${aFr(d.name.fr).replace(/ et (le|la) /, " et dans $1 ")}`,
    intro: d.intro.fr,
    placesTitle: `Les lieux à visiter ${whereFr}`,
    gettingThereTitle: `Aller ${aFr(short)} avec un chauffeur privé`,
    gettingThere,
    waMessage: `Bonjour AtlasTaxiTransfers, je voudrais un taxi privé pour ${d.name.fr}.
Départ (aéroport, hôtel ou ville) :
Date et heure :
Passagers :
Bagages :`,
    faq: [
      {
        q: `Quels sont les plus beaux endroits à visiter ${whereFr} ?`,
        a: `Commencez par ${list(d.places.slice(0, 4).map((p) => p.name.fr), "fr")}.`,
      },
      {
        q: `Comment aller ${aFr(short)} avec un chauffeur privé ?`,
        a: gettingThere,
      },
      {
        q: "Le prix est-il confirmé avant le trajet ?",
        a: "Oui. Envoyez-nous votre trajet sur WhatsApp : nous confirmons le véhicule et le prix avant le trajet. La voiture est pour votre groupe seulement.",
      },
    ],
  };
}

/** Text shown on and around pages of a town where we do not drive (Dakhla). */
export function noServiceText(d: MoroccoDestination, locale: Locale): string {
  const short = shortName(d, locale);
  return locale === "en"
    ? `We do not offer taxis in ${short}. Most visitors fly into ${short} airport, and hotels and kite camps usually arrange local transport. For the rest of your trip in Morocco, our private taxis start from our bases in ${ALL_BASES("en")}: send us your trip on WhatsApp and we confirm the vehicle and the price before the ride.`
    : `Nous ne proposons pas de taxi ${aFr(short)}. La plupart des voyageurs arrivent par l'aéroport de ${short}, et les hôtels et camps de kite organisent en général les déplacements sur place. Pour le reste de votre voyage au Maroc, nos taxis privés partent de nos bases (${ALL_BASES("fr")}) : envoyez-nous votre trajet sur WhatsApp, nous confirmons le véhicule et le prix avant le trajet.`;
}

function noServiceContent(d: MoroccoDestination, locale: Locale, short: string, top: string[]): DestinationContent {
  const gettingThere = noServiceText(d, locale);
  if (locale === "en")
    return {
      title: `Things to Do in ${short}: Top Places to Visit | AtlasTaxiTransfers`,
      description: fitDescription([
        `What to see in ${short}: ${list(top, "en")}. Our short guide to the lagoon, with tips for planning your trip to Morocco.`,
        `What to see in ${short}: ${list(top.slice(0, 2), "en")}. Our short guide to the lagoon, with tips for planning your trip to Morocco.`,
      ]),
      h1: `Things to do in ${d.name.en}`,
      intro: d.intro.en,
      placesTitle: `Places to visit in ${short}`,
      gettingThereTitle: `Getting to ${short}`,
      gettingThere,
      waMessage: `Hello AtlasTaxiTransfers, I am planning a trip in Morocco.
From:
To:
Date and time:
Passengers:`,
      faq: [
        { q: `What are the best places to visit in ${short}?`, a: `Start with ${list(d.places.slice(0, 4).map((p) => p.name.en), "en")}.` },
        { q: `Do you offer taxis in ${short}?`, a: gettingThere },
      ],
    };
  return {
    title: `Que faire ${aFr(short)} : les lieux à visiter | AtlasTaxiTransfers`,
    description: fitDescription([
      `Que voir ${aFr(short)} : ${list(top, "fr")}. Notre petit guide de la lagune, avec nos conseils pour préparer votre voyage au Maroc.`,
      `Que voir ${aFr(short)} : ${list(top.slice(0, 2), "fr")}. Notre petit guide de la lagune, avec nos conseils pour préparer votre voyage.`,
    ]),
    h1: `Que faire ${aFr(d.name.fr)}`,
    intro: d.intro.fr,
    placesTitle: `Les lieux à visiter ${aFr(short)}`,
    gettingThereTitle: `Aller ${aFr(short)}`,
    gettingThere,
    waMessage: `Bonjour AtlasTaxiTransfers, je prépare un voyage au Maroc.
Départ :
Arrivée :
Date et heure :
Passagers :`,
    faq: [
      { q: `Quels sont les plus beaux endroits à visiter ${aFr(short)} ?`, a: `Commencez par ${list(d.places.slice(0, 4).map((p) => p.name.fr), "fr")}.` },
      { q: `Proposez-vous des taxis ${aFr(short)} ?`, a: gettingThere },
    ],
  };
}

/** The "Places to visit in Morocco" overview page. */
export const DESTINATIONS_HUB: Record<Locale, { title: string; description: string; h1: string; intro: string; more: string }> = {
  en: {
    title: `Places to Visit in Morocco: ${N} Destinations | AtlasTaxiTransfers`,
    description:
      `Where to go in Morocco: Marrakech, Fes, Chefchaouen, the Sahara, Essaouira, Agadir, Taghazout and ${N - 7} more. Our guide to each place, and a private taxi to get there.`,
    h1: "Places to visit in Morocco",
    intro:
      `${N} destinations, from the imperial cities to the Sahara dunes and the surf coast. Open a place to see what to do there, then book a private taxi or airport transfer to get there: your car and driver, price confirmed before the ride.`,
    more: "All destinations",
  },
  fr: {
    title: `Que visiter au Maroc : ${N} destinations | AtlasTaxiTransfers`,
    description:
      `Où aller au Maroc : Marrakech, Fès, Chefchaouen, le Sahara, Essaouira, Agadir, Taghazout et ${N - 7} autres. Notre guide de chaque lieu, et un taxi privé pour y aller.`,
    h1: "Que visiter au Maroc",
    intro:
      `${N} destinations, des villes impériales aux dunes du Sahara et à la côte du surf. Ouvrez un lieu pour voir quoi y faire, puis réservez un taxi privé ou un transfert aéroport pour y aller : votre voiture et votre chauffeur, prix confirmé avant le trajet.`,
    more: "Toutes les destinations",
  },
};
