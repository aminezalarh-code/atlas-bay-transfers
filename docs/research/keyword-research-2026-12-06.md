# Keyword research — airport transfers in Morocco (EN / FR)

Checked **2026-12-06**. Source: Google autocomplete (suggestqueries.google.com), collected with
`scripts/research/autocomplete.mjs`, classified with `scripts/research/classify.mjs`.

## Method and limits

- 1,520 autocomplete requests: generic seeds, every airport city (EN + FR patterns: transfer/transfert,
  taxi, navette/shuttle, chauffeur privé/private, prix/price), every big-city pair, every destination
  (Taghazout, Tamraght, Imsouane, Essaouira, Meknès, Asilah, Tétouan, Chefchaouen), plus a–z expansion
  of the main seeds.
- Markets: **UK English** (gl=uk, hl=en-GB), **France French** (gl=fr, hl=fr), **Morocco French** (gl=ma, hl=fr).
- Result: **4,562 unique keywords** (UK 1,957 · France 1,301 · Morocco 1,304).
  **3,600 are about transfers/transport**; the rest is flight/airline/airport information.
- **No search volumes.** Autocomplete proves people type these queries, not how often. "Seen" = how many
  seed searches returned the keyword. Priorities below remain hypotheses until Keyword Planner or
  Search Console data is available.
- **France vs Morocco:** 1,290 of ~1,300 French suggestions are identical — Google largely ignores the
  country parameter for French autocomplete, so the Morocco list is not an independent market signal.

Full data: `docs/research/keywords-2026-12-06.csv` (all keywords with market, relevance, airport,
destination, intents, target route page, seen, best rank) and `docs/research/autocomplete-raw.csv`.

## What travelers type

| Intent (transfer keywords) | UK · EN | France · FR |
|---|---|---|
| taxi | 331 | 498 |
| transfer / transfert | 301 | 174 |
| shuttle / navette / bus / train | 283 | 314 |
| price / prix / tarif / cost | 107 | 195 |
| private / chauffeur privé | 117 | 85 |
| medina / riad / centre-ville | 45 | 99 |
| time / distance | 65 | 23 |
| reviews / tripadvisor / reddit / scam | 28 | 17 |
| Uber / Careem / ride-hail | 10 | 0 |

Takeaways:
1. **French searchers say "taxi aéroport", not "transfert"** (498 vs 174), and ask the **price** twice as often
   as UK searchers ("prix taxi aeroport agadir taghazout", "taxi aeroport casablanca rabat prix").
   French pages should use "taxi" naturally in headings/FAQ and answer the price clearly.
2. **UK searchers ask "how to get from … to …" and "is there Uber in …"** — question-style FAQ fits them,
   and a short honest comparison (taxi, bus, train, Uber/Careem, private transfer) answers a real need.
3. **Bus/train/navette** alternatives are a large share in both languages: pages that compare options
   honestly can rank for them and still convert to a private transfer for families and groups.
4. **Medina / riad / centre-ville** is mostly French and Marrakech-led — the riad-access sections are justified.
5. Cross-city airport trips are real searches: **Casablanca airport → Rabat / Marrakech / Fès / Tangier**,
   **Marrakech airport → Agadir / Essaouira / Casablanca**, **Rabat airport → Casablanca**.

## Searched routes missing from the site

| Route (ID) | Keywords | Examples |
|---|---|---|
| Agadir airport → Essaouira (`aga-essaouira`) | 15 | prix taxi aeroport agadir essaouira · transfert aeroport agadir essaouira · bus aeroport agadir essaouira |
| Marrakech airport → Taghazout & Tamraght (`rak-taghazout`) | 9 | marrakech airport to taghazout · marrakech airport to tamraght · aeroport marrakech taghazout |
| Essaouira → Agadir airport (`essaouira-aga`) | 7 | essaouira to agadir airport transfer · taxi essaouira to agadir airport |
| Taghazout & Tamraght → Marrakech airport (`taghazout-rak`) | 7 | taxi taghazout to marrakech airport · bus from tamraght to marrakech airport |
| Fès airport → Chefchaouen (`fez-chefchaouen`) | 2 | fes airport to chefchaouen · fez airport to chefchaouen |
| Single mentions | 1 each | Casablanca airport → Chefchaouen / Essaouira / Meknès / Taghazout / Tétouan · Marrakech airport → Chefchaouen · Rabat airport → Meknès |

**Done (2026-12-06):** Agadir airport ↔ Essaouira, Marrakech airport ↔ Taghazout & Tamraght and
Fès airport ↔ Chefchaouen were added as draft routes (both directions). The single-mention routes are not
added yet; re-check them when volume data is available.

## Keywords per route page (top 40, transfer keywords, UK and France)

