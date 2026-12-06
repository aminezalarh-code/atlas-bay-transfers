# Atlas Bay Transfers

Bilingual (English / French) referral website for private airport transfers in **Agadir** and
**Marrakech**, Morocco. Licensed partner companies operate the rides and handle booking,
payment and refunds. Atlas Bay sends travelers to them with a tracked link and may earn a commission.

> **Status (2026-12-06): staging only.** No partner, domain, contact or analytics account is
> confirmed yet. The site runs in demo mode with a clearly marked test partner. Do not deploy
> to a public domain until the launch checklist below is done.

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
| `SITE_URL` | Production origin, e.g. `https://www.atlasbaytransfers.com` (domain not confirmed yet). Used for canonical, hreflang, sitemap. |
| `SITE_INDEXABLE` | `true` only on production. Anything else → every page `noindex`, `X-Robots-Tag`, robots.txt `Disallow: /`, empty sitemap. |
| `DEMO_FIXTURES` | `true` attaches the DEMO partner and SAMPLE fares to launch routes. Forces noindex. Must be `false` in production. |
| `GOOGLE_SITE_VERIFICATION` | Search Console HTML-tag verification value (optional). |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` / `NEXT_PUBLIC_PLAUSIBLE_SRC` | Cookieless analytics (optional). Events are also pushed to `window.dataLayer`. |
| `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` | Server-only click log. Never prefix with `NEXT_PUBLIC_`. |

## Pages

| Page | EN | FR |
|---|---|---|
| Home | `/en/` | `/fr/` |
| Agadir hub = AGA → Agadir hotels | `/en/agadir-airport-transfer/` | `/fr/transfert-aeroport-agadir/` |
| AGA → Taghazout | `/en/agadir-airport-to-taghazout/` | `/fr/transfert-aeroport-agadir-taghazout/` |
| Marrakech hub = RAK → hotels & riads | `/en/marrakech-airport-transfer/` | `/fr/transfert-aeroport-marrakech/` |
| About | `/en/about/` | `/fr/a-propos/` |
| How booking works (+ commission) | `/en/how-booking-works/` | `/fr/comment-fonctionne-la-reservation/` |
| Contact | `/en/contact/` | `/fr/contact/` |
| Privacy (draft, noindex) | `/en/privacy/` | `/fr/confidentialite/` |
| Legal notice (draft, noindex) | `/en/legal-notice/` | `/fr/mentions-legales/` |

`/` redirects to `/en/` (x-default). The language switch always links to the same page in the
other language. Hubs serve the "airport → city" route because both would target the same search intent.

## Route and partner configuration

All booking data lives in three files:

- **`src/data/routes.ts`** — one entry per route: ID, localized names and slugs, `landing`
  (`hub` or `own_page`), `published`, `partnerId`, partner route params, verified `fares`,
  verified `terms` (waiting time, delay, cancellation, extras), `facts` with sources,
  `verifiedOn`, `source`, `returnRouteId`.
- **`src/data/partners.ts`** — `VERIFIED_PARTNERS` (empty today) and the `FIXTURE_PARTNER`.
  Each partner has its pricing model, currency, return-trip support, terms URL, support contact,
  operator details and handoff: `baseUrl` (with the partner's own attribution params),
  `subIdParam`, `subIdMaxLength`, `permittedParams`, optional `prefill` field mapping.
- **`src/data/fixtures.ts`** — SAMPLE fares and demo params. Used only when `DEMO_FIXTURES=true`, always labelled.

Booking state per route (`src/lib/booking.ts`):

| State | When | What the traveler sees |
|---|---|---|
| `live` | route published + verified partner | "Check price and book" with confirmed starting fares per vehicle — or "See the price with our partner" for a live-quote partner — plus operator-confirmed terms and operator name |
| `demo` | no verified partner + `DEMO_FIXTURES=true` | Same layout, DEMO banners, SAMPLE prices, link to local `/demo-partner/` test page |
| `unavailable` | otherwise | "Online booking for this route is not open yet" — no button, price or form |

Indexability (`src/lib/indexability.ts`): in production, home/about/how/contact are indexable;
route pages only when `live`; drafts never. The sitemap lists exactly the indexable pages.

### Attribution

`/go/<routeId>/?lang=en&placement=hero` →

1. Picks the partner for the route (or sends the traveler back to the route page if there is none).
2. Builds the partner URL: keeps every parameter already in `baseUrl` (e.g. `aid`), adds only
   allow-listed params, sets the sub-ID `ab.<lang>.<routeId>.<placement>.<clickId>`.
3. Logs a referral click (stdout JSON + Supabase if configured) — no personal data.
4. Redirects (302, `noindex`, `no-store`). Booking links carry `rel="nofollow sponsored"`; robots.txt disallows `/go/`.

Analytics events: `route_page_viewed` and `partner_booking_clicked` with `route_id`, `lang`,
`page_type`, `partner_id`, `placement`, `booking_state` — never personal data.
Bookings, completed rides, cancellations and commission come **only** from partner reports —
see `docs/workflows.md` §3 and `supabase/schema.sql`.

### Make a route bookable (replace the demo offer)

1. Add the partner to `VERIFIED_PARTNERS` (template in `src/data/partners.ts`).
2. On the route in `src/data/routes.ts` set `partnerId`, `partnerRouteParams`, `verifiedOn`, `source`, and either:
   - **confirmed starting fares** (`fares` with `status: "verified"`, per vehicle) → button
     "Check price and book" / "Voir le prix et réserver", and the cost FAQ answers with the real
     starting fare per vehicle, its capacity and conditions, plus the booking link; or
   - **no fares** (the partner only quotes live) → button "See the price with our partner" /
     "Voir le tarif chez notre partenaire", and the cost FAQ puts that tracked link in the answer.
3. Fill `terms` (meeting point, waiting time, flight delay, cancellation, child seats, return
   booking, extras) **only from the operator's booking terms**, and set `termsSource`. The booking
   panel and the meeting/delay/return FAQs then show those exact terms; empty fields say
   "shown by the partner before you pay". The editorial copy never promises operator behaviour
   (a unit test blocks phrases such as "name sign" or "waits in the arrivals hall").
4. Run the attribution test in `docs/workflows.md` §2.3 on staging before publishing.

With `DEMO_FIXTURES=true` you can preview both modes: Agadir and Taghazout use SAMPLE fares
(fixed-fare mode), Marrakech has none (live-quote mode).

### Add a route

1. Add or update the entry in `src/data/routes.ts` (unique `id`, EN + FR slugs, `landing`).
   If the hub already covers the same intent, use `landing: "hub"` and the hub's slugs instead of a new page.
2. Write EN + FR copy in `src/content/routes.ts` under the same `id` (direct answer, sections, ≥4 FAQs).
3. Add sources to `src/data/sources.ts`; set `checkedOn` only after a person checked the page.
4. When the partner is verified (workflow §2), add it to `VERIFIED_PARTNERS`, set `partnerId`,
   `partnerRouteParams`, verified fares and terms, `verifiedOn`, `source`.
5. Set `published: true`. Run `npm run check` and the smoke test; preview on staging.
6. Owner approval → deploy. The page enters the sitemap automatically once it is `live`.

Prepared but unpublished today: AGA → Tamraght, Agadir hotels → AGA, Taghazout → AGA,
Marrakech riads → RAK, Agadir → Marrakech, Marrakech → Agadir.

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

## Production indexing runbook (final .com)

Indexing is controlled only by environment variables, so the GitHub demo and production never mix:

| | GitHub Pages demo | Production (.com) |
|---|---|---|
| `SITE_URL` | `https://aminezalarh-code.github.io/atlas-bay-transfers` | `https://www.<final-domain>.com` |
| `SITE_INDEXABLE` | `false` (fixed in `.github/workflows/pages.yml`) | `true` |
| `DEMO_FIXTURES` | `true` | `false` |
| Result | every page has a `noindex, nofollow` meta tag, empty sitemap (a robots.txt in a github.io subfolder is not read by crawlers, so the meta tag is what keeps it out) | verified pages `index, follow`, robots.txt + sitemap of verified pages |

