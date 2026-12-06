#!/usr/bin/env node
/**
 * HTML smoke test against a running server (no dependencies).
 *   node scripts/smoke.mjs http://localhost:3000 [--expect=staging|demo|production]
 * Checks every page: 200, one H1, title, description, self canonical, reciprocal hreflang,
 * robots meta matching the mode, language switch link, sitemap/robots rules and the /go handoff.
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
  ["/en/fes-airport-to-ifrane/", "/fr/transfert-aeroport-fes-ifrane/"],
  ["/en/about/", "/fr/a-propos/"],
  ["/en/how-booking-works/", "/fr/comment-fonctionne-la-reservation/"],
  ["/en/contact/", "/fr/contact/"],
  ["/en/privacy/", "/fr/confidentialite/"],
  ["/en/legal-notice/", "/fr/mentions-legales/"],
];
const ROUTE_PAGES = new Set(PAGES.slice(1, 17).flat());
// Draft-only routes: never bookable, not even in demo mode, until both directions are confirmed.
const DRAFT_ONLY = new Set(["/en/fes-airport-to-ifrane/", "/fr/transfert-aeroport-fes-ifrane/"]);
// Each route page links to its reverse direction in the "Reverse trip" switch.
const REVERSE = {
  "/en/agadir-airport-to-taghazout/": "/en/taghazout-to-agadir-airport/",
  "/fr/transfert-taghazout-aeroport-agadir/": "/fr/transfert-aeroport-agadir-taghazout/",
  "/en/agadir-airport-transfer/": "/en/agadir-hotel-to-airport-transfer/",
  "/fr/transfert-aeroport-tanger/": "/fr/transfert-hotel-tanger-aeroport/",
  "/en/casablanca-airport-to-agadir/": "/en/agadir-to-casablanca-airport/",
};
const DRAFTS = new Set(["/en/privacy/", "/fr/confidentialite/", "/en/legal-notice/", "/fr/mentions-legales/"]);

let failures = 0;
const fail = (msg) => {
  failures++;
  console.error("✗", msg);
};
const attr = (html, re) => (html.match(re) ?? [])[1];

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
    const other = pair[1 - i];
    const otherLang = other.slice(1, 3);
    if (!new RegExp(`hreflang="${otherLang}" href="[^"]*${other}"`, "i").test(html)) fail(`${path} missing hreflang → ${other}`);
    if (!/hreflang="x-default"/i.test(html)) fail(`${path} missing x-default`);
    if (!html.includes(`href="${other}"`)) fail(`${path} language switch does not point to ${other}`);
    const robots = attr(html, /<meta name="robots" content="([^"]+)"/) ?? "index, follow";
    const shouldIndex = mode === "production" && !DRAFTS.has(path) && !ROUTE_PAGES.has(path);
    // In production without verified partners, route pages are noindex (honest unavailable state).
    if (shouldIndex && robots.includes("noindex")) fail(`${path} should be indexable, robots="${robots}"`);
    if (!shouldIndex && !robots.includes("noindex")) fail(`${path} should be noindex, robots="${robots}"`);
    // Production: the trip selector lists only live, verified directions (none yet → "not open yet").
    if (mode === "production" && /<select/.test(html)) fail(`${path} production trip selector lists trips without a verified offer`);
    if (ROUTE_PAGES.has(path)) {
      if (!/aria-label="(Reverse trip|Trajet inverse)"/.test(html)) fail(`${path} missing reverse-trip selector`);
      // Demo: the reverse switch links to the other direction. Production: unlaunched directions are
      // shown as "not open yet" and never linked (src/lib/launch.ts).
      if (REVERSE[path] && mode === "demo" && !html.includes(`href="${REVERSE[path]}"`)) fail(`${path} reverse switch does not link to ${REVERSE[path]}`);
      if (REVERSE[path] && mode !== "demo" && html.includes(`href="${REVERSE[path]}"`)) fail(`${path} links to unlaunched ${REVERSE[path]} in production`);
      if (REVERSE[path] && mode !== "demo" && !/not open yet|pas encore ouvert/.test(html)) fail(`${path} reverse switch should say not open yet`);
      const hasCta = /href="\/go\//.test(html);
      if (DRAFT_ONLY.has(path)) {
        if (hasCta || !/role="status"/.test(html)) fail(`${path} draft-only route must show the unavailable state`);
      } else if (mode === "demo" && !hasCta) fail(`${path} demo mode should show the booking button`);
      if (mode !== "demo" && hasCta) fail(`${path} shows a booking button without a verified partner`);
      if (mode !== "demo" && !/role="status"/.test(html)) fail(`${path} missing unavailable state`);
      if (/SAMPLE|EXEMPLE/.test(html) && mode !== "demo") fail(`${path} shows sample data outside demo mode`);
    }
  }
}

// robots.txt and sitemap
const robotsTxt = await (await fetch(base + "/robots.txt")).text();
const sitemap = await (await fetch(base + "/sitemap.xml")).text();
const sitemapUrls = sitemap.match(/<loc>[^<]+<\/loc>/g) ?? [];
if (mode === "production") {
  if (!/Disallow: \/go\//.test(robotsTxt)) fail("robots.txt should disallow /go/");
  if (!/Sitemap:/.test(robotsTxt)) fail("robots.txt should reference the sitemap");
  if (sitemapUrls.length === 0) fail("sitemap is empty in production");
  for (const loc of sitemapUrls) {
    const p = new URL(loc.replace(/<\/?loc>/g, "")).pathname;
    if (ROUTE_PAGES.has(p) || DRAFTS.has(p)) fail(`sitemap lists non-indexable ${p}`);
  }
} else {
  if (!/Disallow: \/$/m.test(robotsTxt)) fail("staging robots.txt should disallow everything");
  if (sitemapUrls.length !== 0) fail(`staging sitemap should be empty, has ${sitemapUrls.length}`);
}

// Handoff
const go = await fetch(base + "/go/aga-taghazout/?lang=fr&placement=hero", { redirect: "manual" });
const loc = go.headers.get("location") ?? "";
if (go.status !== 302) fail(`/go status ${go.status}`);
if (go.headers.get("x-robots-tag")?.includes("noindex") !== true) fail("/go missing X-Robots-Tag");
if (mode === "demo") {
  const u = new URL(loc, base);
  if (u.pathname !== "/demo-partner/") fail(`/go demo should land on fixture, got ${loc}`);
  if (u.searchParams.get("aid") !== "ATLASBAY-DEMO") fail("/go dropped the partner's existing aid parameter");
  if (!/^ab\.fr\.aga-taghazout\.hero\.[a-z0-9]{10}$/.test(u.searchParams.get("sub_id") ?? "")) fail(`bad sub_id in ${loc}`);
  // The click ID from the booking button (cid) must reach the partner sub-ID unchanged (analytics join key).
  const withCid = await fetch(base + "/go/aga-taghazout/?lang=fr&placement=hero&cid=qa0000cid1", { redirect: "manual" });
  const cidSub = new URL(withCid.headers.get("location") ?? "", base).searchParams.get("sub_id");
  if (cidSub !== "ab.fr.aga-taghazout.hero.qa0000cid1") fail(`/go did not keep the button click ID, got ${cidSub}`);
} else {
  if (!loc.endsWith("/fr/transfert-aeroport-agadir-taghazout/")) fail(`/go without partner should return to the route page, got ${loc}`);
  const demo = await fetch(base + "/demo-partner/");
  if (demo.status !== 404) fail(`/demo-partner/ should 404 outside demo mode, got ${demo.status}`);
}
const draftGo = await fetch(base + "/go/fez-ifrane/?lang=en&placement=hero", { redirect: "manual" });
if (!(draftGo.headers.get("location") ?? "").endsWith("/en/fes-airport-to-ifrane/")) fail("/go for a draft-only route should return to its page");
// Production: every /go/ redirect must use the configured public origin, never localhost.
if (mode === "production" && process.env.SITE_URL) {
  for (const path of ["/go/aga-taghazout/?lang=en&placement=hero", "/go/taghazout-aga/?lang=fr&placement=hero", "/go/no-such-route/?lang=en"]) {
    const r = await fetch(base + path, { redirect: "manual" });
    const location = r.headers.get("location") ?? "";
    if (!location.startsWith(process.env.SITE_URL.replace(/\/$/, ""))) fail(`${path} redirects to ${location}, not to SITE_URL`);
    if (/localhost|127\.0\.0\.1/.test(location)) fail(`${path} redirects to a local address: ${location}`);
  }
}
const unknown = await fetch(base + "/go/no-such-route/?lang=en", { redirect: "manual" });
if (!(unknown.headers.get("location") ?? "").endsWith("/en/")) fail("/go for an unknown route should go home");

console.log(failures ? `\n${failures} check(s) failed (mode=${mode})` : `All smoke checks passed (mode=${mode}, ${titles.size} pages)`);
process.exit(failures ? 1 : 0);
