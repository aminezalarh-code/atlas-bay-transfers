#!/usr/bin/env node
/**
 * Dedupe and classify autocomplete keywords.
 *   node scripts/research/classify.mjs docs/research/autocomplete-raw.csv > docs/research/keywords.json
 * Adds: airport city, destination, intent tags, and the AtlasTaxiTransfers page (route ID) that should target it.
 */
import { readFileSync } from "node:fs";

const raw = readFileSync(process.argv[2], "utf8").trim().split(/\r?\n/).slice(1);
const parse = (line) => {
  const out = [];
  let cur = "", q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') q = false;
      else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === ",") { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out;
};

const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();

const CITY = [
  { id: "agadir", code: "aga", re: /\bagadir\b/ },
  { id: "marrakech", code: "rak", re: /\bmarr?ak(e)?(ch|sh)\b|\bmenara\b/ },
  { id: "casablanca", code: "cmn", re: /\bcasa(blanca)?\b|mohammed v/ },
  { id: "rabat", code: "rba", re: /\brabat\b|\bsale\b/ },
  { id: "fes", code: "fez", re: /\bfe[sz]\b|\bsaiss\b/ },
  { id: "tangier", code: "tng", re: /\btang(i)?er\b|ibn battouta/ },
];
const PLACE = [
  { id: "taghazout", re: /taghazout|tamraght|tamr?aght/ },
  { id: "imsouane", re: /imsouane/ },
  { id: "essaouira", re: /essaouira/ },
  { id: "meknes", re: /meknes/ },
  { id: "asilah", re: /asilah/ },
  { id: "tetouan", re: /tetouan/ },
  { id: "chefchaouen", re: /chefchaouen|chaouen/ },
];
const INTENTS = [
  ["price", /\b(prix|price|cost|costs|tarif|tarifs|how much|combien|cheap|pas cher|euro|dirham|mad|€)\b/],
  ["taxi", /\btaxi|taxis\b/],
  ["transfer", /\btransfer|transfert|transfers|transferts\b/],
  ["shuttle_bus", /\b(shuttle|navette|bus|alsa|train|oncf|car)\b/],
  ["private_driver", /\b(chauffeur|driver|private|prive|vtc)\b/],
  ["ride_hail", /\b(uber|careem|indrive|heetch|bolt|yango)\b/],
  ["trust_reviews", /\b(avis|review|reviews|tripadvisor|reddit|scam|arnaque|safe|securite|forum)\b/],
  ["time_distance", /\b(time|distance|duree|km|how long|combien de temps|minutes|hours|heures)\b/],
  ["night", /\b(night|nuit|late)\b/],
  ["medina_riad", /\b(medina|riad|jemaa|fna|centre ville|city centre|city center|downtown)\b/],
  ["hotel", /\b(hotel|hotels|hôtel)\b/],
  ["competitor_brand", /(welcome ?pickups|suntransfers|hoppa|kiwitaxi|getyourguide|viator|booking|holiday ?taxis|intui|gettransfer|jet2|tui|easyjet|ryanair)/],
  ["arrival_info", /\b(arrivals?|arrivee|arrivees|departs?|departures?|terminal|parking|location voiture|car hire|car rental|wifi|lounge|code|flights?|vols?)\b/],
];

const rows = raw.map(parse).map(([market, seed, expanded, rank, suggestion]) => ({ market, seed, expanded: expanded === "1", rank: +rank, suggestion }));
const map = new Map();
for (const r of rows) {
  const key = `${r.market}|${norm(r.suggestion)}`;
  const cur = map.get(key) ?? { market: r.market, keyword: r.suggestion, seen: 0, bestRank: 99, seeds: new Set() };
  cur.seen++;
  cur.bestRank = Math.min(cur.bestRank, r.rank);
  cur.seeds.add(r.seed);
  map.set(key, cur);
}

const toAirport = (n) => /(to|vers|a|au|->) (the )?(agadir|marrakech|marrakesh|casablanca|casa|rabat|fes|fez|tanger|tangier)? ?(airport|aeroport)|(airport|aeroport) (agadir|marrakech|casablanca|rabat|fes|tanger)? ?$/.test(n) && !/^(agadir|marrakech|marrakesh|casablanca|rabat|fes|fez|tangier|tanger) airport (to|transfer to)/.test(n);

const out = [...map.values()].map((k) => {
  const n = norm(k.keyword);
  const cities = CITY.filter((c) => c.re.test(n)).map((c) => c.id);
  const places = PLACE.filter((p) => p.re.test(n)).map((p) => p.id);
  const intents = INTENTS.filter(([, re]) => re.test(n)).map(([t]) => t);
  const airportMention = /\b(airport|aeroport|aéroport)\b/.test(n);
  // Which airport city? The first city mentioned next to "airport", else the first city.
  const airportCity =
    CITY.find((c) => new RegExp(`(${c.re.source}) (airport|aeroport)|(airport|aeroport) (de |d')?(${c.re.source})`).test(n))?.id ??
    (airportMention ? cities[0] : undefined);
  const others = [...cities.filter((c) => c !== airportCity), ...places];
  const destination = others[0] ?? (airportMention ? airportCity : undefined);
  let page = "";
  if (airportCity) {
    const code = CITY.find((c) => c.id === airportCity).code;
    const dest = destination ?? airportCity;
    page = toAirport(n) && dest !== airportCity ? `${dest}-${code}` : `${code}-${dest}`;
  } else if (cities.length >= 2 || (cities.length && places.length)) {
    page = `intercity:${[...cities, ...places].slice(0, 2).join("-")}`;
  } else if (cities.length === 1) {
    page = `city:${cities[0]}`;
  }
  const transport = /\b(taxi|taxis|transfer|transfers|transfert|transferts|shuttle|navette|bus|train|chauffeur|driver|private|prive|uber|careem|indrive|heetch|bolt|pickup|transport|cab|minibus|van|trajet|route|aller)\b/.test(n);
  const relevance = transport || (destination && destination !== airportCity) || cities.length + places.length >= 2
    ? "transfer"
    : airportMention ? "airport_info" : "other";
  return {
    market: k.market,
    relevance,
    keyword: k.keyword,
    airport: airportCity ?? "",
    destination: destination ?? "",
    intents,
    page,
    seen: k.seen,
    bestRank: k.bestRank,
  };
});

out.sort((a, b) => a.market.localeCompare(b.market) || a.page.localeCompare(b.page) || b.seen - a.seen || a.keyword.localeCompare(b.keyword));
console.log(JSON.stringify(out, null, 1));