Steps on launch day:

1. Set the three variables above (plus `GOOGLE_SITE_VERIFICATION`) on the VPS and rebuild.
   Canonicals and the EN/FR/x-default `hreflang` links then use the production `.com` URLs automatically.
2. Check: `node scripts/smoke.mjs https://www.<final-domain>.com --expect=production`.
   Route pages become indexable only once they are bookable with a verified partner;
   until then they stay `noindex` and out of the sitemap by design. Draft legal pages stay noindex.
3. Search Console: add the domain property, verify (HTML tag), submit `https://www.<final-domain>.com/sitemap.xml`,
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
  content/        EN/FR copy: ui.ts (labels), routes.ts (route pages), pages.ts (home, about, legal…)
  data/           routes.ts, partners.ts, fixtures.ts (SAMPLE), sources.ts
  lib/            config, pages registry, booking state, attribution, indexability, seo, analytics, click log
  types/          shared types
tests/            Vitest unit tests (attribution, indexability, hreflang, data integrity)
scripts/smoke.mjs HTML checks against a running server
supabase/         schema.sql (clicks, partner bookings, commission view)
docs/             research note, operating workflows
```

## What was tested (2026-12-06)

- `npm run check`: typecheck, ESLint, 24 unit tests, build (23 static pages) — all pass.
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
- [ ] Atlas Bay public contact (email) verified and added to `BRAND` in `src/lib/config.ts`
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
