/**
 * One page per famous place (2 per destination, 44 in all), chosen by the owner on 2026-12-09.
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
