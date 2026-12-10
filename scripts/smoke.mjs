#!/usr/bin/env node
/**
 * HTML smoke test against a running server (no dependencies).
 *   node scripts/smoke.mjs http://localhost:3000 [--expect=staging|demo|production]
 * AtlasTaxiTransfers operates the rides itself from bases near AGA, RAK, CMN, RBA, TNG and FEZ (src/data/company.ts):
 * every route page shows "Book on WhatsApp" + "Call" in every mode (no partner route is left; the partner
 * path stays in the code for airports without a base). In production, hand-written route pages are indexable;
 * template pages and the Agadir return page are bookable and linked but noindex.
 * Checks every page: 200, one H1, title, description, self canonical, reciprocal hreflang,
 * robots meta matching the mode, language switch link, booking actions, sitemap/robots rules and /go.
 */
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const mode = (process.argv.find((a) => a.startsWith("--expect=")) ?? "--expect=demo").split("=")[1];

const PAGES = [
  ["/en/", "/fr/"],
  ["/en/agadir-airport-transfer/", "/fr/transfert-aeroport-agadir/"],
  ["/en/agadir-airport-to-taghazout/", "/fr/transfert-aeroport-agadir-taghazout/"],
  ["/en/marrakech-airport-transfer/", "/fr/transfert-aeroport-marrakech/"],
  ["/en/casablanca-airport-transfer/", "/fr/transfert-aeroport-casablanca/"],
  ["/en/rabat-airport-transfer/", "/fr/transfert-aeroport-rabat/"],
  ["/en/fes-airport-transfer/", "/fr/transfert-aeroport-fes/"],
  ["/en/tangier-airport-transfer/", "/fr/transfert-aeroport-tanger/"],
  ["/en/taghazout-to-agadir-airport/", "/fr/transfert-taghazout-aeroport-agadir/"],
  ["/en/agadir-hotel-to-airport-transfer/", "/fr/transfert-hotel-agadir-aeroport/"],
  ["/en/tangier-airport-to-chefchaouen/", "/fr/transfert-aeroport-tanger-chefchaouen/"],
  ["/en/casablanca-airport-to-agadir/", "/fr/transfert-aeroport-casablanca-agadir/"],
  ["/en/agadir-to-rabat-airport/", "/fr/transfert-agadir-aeroport-rabat/"],
  ["/en/marrakech-airport-to-imsouane/", "/fr/transfert-aeroport-marrakech-imsouane/"],
  ["/en/marrakech-airport-to-taghazout/", "/fr/transfert-aeroport-marrakech-taghazout/"],
  ["/en/agadir-airport-to-essaouira/", "/fr/transfert-aeroport-agadir-essaouira/"],
  ["/en/fes-airport-to-meknes/", "/fr/transfert-aeroport-fes-meknes/"],
  ["/en/fes-airport-to-chefchaouen/", "/fr/transfert-aeroport-fes-chefchaouen/"],
  ["/en/fes-airport-to-ifrane/", "/fr/transfert-aeroport-fes-ifrane/"],
  ["/en/fes-airport-to-azrou/", "/fr/transfert-aeroport-fes-azrou/"],
  ["/en/fes-airport-to-midelt/", "/fr/transfert-aeroport-fes-midelt/"],
  ["/en/fes-airport-to-merzouga/", "/fr/transfert-aeroport-fes-merzouga/"],
  ["/en/fes-airport-to-erfoud/", "/fr/transfert-aeroport-fes-erfoud/"],
  ["/en/fes-airport-to-rissani/", "/fr/transfert-aeroport-fes-rissani/"],
  ["/en/fes-airport-to-errachidia/", "/fr/transfert-aeroport-fes-errachidia/"],
  ["/en/casablanca-airport-to-meknes/", "/fr/transfert-aeroport-casablanca-meknes/"],
  ["/en/chefchaouen-to-marrakech-airport/", "/fr/transfert-chefchaouen-aeroport-marrakech/"],
  ["/en/private-driver-between-towns/", "/fr/chauffeur-prive-entre-villes/"],
  ["/en/marrakech-to-essaouira-taxi/", "/fr/taxi-marrakech-essaouira/"],
  ["/en/marrakech-to-ouarzazate-taxi/", "/fr/taxi-marrakech-ouarzazate/"],
  ["/en/casablanca-to-rabat-taxi/", "/fr/taxi-casablanca-rabat/"],
  ["/en/marrakech-to-merzouga-taxi/", "/fr/taxi-marrakech-merzouga/"],
  ["/en/about/", "/fr/a-propos/"],
  ["/en/how-booking-works/", "/fr/comment-fonctionne-la-reservation/"],
  ["/en/contact/", "/fr/contact/"],
  ["/en/privacy/", "/fr/confidentialite/"],
  ["/en/legal-notice/", "/fr/mentions-legales/"],
  ["/en/morocco-airports-arrivals-departures/", "/fr/aeroports-maroc-arrivees-departs/"],
  ["/en/agadir-airport-arrivals-departures/", "/fr/aeroport-agadir-depart-arrivee/"],
  ["/en/oujda-airport-arrivals-departures/", "/fr/aeroport-oujda-depart-arrivee/"],
  ["/en/places-to-visit-in-morocco/", "/fr/que-visiter-au-maroc/"],
  ["/en/things-to-do-in-marrakech/", "/fr/que-faire-a-marrakech/"],
  ["/en/things-to-do-in-al-hoceima/", "/fr/que-faire-a-al-hoceima/"],
  ["/en/jardin-majorelle-marrakech/", "/fr/jardin-majorelle-marrakech-visite/"],
  ["/en/anchor-point-taghazout-surf/", "/fr/anchor-point-taghazout-spot-surf/"],
  ["/en/taourirt-kasbah-ouarzazate/", "/fr/kasbah-taourirt-ouarzazate/"],
  ["/en/timlalin-dunes-tamri/", "/fr/dunes-timlalin-tamri/"],
];
const ROUTE_PAGES = new Set(PAGES.slice(1, 27).flat());
// Airports without an AtlasTaxiTransfers base (partner or unavailable state). Empty since the Fès base (2026-12-09).
const UNSERVED = new Set();
// Draft-only pages (never bookable). Ifrane left this list when AtlasTaxiTransfers opened its Fès base.
const DRAFT_ONLY = new Set();
// Production: route pages with hand-written copy (src/content/routes.ts) that are search targets.
const INDEXED_ROUTES = new Set([
  "/en/agadir-airport-transfer/", "/fr/transfert-aeroport-agadir/",
  "/en/agadir-airport-to-taghazout/", "/fr/transfert-aeroport-agadir-taghazout/",
  "/en/marrakech-airport-transfer/", "/fr/transfert-aeroport-marrakech/",
  "/en/casablanca-airport-transfer/", "/fr/transfert-aeroport-casablanca/",
  "/en/rabat-airport-transfer/", "/fr/transfert-aeroport-rabat/",
  "/en/tangier-airport-transfer/", "/fr/transfert-aeroport-tanger/",
  "/en/fes-airport-transfer/", "/fr/transfert-aeroport-fes/",
  "/en/fes-airport-to-meknes/", "/fr/transfert-aeroport-fes-meknes/",
  "/en/fes-airport-to-chefchaouen/", "/fr/transfert-aeroport-fes-chefchaouen/",
  "/en/fes-airport-to-ifrane/", "/fr/transfert-aeroport-fes-ifrane/",
  "/en/fes-airport-to-azrou/", "/fr/transfert-aeroport-fes-azrou/",
  "/en/fes-airport-to-midelt/", "/fr/transfert-aeroport-fes-midelt/",
  "/en/fes-airport-to-merzouga/", "/fr/transfert-aeroport-fes-merzouga/",
  "/en/fes-airport-to-erfoud/", "/fr/transfert-aeroport-fes-erfoud/",
  "/en/fes-airport-to-rissani/", "/fr/transfert-aeroport-fes-rissani/",
  "/en/fes-airport-to-errachidia/", "/fr/transfert-aeroport-fes-errachidia/",
  "/en/marrakech-airport-to-taghazout/", "/fr/transfert-aeroport-marrakech-taghazout/",
  "/en/agadir-airport-to-essaouira/", "/fr/transfert-aeroport-agadir-essaouira/",
  "/en/tangier-airport-to-chefchaouen/", "/fr/transfert-aeroport-tanger-chefchaouen/",
  "/en/taghazout-to-agadir-airport/", "/fr/transfert-taghazout-aeroport-agadir/",
  // Every route has hand-written copy since 2026-12-09.
  "/en/casablanca-airport-to-agadir/", "/fr/transfert-aeroport-casablanca-agadir/",
  "/en/agadir-to-rabat-airport/", "/fr/transfert-agadir-aeroport-rabat/",
  "/en/marrakech-airport-to-imsouane/", "/fr/transfert-aeroport-marrakech-imsouane/",
  // Added 2026-12-09 from the keyword research.
  "/en/casablanca-airport-to-meknes/", "/fr/transfert-aeroport-casablanca-meknes/",
  "/en/chefchaouen-to-marrakech-airport/", "/fr/transfert-chefchaouen-aeroport-marrakech/",
]);
// Each route page links to its reverse direction in the "Reverse trip" switch.
const REVERSE = {
  "/en/agadir-airport-to-taghazout/": "/en/taghazout-to-agadir-airport/",
  "/fr/transfert-taghazout-aeroport-agadir/": "/fr/transfert-aeroport-agadir-taghazout/",
  "/en/agadir-airport-transfer/": "/en/agadir-hotel-to-airport-transfer/",
  "/fr/transfert-aeroport-agadir/": "/fr/transfert-hotel-agadir-aeroport/",
  "/en/agadir-hotel-to-airport-transfer/": "/en/agadir-airport-transfer/",
  "/fr/transfert-hotel-agadir-aeroport/": "/fr/transfert-aeroport-agadir/",
  "/fr/transfert-aeroport-tanger/": "/fr/transfert-hotel-tanger-aeroport/",
  "/en/casablanca-airport-to-agadir/": "/en/agadir-to-casablanca-airport/",
};
const DRAFTS = new Set(["/en/privacy/", "/fr/confidentialite/", "/en/legal-notice/", "/fr/mentions-legales/"]);
const SITE = (process.env.SITE_URL ?? "").replace(/\/$/, "");
const WHATSAPP = 'href="https://wa.me/212688844148?text=';
const TEL = 'href="tel:+212688844148"';

