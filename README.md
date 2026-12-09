# AtlasTaxiTransfers

Bilingual (English / French) website of **AtlasTaxiTransfers**, a tourist-transport company with bases near the
airports of **Agadir, Marrakech, Casablanca, Rabat and Tangier**. AtlasTaxiTransfers runs the rides with its own drivers,
24/7. Travelers book on **WhatsApp or by phone** (prefilled trip message); AtlasTaxiTransfers confirms the vehicle type
(sedan/SUV, minivan, van) and the price before the ride.

> **Status (2026-12-08): staging only.** The GitHub preview stays noindex. Production needs the domain, the
> confirmed WhatsApp number, the legal details and the owner's approval to publish.

## Operator model (2026-12-08)

- `src/data/company.ts`: phone/WhatsApp, bases (`SERVED_AIRPORTS`), vehicle types with example models.
- A route that starts or ends at a base airport is booked **directly** (`resolveBooking` → `direct`): the page shows
  "Book on WhatsApp" and "Call", with no price and no partner link. It is launched and linked in production.
- **Indexing:** a direct route page is indexable only when it has hand-written EN/FR copy in `src/content/routes.ts`
  and is a search target (`src/data/search-targets.ts`). Pages on the generic template stay bookable and linked but
  noindex until their own copy is written.
- **Bases (2026-12-09):** Agadir, Marrakech, Casablanca, Rabat, Tangier and Fès airports (Fès confirmed by the owner on
  2026-12-09; Ifrane, previously draft-only, is now booked directly from the Fès base). Every route is direct today.
  The partner path below (offers, launch approvals, `/go/`, revenue reconciliation) stays in the code for an airport
  without a base; `DRAFT_ONLY_ROUTES` and the demo fixture only apply on that path.
- **Indexable route pages in production:** 120 (hand-written copy and search target). Since 2026-12-09 every route,
  in both directions, has its own hand-written EN/FR copy (no page uses the generic template). Return pages without demand of their own (incl. Fès → airport) stay noindex.
- Analytics events: `whatsapp_booking_clicked`, `phone_booking_clicked` (route, language, placement; no personal data).

## Stack

- **Next.js 15 (App Router) + TypeScript** — every page is statically generated: complete, indexable HTML.
- **Tailwind CSS 4** — no images or web fonts, so pages load fast on mobile.
- **Route handler `/go/<routeId>/`** — server-side partner handoff with sub-ID attribution.
- **Supabase (optional)** — referral-click log and commission reconciliation (`supabase/schema.sql`).
- **Vitest** for unit tests, plus `scripts/smoke.mjs` to check the built site's HTML.

## Run locally

```powershell
cd "F:\Projects\transport touristique"
npm install
copy .env.example .env.local    # demo mode by default
npm run dev                     # http://localhost:3000 → redirects to /en/
```

Production build:

```powershell
npm run check                   # typecheck + lint + unit tests + build
npm run start                   # serves the build on port 3000
node scripts/smoke.mjs http://localhost:3000 --expect=demo
```

`--expect` is `demo` (DEMO_FIXTURES=true), `staging` (no fixtures, not indexable) or
`production` (SITE_INDEXABLE=true, SITE_URL set, DEMO_FIXTURES=false).
Pages are static: **rebuild after changing any environment variable.**

## Environment variables

