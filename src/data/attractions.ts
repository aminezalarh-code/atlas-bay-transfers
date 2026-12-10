/**
 * One page per famous place (every place of destinations.ts: 109 in all, 2026-12-09), chosen by the owner on 2026-12-09.
 * `place` is the English place name exactly as written in src/data/destinations.ts, so the destination
 * page can link its place card to this page. Copy: src/content/attraction-copy.ts.
 * Photos: src/data/attraction-photos.ts (Wikimedia Commons, credited). Videos: src/data/attraction-videos.ts
 * (official YouTube embed, loaded only after a click).
 */
export interface Attraction {
  id: string;
  destinationId: string;
  place: string;
}

const a = (id: string, destinationId: string, place: string): Attraction => ({ id, destinationId, place });

export const ATTRACTIONS: Attraction[] = [
  a("jemaa-el-fna", "marrakech", "Jemaa el-Fna square"),
  a("jardin-majorelle", "marrakech", "Jardin Majorelle"),
  a("chouara-tannery", "fes", "Chouara tannery"),
  a("bou-inania-madrasa", "fes", "Bou Inania Madrasa"),
  a("kasbah-udayas", "rabat", "Kasbah of the Udayas"),
  a("hassan-tower", "rabat", "Hassan Tower"),
  a("volubilis", "meknes", "Volubilis"),
  a("bab-mansour", "meknes", "Bab Mansour"),
  a("hassan-ii-mosque", "casablanca", "Hassan II Mosque"),
  a("corniche-ain-diab", "casablanca", "The Corniche of Ain Diab"),
  a("cap-spartel", "tangier", "Cap Spartel"),
  a("caves-of-hercules", "tangier", "Caves of Hercules"),
  a("tetouan-medina", "tetouan", "The medina"),
  a("martil-beach", "tetouan", "Martil and M'diq beaches"),
  a("chefchaouen-medina", "chefchaouen", "The blue medina"),
  a("akchour-waterfalls", "chefchaouen", "Akchour waterfalls"),
  a("essaouira-skala", "essaouira", "The Skala ramparts"),
  a("essaouira-port", "essaouira", "The fishing port"),
  a("portuguese-cistern", "el-jadida", "The Portuguese cistern"),
  a("mazagan-ramparts", "el-jadida", "The ramparts of Mazagan"),
  a("agadir-oufella", "agadir", "Agadir Oufella"),
  a("crocoparc", "agadir", "Crocoparc"),
  a("anchor-point", "taghazout", "Anchor Point"),
  a("paradise-valley", "taghazout", "Paradise Valley"),
  a("timlalin-dunes", "taghazout", "Timlalin dunes"),
  a("imsouane-bay", "imsouane", "The Bay"),
  a("imsouane-port", "imsouane", "The fishing port"),
  a("taroudant-ramparts", "taroudant", "The ramparts"),
  a("tiout-oasis", "taroudant", "Tiout oasis"),
  a("safi-potters-hill", "safi", "Potters' hill"),
  a("ksar-el-bahr", "safi", "Ksar el-Bahr"),
  a("al-hoceima-national-park", "al-hoceima", "Al Hoceima National Park"),
  a("quemado-beach", "al-hoceima", "Quemado beach"),
  a("saidia-beach", "oujda-saidia", "Saidia beach and marina"),
  a("moulouya-mouth", "oujda-saidia", "Moulouya river mouth"),
  a("dakhla-lagoon", "dakhla", "The lagoon"),
  a("white-dune-dakhla", "dakhla", "The White Dune"),
  a("erg-chebbi", "merzouga", "Erg Chebbi dunes"),
  a("rissani-erfoud", "merzouga", "Rissani and Erfoud"),
  a("ait-benhaddou", "ouarzazate", "Aït Benhaddou"),
  a("todgha-gorge", "ouarzazate", "Todgha gorge and Dades valley"),
  a("ouzoud-falls", "ouzoud-azilal", "Ouzoud falls"),
  a("ait-bouguemez", "ouzoud-azilal", "Aït Bouguemez valley"),
  a("azrou-cedar-forest", "ifrane", "Cedar forest near Azrou"),
  a("dayet-aoua", "ifrane", "Dayet Aoua lake"),
  // Keyword articles for every other place (2026-12-09): src/content/attraction-copy-more.ts
  a("koutoubia-mosque", "marrakech", "Koutoubia Mosque"),
  a("bahia-palace", "marrakech", "Bahia Palace"),
  a("marrakech-souks", "marrakech", "The souks"),
  a("jardin-secret-marrakech", "marrakech", "Le Jardin Secret"),
  a("menara-gardens", "marrakech", "Menara gardens"),
  a("marrakech-palmeraie", "marrakech", "The Palmeraie"),
  a("agafay-desert", "marrakech", "Agafay desert"),
  a("ourika-valley-imlil", "marrakech", "Ourika Valley and Imlil"),
  a("bab-bou-jeloud", "fes", "Bab Bou Jeloud"),
  a("al-quaraouiyine", "fes", "Al Quaraouiyine"),
  a("marinid-tombs", "fes", "Marinid Tombs viewpoint"),
  a("chellah", "rabat", "Chellah"),
  a("rabat-medina", "rabat", "Medina and Rue des Consuls"),
  a("mmvi-museum-rabat", "rabat", "Mohammed VI Museum of Modern and Contemporary Art"),
  a("el-hedim-square", "meknes", "El Hedim square"),
  a("heri-es-souani", "meknes", "Heri es-Souani"),
  a("moulay-idriss-zerhoun", "meknes", "Moulay Idriss Zerhoun"),
  a("casablanca-art-deco", "casablanca", "Art deco city centre"),
  a("habous-quarter", "casablanca", "Habous quarter"),
  a("casablanca-old-medina", "casablanca", "Old medina"),
  a("tangier-kasbah", "tangier", "The kasbah and its museum"),
  a("grand-socco-tangier", "tangier", "Grand Socco and the medina"),
  a("cafe-hafa", "tangier", "Café Hafa"),
  a("tetouan-hassan-ii-square", "tetouan", "Hassan II square"),
  a("dar-sanaa-tetouan", "tetouan", "Dar Sanaa craft school"),
  a("outa-el-hammam-square", "chefchaouen", "Outa el Hammam square"),
  a("ras-el-maa-chefchaouen", "chefchaouen", "Ras el-Maa"),
  a("spanish-mosque-chefchaouen", "chefchaouen", "The Spanish Mosque"),
  a("essaouira-medina", "essaouira", "The medina"),
  a("essaouira-beach", "essaouira", "The beach"),
  a("gnaoua-festival", "essaouira", "Gnaoua festival"),
  a("el-jadida-beaches", "el-jadida", "The beaches"),
  a("azemmour", "el-jadida", "Azemmour"),
  a("agadir-beach", "agadir", "Agadir beach and promenade"),
  a("souk-el-had-agadir", "agadir", "Souk El Had"),
  a("agadir-marina", "agadir", "The marina"),
  a("medina-polizzi-agadir", "agadir", "Medina Polizzi"),
  a("olhao-garden-agadir", "agadir", "Olhao garden and Memories of Agadir"),
  a("souss-massa-national-park", "agadir", "Souss-Massa National Park"),
  a("taghazout-surf-lessons", "taghazout", "Surf schools and lessons"),
  a("banana-beach-tamraght", "taghazout", "Banana Beach and Tamraght"),
  a("taghazout-village", "taghazout", "The village and its terraces"),
  a("imsouane-cathedral", "imsouane", "Cathedral"),
  a("imsouane-sunset-cliffs", "imsouane", "Sunset on the cliffs"),
  a("taroudant-souks", "taroudant", "The souks"),
  a("taroudant-kasbah", "taroudant", "The kasbah"),
  a("safi-ceramics-museum", "safi", "National Ceramics Museum"),
  a("safi-coast-surf", "safi", "The coast and the surf"),
  a("al-hoceima-beaches", "al-hoceima", "The beaches of the bay"),
  a("al-hoceima-viewpoints", "al-hoceima", "The viewpoints"),
  a("beni-snassen", "oujda-saidia", "Beni Snassen mountains"),
  a("oujda-medina", "oujda-saidia", "Oujda medina"),
  a("dragon-island-dakhla", "dakhla", "Dragon Island"),
  a("dakhla-oyster-farms", "dakhla", "Oyster farms"),
  a("merzouga-desert-camp", "merzouga", "A night in a desert camp"),
  a("khamlia-village", "merzouga", "Khamlia"),
  a("ziz-valley-midelt", "merzouga", "Ziz valley and Midelt"),
  a("taourirt-kasbah", "ouarzazate", "Taourirt Kasbah"),
  a("ouarzazate-film-studios", "ouarzazate", "The film studios"),
  a("draa-valley-zagora", "ouarzazate", "Draa valley to Zagora"),
  a("imi-n-ifri", "ouzoud-azilal", "Imi n'Ifri natural bridge"),
  a("bin-el-ouidane-lake", "ouzoud-azilal", "Bin el Ouidane lake"),
  a("ifrane-lion-town", "ifrane", "The town and its lion"),
  a("michlifen-ifrane", "ifrane", "Michlifen"),
];

export function getAttraction(id: string | undefined): Attraction | undefined {
  return ATTRACTIONS.find((x) => x.id === id);
}

/** Attraction page of a place card: same destination, or Paradise Valley shown on the Agadir page too. */
export function attractionForPlace(destinationId: string, placeEn: string): Attraction | undefined {
  return (
    ATTRACTIONS.find((x) => x.destinationId === destinationId && x.place === placeEn) ??
    ATTRACTIONS.find((x) => x.place === placeEn && x.place === "Paradise Valley")
  );
}