let failures = 0;
const fail = (msg) => {
  failures++;
  console.error("✗", msg);
};
const attr = (html, re) => (html.match(re) ?? [])[1];
const otherLangOf = (path) => (path.startsWith("/en/") ? "fr" : "en");

const titles = new Set();
for (const pair of PAGES) {
  for (const [i, path] of pair.entries()) {
    const res = await fetch(base + path, { redirect: "manual" });
    if (res.status !== 200) {
      fail(`${path} → HTTP ${res.status}`);
      continue;
    }
    const html = await res.text();
    const h1s = html.match(/<h1[\s>]/g) ?? [];
    if (h1s.length !== 1) fail(`${path} has ${h1s.length} <h1>`);
    const title = attr(html, /<title>([^<]+)<\/title>/);
    if (!title) fail(`${path} missing <title>`);
    if (titles.has(title)) fail(`${path} duplicate title "${title}"`);
    titles.add(title);
    if (!/<meta name="description" content="[^"]{50,}/.test(html)) fail(`${path} missing/short description`);
    const canonical = attr(html, /<link rel="canonical" href="([^"]+)"/);
    if (!canonical?.endsWith(path)) fail(`${path} canonical ${canonical}`);
    if (mode === "production" && SITE && canonical !== SITE + path) fail(`${path} canonical ${canonical} should be ${SITE + path}`);
    if (mode === "production" && SITE && !new RegExp(`hreflang="${otherLangOf(path)}" href="${SITE}`, "i").test(html)) fail(`${path} hreflang does not use SITE_URL`);
    const other = pair[1 - i];
    const otherLang = other.slice(1, 3);
    if (!new RegExp(`hreflang="${otherLang}" href="[^"]*${other}"`, "i").test(html)) fail(`${path} missing hreflang → ${other}`);
    if (!/hreflang="x-default"/i.test(html)) fail(`${path} missing x-default`);
    if (!html.includes(`href="${other}"`)) fail(`${path} language switch does not point to ${other}`);
    if (!UNSERVED.has(path) && /partner|partenaire|commission|referral|mise en relation/i.test(html.replace(/<script[\s\S]*?<\/script>/g, "")))
      fail(`${path} still uses referral wording`);
    const robots = attr(html, /<meta name="robots" content="([^"]+)"/) ?? "index, follow";
    const shouldIndex = mode === "production" && !DRAFTS.has(path) && (!ROUTE_PAGES.has(path) || INDEXED_ROUTES.has(path));
    if (shouldIndex && robots.includes("noindex")) fail(`${path} should be indexable, robots="${robots}"`);
    if (!shouldIndex && !robots.includes("noindex")) fail(`${path} should be noindex, robots="${robots}"`);
    // Production navigation never links to trips nobody runs.
    if (mode === "production") {
      for (const target of UNSERVED) {
        if (target === path || target === other) continue; // self and its own translation (language switch)
        if (html.includes(`href="${target}"`)) fail(`${path} links to unserved ${target}`);
      }
    }
    if (ROUTE_PAGES.has(path)) {
      if (!/aria-label="(Reverse trip|Trajet inverse)"/.test(html)) fail(`${path} missing reverse-trip selector`);
      if (REVERSE[path] && !html.includes(`href="${REVERSE[path]}"`)) fail(`${path} reverse switch does not link to ${REVERSE[path]}`);
      const direct = html.includes(WHATSAPP) && html.includes(TEL);
      const partnerCta = /href="\/go\//.test(html);
      if (DRAFT_ONLY.has(path)) {
        if (direct || partnerCta || !/role="status"/.test(html)) fail(`${path} draft-only route must show the unavailable state`);
      } else if (UNSERVED.has(path)) {
        if (direct) fail(`${path} has no base but shows WhatsApp booking`);
        if (mode === "demo" && !partnerCta) fail(`${path} demo mode should show the fixture booking button`);
        if (mode !== "demo" && (partnerCta || !/role="status"/.test(html))) fail(`${path} should show the unavailable state`);
      } else {
        if (!direct) fail(`${path} should show WhatsApp + call booking`);
        if (partnerCta) fail(`${path} is run by AtlasTaxiTransfers but shows a partner button`);
        if (/role="status"/.test(html)) fail(`${path} should not show the unavailable state`);
        const wa = decodeURIComponent((html.split(WHATSAPP)[1] ?? "").split('"')[0].replace(/&amp;/g, "&"));
        if (!/(Hello|Bonjour) AtlasTaxiTransfers.*→/.test(wa)) fail(`${path} WhatsApp message does not name the trip: ${wa.slice(0, 80)}`);
        if (!/(Sedan or SUV|Berline ou SUV)/.test(html)) fail(`${path} missing vehicle types`);
      }
      if (/SAMPLE|EXEMPLE/.test(html) && mode !== "demo") fail(`${path} shows sample data outside demo mode`);
    }
  }
}

