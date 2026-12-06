#!/usr/bin/env node
/**
 * Google autocomplete keyword collection (free, no account) for Atlas Bay Transfers.
 *   node scripts/research/autocomplete.mjs > docs/research/autocomplete-raw.csv
 * Markets: UK English (gl=uk, hl=en-GB), France French (gl=fr, hl=fr), Morocco French (gl=ma, hl=fr).
 * Output CSV: market,seed,expanded,rank,suggestion
 * Autocomplete reflects what people type; it gives NO search volumes.
 */
const MARKETS = {
  uk_en: { gl: "uk", hl: "en-GB" },
  fr_fr: { gl: "fr", hl: "fr" },
  ma_fr: { gl: "ma", hl: "fr" },
};

const CITIES = [
  { en: "agadir", fr: "agadir" },
  { en: "marrakech", fr: "marrakech", alt: "marrakesh" },
  { en: "casablanca", fr: "casablanca" },
  { en: "rabat", fr: "rabat" },
  { en: "fes", fr: "fès", alt: "fez" },
  { en: "tangier", fr: "tanger" },
];
const PLACES = ["taghazout", "tamraght", "imsouane", "essaouira", "meknes", "asilah", "tetouan", "chefchaouen"];

const seeds = { en: new Set(), fr: new Set() };
const expand = { en: new Set(), fr: new Set() };

// Generic
["morocco airport transfer", "airport transfer morocco", "private transfer morocco", "morocco airport taxi", "private driver morocco", "morocco taxi between cities"].forEach((s) => seeds.en.add(s));
["transfert aéroport maroc", "taxi aéroport maroc", "chauffeur privé maroc", "transfert privé maroc", "navette aéroport maroc", "taxi entre villes maroc"].forEach((s) => seeds.fr.add(s));

for (const c of CITIES) {
  const names = [c.en, ...(c.alt ? [c.alt] : [])];
  for (const n of names) {
    for (const p of [`${n} airport transfer`, `${n} airport taxi`, `${n} airport to`, `taxi from ${n} airport`, `${n} airport shuttle`, `private transfer ${n}`, `${n} airport pickup`, `${n} airport transfer price`]) seeds.en.add(p);
  }
  for (const p of [`transfert aéroport ${c.fr}`, `taxi aéroport ${c.fr}`, `navette aéroport ${c.fr}`, `aéroport ${c.fr}`, `chauffeur privé ${c.fr}`, `prix taxi aéroport ${c.fr}`, `transfert privé ${c.fr}`, `aéroport ${c.fr} centre ville`]) seeds.fr.add(p);
  expand.en.add(`${c.en} airport transfer`);
  expand.en.add(`${c.en} airport to`);
  expand.fr.add(`transfert aéroport ${c.fr}`);
  expand.fr.add(`taxi aéroport ${c.fr}`);
  // Intercity
  for (const o of CITIES.filter((x) => x !== c)) {
    seeds.en.add(`${c.en} to ${o.en} taxi`);
    seeds.en.add(`${c.en} to ${o.en} transfer`);
    seeds.en.add(`${c.en} airport to ${o.en}`);
    seeds.fr.add(`taxi ${c.fr} ${o.fr}`);
    seeds.fr.add(`transfert ${c.fr} ${o.fr}`);
    seeds.fr.add(`aéroport ${c.fr} ${o.fr}`);
  }
}
for (const p of PLACES) {
  for (const s of [`${p} airport transfer`, `taxi to ${p}`, `agadir airport to ${p}`, `marrakech airport to ${p}`, `casablanca airport to ${p}`, `${p} to agadir airport`, `${p} to marrakech airport`]) seeds.en.add(s);
  for (const s of [`transfert ${p}`, `taxi ${p}`, `aéroport agadir ${p}`, `aéroport marrakech ${p}`, `transfert aéroport ${p}`]) seeds.fr.add(s);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function suggest(q, { gl, hl }) {
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=${hl}&gl=${gl}&q=${encodeURIComponent(q)}`;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
      if (res.status === 429) { await sleep(5000); continue; }
      const buf = Buffer.from(await res.arrayBuffer());
      const text = new TextDecoder(res.headers.get("content-type")?.includes("ISO-8859-1") ? "latin1" : "utf-8").decode(buf);
      return JSON.parse(text)[1] ?? [];
    } catch {
      await sleep(1000);
    }
  }
  return [];
}

const csv = (v) => `"${String(v).replace(/"/g, '""')}"`;
console.log("market,seed,expanded,rank,suggestion");
let calls = 0;
for (const [market, cfg] of Object.entries(MARKETS)) {
  const lang = market.endsWith("en") ? "en" : "fr";
  const queries = [...seeds[lang]].map((q) => ({ q, seed: q, exp: false }));
  for (const base of expand[lang]) for (const ch of "abcdefghijklmnopqrstuvwxyz") queries.push({ q: `${base} ${ch}`, seed: base, exp: true });
  for (const { q, seed, exp } of queries) {
    const list = await suggest(q, cfg);
    calls++;
    list.forEach((s, i) => console.log([market, csv(seed), exp ? "1" : "0", i + 1, csv(s)].join(",")));
    await sleep(120);
  }
  console.error(`${market}: done (${calls} requests so far)`);
}
