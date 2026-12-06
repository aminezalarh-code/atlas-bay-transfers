# Atlas Bay Transfers — SEO & competitor research note

Check date for everything below: **2026-12-06**. Atlas Bay is a referral site (commission from licensed partners); it does not operate rides. Competitor prices are research only and are **not Atlas Bay fares**.

## 1. Method and limits

- **Tools used:** WebSearch (13 queries, EN + FR) and WebFetch on 7 competitor pages (5 read in full, 2 blocked).
- **`local-seo-free` MCP not used:** `setup_status` showed 0/5 services ready (no `SERPER_API_KEY`), so `organic_serp` and `keyword_suggestions` could not run. 0 Serper credits were used.
- **No keyword volume source was available** (no Keyword Planner, Search Console or paid tool). **All page priorities below are hypotheses**, based on what ranks and how many competitors target each route. They are not based on demand data.
- **SERP limits:** WebSearch is a US-based index. It returns titles and URLs only, with no PAA, AI Overview or local pack data, and is not localised to gl=uk or gl=fr. "Observed in SERPs" therefore means *pages returned by WebSearch*, not a true Google UK/FR ranking. Before committing to the plan, re-run the key queries with Serper (gl=uk/hl=en, gl=fr/hl=fr) or in an incognito browser with a UK/FR VPN.
- **Blocked by HTTP 403:** welcomepickups.com and onda.ma. For those sites, facts come from search snippets and are marked as such.

## 2. Target query clusters

| # | Cluster | Market | Example queries | Intent | Proposed page |
|---|---|---|---|---|---|
| A1 | Agadir airport transfer (hub) | UK / EN | agadir airport transfer, agadir airport taxi, agadir airport to hotel | Transactional: price + book a pickup | /en/agadir-airport-transfer/ |
| A2 | Transfert aéroport Agadir (hub) | FR / FR | transfert aéroport agadir, taxi aéroport agadir, navette aéroport agadir | Transactional + price check (taxi rank vs pre-booked) | /fr/transfert-aeroport-agadir/ |
| B1 | Agadir airport → Taghazout | UK / EN | agadir airport to taghazout, taghazout airport transfer, + surfboard | Transactional, surf travellers (boards, surf camp drop-off) | /en/agadir-airport-to-taghazout/ |
| B2 | Aéroport Agadir → Taghazout | FR / FR | transfert aéroport agadir taghazout, taxi agadir taghazout | Transactional | /fr/transfert-aeroport-agadir-taghazout/ |
| C | Agadir airport → Tamraght | EN + FR | agadir airport to tamraght, transfert aéroport agadir tamraght | Transactional, surf niche. Fewer dedicated pages seen | Later: /en/agadir-airport-to-tamraght/, /fr/transfert-aeroport-agadir-tamraght/ (until then, cover it in the B1/B2 pages) |
| D1 | Marrakech airport transfer (hub) | UK / EN | marrakech airport transfer, marrakesh airport taxi, marrakech airport to riad | Transactional + "how do I reach my riad" | /en/marrakech-airport-transfer/ |
| D2 | Transfert aéroport Marrakech (hub) | FR / FR | transfert aéroport marrakech, taxi aéroport marrakech riad, prix taxi aéroport marrakech médina | Transactional + price check | /fr/transfert-aeroport-marrakech/ |
| E | Airport → medina / riad | EN + FR | marrakech airport to medina, marrakech airport to riad | Informational → transactional (the last stretch on foot) | Cover in the D1/D2 hubs with a large "Staying in a riad?" section. A dedicated page /en/marrakech-airport-to-medina-riad/ could come later (many competitors have one) |
| F | Agadir ↔ Marrakech intercity | EN + FR | agadir to marrakech transfer, marrakech to agadir taxi, transfert agadir marrakech | Transactional; price comparison with CTM/Supratours bus | Later: /en/agadir-to-marrakech-transfer/, /en/marrakech-to-agadir-transfer/, /fr/transfert-agadir-marrakech/, /fr/transfert-marrakech-agadir/ |
| G | Hotel → airport returns | EN + FR | taghazout to agadir airport, riad to marrakech airport | Transactional, booked during the stay | The city hubs cover this (add a "Return to the airport" section and a return option in the form). No separate pages for now |

Hypothesised priority, based on the number of competitors and specificity only: A1/A2 and D1/D2 (hubs), then B1/B2 (the surf niche has a clear pain point: boards), then F, then C.