// robots.txt and sitemap
const robotsRes = await fetch(base + "/robots.txt");
const sitemapRes = await fetch(base + "/sitemap.xml");
if (robotsRes.status !== 200 || sitemapRes.status !== 200) fail(`robots.txt ${robotsRes.status} / sitemap.xml ${sitemapRes.status}`);
const robotsTxt = await robotsRes.text();
const sitemap = await sitemapRes.text();
const sitemapUrls = sitemap.match(/<loc>[^<]+<\/loc>/g) ?? [];
if (mode === "production") {
  if (!/Disallow: \/go\//.test(robotsTxt)) fail("robots.txt should disallow /go/");
  if (!/Sitemap:/.test(robotsTxt)) fail("robots.txt should reference the sitemap");
  const listed = new Set();
  for (const loc of sitemapUrls) {
    const url = loc.replace(/<\/?loc>/g, "");
    const p = new URL(url).pathname;
    listed.add(p);
    if (SITE && !url.startsWith(SITE + "/")) fail(`sitemap URL ${url} does not use SITE_URL`);
    if (DRAFTS.has(p) || UNSERVED.has(p)) fail(`sitemap lists non-indexable ${p}`);
    if (ROUTE_PAGES.has(p) && !INDEXED_ROUTES.has(p)) fail(`sitemap lists noindex route page ${p}`);
  }
  for (const p of INDEXED_ROUTES) {
    if (!listed.has(p)) fail(`sitemap is missing ${p}`);
    if (!new RegExp(`hreflang="(en|fr)" href="${SITE}${p}"`).test(sitemap)) fail(`sitemap has no hreflang alternate for ${p}`);
  }
  const home = await (await fetch(base + "/en/")).text();
  if (!home.includes('href="/en/agadir-airport-transfer/"')) fail("home page does not link to the Agadir page");
} else {
  if (!/Disallow: \/$/m.test(robotsTxt)) fail("staging robots.txt should disallow everything");
  if (sitemapUrls.length !== 0) fail(`staging sitemap should be empty, has ${sitemapUrls.length}`);
}

// /go/ handoff: only for partner routes (none left). AtlasTaxiTransfers routes and unknown routes go back to a page.
const noindexHeader = (r) => r.headers.get("x-robots-tag")?.includes("noindex") === true;
const direct = await fetch(base + "/go/aga-taghazout/?lang=fr&placement=hero", { redirect: "manual" });
if (direct.status !== 302 || !noindexHeader(direct)) fail(`/go direct route: status ${direct.status} / X-Robots-Tag missing`);
if (!(direct.headers.get("location") ?? "").endsWith("/fr/transfert-aeroport-agadir-taghazout/")) fail(`/go for an AtlasTaxiTransfers route should return to its page, got ${direct.headers.get("location")}`);
const fes = await fetch(base + "/go/fez-fes/?lang=fr&placement=hero", { redirect: "manual" });
const fesLoc = fes.headers.get("location") ?? "";
if (!fesLoc.endsWith("/fr/transfert-aeroport-fes/")) fail(`/go for the Fès route (AtlasTaxiTransfers base) should return to its page, got ${fesLoc}`);
if (mode !== "demo") {
  const demo = await fetch(base + "/demo-partner/");
  if (demo.status !== 404) fail(`/demo-partner/ should 404 outside demo mode, got ${demo.status}`);
}
const draftGo = await fetch(base + "/go/fez-ifrane/?lang=en&placement=hero", { redirect: "manual" });
if (!(draftGo.headers.get("location") ?? "").endsWith("/en/fes-airport-to-ifrane/")) fail("/go for the Ifrane route should return to its page");
// Production: every /go/ redirect must use the configured public origin, never localhost.
if (mode === "production" && process.env.SITE_URL) {
  for (const path of ["/go/aga-taghazout/?lang=en&placement=hero", "/go/fez-fes/?lang=fr&placement=hero", "/go/no-such-route/?lang=en"]) {
    const r = await fetch(base + path, { redirect: "manual" });
    const location = r.headers.get("location") ?? "";
    if (!location.startsWith(SITE)) fail(`${path} redirects to ${location}, not to SITE_URL`);
    if (/localhost|127\.0\.0\.1/.test(location)) fail(`${path} redirects to a local address: ${location}`);
  }
}
const unknown = await fetch(base + "/go/no-such-route/?lang=en", { redirect: "manual" });
if (!(unknown.headers.get("location") ?? "").endsWith("/en/")) fail("/go for an unknown route should go home");

console.log(failures ? `\n${failures} check(s) failed (mode=${mode})` : `All smoke checks passed (mode=${mode}, ${titles.size} pages)`);
process.exit(failures ? 1 : 0);
