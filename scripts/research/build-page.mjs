#!/usr/bin/env node
/**
 * Builds the keyword explorer page from keywords.json.
 *   node scripts/research/build-page.mjs docs/research/keywords.json docs/research/keywords.html
 */
import { readFileSync, writeFileSync } from "node:fs";

const data = JSON.parse(readFileSync(process.argv[2], "utf8"));
const checked = process.argv[4] ?? new Date().toISOString().slice(0, 10);
const json = JSON.stringify(data.map((k) => [k.market, k.keyword, k.airport, k.destination, k.intents.join(" "), k.page, k.seen, k.bestRank, k.relevance])).replace(/</g, "\\u003c");

const html = `<title>Airport Transfer Keywords</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Fraunces:opsz,wght@9..144,600&display=swap">
<style>
/* Layout: research ledger — summary strip, sticky filter bar, one dense scrollable table. */
:root {
  --bg: #f7f8f6; --surface: #ffffff; --ink: #18232b; --muted: #5a6872; --line: #dde3e0;
  --accent: #0e5b63; --accent-soft: #e3efef; --chip: #eef1ee; --warm: #a8481f;
  --font-display: "Fraunces", Georgia, serif; --font-body: "IBM Plex Sans", system-ui, sans-serif; --font-mono: "IBM Plex Mono", ui-monospace, monospace;
}
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) {
  --bg: #111a1e; --surface: #172227; --ink: #e6ecea; --muted: #9aa8ad; --line: #2a383d;
  --accent: #5fb3b9; --accent-soft: #1d3337; --chip: #20302f; --warm: #e88a5c; color-scheme: dark; } }
:root[data-theme="dark"] {
  --bg: #111a1e; --surface: #172227; --ink: #e6ecea; --muted: #9aa8ad; --line: #2a383d;
  --accent: #5fb3b9; --accent-soft: #1d3337; --chip: #20302f; --warm: #e88a5c; color-scheme: dark; }
body { background: var(--bg); color: var(--ink); font: 15px/1.5 var(--font-body);
  padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)); }
.wrap { max-width: 1180px; margin: 0 auto; padding-block: 28px 48px; display: grid; gap: 20px; }
h1 { font: 600 clamp(26px, 4vw, 36px)/1.15 var(--font-display); margin: 0; text-wrap: balance; }
.lede { color: var(--muted); max-width: 70ch; margin: 6px 0 0; }
.note { font-size: 13px; color: var(--muted); border-left: 3px solid var(--warm); padding: 6px 12px; background: var(--surface); max-width: 90ch; }
.stats { display: flex; flex-wrap: wrap; gap: 10px; }
.stat { background: var(--surface); border: 1px solid var(--line); border-radius: 8px; padding: 10px 14px; min-width: 120px; }
.stat b { display: block; font: 500 22px/1.1 var(--font-mono); font-variant-numeric: tabular-nums; }
.stat span { font-size: 12px; color: var(--muted); text-transform: uppercase; letter-spacing: .06em; }
.bar { position: sticky; top: env(safe-area-inset-top, 0px); z-index: 5; background: var(--bg); padding-block: 10px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; border-bottom: 1px solid var(--line); }
body::before { content: ""; position: fixed; inset: 0 0 auto; height: env(safe-area-inset-top, 0px); z-index: 10; background: var(--bg); }
.bar input, .bar select { font: inherit; color: var(--ink); background: var(--surface); border: 1px solid var(--line); border-radius: 6px; min-height: 40px; padding: 0 10px; }
.bar input { flex: 1 1 220px; }
.count { margin-left: auto; font: 13px var(--font-mono); color: var(--muted); font-variant-numeric: tabular-nums; }
.seg { display: inline-flex; border: 1px solid var(--line); border-radius: 6px; overflow: hidden; }
.seg button { font: inherit; font-size: 13px; border: 0; background: var(--surface); color: var(--muted); padding: 0 12px; min-height: 40px; cursor: pointer; }
.seg button[aria-pressed="true"] { background: var(--accent); color: var(--surface); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.tablebox { overflow-x: auto; background: var(--surface); border: 1px solid var(--line); border-radius: 8px; }
table { border-collapse: collapse; width: 100%; font-size: 14px; }
th, td { text-align: left; padding: 7px 10px; border-bottom: 1px solid var(--line); vertical-align: top; }
th { font-size: 12px; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); background: var(--surface); position: sticky; top: 0; cursor: pointer; white-space: nowrap; }
td.kw { font-weight: 500; min-width: 260px; }
td.num { font-family: var(--font-mono); font-variant-numeric: tabular-nums; text-align: right; }
td.page { font-family: var(--font-mono); font-size: 12px; color: var(--accent); white-space: nowrap; }
.mk { font: 500 11px var(--font-mono); padding: 2px 6px; border-radius: 4px; background: var(--accent-soft); color: var(--accent); white-space: nowrap; }
.tag { display: inline-block; font-size: 11px; padding: 1px 7px; margin: 1px 3px 1px 0; border-radius: 10px; background: var(--chip); color: var(--muted); white-space: nowrap; }
.tag.price { color: var(--warm); }
.empty { padding: 24px; color: var(--muted); }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
</style>

<div class="wrap">
  <header>
    <h1>Airport transfer keywords in Morocco</h1>
    <p class="lede">Every Google autocomplete suggestion collected for airport transfers to and from Agadir, Marrakech, Casablanca, Rabat-Salé, Fès and Tangier, plus Taghazout &amp; Tamraght, Imsouane and the other destinations. English (UK) and French (France), with Morocco-French for comparison.</p>
  </header>
  <p class="note">Collected on ${checked} from Google autocomplete (suggestqueries.google.com). Autocomplete shows what people type, ranked by Google, but gives <strong>no search volumes</strong>. "Seen" counts how many of our seed searches returned the keyword; "Best rank" is its highest position in a suggestion list (1 = first). Page = the AtlasTaxiTransfers route that should target it (route ID).</p>
  <div class="stats" id="stats"></div>
  <div class="bar" role="search">
    <input id="q" type="search" placeholder="Search keywords, e.g. prix, riad, taghazout" aria-label="Search keywords">
    <div class="seg" id="mk" role="group" aria-label="Market">
      <button type="button" data-v="" aria-pressed="true">All</button>
      <button type="button" data-v="uk_en" aria-pressed="false">UK · EN</button>
      <button type="button" data-v="fr_fr" aria-pressed="false">France · FR</button>
      <button type="button" data-v="ma_fr" aria-pressed="false">Morocco · FR</button>
    </div>
    <select id="ap" aria-label="Airport city"><option value="">All airports</option></select>
    <select id="it" aria-label="Intent"><option value="">All intents</option></select>
    <select id="rv" aria-label="Topic"><option value="transfer">Transfers only</option><option value="airport_info">Airport info only</option><option value="other">Other</option><option value="">All topics</option></select>
    <span class="count" id="count"></span>
  </div>
  <div class="tablebox">
    <table>
      <thead><tr>
        <th data-k="0">Market</th><th data-k="1">Keyword</th><th data-k="2">Airport</th><th data-k="3">Destination</th>
        <th data-k="4">Intent</th><th data-k="5">Page</th><th data-k="6">Seen</th><th data-k="7">Best rank</th>
      </tr></thead>
      <tbody id="rows"></tbody>
    </table>
  </div>
</div>

<script>
const DATA = ${json};
const MK = { uk_en: "UK · EN", fr_fr: "FR · FR", ma_fr: "MA · FR" };
const $ = (id) => document.getElementById(id);
const state = { q: "", mk: "", ap: "", it: "", rv: "transfer", sort: 6, dir: -1 };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const airports = [...new Set(DATA.map((r) => r[2]).filter(Boolean))].sort();
airports.forEach((a) => $("ap").insertAdjacentHTML("beforeend", '<option value="' + a + '">' + a + "</option>"));
const intents = [...new Set(DATA.flatMap((r) => r[4].split(" ")).filter(Boolean))].sort();
intents.forEach((i) => $("it").insertAdjacentHTML("beforeend", '<option value="' + i + '">' + i.replace("_", " ") + "</option>"));

function stats() {
  const by = (m) => DATA.filter((r) => r[0] === m).length;
  const price = DATA.filter((r) => r[4].includes("price")).length;
  const transfer = DATA.filter((r) => r[8] === "transfer").length;
  const cells = [["Keywords", DATA.length], ["About transfers", transfer], ["UK · EN", by("uk_en")], ["France · FR", by("fr_fr")], ["Morocco · FR", by("ma_fr")], ["Price questions", price]];
  $("stats").innerHTML = cells.map(([l, v]) => '<div class="stat"><b>' + v + "</b><span>" + l + "</span></div>").join("");
}

function render() {
  const q = state.q.toLowerCase();
  let rows = DATA.filter((r) =>
    (!state.rv || r[8] === state.rv) && (!state.mk || r[0] === state.mk) && (!state.ap || r[2] === state.ap) &&
    (!state.it || r[4].split(" ").includes(state.it)) && (!q || r[1].toLowerCase().includes(q) || r[5].includes(q)));
  const k = state.sort;
  rows.sort((a, b) => (typeof a[k] === "number" ? (a[k] - b[k]) : String(a[k]).localeCompare(String(b[k]))) * state.dir || a[1].localeCompare(b[1]));
  $("count").textContent = rows.length + " / " + DATA.length;
  $("rows").innerHTML = rows.length ? rows.map((r) =>
    "<tr><td><span class=mk>" + MK[r[0]] + "</span></td><td class=kw>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td><td>" + esc(r[3]) +
    "</td><td>" + r[4].split(" ").filter(Boolean).map((t) => '<span class="tag ' + t + '">' + t.replace("_", " ") + "</span>").join("") +
    "</td><td class=page>" + esc(r[5]) + "</td><td class=num>" + r[6] + "</td><td class=num>" + r[7] + "</td></tr>").join("")
    : '<tr><td colspan="8" class="empty">No keyword matches these filters. Clear the search or pick another market.</td></tr>';
}

$("q").addEventListener("input", (e) => { state.q = e.target.value; render(); });
$("ap").addEventListener("change", (e) => { state.ap = e.target.value; render(); });
$("it").addEventListener("change", (e) => { state.it = e.target.value; render(); });
$("rv").addEventListener("change", (e) => { state.rv = e.target.value; render(); });
$("mk").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  state.mk = b.dataset.v; [...$("mk").children].forEach((x) => x.setAttribute("aria-pressed", String(x === b))); render();
});
document.querySelectorAll("th").forEach((th) => th.addEventListener("click", () => {
  const k = +th.dataset.k; state.dir = state.sort === k ? -state.dir : (k >= 6 ? -1 : 1); state.sort = k; render();
}));
stats(); render();
</script>
`;
writeFileSync(process.argv[3], html);
console.log(`page written: ${data.length} keywords`);