## 3. Observed SERP notes (WebSearch, not localised)

- **"agadir airport transfer":** big platforms dominate: GetYourGuide, Hoppa, Viator, Booking.com, Holiday Extras, Suntransfers, Purple Parking, Taxi2Airport. Exact-match local sites also rank (agadirairporttransfer.com, agadirtaxidriver.com). UK parking and holiday brands (Holiday Extras, Purple Parking) suggest a UK-centred SERP even in the US index.
- **"agadir airport to taghazout" + surfboard:** mostly local sites: transfers.ma (a guide and a booking page), teefun.ma, goridetransfers, cab-morocco, agadirairporttransfer.com, bacharide.com, moroccounfolded (blog), essaouiramarrakech.com. Long "complete guide 2026" articles rank next to booking pages.
- **"transfert aéroport agadir taghazout" (FR):** GetYourGuide, Suntransfers (French page), Welcome Pickups (English page ranks for a French query), marhire.com/fr, assatrans.com (FR blog), visit-taghazout.com, taghazout.io, titantransfers. Few native-French booking pages, which looks like an opening.
- **"marrakech airport transfer to riad medina":** local operators and guides only: alksar (a riad), taximarocaeroport, medinatransfers, kechgo blog, mykasbah guide, visitelemaroc, essaouiramarrakech. Titles put the price first.
- **"transfert aéroport marrakech riad médina prix" (FR):** getme.ma/fr (including a "30 courses mesurées" price study, strong E-E-A-T content), transmarrakech.net, kechgo, taximarocaeroport, marrakechtaxi.com.
- **"transfert agadir marrakech prix":** transfers.ma (FR + EN), taxi-marrakechessaouira, taxi-agadir-marrakech.com, agadirairporttransfer.com, essaouiramarrakech.com (including a "bus vs private transfer" guide).
- **"taxi aéroport agadir prix":** informational sites (maroc-voyage.org, cheminsdetraverse, allo-taxi-agadir), Tripadvisor forum, Welcome Pickups "Agadir taxi" guide, Wikipedia "Taxis of Morocco". Clear informational intent ("how much is the official taxi").
- **SERP features (PAA, AI Overview, local pack): not observable** with this tool. To verify with Serper/Google. A local pack is likely for "taxi aéroport agadir", but this is unverified.
- **Pattern:** title tags lead with a fixed "from" price and often a rating. Several sites add "2026" to guide titles.

## 4. Competitor comparison (checked 2026-12-06)