| Variable | Purpose |
|---|---|
| `SITE_URL` | Production origin, e.g. `https://www.atlastaxitransfer.com` (domain chosen by the owner on 2026-12-09, not bought yet). Used for canonical, hreflang, sitemap. |
| `SITE_INDEXABLE` | `true` only on production. Anything else → every page `noindex`, `X-Robots-Tag`, robots.txt `Disallow: /`, empty sitemap. |
| `DEMO_FIXTURES` | `true` attaches the DEMO partner and SAMPLE fares to launch routes. Forces noindex. Must be `false` in production. |
| `TESTING_OFFERS` | `true` only on a private test build for the attribution test: offers with status `testing` become bookable. Forces noindex. Never on the public production build. |
| `QA_FIXTURE_LAUNCH` | `true` loads the labelled QA fixture of the approved Taghazout state. Ignored unless `SITE_URL` is a reserved test domain (example.com, *.test…). |
| `GOOGLE_SITE_VERIFICATION` | Search Console HTML-tag verification value (optional). |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` / `NEXT_PUBLIC_PLAUSIBLE_SRC` | Cookieless analytics (optional). Events are also pushed to `window.dataLayer`. |
| `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` | Server-only click log. Never prefix with `NEXT_PUBLIC_`. |

## Pages

| Page | EN | FR |
|---|---|---|
| Home | `/en/` | `/fr/` |
| About | `/en/about/` | `/fr/a-propos/` |
| How booking works (+ commission) | `/en/how-booking-works/` | `/fr/comment-fonctionne-la-reservation/` |
| Contact | `/en/contact/` | `/fr/contact/` |
| Privacy (draft, noindex) | `/en/privacy/` | `/fr/confidentialite/` |
| Legal notice (draft, noindex) | `/en/legal-notice/` | `/fr/mentions-legales/` |

**Route pages: 98 routes × 2 languages, generated from data.** Each destination gives two
pages, one per direction. The launch URLs are unchanged:

| Pattern | EN | FR |
|---|---|---|
| Airport hub (airport → its city) | `/en/{city}-airport-transfer/` | `/fr/transfert-aeroport-{city}/` |
| City → airport | `/en/{city}-hotel-to-airport-transfer/` | `/fr/transfert-hotel-{city}-aeroport/` |
| Airport → destination | `/en/{city}-airport-to-{dest}/` | `/fr/transfert-aeroport-{city}-{dest}/` |
| Destination → airport | `/en/{dest}-to-{city}-airport/` | `/fr/transfert-{dest}-aeroport-{city}/` |

| Airport | Hub (EN) | Destinations |
|---|---|---|
| Agadir Al Massira (AGA) | `/en/agadir-airport-transfer/` | Agadir, Taghazout & Tamraght (one place, URL `/en/agadir-airport-to-taghazout/`), Imsouane, Essaouira |
| Marrakech Menara (RAK) | `/en/marrakech-airport-transfer/` | Marrakech, Essaouira, Imsouane, Taghazout & Tamraght |
| Casablanca Mohammed V (CMN) | `/en/casablanca-airport-transfer/` | Casablanca, Imsouane |
| Rabat-Salé (RBA) | `/en/rabat-airport-transfer/` | Rabat |
| Fes-Saïss (FEZ) | `/en/fes-airport-transfer/` | Fes, Meknes, Chefchaouen, Azrou, Midelt, Errachidia, Erfoud, Rissani, Merzouga, Ifrane (`/en/fes-airport-to-ifrane/`; booked directly since the Fès base, 2026-12-09; on the partner path it would stay draft-only) |
| Tangier Ibn Battouta (TNG) | `/en/tangier-airport-transfer/` (FR `/fr/transfert-aeroport-tanger/`) | Tangier, Asilah, Tetouan, Chefchaouen |

**Big-city network:** every airport also serves the five other airport cities, both ways
(e.g. `/en/casablanca-airport-to-agadir/`, `/en/agadir-to-rabat-airport/`). These are generated in
`src/data/airports.ts` (`BIG_CITIES`) and get an extra "road transfer between two cities" section.

Every route page has:
- the **reverse-trip selector** (⇄ "Reverse trip" / "Trajet inverse"), two links that switch between
  "airport → place" and "place → airport";
- a trip selector with a direction toggle (from / to the airport), preloaded with the current trip.
  **In production (`SITE_INDEXABLE=true`) it lists only directions with a live, verified offer**
  (`src/lib/trips.ts`); with none it shows "Online booking is not open yet" and no link. Demo and staging list every route.

`/` redirects to `/en/` (x-default). The language switch always links to the same page in the other language.

## Route, offer and partner configuration

| File | Holds | Public? |
|---|---|---|
| `src/data/airports.ts` | Airports (name, codes, sourced facts), local destinations per airport, and the generated big-city network; traits (`medina`, `surf`, `resort_city`, `big_city`) | yes |
| `src/data/routes.ts` | Builds both directions for every destination: ID, EN/FR slugs, names, reverse link | yes |
| `src/data/offers.ts` | **One offer per route direction**: partner, route-specific booking/quote link, referral ID, price mode, fares, currency, vehicle capacity, operator terms, verification status, evidence | yes, once verified |
| `src/data/partners.ts` | Company-level partner data: name, operator licence, terms URL, how it reads our sub-ID | yes, once verified |
| `src/data/fixtures.ts` | SAMPLE offers for demo mode, always labelled, with absurd 9999 fares; `DRAFT_ONLY_ROUTES` (Ifrane) never get one | demo only |
| `src/data/search-targets.ts` | Live directions held `noindex` until they have their own verified content (now: `agadir-aga`, `marrakech-rak`). They keep a self-canonical and stay bookable | yes |
| `internal/` (git-ignored, local only) | **Competitor prices**: `competitor-prices.md` and `benchmarks.json` (shape: `CompetitorBenchmark` in `src/types`). Never committed; a unit test fails if `.gitignore` stops excluding it or if site code reads it | never |
| `src/content/template.ts` | Reusable EN/FR page template (direction- and trait-aware) | yes |
| `src/content/routes.ts` | Hand-written copy that overrides the template (the 3 launch routes) | yes |

Booking state for one direction (`src/lib/booking.ts`):

| State | When | What the traveler sees |
|---|---|---|
| `live` | `offers.ts` has a `status: "verified"` offer for this route ID, from a verified partner | `fixed_from`: confirmed starting fare per vehicle + "Check price and book" / "Voir le prix et réserver". `live_quote`: vehicle capacity + "See the price with our partner" / "**Voir le tarif chez notre partenaire**". Both open the route-specific link; operator-confirmed terms; operator name |
| `demo` | no live offer + `DEMO_FIXTURES=true` | Same layout with DEMO labels; Agadir hub and AGA → Taghazout show sample fixed fares, every other route a live-quote link to `/demo-partner/?route=<id>` |
| `unavailable` | otherwise (including `status: "unverified"`) | "Online booking for this route is not open yet": no button, price or form |

Indexability (`src/lib/indexability.ts`): in production, home/about/how/contact are indexable.
A route page is indexable and listed in the sitemap only when **its own direction** is `live`.
Unverified and draft routes stay `noindex` and out of `sitemap.xml`. Draft legal pages are never indexed.
A live direction listed in `src/data/search-targets.ts` also stays `noindex` (self-canonical, never a canonical to the hub).

### Attribution

`/go/<routeId>/?lang=en&placement=hero[&cid=<clickId>]` (server) — or the same logic in the browser on GitHub Pages:

1. Loads the offer for that route direction (or sends the traveler back to the page if there is none).
2. Builds the partner URL from the offer's **route-specific `bookingUrl`**: keeps every parameter
   already in it, adds the **referral ID** (`referral.param=referral.id`) if missing, adds only
   allow-listed params (plus `<currencyParam>=<offer.currency>` if the partner declares one, e.g. `cur=EUR`;
   a currency already in the link is kept), and sets the sub-ID in the partner's format
   (`Partner.tracking.subIdFormat`):
   - `dotted` (default, demo partner): `ab.<lang>.<routeId>.<placement>.<clickId>`
   - `alnum_underscore` (networks that accept only letters, digits and `_`):
     `ab_<lang>_<route_id>_<placement>_<clickId>` (hyphens → underscores). `parseSubId` reverses both.
3. Logs a referral click (stdout JSON + Supabase if configured) — no personal data.
4. Redirects (302, `noindex`, `no-store`). Booking links carry `rel="nofollow sponsored"`; robots.txt disallows `/go/`.

Analytics events: `route_page_viewed` and `partner_booking_clicked` with `route_id`, `lang`,
`page_type`, `partner_id`, `placement`, `booking_state`; `partner_booking_clicked` also carries `click_id` and
`sub_id` — the **same** values the partner receives (the button creates the click ID and passes it to `/go/` as `cid`),
so partner reports, the click log and analytics join on one key. Never personal data.
Bookings, completed rides, cancellations and commission come **only** from partner reports —
see `docs/workflows.md` §3 and `supabase/schema.sql`.

### Make a route direction bookable

1. Add the partner to `VERIFIED_PARTNERS` (template in `src/data/partners.ts`).
2. Add an offer to `OFFERS` in `src/data/offers.ts` for **that route ID** (for example
   `aga-taghazout`; the return `taghazout-aga` is a separate offer). Fill in:
   `bookingUrl` (the partner's link for this exact trip), `referral`, `priceMode`, `pricingBasis`,
   `currency`, `vehicles` (capacity, plus `fromPrice` for `fixed_from`), `terms` (only from the
   operator's booking terms), `termsSource`, `source`. Start with `status: "unverified"`.
3. Run the attribution test in `docs/workflows.md` §2.3 on staging. Then set `status: "verified"`
   and `verifiedOn`. The page switches to live, the cost FAQ shows the real fare or the quote link,
   and the page enters the production sitemap.

### Add a destination or an airport

- **Destination:** add one line to `LOCAL` in `src/data/airports.ts` (airport, id, EN/FR name, traits).
  This creates both directions as draft pages from the template. Optional: hand-written copy in
  `src/content/routes.ts` under the route ID, which overrides the template.
- **Airport:** add it to `AIRPORTS` (name, ICAO, `cityOf` for French elision, `citySlug`, sourced facts)
  and give it a destination with `isAirportCity: true`; that route becomes its hub. Its city is added
  automatically to the big-city network of every other airport.
- Run `npm run check`. Titles, reverse links, slugs and content in both languages are unit-tested.

## SEO research note

See [`docs/research/seo-research-note.md`](docs/research/seo-research-note.md) (checked 2026-12-06).
Key limits: live Google UK/France results and keyword volumes were **not** available, so page
priorities are hypotheses. ONDA airport figures (AGA "25 km from the city", RAK "3.5 km from the
city centre") come from search previews of the official pages; they are shown as "approximate"
with the source and no "last checked" date until someone opens the pages.

## Staging on GitHub Pages

Every push to `main` runs `.github/workflows/pages.yml`: unit tests, then a **static export**
(`npm run build:pages` → `./out`) published at
<https://aminezalarh-code.github.io/atlas-bay-transfers/>. It is always noindex with demo fixtures on.

Static mode (`STATIC_EXPORT=true`, `BASE_PATH=/atlas-bay-transfers`) differs from the server build:

- No `/go/` route: the booking button builds the partner URL and sub-ID **in the browser**
  (same `buildPartnerUrl` rules). Clicks are counted by analytics only — there is no server click log.
- `/demo-partner/` is a static copy (`scripts/demo-partner.html`); `/` is a small redirect page to `/en/`.
- No HTTP headers (X-Robots-Tag) — noindex comes from the robots meta tag and robots.txt.
- Route handlers are named `*.server.ts` and only exist in server builds.

Test the static build locally (PowerShell):

```powershell
$env:STATIC_EXPORT="true"; $env:BASE_PATH="/atlas-bay-transfers"; $env:SITE_URL="https://aminezalarh-code.github.io/atlas-bay-transfers"; $env:DEMO_FIXTURES="true"; npm run build:pages
```

## Launch sequence (five proofs, no circular step)

A route direction goes live in production — indexable, in `sitemap.xml`, and linked from the home page,
the trip selector, related trips and the reverse-trip switch (the menu, footer and breadcrumbs link the airport
hub pages, once the hub itself is launched) — only when it has
a `verified` offer (`src/data/offers.ts`) AND a launch approval with five evidence references
(`src/data/launch.ts`). Each step below can be completed without the next one:

| Step | What changes | Build | Visible to Google? |
|---|---|---|---|
| 1. Test link | Offer `status: "testing"` with the real tracked links | `TESTING_OFFERS=true` (staging or the server before launch; always noindex, banner "Test build") | No |
| 2. Attribution test | Amana books + cancels through the site's `/go/` handoff; partner report shows our sub-ID → evidence `attributionTested` | same | No |
| 3. Verified | Offer `status: "verified"`, terms filled | production build | No: page bookable but noindex, out of sitemap and navigation |
| 4. Preflight | On the real domain: page 200, canonical/hreflang use `SITE_URL`, robots.txt, mobile handoff, `/go/` never localhost → evidence `productionPreflight` | production | No |
| 5. Approval | Add the entry to `REAL_APPROVALS` with the five evidence references, redeploy | production | Yes: indexable, in sitemap, linked |
| 6. After launch | Submit the sitemap; record Google's actual status (URL Inspection) in `googleIndexing` — a record, not a gate | — | — |

Evidence values are short references to private records in `internal/launch/` (never commission rates,
partner terms or competitor prices: the file is public). An approval with any proof missing does not count.

**QA fixture of the approved state.** `QA_FIXTURE_LAUNCH=true` loads a labelled fake partner, offers and
approvals for the Taghazout pair (`src/data/qa-fixture.ts`, links to `partner.example`). It is honoured only
when `SITE_URL` is a reserved test domain (`example.com`, `*.example`, `*.test`, `localhost`), never on a real
domain. Check both production states:

```powershell
$env:SITE_URL="https://www.example.com"; $env:SITE_INDEXABLE="true"; $env:DEMO_FIXTURES="false"; npm run build; npm run start
node scripts/smoke.mjs http://localhost:3000 --expect=production
$env:QA_FIXTURE_LAUNCH="true"; npm run build; npm run start
node scripts/smoke.mjs http://localhost:3000 --expect=production --approved=aga-taghazout,taghazout-aga
```

## Revenue reconciliation

The success metric is commission from completed rides attributed to organic landing pages. These numbers
stay separate, per route direction and language (and traffic also per day):

| Metric | Source |
|---|---|
| Google impressions and Google clicks | Search Console → Performance export by page and date (`page,date,impressions,clicks[,query]`) |
| Organic visits | Analytics (Plausible) → pages by date, search-engine referrers only (`page,date,visits`) |
| Partner clicks | `/go/` click log (stdout JSON lines or Supabase `referral_clicks`) |
| Bookings, cancellations, completed rides | Partner report, joined on our sub-ID (the partner's referral field) or on our click ID |
| Commission | Partner report: approved + paid on completed rides, per currency; paid shown separately |

Rules (each one has a test in `tests/revenue-audit.test.ts`):

- Search Console rows are de-duplicated on page + date + query, then summed per landing page and date.
- A click is counted once per click ID, even if it appears twice in the logs. Only clicks from the live site
  count: demo builds, `TESTING_OFFERS` builds and the clicks of agreed test bookings never do.
- A partner line is joined on our sub-ID (also when the partner prefixes it with its marker or upper-cases it),
  or, if the partner returns our click ID in its own field, on that click ID. Anything else stays in
  "unattributed" — never guessed.
- One line per booking: the latest report period wins; within one period the most advanced status wins.
  Re-imported, repeated or re-reported rows never count a ride or a commission twice.
- Test bookings (`is_test=true`) are listed separately and never count as revenue.

```powershell
npm run revenue -- --clicks clicks.jsonl --report partner-report.csv --search search-console.csv --visits organic-visits.csv --from 2027-01-01 --to 2027-01-31 --out internal/reports/2027-01.md
```

Partner report columns (map the partner's export to these): `partner_id, partner_booking_ref, raw_sub_id,
status (booked|confirmed|completed|cancelled|refunded|no_show), commission_amount, commission_currency,
commission_status (none|pending|approved|paid|reversed), report_period, is_test, click_id (optional)`.
Keep real exports and reports in `internal/` — never commit them. Fixture examples: `tests/fixtures/revenue/`.

## Production indexing runbook (final .com)

Indexing is controlled only by environment variables, so the GitHub demo and production never mix:

| | GitHub Pages demo | Production (.com) |
|---|---|---|
| `SITE_URL` | `https://aminezalarh-code.github.io/atlas-bay-transfers` | `https://www.atlastaxitransfer.com` |
| `SITE_INDEXABLE` | `false` (fixed in `.github/workflows/pages.yml`) | `true` |
| `DEMO_FIXTURES` | `true` | `false` |
| Result | every page has a `noindex, nofollow` meta tag, empty sitemap (a robots.txt in a github.io subfolder is not read by crawlers, so the meta tag is what keeps it out) | verified pages `index, follow`, robots.txt + sitemap of verified pages |