| Route page | UK kw | FR kw | Top UK keywords | Top FR keywords |
|---|---|---|---|---|
| `rak-marrakech` | 130 | 145 | marrakech airport transfer reviews · transfers from marrakech airport to hotel · marrakech airport transfer · marrakech airport transfer cost · marrakech airport taxi price · marrakech airport transfer to city | taxi aeroport marrakech place jemaa el fna · taxi aéroport marrakech centre ville · taxi aeroport marrakech gare oncf · taxi aeroport marrakech medina prix · transfert aéroport marrakech centre ville · navette aéroport marrakech centre ville |
| `cmn-casablanca` | 64 | 82 | how to get from casablanca airport to train station · casablanca airport taxi price · casablanca airport transfer · casablanca airport transfer & private driver · casablanca airport transfer between terminals · casablanca airport transfer to city | taxi aéroport casablanca centre ville prix · transfert aéroport casablanca service taxi vtc maroc · taxi aeroport casablanca el jadida · transfert aéroport casablanca centre ville · taxi aeroport casablanca centre ville · bus aéroport casablanca centre ville |
| `aga-agadir` | 69 | 63 | transfers from agadir airport to hotel · agadir airport transfer to hotel · agadir airport transfer · agadir airport transfer cost · agadir airport transfer pick up taxi & tours reviews · agadir airport shuttle | taxi aéroport agadir centre ville prix · transfert aeroport agadir hotel riu tikida dunas · taxi aeroport agadir centre ville · taxi aeroport agadir al massira · transfert aeroport agadir centre ville · navette aéroport agadir centre ville |
| `rba-rabat` | 45 | 83 | rabat airport taxi price · rabat airport pickup · rabat airport shuttle bus · rabat airport shuttle · rabat airport shuttle bus timetable · airport transfer rabat morocco | taxi aeroport rabat centre ville · taxi aéroport rabat salé castel trip avis · transfert aeroport rabat centre ville · taxi aeroport rabat centre ville prix · taxi aéroport rabat salé castel trip · navette aéroport rabat gare oncf |
| `fez-fes` | 45 | 56 | fes airport taxi price · fes airport transfer cost · fes airport transfer · fes airport taxi reddit · fez airport transfer · fes airport to medina taxi price | taxi aéroport fès centre ville · prix taxi aéroport fès centre ville · transfert aeroport fes centre ville · taxi aéroport fès gare · taxi aéroport fès saïss · bus aéroport fès centre ville |
| `tng-tangier` | 43 | 55 | tangier airport shuttle · tangier airport taxi price · tangier airport to hotel transfer · tangier airport transfer · tangier airport shuttle bus · airport transfer tangier morocco | taxi aéroport tanger centre ville prix · taxi aéroport tanger centre ville · transfert aeroport tanger club med yasmina · transfert aéroport tanger centre ville · navette aéroport tanger centre ville · prix taxi aeroport tanger gare |
| `aga-taghazout` | 36 | 23 | agadir airport to taghazout bus · agadir airport to taghazout · agadir airport to tamraght · agadir airport to taghazout taxi price · agadir airport to tamraght bus · agadir airport to tamraght taxi price | taxi aeroport agadir taghazout prix · transfert aeroport agadir taghazout · transfert aeroport agadir vers taghazout · taxi aeroport agadir tamraght · prix taxi aeroport agadir tamraght · taxi aéroport agadir taghazout |
| `cmn-rabat` | 21 | 20 | casablanca airport transfer to rabat · casablanca airport to rabat taxi price · casablanca airport to rabat ville train · casablanca airport to rabat · casablanca airport to rabat agdal · casablanca airport to rabat train | taxi aeroport casablanca rabat prix · taxi aeroport casablanca rabat · transfert aeroport casablanca rabat · transport aeroport casablanca rabat · taxi aeroport casablanca a rabat · bus aeroport casablanca rabat |
| `rak-essaouira` | 14 | 18 | marrakech airport to essaouira · marrakech airport transfer to essaouira · marrakech airport to essaouira transfer · marrakech airport to essaouira bus · marrakech airport to essaouira taxi · marrakech airport to essaouira private transfer | transfert aeroport marrakech essaouira · taxi aeroport marrakech essaouira · navette aeroport marrakech essaouira · transfert aeroport marrakech a essaouira · prix taxi aeroport marrakech essaouira · transfert aeroport marrakech vers essaouira |
| `cmn-marrakech` | 11 | 11 | casablanca airport to marrakech private transfer · casablanca airport transfer to marrakech · casablanca airport to marrakech · casablanca airport to marrakech train · casablanca airport to marrakech distance · casablanca airport to marrakech taxi | transfert aéroport casablanca marrakech · taxi aéroport casablanca marrakech · prix taxi aeroport casablanca marrakech · bus aeroport casablanca marrakech · navette aeroport casablanca marrakech · aeroport casablanca marrakech |
| `aga-imsouane` | 11 | 10 | agadir airport to imsouane · agadir airport to imsouane bus · transfer agadir airport to imsouane · agadir airport to imsouane taxi · transport agadir airport to imsouane · transfer agadir airport imsouane | taxi aeroport agadir imsouane · prix taxi aeroport agadir imsouane · bus agadir aéroport imsouane · navette aeroport agadir imsouane · aeroport agadir imsouane · bus aeroport agadir imsouane |
| `taghazout-aga` | 16 | 4 | taghazout to agadir airport · tamraght to agadir airport · taxi tamraght to agadir airport · taghazout to agadir airport bus · tamraght to agadir airport bus · taghazout to agadir airport taxi price | transfert taghazout aeroport agadir · taxi taghazout aeroport agadir · bus tamraght aeroport agadir · bus taghazout aeroport agadir |
| `rba-casablanca` | 10 | 9 | rabat airport to casablanca taxi · rabat airport to casablanca train · rabat airport to casablanca · transfer rabat airport to casablanca · rabat airport to casablanca bus · taxi from rabat airport to casablanca | taxi aeroport rabat casablanca · transport aeroport rabat casablanca · navette aeroport rabat casablanca · aeroport rabat casablanca · aeroport rabat casablanca train · bus rabat airport to casablanca |
| `rak-agadir` | 11 | 7 | marrakech airport to agadir · marrakech airport to agadir transfer · marrakech airport to agadir taxi · marrakech airport to agadir bus · marrakech airport to agadir distance · taxi from marrakech airport to agadir | transfert aeroport marrakech agadir · taxi aeroport marrakech agadir · taxi marrakech airport to agadir · aeroport marrakech agadir · aeroport marrakech agadir distance · bus aeroport marrakech agadir |
| `rabat-cmn` | 7 | 10 | how to get from casablanca airport to rabat · casablanca airport taxi to rabat · rabat to casablanca airport transfer · rabat to casablanca airport taxi cost · private transfer casablanca airport to rabat · taxi from casablanca airport to rabat | transfert rabat aeroport casablanca · taxi rabat casablanca aeroport · transfer from casablanca airport to rabat · bus casablanca airport to rabat · casablanca aeroport rabat sale · transport rabat aeroport casablanca |
| `rak-casablanca` | 10 | 7 | marrakech airport to casablanca · marrakech airport to casablanca train · marrakech airport transfer to casablanca · airport transfer from casablanca to marrakech · marrakech airport to casablanca bus · marrakech airport to casablanca transfer | transfert aeroport marrakech casablanca · navette aeroport marrakech casablanca · aeroport marrakech casablanca · marrakech aéroport casablanca distance · marrakech aéroport casablanca train · taxi aeroport marrakech casa |
| `aga-essaouira` | 8 | 7 | agadir airport to essaouira · agadir airport to essaouira transfer · agadir airport to essaouira bus · taxi agadir airport to essaouira · distance from agadir airport to essaouira · how to get from agadir airport to essaouira | prix taxi aeroport agadir essaouira · taxi aeroport agadir essaouira · transfert aeroport agadir essaouira · bus aeroport agadir essaouira · aeroport agadir essaouira · distance aeroport agadir essaouira |
| `aga-marrakech` | 10 | 4 | agadir airport to marrakech taxi price · agadir airport to marrakech · agadir airport to marrakech transfer · agadir airport to marrakech taxi · agadir airport to marrakech bus · transfer from agadir airport to marrakech | bus aeroport agadir marrakech · aeroport agadir marrakech · aeroport agadir marrakech distance · marrakech airport agadir bus |
| `marrakech-cmn` | 10 | 3 | how to get from casablanca airport to marrakech · casablanca airport taxi to marrakech · how to get from marrakech to casablanca airport · private transfer marrakech to casablanca airport · marrakech to casablanca airport transfer · taxi from casablanca airport to marrakech | private transfer casablanca airport to marrakech · bus marrakech casablanca aeroport · taxi casablanca airport to marrakech |
| `essaouira-rak` | 11 | 1 | essaouira to marrakech airport drive · essaouira to marrakech airport · essaouira to marrakech airport bus · essaouira to marrakech airport transfer · taxi essaouira to marrakech airport · essaouira to marrakech airport taxi | transfert essaouira aeroport marrakech |
| `tng-tetouan` | 4 | 6 | tangier airport to tetouan · taxi from tangier airport to tetouan · tangier airport to tetouan bus · tanger airport naar tetouan | transfert aeroport tanger tetouan · prix taxi aeroport tanger tetouan · taxi aeroport tanger tetouan · navette aeroport tanger tetouan · bus aeroport tanger tetouan · taxi aéroport tanger a tetouan |
| `cmn-fes` | 6 | 3 | casablanca airport to fes transfer · private transfer casablanca.airport to fes · casablanca airport to fes · casablanca airport to fes train · casablanca airport to fez by train · casablanca airport to fes distance | aeroport casablanca fes · aeroport casa fes · train aeroport casablanca fes |
| `cmn-tangier` | 5 | 4 | casablanca airport to tangier · casablanca airport to tangier train · casablanca airport to tangier distance · casablanca airport to train station to tangier · casablanca airport to tangier by train | tanger aeroport casablanca distance · tgv aeroport casablanca tanger · aeroport casablanca tanger · train aeroport casablanca tanger |
| `fes-cmn` | 4 | 5 | taxi from casablanca airport to fes · fes to casablanca airport train · bus from casablanca airport to fes · how to get from casablanca airport to fes | taxi fes casablanca aéroport · distance fes aeroport casablanca · casablanca aeroport fes distance · prix autoroute fes aeroport casablanca · train fes casablanca airport |
| `rak-taghazout` | 6 | 3 | marrakech airport to tamraght · marrakech airport to taghazout · marrakech airport to taghazout bus · taxi from marrakech airport to taghazout · how to get from marrakech airport to taghazout · marrakech airport nach taghazout | aeroport marrakech taghazout · marrakech airport to taghazout · bus marrakech airport taghazout |
| `tng-chefchaouen` | 6 | 3 | tangier airport to chefchaouen transfer · tangier airport to chefchaouen · transfer tangier airport to chefchaouen · transfer from tangier airport to chefchaouen · taxi from tangier airport to chefchaouen · tangier airport to chefchaouen bus | taxi aéroport tanger a chefchaouen · navette aeroport tanger chefchaouen · bus aeroport tanger chefchaouen |
| `fez-meknes` | 2 | 6 | fes airport to meknes · fez airport to meknes | taxi aéroport fès meknès · transfert aeroport fes meknes · prix taxi aéroport fès meknès · taxi aeroport fes a meknes · navette aeroport fes meknes · tarif taxi aeroport fes meknes |
| `tangier-cmn` | 5 | 3 | tangier to casablanca airport distance · taxi from casablanca airport to tangier · tangier to casablanca airport train · how to get from casablanca airport to tangier · is there a train from casablanca airport to tangier | train tanger aeroport casablanca · casablanca airport tanger · train tanger casablanca aeroport |
| `essaouira-aga` | 6 | 1 | essaouira to agadir airport transfer · taxi essaouira to agadir airport · essaouira to agadir airport · essaouira to agadir airport bus · essaouira morocco to agadir airport · how to get from essaouira to agadir airport | bus essaouira agadir airport |
| `taghazout-rak` | 6 | 1 | taghazout to marrakech airport transfer · taxi taghazout to marrakech airport · taghazout to marrakech airport · bus from tamraght to marrakech airport · taghazout to marrakech airport bus · how to get from taghazout to marrakech airport | taxi taghazout to marrakech airport |
| `rba-fes` | 4 | 2 | rabat airport to fes bus · rabat airport to fes train · rabat airport to fes · how to get from rabat airport to fes | rabat aéroport fès distance · aeroport rabat fes |
| `rba-marrakech` | 5 | 1 | transfer from rabat airport to marrakech · rabat airport to marrakech · rabat airport to marrakech train · rabat sale airport to marrakech · how to get from.rabat airport to marrakech | aeroport rabat marrakech |
| `meknes-fez` | 1 | 4 | taxi meknes aeroport fes | taxi meknes aeroport fes · transport meknes aeroport fes · bus meknes aeroport fes · navette meknes aeroport fes |
| `rak-rabat` | 3 | 1 | marrakech airport to rabat · marrakech airport to rabat train · taxi from marrakech airport to rabat | aeroport marrakech rabat |
| `rba-tangier` | 2 | 2 | rabat airport to tangier · rabat airport to tangier train | rabat aeroport tanger distance · aeroport rabat tanger |
| `tetouan-tng` | 0 | 4 |  | transport tetouan aeroport tanger · taxi tetouan aeroport tanger · bus tetouan aeroport tanger · navette tetouan aeroport tanger |
| `agadir-cmn` | 4 | 0 | taxi from casablanca airport to agadir · agadir to casablanca airport bus · bus from casablanca airport to agadir · train from casablanca airport to agadir |  |
| `casablanca-rak` | 1 | 2 | marrakech menara airport to casablanca | taxi marrakech aeroport casablanca · ctm marrakech aeroport casablanca |
| `tng-rabat` | 2 | 1 | tangier airport to rabat · tangier airport to rabat train | aeroport tanger rabat |
| `imsouane-aga` | 3 | 0 | taxi imsouane to agadir airport · imsouane to agadir airport · imsouane to agadir airport bus |  |