| Competitor | URL | Route coverage | Meeting point explained | Price presentation | Booking friction | Questions answered |
|---|---|---|---|---|---|---|
| Suntransfers (platform) | https://www.suntransfers.com/agadir-airport | AGA → Agadir city, Founty, Taghazout, Hyatt Taghazout Bay, Tamraght, Paradis Plage + "all destinations" | Meet & greet in arrivals; driver escorts you to the car | "From" price per vehicle type (shuttle, express, minivan, private, WAV); fixed at booking, no card fees; per-person vs per-vehicle not clearly stated | Search widget: airport, destination, arrival date/time, return, adults/children/infants, extras | Child seats, flight tracking, free cancellation up to 48h; surfboards **not** covered (golf bag image only) |
| Hoppa (platform) | https://www.hoppa.com/en/morocco/agadir-al-massira-airport | AGA → city, Founty, Tamraght, Taghazout, Essaouira, Marrakech | Very detailed: after baggage reclaim, name board, e-ticket shows driver name and plate, "ignore anyone not named on your ticket" | GBP; shared priced **per person**, private **per vehicle**; explains the difference clearly | 4 steps: search, vehicle, extras (child seat / buggy / surfboard), e-ticket; full prepayment | Delays (>2h may need rescheduling), free waiting 30 + 60 min, surfboards, first child seat free, night fee 22:00–08:00, cancellation tiers, late-booking fee |
| Hoppa Marrakech | https://www.hoppa.com/en/morocco/marrakech-menara-intl-airport | RAK → Gueliz, Agdal, Medina, Palmeraie, Ourika, Essaouira, Ouarzazate | Arrivals hall sign; explains T1/T2 | Shared per person, private per car; internal inconsistency in the fleet price list | Same as above | Medina: cars can't enter, nearest gate, riad porter with a cart, smaller car gets closer; rank taxis unmetered |
| Kiwitaxi (platform) | https://kiwitaxi.com/en/morocco/agadir-al-massira-airport-marrakech | Many intercity routes from RAK and AGA (Imlil, Fez, Casablanca, Essaouira…) | Arrivals exit after customs, nameplate; voucher has instructions | USD default, switchable; "all prices per vehicle"; list by vehicle class up to a 16-seat minibus | From/To, date, time, passengers → View prices → class → details + comments; 16–24h lead time | Waiting 1h30 after landing (15 min hotel), delays, child seats (age/weight), payment options (full / deposit / cash), cancellation 16–24h, luggage size |
| Welcome Pickups (platform) | welcomepickups.com/agadir/airport-to-taghazout/ and /marrakech/airport-transfer-to-medina/ | Agadir (Taghazout), Marrakech (medina, city) + "taxi" price guides | (403: from snippets) English-speaking driver in arrivals | Snippets show flat-rate tables with separate day/night prices | Not verified (403) | Taxi price guides target "taxi" informational queries |
| agadirairporttransfer.com (local) | https://agadirairporttransfer.com/ | AGA → city, Taghazout, Tamraght, Taroudant, Imsouane, Mirleft, Essaouira, Marrakech + long distance | Outside the arrivals exit, sign with a booking code; driver WhatsApp sent before landing | MAD + EUR, per vehicle, a clear route table; "no night surcharge" | 3 steps + WhatsApp template (flight no., landing time, address, pax) | Free unlimited waiting, 2 surfboards free in the minivan, child seat for a small fee, pay cash or card, free cancellation |
| transfers.ma (local) | https://transfers.ma/agadir-airport-to-taghazout-transfer/ | AGA → Taghazout village, Tamraght, Taghazout Bay hotels; nationwide routes | Inside arrivals with name sign | EUR base with GBP/USD equivalents in the title, per vehicle, 5 tiers | 6 steps (route, date, vehicle, details, review, pay) | Boards free (number and size needed), free baby seat, waits up to 5h past landing, 30% deposit option, cancellation 24h; door-to-door drop-off at surf camps |
| taximarocaeroport.com (local) | https://taximarocaeroport.com/transfers/airport-to-medina.html | RAK → medina + long trips | "Meet & greet", name sign, flight tracking | Per car by vehicle class (sedan / SUV / van); "not per person"; discount on the return | Form: one-way/return, locations, date/time slots, pax, name, WhatsApp, flight (optional), payment; price confirmed on WhatsApp | 60 min free waiting, cash EUR/MAD/USD or card, no deposit, free cancellation 24h, **riad: nearest gate, driver walks you to the door, porter on request**; child seats not covered |

## 5. Competitor prices observed

Kept out of the public repository. The figures (with sources and check dates) are in
`internal/competitor-prices.md` and `internal/benchmarks.json`, a git-ignored folder on the
project computer. They are research only and are never shown on Atlas Bay pages.

## 6. Content gaps and opportunities