Steps on launch day:

1. Set the three variables above (plus `GOOGLE_SITE_VERIFICATION`) on the VPS and rebuild.
   Canonicals and the EN/FR/x-default `hreflang` links then use the production `.com` URLs automatically.
2. Check: `node scripts/smoke.mjs https://www.atlastaxitransfer.com --expect=production`.
   Route pages become indexable only once they are bookable with a verified partner;
   until then they stay `noindex` and out of the sitemap by design. Draft legal pages stay noindex.
3. Search Console: add the domain property, verify (HTML tag), submit `https://www.atlastaxitransfer.com/sitemap.xml`,
   and use URL Inspection on the three route pages in both languages.
4. Keep the GitHub demo out of the index: never set `SITE_INDEXABLE=true` in the Pages workflow.
   Its pages carry `noindex`; if a demo URL ever appears in Google, remove it with the Search Console
   Removals tool for the github.io property, or turn GitHub Pages off once production is live.

## Deployment (Hostinger VPS)

1. Node 20.9+ on the VPS; clone the client repository; `npm ci`.
2. Create `.env.production.local` with production values (see table above).
3. `npm run build && npm run start` behind a process manager (pm2 or systemd) and an Nginx
   reverse proxy with HTTPS (Let's Encrypt). Redirect the bare domain to the chosen host.
4. Keep staging on a separate subdomain with `SITE_INDEXABLE=false`, ideally behind basic auth.
5. Verify Search Console (HTML tag), submit `/sitemap.xml`, check robots.txt.

## Folder structure

```
src/
  app/            routes: [lang]/ (home), [lang]/[slug]/ (all other pages), go/[routeId]/ (handoff),
                  demo-partner/ (fixture page), sitemap.ts, robots.ts
  components/     UI: TripSelector, BookingPanel, FactsTable, Faq, RouteView, StaticView, header/footer…
  content/        EN/FR copy: ui.ts (labels), template.ts (route template), routes.ts (overrides), pages.ts
  data/           airports.ts, routes.ts, offers.ts (per direction), partners.ts, fixtures.ts (SAMPLE),
                  sources.ts
internal/         git-ignored: competitor prices (never committed, keep a private backup)
  lib/            config, pages registry, booking state, attribution, indexability, seo, analytics, click log
  types/          shared types
tests/            Vitest unit tests (attribution, indexability, hreflang, data integrity)
scripts/smoke.mjs HTML checks against a running server
supabase/         schema.sql (clicks, partner bookings, commission view)
docs/             research note, operating workflows
```

## What was tested (2026-12-06)

- `npm run check`: typecheck, ESLint, unit tests (attribution, per-direction offers, reverse routes, URLs kept, titles, hreflang, competitor prices never imported by pages), build — all pass.
- 2026-12-06 (launch-prep engineering): `npm run check` passes (53 unit tests incl. underscore sub-ID round-trip, `cur=EUR` survives `buildPartnerUrl`, slug-URL live-quote QA fixture in `tests/fixtures/slug-partner.ts`, Ifrane draft-only, production selector, search-target hold); build 214 static pages; smoke passes in demo and production mode on 44 pages (port 3025), production sitemap = 8 evergreen URLs.
- 2026-12-06 (multi-airport update): 74 static pages; smoke test passes in demo and production mode on 32 sample pages incl. new hubs and reverse trips; production sitemap lists only the 8 evergreen URLs while no offer is verified.
- Smoke test in **demo** mode and in **production** mode (`SITE_URL=https://www.example.com`): all 18 pages
  return 200 with one H1, unique title, description, self canonical, reciprocal EN/FR hreflang +
  x-default, correct robots meta; sitemap/robots rules; `/go/` handoff and fallbacks.
- Browser, mobile (375 px) and desktop: selector above the fold, route preloaded on route pages,
  language switch keeps the route, booking button → `/demo-partner/` shows `aid` preserved and the
  decoded sub-ID; server logged the referral click; `route_page_viewed` reached `dataLayer`; no console errors.

**Still needs a live end-to-end test:** a real partner deep link (does the partner keep and report
our sub-ID?), Plausible/Search Console accounts, the Supabase insert, and the deployed HTTPS domain.

## Launch checklist

- [ ] Partner agreement signed; coverage confirmed for each launch route
- [ ] Partner deep links (or widget) + sub-ID parameter and length confirmed and tested by hand
- [ ] Operator legal name, licence, terms URL, support contact confirmed
- [ ] Verified fares (per vehicle?), waiting time, delay, cancellation, extras entered with `verifiedOn`
- [ ] Partner commission report format agreed (fields in `docs/workflows.md` §3)
- [ ] AtlasTaxiTransfers public contact (email) verified and added to `BRAND` in `src/lib/config.ts`
- [ ] Legal notice + privacy policy completed and reviewed; draft flag removed
- [ ] ONDA facts opened in a browser, `checkedOn` set; RAK → medina distance measured
- [ ] Domain ownership confirmed; `SITE_URL` set; HTTPS working
- [ ] `DEMO_FIXTURES=false`, `SITE_INDEXABLE=true` on production only; staging stays noindex
- [ ] `node scripts/smoke.mjs https://<domain> --expect=production` passes
- [ ] Analytics + Search Console verified; sitemap submitted
- [ ] Owner approval of every page in both languages

## Remaining business inputs and verification gaps

1. **Partner(s):** none confirmed — no booking button, price or operator name appears outside demo mode.
2. **Attribution IDs:** partner affiliate ID and sub-ID parameter unknown.
3. **Prices and terms:** none published; competitor prices in the research note are research only.
4. **Contact details, legal entity, hosting details:** missing; contact page says so honestly.
5. **Domain:** not confirmed — canonical URLs fall back to `http://localhost:3000` until `SITE_URL` is set (site is noindex meanwhile).
6. **Search data:** no Keyword Planner volumes and no localized SERP checks (no Serper key set up) — re-run research per `docs/workflows.md` §1.
7. **Facts:** RAK distance (3.5 km official vs 6–9 km elsewhere), Taghazout journey time, airport taxi fares — not published until verified.
8. **Photos and reviews:** none used; add only real, permitted partner material.

## Future improvements

- Partner widget support (`handoff.type: "widget"`) if a partner offers reliable live quotes with attribution.
- Date / passenger prefill on our page — the code supports it as soon as a partner declares `prefill` fields.
- Admin view (Supabase) for importing partner reports and viewing `commission_by_page`.
- New route pages from the prepared list once partners cover them.
- Consent banner if a cookie-based analytics tool is ever used.
