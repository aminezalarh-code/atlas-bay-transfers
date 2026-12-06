# Atlas Bay Transfers — operating workflows (for the Amana team)

Three recurring workflows. Each ends with a **human approval step**: nothing about a partner
is published, and no page goes live, without a named person signing off.
Outreach (partner prospecting, link building) is a later workflow and is not covered here.

---

## 1. Organic search research (monthly)

**Goal:** decide which route pages to build or improve next, based on evidence.

1. **Collect demand data** per market (UK/English, France/French):
   - Google Search Console → Performance, filtered by page and country (once the property is verified).
   - Keyword volumes from Keyword Planner or another named source. Write the source and date next to every number.
2. **Check the live results** for each query cluster in `docs/research/seo-research-note.md`
   (gl=uk/hl=en and gl=fr/hl=fr): who ranks, People Also Ask questions, AI Overview, local pack.
3. **Compare competitors**: route coverage, meeting-point detail, price display, questions answered.
   Competitor prices are research only and never go on our pages.
4. **Update the research note**: check date, observed results vs. demand data, gaps, proposed page per cluster.
   Anything without volume data is labelled a hypothesis.
5. **Propose** at most 2–3 page changes or new routes, each with the query cluster, intent and why
   the existing hub does not already answer it (avoid duplicate pages for the same intent or spelling variants).

✅ **Approval:** the site owner approves the list before content work starts.

---

## 2. Bilingual route content and verification

**Goal:** publish a route page only when it is accurate, distinct and bookable.

1. **Partner claim intake.** For a new or changed partner, collect in writing:
   route coverage, booking deep link or widget, sub-ID / tracking parameter and max length,
   pricing model (per vehicle / per person) and confirmed starting prices, waiting time,
   flight delay policy, cancellation terms, extras (child seats, surfboards), return-trip support,
   operator legal name and licence, public support contact, permission to use photos/reviews.
2. **Verify the service promises against the operator's own booking terms** (not the partner's
   marketing page, not competitor norms). For each field, note the exact wording and where it comes from:

   | Term (`offer.terms`, per direction) | Question to confirm with the operator |
   |---|---|
   | `meetingPoint` | Where exactly does the driver wait at AGA / RAK? Name sign? Which exit/terminal? |
   | `waitingTime` | How long is free waiting after landing? |
   | `flightDelay` | Do they track the flight? What if it lands hours late or is diverted? |
   | `cancellation` | Free cancellation until when? Refund method? |
   | `childSeats` | Available? Free or paid? Must be requested in advance? |
   | `returnBooking` | Can the return be added in the same booking? |
   | `extras` | Surfboards (limit, fee), night surcharge, extra stops, medina porter help |

   Anything not confirmed stays empty: the page then says "shown by the partner before you pay"
   instead of promising it. Airport facts (distance, codes) come from ONDA; service details only
   from the operator. Set `termsSource` (e.g. the terms URL + date).
3. **Attribution test (before publishing).** Deploy to staging with the partner configured, then:
   1. Click "Check price and book" (or "See the price with our partner") on the route page.
   2. Confirm the partner page opens on the right route and the URL contains their affiliate ID
      *and* our sub-ID (`ab.<lang>.<route>.<placement>.<clickId>`). Note the click ID.
   3. Make one test booking the partner agrees to (or ask them to create one with that sub-ID),
      then cancel it under their terms.
   4. Ask the partner to show that booking in their affiliate report **with the same sub-ID**.
      If the sub-ID is missing or truncated, fix `subIdParam` / `subIdMaxLength` and repeat.
   Record the result (date, click ID, booking ref) next to `verifiedOn`.
4. ✅ **Approval of partner claims:** a named person checks the evidence and approves.
   Only then add the partner to `VERIFIED_PARTNERS` in `src/data/partners.ts`.
5. **Review the page copy in both languages.** New routes use the template (`src/content/template.ts`).
   For a priority route, write hand-made copy in `src/content/routes.ts` (it overrides the template):
   direct answer first, then pickup, drop-off, luggage, the route's specific traveler question, FAQ.
   Native-quality French, not a machine translation. Cite sources for airport/destination facts; set
   a source's `checkedOn` only after someone actually opened it.
6. **Configure the offer for this direction** in `src/data/offers.ts` (route ID, partner, route-specific
   `bookingUrl`, `referral`, price mode, fares or capacity, currency, terms, evidence). The return
   direction is a separate offer, verified separately. Run `npm run check` and the smoke test.
7. **Preview on staging** (noindex) on mobile and desktop, in both languages. Click the booking
   button and confirm the partner receives the sub-ID.
8. ✅ **Approval of publication:** the site owner approves the page in both languages.
   Deploy to production. The page becomes indexable and enters the sitemap automatically.
9. **Re-verify** partner terms and prices every quarter, or whenever the partner announces a change.
   If a partner stops covering a route, set `partnerId: null`: the page switches to the
   honest unavailable state and drops out of the sitemap.

---

## 3. Booking and commission reporting (monthly)

**Goal:** know which pages (route × language) earn commission from completed rides.

1. **Clicks.** Export referral clicks for the month (Supabase `referral_clicks`, or the server
   log lines `{"type":"referral_click",...}` if Supabase is not configured). Analytics events
   (`route_page_viewed`, `partner_booking_clicked`) give the top of the funnel.
   A click is only a referral click — never count it as a booking.
2. **Partner report.** Request the partner's monthly report. Required fields for reconciliation:

   | Field | Why |
   |---|---|
   | `partner_booking_ref` | unique key, de-duplication |
   | `sub_id` (or our click reference) | links the booking to route + language + click |
   | `booked_at`, `travel_date` | period and seasonality |
   | `status` (confirmed / completed / cancelled / refunded / no-show) | only completed rides earn |
   | `gross_amount`, `currency` | basis of commission |
   | `commission_amount`, `commission_status` (pending / approved / paid / reversed) | what we are owed |
   | `report_period` | audit |

3. **Import** into `partner_bookings` (schema in `supabase/schema.sql`). Parse `route_id` and `lang`
   from the sub-ID (`ab.<lang>.<routeId>.<placement>.<clickId>`). Lines without a sub-ID stay
   unattributed — do not guess.
4. **Report** from the `commission_by_page` view: completed rides, cancellations and commission
   by route and language; clicks → completed-ride rate per page.
5. ✅ **Approval:** the owner reviews discrepancies (bookings without clicks, commissions reversed)
   before any number is shared or invoiced.

Only report bookings, rides, cancellations and commission that the partner has actually provided.