1. **A neutral "official taxi counter vs pre-booked" explainer, in FR and EN.** Searchers ask "how much is the taxi" (a separate informational SERP), but operator pages are one-sided, and Hoppa/Welcome Pickups only cover it briefly. A sourced box (counter process, typical range, night rate, what's included) fits a referral site that does not sell taxis. Figures must be verified first.
2. **Riad access as a core feature, not an FAQ line.** Most RAK pages mention "nearest gate" in one sentence. Opportunity: a step-by-step guide (ask the riad for the nearest car-accessible gate and a porter, share the riad's WhatsApp with the partner, size of car vs alley access, what happens at night). Present it as partner-dependent and never promise door-to-door.
3. **Surf-specific Taghazout/Tamraght pages that cover boards fully.** Suntransfers doesn't mention surfboards at all. Others say "free" without limits. Answer: how many boards per vehicle class, board bags, roof racks vs vans, surf camp drop-off on the steep upper lanes, late-night arrivals. Native French versions are thin: Welcome Pickups' English page ranks for the French query.
4. **Clear "per vehicle vs per person" and "what's included" panels.** Platforms mix shared per-person prices and private per-vehicle prices, and Hoppa's own page is inconsistent. A comparison of total cost per group (1, 2, 4, 6 people) builds trust.
5. **Transparent referral model.** No competitor explains who actually drives. A short "how Atlas Bay works / who your partner is / licensing" section answers trust questions that platforms leave vague. This also helps with E-E-A-T and with AI Overview citations.
6. **Waiting-time and delay policy in a table.** Policies vary (60 min, 1h30, 5h, unlimited, delays over 2h rescheduled). A per-partner summary table is easy to scan, but must use partner-confirmed terms.
7. **Agadir ↔ Marrakech: transfer vs CTM/Supratours bus.** Only essaouiramarrakech.com has a strong comparison guide, and it is English only. A French version is an opening.

## 7. Factual sources for airport / destination details

| Fact | Source | Notes | Checked |
|---|---|---|---|
| Agadir Al Massira: "25 km from the city"; IATA AGA, ICAO GMAD; bus shuttles via Inzégane and Aït Melloul | ONDA official: https://www.onda.ma/en/Liste-des-aeroports/Agadir-Al-Massira-AIRPORT (FR: https://www.onda.ma/fr/Liste-des-aeroports/A%C3%A9roport-Agadir-Al-Massira) | Fetch blocked (403); facts are from the search snippet of the official page. Open the page in a browser to confirm | 2026-12-06 |
| Marrakech Menara: "3.5 km from the city center"; IATA RAK, ICAO GMMX | ONDA official: https://www.onda.ma/en/Liste-des-aeroports/Marrakech-M%C3%A9nara-Airport | Snippet only (403). The page reportedly also labels the region "Agadir", an apparent error, so cite it carefully | 2026-12-06 |
| RAK ~6 km SW of Marrakech centre | World Travel Guide: https://www.worldtravelguide.net/guides/africa/morocco/marrakech/marrakech-menara-airport/ | Secondary source; probably measured to Jemaa el-Fna/medina | 2026-12-06 |
| AGA ↔ Agadir city ~26 km by road, ~30 min; ALSA Aerobus ~50 min to the centre | Hoppa: https://www.hoppa.com/en/morocco/agadir-al-massira-airport | Commercial source; matches Suntransfers (26 km / 30 min) | 2026-12-06 |
| AGA → Taghazout ~45–50 km, ~50–55 min | Suntransfers (50 km / 55 min), transfers.ma (45 km, N1 coastal road) | Commercial only; no official source found | 2026-12-06 |
| AGA → Marrakech 242 km, ~3 h | Kiwitaxi: https://kiwitaxi.com/en/morocco/agadir-al-massira-airport-marrakech | Commercial; confirm with a map tool | 2026-12-06 |
| Marrakech medina lanes mostly closed to cars; drop-off at the nearest gate, porters with carts | Hoppa Marrakech page; taximarocaeroport medina page | Widely consistent across sources; still describe it as general guidance | 2026-12-06 |
| Background (codes, terminals) | https://en.wikipedia.org/wiki/Agadir%E2%80%93Al_Massira_Airport, https://en.wikipedia.org/wiki/Marrakesh_Menara_Airport | Use only to cross-check | 2026-12-06 |

## 8. Facts to verify before publishing

- [ ] **RAK → medina distance:** ONDA says 3.5 km (to the "city center"), others say 6–7 km, and Hoppa says ~9 km. Pick one wording ("about 6–7 km / 15–20 min to the medina gates") only after measuring a route in Google Maps, and cite it.
- [ ] **AGA → Agadir distance:** ONDA says 25 km (snippet), commercial sources 22–26 km. Confirm on the ONDA page in a browser.
- [ ] **AGA → Taghazout and Tamraght:** distances and times come only from operators. Measure them with a map tool.
- [ ] **Official taxi counter fares** (AGA ~200–250 MAD; RAK grand taxi tariff dated Jan 2024; the night rate of +50%) all come from forums or competitors. Do not publish numbers without an official or recent source.
- [ ] **ALSA airport bus lines and fares:** RAK line 19 fare is reported as 4 MAD, ~30 MAD and "low flat fare" by different sources. AGA Aerobus is reported at 50 MAD. Check alsa.ma.
- [ ] **RAK terminals:** Hoppa says most international flights use T1. Confirm with ONDA.
- [ ] **Each partner's own terms:** waiting time, delay policy, surfboard limits, child seats, night fee, payment, cancellation, licensing. Atlas Bay pages must show partner-confirmed terms, not competitor norms.
- [ ] **SERP features and real rankings for gl=uk / gl=fr:** re-run with Serper once `SERPER_API_KEY` is set (max 14 calls), or manually.
- [ ] **Search volumes** (Keyword Planner) to replace the hypothesised priorities in section 2.
- [ ] **Welcome Pickups pages:** re-check manually (blocked by 403), including current Agadir and Marrakech prices.
