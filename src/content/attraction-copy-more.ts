import type { Locale } from "@/types";
import type { AttractionCopy } from "@/content/attraction-copy";

/**
 * Keyword-based articles for the other places of src/data/destinations.ts (64 places, 2026-12-09).
 * Keywords: Google autocomplete EN/FR (list in docs/place-keywords.md). Same rules as attraction-copy.ts:
 * own words, no prices, opening hours, tickets, distances or driving times.
 */
export const MORE_ATTRACTION_SLUGS: Record<string, Record<Locale, string>> = {
  "koutoubia-mosque": { en: "koutoubia-mosque-marrakech", fr: "mosquee-koutoubia-marrakech" },
  "bahia-palace": { en: "bahia-palace-marrakech", fr: "palais-de-la-bahia-marrakech" },
  "marrakech-souks": { en: "marrakech-souks-guide", fr: "souks-de-marrakech-guide" },
  "jardin-secret-marrakech": { en: "le-jardin-secret-marrakech", fr: "jardin-secret-marrakech-visite" },
  "menara-gardens": { en: "menara-gardens-marrakech", fr: "jardin-de-la-menara-marrakech" },
  "marrakech-palmeraie": { en: "palmeraie-marrakech-palm-grove", fr: "palmeraie-de-marrakech" },
  "agafay-desert": { en: "agafay-desert-marrakech", fr: "desert-d-agafay-marrakech" },
  "ourika-valley-imlil": { en: "ourika-valley-imlil-from-marrakech", fr: "vallee-de-l-ourika-et-imlil" },
  "bab-bou-jeloud": { en: "bab-bou-jeloud-blue-gate-fes", fr: "bab-boujloud-porte-bleue-fes" },
  "al-quaraouiyine": { en: "al-quaraouiyine-university-fes", fr: "universite-al-quaraouiyine-fes" },
  "marinid-tombs": { en: "marinid-tombs-fes-viewpoint", fr: "tombeaux-merinides-fes" },
  "chellah": { en: "chellah-rabat-necropolis", fr: "chellah-rabat-necropole" },
  "rabat-medina": { en: "rabat-medina-rue-des-consuls", fr: "medina-de-rabat-rue-des-consuls" },
  "mmvi-museum-rabat": { en: "mohammed-vi-museum-modern-art-rabat", fr: "musee-mohammed-vi-art-moderne-rabat" },
  "el-hedim-square": { en: "el-hedim-square-meknes", fr: "place-el-hedim-meknes" },
  "heri-es-souani": { en: "heri-es-souani-meknes-granaries", fr: "heri-es-souani-greniers-meknes" },
  "moulay-idriss-zerhoun": { en: "moulay-idriss-zerhoun-holy-town", fr: "moulay-idriss-zerhoun-ville-sainte" },
  "casablanca-art-deco": { en: "casablanca-art-deco-district", fr: "quartier-art-deco-casablanca" },
  "habous-quarter": { en: "habous-quarter-casablanca", fr: "quartier-habous-casablanca" },
  "casablanca-old-medina": { en: "old-medina-casablanca", fr: "ancienne-medina-casablanca" },
  "tangier-kasbah": { en: "tangier-kasbah-museum", fr: "kasbah-de-tanger-musee" },
  "grand-socco-tangier": { en: "grand-socco-tangier-medina", fr: "grand-socco-medina-de-tanger" },
  "cafe-hafa": { en: "cafe-hafa-tangier", fr: "cafe-hafa-tanger" },
  "tetouan-hassan-ii-square": { en: "hassan-ii-square-tetouan-royal-palace", fr: "place-hassan-ii-tetouan-palais-royal" },
  "dar-sanaa-tetouan": { en: "dar-sanaa-tetouan-craft-school", fr: "dar-sanaa-tetouan-ecole-artisanat" },
  "outa-el-hammam-square": { en: "outa-el-hammam-square-chefchaouen", fr: "place-outa-el-hammam-chefchaouen" },
  "ras-el-maa-chefchaouen": { en: "ras-el-maa-spring-chefchaouen", fr: "source-ras-el-maa-chefchaouen" },
  "spanish-mosque-chefchaouen": { en: "spanish-mosque-chefchaouen-sunset", fr: "mosquee-espagnole-chefchaouen" },
  "essaouira-medina": { en: "essaouira-medina-old-town", fr: "medina-d-essaouira-visite" },
  "essaouira-beach": { en: "essaouira-beach-kitesurf-camel-ride", fr: "plage-d-essaouira-kitesurf-cheval" },
  "gnaoua-festival": { en: "gnaoua-festival-essaouira-gnawa-music", fr: "festival-gnaoua-essaouira-musique-gnawa" },
  "el-jadida-beaches": { en: "el-jadida-beach-sidi-bouzid", fr: "plage-el-jadida-sidi-bouzid" },
  "azemmour": { en: "azemmour-medina-oum-er-rbia", fr: "azemmour-medina-visite" },
  "agadir-beach": { en: "agadir-beach-promenade", fr: "plage-d-agadir-corniche" },
  "souk-el-had-agadir": { en: "souk-el-had-agadir", fr: "souk-el-had-agadir-visite" },
  "agadir-marina": { en: "agadir-marina", fr: "marina-d-agadir" },
  "medina-polizzi-agadir": { en: "medina-polizzi-agadir", fr: "medina-polizzi-agadir-visite" },
  "olhao-garden-agadir": { en: "olhao-garden-memoire-agadir", fr: "jardin-olhao-memoire-d-agadir" },
  "souss-massa-national-park": { en: "souss-massa-national-park", fr: "parc-national-souss-massa" },
  "taghazout-surf-lessons": { en: "surf-lessons-taghazout", fr: "cours-de-surf-taghazout" },
  "banana-beach-tamraght": { en: "banana-beach-tamraght", fr: "banana-beach-tamraght-plage" },
  "taghazout-village": { en: "taghazout-village-morocco", fr: "village-de-taghazout" },
  "imsouane-cathedral": { en: "cathedral-imsouane-surf-spot", fr: "cathedrale-imsouane-spot-de-surf" },
  "imsouane-sunset-cliffs": { en: "imsouane-sunset-cliffs", fr: "coucher-de-soleil-imsouane" },
  "taroudant-souks": { en: "taroudant-souks-market", fr: "souks-de-taroudant" },
  "taroudant-kasbah": { en: "taroudant-kasbah-quarter", fr: "kasbah-de-taroudant" },
  "safi-ceramics-museum": { en: "national-ceramics-museum-safi", fr: "musee-national-ceramique-safi" },
  "safi-coast-surf": { en: "safi-surf-coast-beaches", fr: "surf-safi-plages" },
  "al-hoceima-beaches": { en: "al-hoceima-beaches-sfiha-cala-bonita", fr: "plages-al-hoceima-sfiha-cala-bonita" },
  "al-hoceima-viewpoints": { en: "al-hoceima-viewpoints-sunset", fr: "belvederes-al-hoceima-coucher-de-soleil" },
  "beni-snassen": { en: "beni-snassen-mountains-zegzel-gorge", fr: "monts-beni-snassen-gorges-zegzel" },
  "oujda-medina": { en: "oujda-medina-bab-sidi-abdelwahab", fr: "medina-oujda-bab-sidi-abdelwahab" },
  "dragon-island-dakhla": { en: "dragon-island-dakhla", fr: "ile-du-dragon-dakhla" },
  "dakhla-oyster-farms": { en: "dakhla-oysters-oyster-farm", fr: "huitres-dakhla-parc-a-huitres" },
  "merzouga-desert-camp": { en: "merzouga-desert-camp-night", fr: "nuit-bivouac-merzouga-desert" },
  "khamlia-village": { en: "khamlia-village-gnawa-music", fr: "khamlia-village-musique-gnaoua" },
  "ziz-valley-midelt": { en: "ziz-valley-gorge-midelt", fr: "vallee-du-ziz-gorges-midelt" },
  "taourirt-kasbah": { en: "taourirt-kasbah-ouarzazate", fr: "kasbah-taourirt-ouarzazate" },
  "ouarzazate-film-studios": { en: "ouarzazate-film-studios-atlas", fr: "studios-cinema-ouarzazate-atlas" },
  "draa-valley-zagora": { en: "draa-valley-zagora-road", fr: "vallee-du-draa-zagora" },
  "imi-n-ifri": { en: "imi-n-ifri-natural-bridge-demnate", fr: "pont-naturel-imi-n-ifri-demnate" },
  "bin-el-ouidane-lake": { en: "bin-el-ouidane-lake-azilal", fr: "lac-bin-el-ouidane-azilal" },
  "ifrane-lion-town": { en: "ifrane-lion-statue-switzerland-of-morocco", fr: "ifrane-lion-petite-suisse-du-maroc" },
  "michlifen-ifrane": { en: "michlifen-ski-snow-ifrane", fr: "michlifen-ski-neige-ifrane" },
};

export const MORE_ATTRACTION_COPY: Record<string, Record<Locale, AttractionCopy>> = {
  "koutoubia-mosque": {
    "en": {
      "name": "Koutoubia Mosque",
      "title": "Koutoubia Mosque Marrakech: History, Gardens and Visit | AtlasTaxiTransfers",
      "description": "Koutoubia Mosque in Marrakech: the story of its Almohad minaret, the Koutoubia gardens and how to visit as a non-Muslim. Book a private taxi there on WhatsApp.",
      "h1": "Koutoubia Mosque, the minaret that watches over Marrakech",
      "intro": "The Koutoubia Mosque in Marrakech is the largest mosque of the city, and its tall stone minaret has been the landmark of the skyline since the 12th century. It stands a short walk from Jemaa el-Fna, and you can see it from almost everywhere in the medina, which makes it the easiest way to find your bearings.",
      "sections": [
        {
          "heading": "Koutoubia Mosque history",
          "paragraphs": [
            "The mosque was built by the Almohads, the Berber dynasty that ruled Morocco and much of Andalusia in the 12th century. They made Marrakech their capital and gave it a great mosque worthy of an empire. The name comes from the Arabic word for booksellers: in the past, the stalls of book and manuscript sellers crowded the streets around it.",
            "Beside the present building you can still see the excavated foundations of an earlier mosque from the same period, a reminder that the site was rebuilt early in its history. The Almohad minaret became a model for other great towers of the time, and visitors often compare it with the Giralda in Seville and the Hassan Tower in Rabat."
          ]
        },
        {
          "heading": "The minaret and its architecture",
          "paragraphs": [
            "The Koutoubia mosque architecture is a lesson in Almohad style: a square tower of warm stone, sober and powerful, with each face decorated differently. Look for the carved arches, the geometric relief patterns and the band of ceramic tiles near the top. The tower is crowned by a small lantern topped with metal spheres.",
            "From the five daily calls to prayer to the evening lights that make the stone glow, the minaret sets the rhythm of the medina. Seen at sunset from the gardens or from a rooftop café near the square, it is one of the classic views of Marrakech."
          ]
        },
        {
          "heading": "Can you visit the Koutoubia Mosque?",
          "paragraphs": [
            "The Koutoubia is an active mosque, and like most mosques in Morocco the prayer hall is open to Muslims only. Non-Muslim visitors cannot go inside, so there are no tickets for the interior. You can still enjoy the site fully from outside: walk around the building, admire the minaret from every side and look at the ruins of the first mosque.",
            "Dress modestly near the mosque, with shoulders and knees covered, and keep your voice down around prayer time. Photos of the exterior are fine, but avoid photographing people at prayer."
          ]
        },
        {
          "heading": "A walk in the Koutoubia gardens",
          "paragraphs": [
            "Next to the mosque, the Koutoubia gardens are a calm stretch of palm trees, orange trees, roses and shaded paths, free to enter and loved by local families. They are a pleasant place to rest between the souks and the square, and they give some of the best angles on the minaret.",
            "Many visitors combine the mosque with Jemaa el-Fna, the souks to the north and the Bahia Palace further south in the same walk. Most people spend a short time at the Koutoubia itself, but it is worth coming back at dusk for the lights."
          ]
        },
        {
          "heading": "Getting there",
          "paragraphs": [
            "The Koutoubia is at the western edge of the medina, on a wide avenue where cars can stop. It is easiest to reach by private taxi from anywhere in Marrakech or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can you go inside the Koutoubia Mosque?",
          "a": "No, the prayer hall is reserved for Muslims, as in most Moroccan mosques. Non-Muslims can walk around the outside, see the minaret and the ruins of the first mosque, and stroll in the gardens."
        },
        {
          "q": "What is the history of the Koutoubia Mosque?",
          "a": "It was built by the Almohad dynasty in the 12th century, when Marrakech was the capital of their empire. Its name recalls the booksellers who once worked around it."
        },
        {
          "q": "What are the Koutoubia Mosque opening hours?",
          "a": "The mosque is open for prayers, not for tourist visits. The gardens around it are open to everyone; access can change, so check on site before you go."
        },
        {
          "q": "How long do you need to visit the Koutoubia?",
          "a": "A visit to the outside of the mosque and the gardens is short, so most people include it in a walk with Jemaa el-Fna and the souks."
        }
      ]
    },
    "fr": {
      "name": "Mosquée Koutoubia",
      "title": "Mosquée Koutoubia Marrakech : histoire et visite | AtlasTaxiTransfers",
      "description": "Mosquée Koutoubia à Marrakech : l'histoire de son minaret almohade, le jardin de la Koutoubia et nos conseils de visite. Réservez votre taxi privé sur WhatsApp.",
      "h1": "La mosquée Koutoubia, le grand minaret de Marrakech",
      "intro": "La mosquée Koutoubia est la plus grande mosquée de Marrakech, et son minaret de pierre domine la ville depuis le XIIe siècle. À deux pas de la place Jemaa el-Fna, on l'aperçoit depuis presque toute la médina : c'est le meilleur repère pour s'orienter.",
      "sections": [
        {
          "heading": "La mosquée Koutoubia : un peu d'histoire",
          "paragraphs": [
            "Ce sont les Almohades, dynastie berbère qui régnait sur le Maroc et une grande partie de l'Andalousie, qui ont élevé la mosquée au XIIe siècle. Ils avaient fait de Marrakech leur capitale et voulaient une grande mosquée à la hauteur de leur empire. Son nom vient du mot arabe désignant les libraires : autrefois, les échoppes des marchands de livres et de manuscrits se serraient tout autour.",
            "Juste à côté du bâtiment actuel, on voit encore les fondations dégagées d'une première mosquée de la même époque, signe que le lieu a été rebâti très tôt. Le minaret almohade a servi de modèle à d'autres grandes tours, et on le compare souvent à la Giralda de Séville et à la tour Hassan de Rabat."
          ]
        },
        {
          "heading": "Un minaret, chef-d'œuvre almohade",
          "paragraphs": [
            "Le minaret résume le style almohade : une tour carrée en pierre ocre, sobre et puissante, dont chaque face porte un décor différent. Repérez les arcs sculptés, les motifs géométriques en relief et le bandeau de céramique sous le sommet, couronné d'un lanternon surmonté de boules de métal.",
            "Des appels à la prière jusqu'à l'éclairage du soir qui fait rougeoyer la pierre, la Koutoubia rythme la vie de la médina. Au coucher du soleil, vue depuis le jardin ou depuis une terrasse près de la place, elle offre l'une des plus belles images de Marrakech."
          ]
        },
        {
          "heading": "Peut-on visiter la Koutoubia ?",
          "paragraphs": [
            "La Koutoubia est une mosquée en activité et, comme la plupart des mosquées du Maroc, sa salle de prière est réservée aux musulmans. Les visiteurs non musulmans n'y entrent pas : il n'existe donc pas de billet pour l'intérieur. La visite se fait de l'extérieur, en faisant le tour de l'édifice, en admirant le minaret sous tous ses angles et en observant les vestiges de la première mosquée.",
            "Adoptez une tenue correcte aux abords, épaules et genoux couverts, et restez discret aux heures de prière. Photographier l'extérieur ne pose aucun problème ; évitez en revanche de photographier les fidèles."
          ]
        },
        {
          "heading": "Le jardin de la Koutoubia",
          "paragraphs": [
            "Au pied de la mosquée s'étend le jardin de la Koutoubia : palmiers, orangers, rosiers et allées ombragées, en accès libre et très apprécié des familles de Marrakech. C'est une halte agréable entre les souks et la place, et l'un des meilleurs points de vue sur le minaret.",
            "Beaucoup de visiteurs associent la Koutoubia à Jemaa el-Fna, aux souks juste au nord et au palais de la Bahia un peu plus au sud. La visite de la mosquée elle-même est courte, mais revenir à la tombée de la nuit pour voir le minaret illuminé vaut le détour."
          ]
        },
        {
          "heading": "Comment y aller",
          "paragraphs": [
            "La Koutoubia se trouve en bordure ouest de la médina, sur une large avenue où les voitures peuvent s'arrêter. Le plus simple est d'y aller en taxi privé depuis votre hôtel à Marrakech ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Peut-on visiter la mosquée Koutoubia à l'intérieur ?",
          "a": "Non, la salle de prière est réservée aux musulmans, comme dans la plupart des mosquées marocaines. Les non-musulmans peuvent faire le tour de l'édifice, voir le minaret et les vestiges de la première mosquée, puis flâner dans le jardin."
        },
        {
          "q": "Quelle est l'histoire de la mosquée Koutoubia ?",
          "a": "Elle a été construite au XIIe siècle par la dynastie almohade, à l'époque où Marrakech était la capitale de leur empire. Son nom rappelle les libraires qui travaillaient autour."
        },
        {
          "q": "Quels sont les horaires de la mosquée Koutoubia ?",
          "a": "La mosquée est ouverte pour la prière, pas pour la visite touristique. Le jardin est accessible à tous ; les conditions d'accès peuvent changer, renseignez-vous sur place."
        },
        {
          "q": "Combien de temps prévoir pour la Koutoubia ?",
          "a": "Le tour de la mosquée et du jardin se fait assez vite : la plupart des visiteurs l'intègrent à une balade avec Jemaa el-Fna et les souks."
        }
      ]
    }
  },
  "bahia-palace": {
    "en": {
      "name": "Bahia Palace",
      "title": "Bahia Palace Marrakech: History, Visit Tips and Dress Code | AtlasTaxiTransfers",
      "description": "Bahia Palace in Marrakech: painted cedar ceilings, zellige and courtyards, its history and the best time to visit. Book a private taxi to the palace on WhatsApp.",
      "h1": "Bahia Palace, the dream residence of a Marrakech vizier",
      "intro": "The Bahia Palace in Marrakech is a 19th-century residence of painted ceilings, zellige tiles and quiet courtyards, built for the most powerful men at the sultan's court. It is one of the finest examples of Moroccan decorative arts you can visit, right in the medina near the old Jewish quarter.",
      "sections": [
        {
          "heading": "Bahia Palace history",
          "paragraphs": [
            "The palace was created in the second half of the 19th century by grand viziers of the Alaouite sultans, the ministers who ran the kingdom day to day. It was begun by one vizier and greatly enlarged by his son, who held the same office and wanted a home that showed his wealth and taste. The name means \"the brilliant\" or \"the beautiful\" in Arabic.",
            "Rather than one grand building, the Bahia grew room by room and garden by garden, which explains its maze-like plan. After the death of its owner the palace passed into state hands, and today it is a historic monument open to visitors."
          ]
        },
        {
          "heading": "What to see inside",
          "paragraphs": [
            "The visit leads through a series of reception rooms, apartments and courtyards. Look up: the carved and painted cedar ceilings are the highlight, in deep reds, greens and golds. Walls are covered with zellige mosaics and finely carved stucco, and doors are framed in painted wood.",
            "The great courtyard, paved in marble and edged with tiled galleries, is the largest space of the palace and a favourite spot for photos. Smaller riad gardens planted with orange trees and banana plants bring shade and calm between the rooms. The rooms are mostly empty of furniture, so the decoration takes centre stage."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "The Bahia Palace is one of the most visited sights in Marrakech, so the best time to visit is early in the morning or late in the afternoon, when the groups have thinned out and the light in the courtyards is softer. The visit itself is not long, but take it slowly: the details are the whole point, and photographers will want extra time.",
            "There is no strict dress code, but light clothing that covers shoulders and knees is respectful and comfortable. Wear flat shoes for the marble floors. Ticket prices and opening hours change from time to time, and some parts may close for renovation, so check on site or on the official site before going."
          ]
        },
        {
          "heading": "Nearby places to combine",
          "paragraphs": [
            "The palace sits in the southern part of the medina, close to the Mellah, the old Jewish quarter, and to the ruins of the El Badi Palace. The Dar Si Said museum of Moroccan arts is also a short walk away. With Jemaa el-Fna and the Koutoubia to the north, it fits easily into a day of sightseeing in the old town."
          ]
        },
        {
          "heading": "How to get to Bahia Palace",
          "paragraphs": [
            "Cars can get close to the palace entrance on the edge of the Mellah. It is easiest by private taxi from your hotel in Marrakech or straight from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "How long does it take to visit Bahia Palace?",
          "a": "It is not a long visit: most people walk through the courtyards and rooms at a relaxed pace in part of a morning or afternoon. Photographers and lovers of decoration often stay longer."
        },
        {
          "q": "What is the best time to visit Bahia Palace?",
          "a": "Come early in the morning or late in the afternoon to avoid the busiest moments and enjoy softer light in the courtyards."
        },
        {
          "q": "Is there a dress code at Bahia Palace?",
          "a": "There is no strict rule, but covering shoulders and knees is respectful, and comfortable flat shoes help on the marble floors."
        },
        {
          "q": "Do you need to book Bahia Palace tickets in advance?",
          "a": "Tickets are usually bought at the entrance. Prices and conditions change, so check on site or on the official site before your visit."
        }
      ]
    },
    "fr": {
      "name": "Palais de la Bahia",
      "title": "Palais de la Bahia Marrakech : histoire et conseils de visite | AtlasTaxiTransfers",
      "description": "Palais de la Bahia à Marrakech : plafonds en cèdre peint, zelliges, cours et jardins, son histoire et le meilleur moment pour y aller. Taxi privé sur WhatsApp.",
      "h1": "Le palais de la Bahia, joyau des grands vizirs de Marrakech",
      "intro": "Le palais de la Bahia, à Marrakech, est une résidence du XIXe siècle faite de plafonds peints, de zelliges et de cours paisibles, bâtie pour les hommes les plus puissants de la cour du sultan. C'est l'un des plus beaux témoignages des arts décoratifs marocains ouverts au public, en pleine médina, près de l'ancien quartier juif.",
      "sections": [
        {
          "heading": "L'histoire du palais de la Bahia",
          "paragraphs": [
            "Le palais a vu le jour dans la seconde moitié du XIXe siècle, à l'initiative de grands vizirs des sultans alaouites, ces ministres qui gouvernaient le royaume au quotidien. Commencé par un vizir, il a été largement agrandi par son fils, qui occupa la même fonction et voulait une demeure à la mesure de sa fortune et de son goût. Bahia signifie « la brillante » ou « la belle » en arabe.",
            "Plutôt qu'un seul grand bâtiment, la Bahia s'est construite pièce après pièce, jardin après jardin, d'où son plan en dédale. À la mort de son propriétaire, le palais est passé à l'État ; c'est aujourd'hui un monument historique ouvert à la visite."
          ]
        },
        {
          "heading": "Que voir au palais de la Bahia ?",
          "paragraphs": [
            "Le parcours traverse une suite de salles de réception, d'appartements et de cours. Levez les yeux : les plafonds en cèdre sculpté et peint, aux rouges, verts et ors profonds, sont le clou de la visite. Les murs se couvrent de zelliges et de stuc finement ciselé, et les portes s'encadrent de bois peint.",
            "La grande cour pavée de marbre, bordée de galeries carrelées, est le plus vaste espace du palais et un lieu idéal pour les photos. De petits jardins plantés d'orangers et de bananiers apportent ombre et fraîcheur entre les salles. Les pièces sont presque vides de meubles, si bien que le décor occupe toute la scène."
          ]
        },
        {
          "heading": "Conseils pour visiter le palais Bahia",
          "paragraphs": [
            "C'est l'un des monuments les plus fréquentés de Marrakech : le meilleur moment est tôt le matin ou en fin d'après-midi, quand les groupes se font plus rares et que la lumière est plus douce dans les cours. La visite n'est pas très longue, mais prenez votre temps : tout est dans les détails, et les amateurs de photo voudront s'attarder.",
            "Il n'y a pas de code vestimentaire strict, mais une tenue légère couvrant épaules et genoux est respectueuse et confortable. Prévoyez des chaussures plates pour les sols de marbre. Les tarifs et les horaires évoluent, et certaines parties peuvent fermer pour travaux : vérifiez sur place ou sur le site officiel avant d'y aller."
          ]
        },
        {
          "heading": "À voir autour du palais",
          "paragraphs": [
            "Le palais se trouve dans le sud de la médina, près du Mellah, l'ancien quartier juif, et des ruines du palais El Badi. Le musée Dar Si Saïd, consacré aux arts marocains, est lui aussi tout proche. Avec Jemaa el-Fna et la Koutoubia plus au nord, la Bahia s'intègre facilement à une journée de découverte de la vieille ville."
          ]
        },
        {
          "heading": "Comment aller au palais de la Bahia",
          "paragraphs": [
            "Les voitures peuvent s'approcher de l'entrée, en bordure du Mellah. Le plus simple est d'y aller en taxi privé depuis votre hôtel à Marrakech ou directement depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelle est la durée de visite du palais de la Bahia ?",
          "a": "La visite n'est pas longue : on parcourt les cours et les salles tranquillement, sur une partie de matinée ou d'après-midi. Les amateurs de photo et de décor restent souvent plus longtemps."
        },
        {
          "q": "Faut-il réserver pour le palais Bahia à Marrakech ?",
          "a": "Les billets s'achètent en général à l'entrée. Les tarifs et les conditions changent : vérifiez sur place ou sur le site officiel avant votre visite."
        },
        {
          "q": "Quel est le meilleur moment pour visiter le palais de la Bahia ?",
          "a": "Tôt le matin ou en fin d'après-midi, pour éviter l'affluence et profiter d'une lumière plus douce dans les cours."
        },
        {
          "q": "Comment s'habiller pour visiter le palais ?",
          "a": "Aucune règle stricte, mais couvrir épaules et genoux est respectueux, et des chaussures plates sont pratiques sur le marbre."
        }
      ]
    }
  },
  "marrakech-souks": {
    "en": {
      "name": "The souks of Marrakech",
      "title": "Marrakech Souks Guide: What to Buy and How to Bargain | AtlasTaxiTransfers",
      "description": "Marrakech souks guide: the main lanes north of Jemaa el-Fna, what to buy, how to bargain with a smile and avoid getting lost. Book a private taxi on WhatsApp.",
      "h1": "The Marrakech souks, a maze of colours and crafts",
      "intro": "The Marrakech souks are the covered and open-air market lanes that spread north of Jemaa el-Fna, deep into the medina. Spices, leather, lamps, carpets, pottery and slippers fill thousands of small shops, and wandering through them is one of the great experiences of a trip to Morocco.",
      "sections": [
        {
          "heading": "A market city in the medina",
          "paragraphs": [
            "For centuries Marrakech has been a trading town where caravans, mountain villages and city craftsmen met. The souks grew around this trade, and each lane traditionally gathered one craft: dyers, metalworkers, leatherworkers, carpet sellers. Many artisans still work in their tiny workshops in front of you, hammering brass or stitching leather.",
            "The souks are not one market but a network of streets that are part of the historic medina, itself listed as a UNESCO World Heritage site. That is why they feel so alive: people from Marrakech shop here too, not only visitors."
          ]
        },
        {
          "heading": "The main souks in Marrakech",
          "paragraphs": [
            "The main souk in Marrakech is Souk Semmarine, the wide covered street that starts near Jemaa el-Fna and leads north into the maze. From it, smaller lanes branch off to more specialised areas. The dyers' souk is famous for its skeins of coloured wool hanging overhead, and the metalworkers' souk glows with lanterns of pierced brass.",
            "Rahba Kedima, a small square lined with spice and herb sellers, is a good place to pause and look around. Further north the lanes lead towards the Ben Youssef Madrasa and the Marrakech Museum, a nice cultural break in the middle of your shopping."
          ]
        },
        {
          "heading": "What to buy in the Marrakech souks",
          "paragraphs": [
            "Popular buys include leather bags and babouche slippers, metal lanterns, painted ceramics and tagine dishes, Berber carpets and rugs, argan oil and cosmetics, spices and teapots. Quality varies a lot from one shop to another: feel the leather, check the stitching and the finish, and compare a few shops before choosing.",
            "For carpets and larger pieces, take your time, ask about the materials and how the item was made, and only buy if you love it. Many shops can arrange shipping for bulky items; ask clearly about the conditions before you agree."
          ]
        },
        {
          "heading": "Marrakech souk tips: bargaining and finding your way",
          "paragraphs": [
            "Bargaining is normal and part of the fun. Decide in your head what the item is worth to you, let the seller give the first price, answer with a lower offer and meet somewhere in between. Stay friendly and relaxed, and if you do not agree, thank the seller and walk away: no hard feelings on either side.",
            "Getting lost is part of the experience, and a map app helps. If someone offers to guide you, a polite \"no thank you\" is enough. Mornings are calmer, while late afternoon and evening are busier and more atmospheric. Watch out for scooters in the narrow lanes, keep your bag in front of you, and wear comfortable shoes."
          ]
        },
        {
          "heading": "Getting there",
          "paragraphs": [
            "Cars cannot enter the souks, so the usual starting point is Jemaa el-Fna or one of the gates around the medina. It is easiest by private taxi from your hotel in Marrakech or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is the best souk in Marrakech?",
          "a": "Souk Semmarine is the main entrance to the market, and the dyers' and metalworkers' souks are the most photogenic. The best approach is to wander and let the lanes surprise you."
        },
        {
          "q": "What should you buy in the Marrakech souks?",
          "a": "Leather goods, babouche slippers, brass lanterns, ceramics, carpets, spices and argan oil are the classic souvenirs. Check the quality and compare a few shops first."
        },
        {
          "q": "Do you have to bargain in the Marrakech souks?",
          "a": "In most shops, yes: the first price is a starting point. Keep it friendly and stop when you reach a price you are happy with."
        },
        {
          "q": "What are the souks opening times?",
          "a": "Each shop sets its own hours, which change with the season and the day. The lanes are lively from late morning into the evening; check locally for specific shops."
        }
      ]
    },
    "fr": {
      "name": "Les souks de Marrakech",
      "title": "Souks de Marrakech : quoi acheter et comment négocier | AtlasTaxiTransfers",
      "description": "Souks de Marrakech : les grandes ruelles au nord de Jemaa el-Fna, quoi acheter, comment négocier et s'orienter dans la médina. Réservez un taxi privé sur WhatsApp.",
      "h1": "Les souks de Marrakech, un labyrinthe de couleurs et d'artisans",
      "intro": "Les souks de Marrakech, ce sont les ruelles marchandes, couvertes ou à ciel ouvert, qui s'étendent au nord de la place Jemaa el-Fna jusqu'au cœur de la médina. Épices, cuir, lanternes, tapis, poteries et babouches remplissent des milliers de petites boutiques : s'y perdre fait partie des grands moments d'un voyage au Maroc.",
      "sections": [
        {
          "heading": "Une ville marchande au cœur de la médina",
          "paragraphs": [
            "Depuis des siècles, Marrakech est une ville de commerce où se croisaient caravanes, villageois de la montagne et artisans citadins. Les souks sont nés de ces échanges, et chaque ruelle regroupait traditionnellement un métier : teinturiers, ferronniers, maroquiniers, marchands de tapis. Beaucoup d'artisans travaillent encore sous vos yeux dans leur minuscule atelier, martelant le cuivre ou cousant le cuir.",
            "Les souks ne forment pas un seul marché, mais un réseau de rues qui fait partie de la médina historique, inscrite au patrimoine mondial de l'UNESCO. C'est ce qui les rend si vivants : les habitants de Marrakech y font aussi leurs achats."
          ]
        },
        {
          "heading": "Les principaux souks de la médina",
          "paragraphs": [
            "L'artère principale est le souk Semmarine, large rue couverte qui part près de Jemaa el-Fna et s'enfonce vers le nord. De là partent des ruelles plus spécialisées. Le souk des teinturiers est célèbre pour ses écheveaux de laine colorée suspendus au-dessus des passants, et celui des ferronniers brille de lanternes en cuivre ajouré.",
            "La Rahba Kedima, petite place bordée de marchands d'épices et d'herbes, est idéale pour une pause. Plus au nord, les ruelles mènent à la médersa Ben Youssef et au musée de Marrakech, une parenthèse culturelle au milieu du shopping."
          ]
        },
        {
          "heading": "Qu'acheter dans les souks de Marrakech ?",
          "paragraphs": [
            "Les grands classiques : sacs en cuir et babouches, lanternes en métal, céramiques peintes et plats à tajine, tapis berbères, huile d'argan et cosmétiques, épices et théières. La qualité varie beaucoup d'une boutique à l'autre : touchez le cuir, regardez les coutures et les finitions, et comparez plusieurs échoppes avant de choisir.",
            "Pour un tapis ou une pièce importante, prenez votre temps, renseignez-vous sur les matériaux et la fabrication, et n'achetez que si vous avez un coup de cœur. Beaucoup de boutiques proposent l'expédition des objets encombrants : faites-vous bien préciser les conditions avant d'accepter."
          ]
        },
        {
          "heading": "Négocier et s'orienter dans le souk",
          "paragraphs": [
            "Marchander est normal, et c'est même un jeu. Fixez-vous mentalement un prix, laissez le vendeur annoncer le sien, proposez nettement moins et retrouvez-vous à mi-chemin. Restez souriant et détendu ; si vous ne tombez pas d'accord, remerciez et repartez, sans rancune de part et d'autre.",
            "Se perdre fait partie de l'expérience, et une application de cartes aide beaucoup. Si quelqu'un propose de vous guider, un « non merci » poli suffit. Le matin est plus calme, la fin d'après-midi et le soir plus animés. Attention aux scooters dans les ruelles étroites, gardez votre sac devant vous et portez des chaussures confortables."
          ]
        },
        {
          "heading": "Comment y aller",
          "paragraphs": [
            "Les voitures n'entrent pas dans les souks : on part en général de Jemaa el-Fna ou de l'une des portes de la médina. Le plus simple est d'y aller en taxi privé depuis votre hôtel à Marrakech ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quel est le meilleur souk de Marrakech ?",
          "a": "Le souk Semmarine est la grande porte d'entrée du marché, et les souks des teinturiers et des ferronniers sont les plus photogéniques. Le mieux reste de flâner et de se laisser surprendre."
        },
        {
          "q": "Quoi acheter au souk de Marrakech ?",
          "a": "Maroquinerie, babouches, lanternes en cuivre, céramiques, tapis, épices et huile d'argan sont les souvenirs classiques. Vérifiez la qualité et comparez avant d'acheter."
        },
        {
          "q": "Comment négocier au souk de Marrakech ?",
          "a": "Le premier prix annoncé est un point de départ. Proposez moins, restez aimable et arrêtez-vous quand le prix vous convient."
        },
        {
          "q": "Quels sont les horaires des souks de Marrakech ?",
          "a": "Chaque boutique fixe ses propres horaires, qui varient selon la saison et le jour. Les ruelles sont animées de la fin de matinée jusqu'au soir ; renseignez-vous sur place pour une boutique précise."
        }
      ]
    }
  },
  "jardin-secret-marrakech": {
    "en": {
      "name": "Le Jardin Secret",
      "title": "Le Jardin Secret Marrakech: Two Gardens in the Medina | AtlasTaxiTransfers",
      "description": "Le Jardin Secret in Marrakech: an Islamic garden and an exotic garden hidden in the medina, its history, the tower view and visit tips. Book a taxi on WhatsApp.",
      "h1": "Le Jardin Secret, a hidden garden in the heart of the Marrakech medina",
      "intro": "Le Jardin Secret in Marrakech is a restored palace garden hidden behind high walls in the medina, a short walk from Jemaa el-Fna and the souks. Behind its door you find two gardens, one Islamic and one exotic, and a calm that feels miles away from the busy lanes outside.",
      "sections": [
        {
          "heading": "Le Jardin Secret history",
          "paragraphs": [
            "The site is a large historic riad, the residence of powerful families of Marrakech over the centuries, rebuilt in the 19th century around its gardens. After a long period of neglect the complex was carefully restored and opened to the public, with the gardens replanted following traditional designs.",
            "The restoration also brought back the old water system. Water once came from the Atlas through underground channels and was shared out between the houses of the medina; an exhibition inside explains how this precious resource was carried, stored and used in the gardens."
          ]
        },
        {
          "heading": "The Islamic garden and the exotic garden",
          "paragraphs": [
            "The main garden follows the classic Islamic plan: four planted beds divided by paths and water channels that meet at a central fountain, with orange trees, olive trees and fragrant plants. It is an image of order and paradise, designed for shade, scent and the sound of water.",
            "The second, the exotic garden, is wilder and greener, with plants from many parts of the world, palms and cacti mixed together. Around both gardens, the pavilions show fine cedar woodwork, carved plaster and zellige, and benches invite you to sit and enjoy the silence."
          ]
        },
        {
          "heading": "The tower view and the café",
          "paragraphs": [
            "Le Jardin Secret has a tower that you can climb for a view over the rooftops of the medina, with the Koutoubia minaret and, on clear days, the Atlas mountains in the distance. Access to the tower may be managed separately from the garden entrance, so ask at the desk.",
            "There is also a café in the garden, a lovely place for a mint tea or a light lunch in the shade before going back to the souks."
          ]
        },
        {
          "heading": "Is Le Jardin Secret worth visiting?",
          "paragraphs": [
            "Many travellers wonder whether to choose Le Jardin Secret or Jardin Majorelle. They are very different: Majorelle is a famous artist's garden in the modern city, colourful and busy, while Le Jardin Secret is a traditional medina garden, calmer and easy to add to a walk through the souks. If you have time, both are worth it.",
            "Visits are not long, so it fits well into a morning or afternoon in the old town. Ticket prices and opening hours change, so check on site or on the official site before going. Mornings are usually quieter."
          ]
        },
        {
          "heading": "How to get there",
          "paragraphs": [
            "The garden is in the Mouassine quarter, on a lane that cars cannot enter, so you finish on foot through the souks. It is easiest by private taxi to the nearest medina gate from your hotel or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Le Jardin Secret worth visiting?",
          "a": "Yes, especially if you want a peaceful break in the middle of the medina. Its Islamic garden, exotic garden and tower view make it a different experience from Jardin Majorelle."
        },
        {
          "q": "Le Jardin Secret or Jardin Majorelle: which one to choose?",
          "a": "Majorelle is an artist's garden known for its blue villa and cacti; Le Jardin Secret is a traditional palace garden inside the medina. They complement each other well."
        },
        {
          "q": "How long does it take to visit the Secret Garden in Marrakech?",
          "a": "It is a short visit; take your time in the two gardens, climb the tower and maybe stop at the café."
        },
        {
          "q": "Do you need tickets for Le Jardin Secret?",
          "a": "Yes, there is an entrance ticket, sold at the door. Prices and conditions change, so check on site or on the official site before your visit."
        }
      ]
    },
    "fr": {
      "name": "Le Jardin Secret",
      "title": "Jardin Secret Marrakech : histoire, visite et avis | AtlasTaxiTransfers",
      "description": "Le Jardin Secret de Marrakech : un jardin islamique et un jardin exotique cachés dans la médina, sa tour, son histoire et nos conseils. Taxi privé sur WhatsApp.",
      "h1": "Le Jardin Secret, un havre de paix au cœur de la médina de Marrakech",
      "intro": "Le Jardin Secret de Marrakech est un jardin de palais restauré, caché derrière de hauts murs dans la médina, à quelques pas de Jemaa el-Fna et des souks. Derrière sa porte vous attendent deux jardins, l'un islamique, l'autre exotique, et un calme étonnant après l'agitation des ruelles.",
      "sections": [
        {
          "heading": "Le Jardin Secret : son histoire",
          "paragraphs": [
            "Le lieu est un grand riad historique, demeure de puissantes familles de Marrakech au fil des siècles, reconstruit au XIXe siècle autour de ses jardins. Longtemps laissé à l'abandon, l'ensemble a été soigneusement restauré puis ouvert au public, et les jardins ont été replantés selon les plans traditionnels.",
            "La restauration a aussi fait revivre l'ancien système hydraulique. Autrefois, l'eau venait de l'Atlas par des canaux souterrains avant d'être répartie entre les maisons de la médina ; une exposition explique comment cette ressource précieuse était acheminée, stockée et utilisée dans les jardins."
          ]
        },
        {
          "heading": "Jardin islamique et jardin exotique",
          "paragraphs": [
            "Le jardin principal suit le plan islamique classique : quatre parterres séparés par des allées et des canaux qui se rejoignent autour d'une fontaine centrale, avec orangers, oliviers et plantes parfumées. C'est une image de l'ordre et du paradis, pensée pour l'ombre, les parfums et le murmure de l'eau.",
            "Le second, le jardin exotique, est plus sauvage et plus vert, mêlant palmiers, cactus et plantes venues de nombreuses régions du monde. Autour des deux jardins, les pavillons dévoilent de belles boiseries en cèdre, des plâtres sculptés et des zelliges, et des bancs invitent à profiter du silence."
          ]
        },
        {
          "heading": "La tour et le café",
          "paragraphs": [
            "Le Jardin Secret possède une tour d'où l'on embrasse les toits de la médina, le minaret de la Koutoubia et, par temps clair, les sommets de l'Atlas. L'accès à la tour peut être géré à part de l'entrée du jardin : renseignez-vous à l'accueil.",
            "Un café est installé dans le jardin, parfait pour un thé à la menthe ou un repas léger à l'ombre avant de replonger dans les souks."
          ]
        },
        {
          "heading": "Visiter le Jardin Secret : nos conseils et avis",
          "paragraphs": [
            "Beaucoup de voyageurs hésitent entre le Jardin Secret et le jardin Majorelle. Ils sont très différents : Majorelle est un jardin d'artiste dans la ville moderne, coloré et très fréquenté, tandis que le Jardin Secret est un jardin traditionnel de médina, plus paisible et facile à glisser dans une balade dans les souks. Si vous avez le temps, les deux valent la visite.",
            "La visite est assez courte et s'intègre bien à une matinée ou un après-midi dans la vieille ville. Le matin est souvent plus calme. Les tarifs et horaires évoluent : vérifiez sur place ou sur le site officiel avant d'y aller."
          ]
        },
        {
          "heading": "Comment s'y rendre",
          "paragraphs": [
            "Le jardin se trouve dans le quartier de Mouassine, dans une ruelle interdite aux voitures : on termine donc à pied à travers les souks. Le plus simple est de prendre un taxi privé jusqu'à la porte de la médina la plus proche, depuis votre hôtel ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Le Jardin Secret de Marrakech vaut-il la visite ?",
          "a": "Oui, surtout si vous cherchez une pause au calme au milieu de la médina. Ses deux jardins et la vue depuis la tour en font une expérience très différente du jardin Majorelle."
        },
        {
          "q": "Quel temps de visite prévoir pour le Jardin Secret ?",
          "a": "La visite est courte : prenez le temps de parcourir les deux jardins, de monter à la tour et, pourquoi pas, de vous arrêter au café."
        },
        {
          "q": "Quel est le prix du Jardin Secret à Marrakech ?",
          "a": "L'entrée est payante et les billets s'achètent sur place. Les tarifs changent : vérifiez sur place ou sur le site officiel avant votre visite."
        },
        {
          "q": "Où se trouve le Jardin Secret ?",
          "a": "Dans le quartier de Mouassine, au cœur de la médina, non loin de Jemaa el-Fna et des souks. Les derniers pas se font à pied."
        }
      ]
    }
  },
  "menara-gardens": {
    "en": {
      "name": "Menara gardens",
      "title": "Menara Gardens Marrakech: History, Pool and Atlas View | AtlasTaxiTransfers",
      "description": "Menara Gardens in Marrakech: a 12th-century olive grove around a great pool and pavilion, with the Atlas behind. History and tips. Book a taxi on WhatsApp.",
      "h1": "Menara Gardens, the olive grove and pool of Marrakech",
      "intro": "The Menara Gardens in Marrakech are a vast olive grove spread around a large water basin and a green-roofed pavilion, on the western side of the city. On clear days the snowy peaks of the High Atlas rise behind the pavilion, creating one of the most famous postcard views of Morocco.",
      "sections": [
        {
          "heading": "Menara gardens history",
          "paragraphs": [
            "The gardens were first laid out in the 12th century under the Almohads, the dynasty that also built the Koutoubia. They created orchards and a great open-air reservoir fed by an ingenious network of underground channels bringing water down from the foothills of the Atlas. The basin stored water to irrigate the trees around it, a clever answer to the dry climate of the plain.",
            "The pavilion standing on the edge of the pool came later and was rebuilt over the centuries. With its pyramid roof of green tiles, it served as a peaceful retreat for the sultans, who came to enjoy the fresh air and the view over the water."
          ]
        },
        {
          "heading": "What to see at the Menara",
          "paragraphs": [
            "The heart of the gardens is the great rectangular basin, where the pavilion and the mountains are reflected on calm days. A walk along the pool and through the rows of olive trees is the main pleasure of a visit: it is open, airy and quiet, quite unlike the narrow lanes of the medina.",
            "You can usually visit the pavilion for a closer look and a view over the water from its upper floor. Families from Marrakech come here to picnic and stroll, especially in the late afternoon, so it is also a nice glimpse of local life."
          ]
        },
        {
          "heading": "Are the Menara gardens worth visiting?",
          "paragraphs": [
            "Visitors expecting a flower garden are sometimes surprised: the Menara is an olive grove and a reservoir rather than a colourful botanical garden. Its charm lies in the space, the history and the view. Come for a calm walk, ideally on a clear day when the Atlas is visible, and combine it with another visit.",
            "Late afternoon brings soft light on the pavilion and cooler air in summer. In winter and spring, the snow on the mountains makes the view even more striking. Bring water and sun protection, as shade is limited along the pool."
          ]
        },
        {
          "heading": "Opening times and tickets",
          "paragraphs": [
            "Access to the gardens and the pavilion, as well as opening times and possible fees, change from time to time. Check on site or with the official site before going."
          ]
        },
        {
          "heading": "Getting there from the city or the airport",
          "paragraphs": [
            "The Menara lies on the western edge of Marrakech, close to Marrakech Menara Airport, which takes its name from the gardens. It is easy to visit on your way to or from a flight, and it is easiest by private taxi from your hotel or straight from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Are the Menara gardens worth visiting?",
          "a": "Yes, if you enjoy calm, open spaces and history. It is an olive grove around a great pool rather than a flower garden, with a beautiful view of the Atlas on clear days."
        },
        {
          "q": "What is the history of the Menara gardens?",
          "a": "They were laid out by the Almohads in the 12th century, with a reservoir fed by underground channels from the Atlas to irrigate the olive groves. The pavilion was added later."
        },
        {
          "q": "Are the Menara gardens close to Marrakech airport?",
          "a": "Yes, the gardens are next to the airport area, which is named after them, so they make an easy stop on your arrival or departure day."
        },
        {
          "q": "Is the Menara garden free?",
          "a": "Access conditions and fees for the gardens and the pavilion can change; check on site or with the official site before your visit."
        }
      ]
    },
    "fr": {
      "name": "Jardins de la Ménara",
      "title": "Jardin de la Ménara Marrakech : histoire, bassin et Atlas | AtlasTaxiTransfers",
      "description": "Jardin de la Ménara à Marrakech : oliveraie du XIIe siècle autour d'un grand bassin et d'un pavillon, face à l'Atlas. Histoire et conseils. Taxi sur WhatsApp.",
      "h1": "Les jardins de la Ménara, l'oliveraie et le bassin de Marrakech",
      "intro": "Le jardin de la Ménara, à Marrakech, est une immense oliveraie disposée autour d'un grand bassin et d'un pavillon au toit vert, à l'ouest de la ville. Par temps clair, les sommets enneigés du Haut Atlas se dressent derrière le pavillon : c'est l'une des cartes postales les plus célèbres du Maroc.",
      "sections": [
        {
          "heading": "La Ménara de Marrakech : histoire",
          "paragraphs": [
            "Les jardins ont été aménagés au XIIe siècle par les Almohades, la dynastie qui a aussi élevé la Koutoubia. Ils ont planté des vergers et creusé un grand réservoir à ciel ouvert, alimenté par un ingénieux réseau de canaux souterrains descendant des contreforts de l'Atlas. Le bassin servait à irriguer les arbres alentour, une réponse astucieuse au climat sec de la plaine.",
            "Le pavillon posé au bord du bassin est venu plus tard et a été reconstruit au fil des siècles. Avec son toit pyramidal de tuiles vertes, il servait de lieu de repos aux sultans, qui venaient y goûter la fraîcheur et la vue sur l'eau."
          ]
        },
        {
          "heading": "Que voir au jardin de la Ménara ?",
          "paragraphs": [
            "Le cœur du jardin est le grand bassin rectangulaire, où se reflètent le pavillon et les montagnes les jours sans vent. Longer l'eau puis se promener entre les rangées d'oliviers, voilà tout le plaisir de la visite : un lieu ouvert, aéré et tranquille, à l'opposé des ruelles étroites de la médina.",
            "On peut en général visiter le pavillon et profiter de la vue sur le bassin depuis l'étage. Les familles de Marrakech viennent y pique-niquer et s'y promener, surtout en fin d'après-midi : une belle occasion d'observer la vie locale."
          ]
        },
        {
          "heading": "Visiter la Ménara : nos conseils et avis",
          "paragraphs": [
            "Ceux qui s'attendent à un jardin fleuri sont parfois surpris : la Ménara est une oliveraie et un réservoir, pas un jardin botanique coloré. Son charme tient à l'espace, à l'histoire et au panorama. Venez pour une promenade paisible, idéalement par temps clair quand l'Atlas est visible, et associez-la à une autre visite.",
            "La fin d'après-midi offre une lumière douce sur le pavillon et un air plus frais en été. En hiver et au printemps, la neige sur les sommets rend la vue encore plus spectaculaire. Prévoyez eau et protection solaire, car l'ombre est rare au bord du bassin."
          ]
        },
        {
          "heading": "Horaires et prix",
          "paragraphs": [
            "L'accès au jardin et au pavillon, les horaires et les éventuels tarifs changent de temps en temps. Renseignez-vous sur place ou sur le site officiel avant d'y aller."
          ]
        },
        {
          "heading": "Comment y aller depuis la ville ou l'aéroport",
          "paragraphs": [
            "La Ménara se trouve en bordure ouest de Marrakech, tout près de l'aéroport Marrakech-Ménara, qui lui doit son nom. On peut donc la visiter le jour de l'arrivée ou du départ ; le plus simple est d'y aller en taxi privé depuis votre hôtel ou directement depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Le jardin de la Ménara vaut-il la visite ?",
          "a": "Oui, si vous aimez les grands espaces calmes et l'histoire. C'est une oliveraie autour d'un bassin plutôt qu'un jardin fleuri, avec une vue superbe sur l'Atlas par temps clair."
        },
        {
          "q": "Quelle est l'histoire de la Ménara de Marrakech ?",
          "a": "Les jardins ont été créés par les Almohades au XIIe siècle, avec un réservoir alimenté par des canaux souterrains venus de l'Atlas pour irriguer les oliviers. Le pavillon a été ajouté plus tard."
        },
        {
          "q": "Le jardin de la Ménara est-il gratuit ?",
          "a": "Les conditions d'accès et les éventuels tarifs du jardin et du pavillon peuvent changer : vérifiez sur place ou sur le site officiel avant votre visite."
        },
        {
          "q": "Combien de temps prévoir pour visiter le jardin de la Ménara ?",
          "a": "La promenade autour du bassin et dans l'oliveraie est courte et tranquille ; beaucoup de visiteurs la combinent avec une autre sortie ou un passage à l'aéroport."
        }
      ]
    }
  },
  "marrakech-palmeraie": {
    "en": {
      "name": "The Palmeraie",
      "title": "Palmeraie Marrakech: Camel Rides and Quads in the Palm Grove | AtlasTaxiTransfers",
      "description": "Palmeraie Marrakech: the palm grove on the edge of the city for camel rides, quad biking, calm resorts and pools, with tips to enjoy it. Book a taxi on WhatsApp.",
      "h1": "The Palmeraie, Marrakech's palm grove",
      "intro": "The Palmeraie of Marrakech is a vast palm grove on the northern edge of the city, where date palms grow among villages, villas and resort hotels. It is the closest place to the medina for a camel ride or a quad tour, and a peaceful area to stay when you want space and a pool.",
      "sections": [
        {
          "heading": "The Marrakech palm grove",
          "paragraphs": [
            "For centuries the palm grove has been part of the landscape of Marrakech, an oasis fed by water brought from the Atlas through underground channels and wells. Thousands of date palms stand on dry ochre ground, with small fields and earth-walled hamlets between them.",
            "Over the decades the Palmeraie has also become a residential and holiday area, with luxury hotels, golf courses and private villas hidden behind walls. Efforts have been made to protect and replant the palms, which remain the soul of the place."
          ]
        },
        {
          "heading": "Camel rides in the Palmeraie",
          "paragraphs": [
            "A camel ride in the Palmeraie of Marrakech is a classic first taste of the desert world without going far. Riders sit high on the animal and follow a guide on foot through the palms, often with a stop for mint tea in a traditional house. Sunset is the favourite moment, when the light turns golden on the trunks.",
            "Choose an operator that treats its animals well: healthy-looking camels, shade and water at the stables, reasonable loads. Wear long, light trousers, closed shoes and a scarf or hat, and bring sunglasses against the sun and dust."
          ]
        },
        {
          "heading": "Quad and buggy tours",
          "paragraphs": [
            "The tracks of the Palmeraie are popular for quad and buggy rides, often combined with a camel ride in the same outing. Operators provide helmets and a short briefing before you set off behind a guide. Expect dust: a scarf over your face and clothes you do not mind getting dirty are a good idea.",
            "Many visitors hesitate between a quad in the Palmeraie or in the Agafay desert. The Palmeraie is closer to the city and greener with its palms, while Agafay offers wider, stony desert landscapes and views of the Atlas."
          ]
        },
        {
          "heading": "Things to do near the Palmeraie",
          "paragraphs": [
            "Beyond the activities, the Palmeraie is a good base for a relaxed stay. Its hotels and riads offer pools, gardens and spas, and some restaurants welcome outside guests for lunch by the pool. A ride in a horse-drawn calèche along the palm grove road is another gentle way to discover the area.",
            "From here, the medina, the Jardin Majorelle and the big sights of Marrakech are a short drive away."
          ]
        },
        {
          "heading": "How to get to the Palmeraie",
          "paragraphs": [
            "The Palmeraie spreads along the roads north of the city, and many activity operators and hotels are scattered across it. It is easiest by private taxi from your hotel in Marrakech or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can I ride a camel in the Palmeraie of Marrakech?",
          "a": "Yes, camel rides through the palm grove are one of the most popular activities, often at sunset and with a tea break. Choose an operator that takes good care of its animals."
        },
        {
          "q": "What to wear on a camel ride in Morocco?",
          "a": "Long, light trousers, closed shoes, a hat or scarf and sunglasses. In winter, add a warm layer for the end of the day."
        },
        {
          "q": "Quad in the Palmeraie or in Agafay?",
          "a": "The Palmeraie is closer to Marrakech and green with palms; Agafay offers a bigger stony desert with mountain views. Both are fun, depending on the landscape you prefer."
        },
        {
          "q": "What are the best things to do in the Palmeraie?",
          "a": "Camel rides, quad or buggy tours, a calèche ride, and relaxing by the pool of a hotel or restaurant in the palm grove."
        }
      ]
    },
    "fr": {
      "name": "La Palmeraie",
      "title": "Palmeraie de Marrakech : dromadaire, quad et détente | AtlasTaxiTransfers",
      "description": "Palmeraie de Marrakech : la grande palmeraie aux portes de la ville pour une balade à dromadaire, du quad, des hôtels au calme avec piscine. Taxi sur WhatsApp.",
      "h1": "La palmeraie de Marrakech, une oasis aux portes de la ville",
      "intro": "La palmeraie de Marrakech est une vaste étendue de palmiers dattiers au nord de la ville, où se mêlent villages, villas et hôtels de luxe. C'est l'endroit le plus proche de la médina pour une balade à dromadaire ou une sortie en quad, et un quartier paisible où séjourner pour l'espace et la piscine.",
      "sections": [
        {
          "heading": "La palmeraie de Marrakech, une oasis historique",
          "paragraphs": [
            "Depuis des siècles, la palmeraie fait partie du paysage de Marrakech : une oasis alimentée par l'eau de l'Atlas, amenée par des canaux souterrains et des puits. Des milliers de palmiers poussent sur une terre ocre et sèche, entre petits champs et hameaux en pisé.",
            "Au fil des décennies, la palmeraie est aussi devenue un quartier résidentiel et touristique, avec hôtels de luxe, golfs et villas cachées derrière leurs murs. Des efforts ont été menés pour protéger et replanter les palmiers, qui restent l'âme des lieux."
          ]
        },
        {
          "heading": "Balade à dromadaire dans la palmeraie",
          "paragraphs": [
            "La balade à dromadaire dans la palmeraie de Marrakech offre un avant-goût du désert sans aller loin. On s'installe en hauteur sur l'animal et l'on suit un guide à pied entre les palmiers, souvent avec une pause thé dans une maison traditionnelle. Le coucher du soleil est le moment préféré, quand la lumière dore les troncs.",
            "Choisissez un prestataire qui traite bien ses animaux : dromadaires en bonne santé, ombre et eau à l'écurie, charge raisonnable. Portez un pantalon long et léger, des chaussures fermées, un chapeau ou un chèche, et des lunettes de soleil contre le soleil et la poussière."
          ]
        },
        {
          "heading": "Quad et buggy dans la palmeraie",
          "paragraphs": [
            "Les pistes de la palmeraie se prêtent bien aux sorties en quad et en buggy, souvent associées à une balade à dromadaire. Les prestataires fournissent casque et consignes avant de partir derrière un guide. Attendez-vous à la poussière : un foulard sur le visage et des vêtements qui ne craignent rien sont recommandés.",
            "Beaucoup hésitent entre le quad dans la palmeraie ou dans le désert d'Agafay. La palmeraie est plus proche de la ville et plus verte, tandis qu'Agafay offre des paysages de désert de pierre plus vastes, avec vue sur l'Atlas."
          ]
        },
        {
          "heading": "Que faire à la palmeraie de Marrakech ?",
          "paragraphs": [
            "Au-delà des activités, la palmeraie est une bonne base pour un séjour reposant. Hôtels et riads y proposent piscines, jardins et spas, et certains restaurants accueillent les visiteurs extérieurs pour un déjeuner au bord de l'eau. Une promenade en calèche le long de la route de la palmeraie est une autre façon douce de découvrir le secteur.",
            "De là, la médina, le jardin Majorelle et les grands sites de Marrakech sont à courte distance en voiture."
          ]
        },
        {
          "heading": "Comment aller à la palmeraie",
          "paragraphs": [
            "La palmeraie s'étend le long des routes au nord de la ville, et les prestataires d'activités comme les hôtels sont dispersés sur tout le secteur. Le plus simple est d'y aller en taxi privé depuis votre hôtel à Marrakech ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Peut-on faire une balade en dromadaire dans la palmeraie de Marrakech ?",
          "a": "Oui, c'est l'une des activités les plus populaires, souvent au coucher du soleil et avec une pause thé. Choisissez un prestataire qui prend soin de ses animaux."
        },
        {
          "q": "Quad à la palmeraie ou à Agafay ?",
          "a": "La palmeraie est plus proche de Marrakech et verdoyante ; Agafay offre un grand désert de pierre avec vue sur la montagne. Les deux sont amusants, selon le paysage que vous préférez."
        },
        {
          "q": "Comment visiter la palmeraie de Marrakech ?",
          "a": "À dos de dromadaire, en quad ou en buggy avec un guide, ou plus tranquillement en calèche. On peut aussi simplement profiter d'un hôtel ou d'un restaurant au milieu des palmiers."
        },
        {
          "q": "Comment s'habiller pour une balade à dromadaire ?",
          "a": "Pantalon long et léger, chaussures fermées, chapeau ou chèche et lunettes de soleil. En hiver, ajoutez une couche chaude pour la fin de journée."
        }
      ]
    }
  },
  "agafay-desert": {
    "en": {
      "name": "Agafay desert",
      "title": "Agafay Desert from Marrakech: Camps, Quads and Sunset | AtlasTaxiTransfers",
      "description": "Agafay Desert near Marrakech: a stony desert of hills for quad biking, camel rides, sunset dinners, camps and stargazing, with our tips. Book a taxi on WhatsApp.",
      "h1": "The Agafay desert, Marrakech's desert next door",
      "intro": "The Agafay desert is a stony desert of bare, rolling hills south-west of Marrakech, with the High Atlas on the horizon. It is not a sea of sand dunes like the Sahara, but its wide, silent landscapes, desert camps and sunsets make it the easiest taste of the desert from Marrakech.",
      "sections": [
        {
          "heading": "A stone desert close to Marrakech",
          "paragraphs": [
            "Agafay is a plateau of ochre and beige hills, almost bare of vegetation, cut by dry riverbeds. Its colours change through the day, from pale in the midday sun to deep gold and pink at dusk. On clear days the snowy summits of the Atlas stand behind it, and the lake of Lalla Takerkoust lies on its edge.",
            "Because it is so close to the city, it has become a favourite escape for a half day, an evening or a night under the stars, without the long road to the great dunes of the south."
          ]
        },
        {
          "heading": "Agafay desert activities",
          "paragraphs": [
            "Quad biking and buggy rides on the desert tracks are among the most popular Agafay desert activities, led by a guide with helmets provided. Camel rides and horse rides offer a slower way to take in the landscape, often timed for the end of the day.",
            "Many camps also have a pool, so you can spend the afternoon relaxing before sunset. Hot air balloon flights over the region are another option offered by specialised companies; ask them about the conditions and safety."
          ]
        },
        {
          "heading": "Sunset dinner and desert camps",
          "paragraphs": [
            "The Agafay desert sunset is the highlight for most visitors. Many camps offer a sunset dinner with traditional Moroccan dishes, sometimes with music and a fire, under a sky full of stars far from the city lights.",
            "To go further, stay the night in a desert camp. Options range from simple Berber tents to comfortable lodges with private bathrooms. Waking up to the silence and the morning light over the hills is unforgettable. Book with a well-reviewed camp and check what is included before you go."
          ]
        },
        {
          "heading": "Best time to visit and what to wear",
          "paragraphs": [
            "Spring and autumn are the best time to visit the Agafay desert, with mild days and pleasant evenings. Summer days are very hot, so plan activities for the late afternoon. Winter days are often sunny, but nights in the desert are cold: bring a warm jacket.",
            "Wear light, covering clothes, closed shoes, a hat or scarf against sun and dust, and sunglasses. Bring sun cream and water, and a camera for the sunset."
          ]
        },
        {
          "heading": "How to get to the Agafay desert from Marrakech",
          "paragraphs": [
            "Camps and activity centres are spread across the plateau and reached by small roads and tracks, so the exact meeting point matters. It is easiest by private taxi from your hotel in Marrakech or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "How to get to the Agafay desert from Marrakech?",
          "a": "There is no regular public transport to the camps. The simplest option is a private taxi from your hotel, with the exact address of your camp or activity."
        },
        {
          "q": "What is the best time to visit the Agafay desert?",
          "a": "Spring and autumn are ideal. In summer, go late in the day; in winter, enjoy sunny days but bring warm clothes for the cold nights."
        },
        {
          "q": "Are there sand dunes in the Agafay desert?",
          "a": "No, Agafay is a stony desert of rocky hills. For large sand dunes you need to travel to the Sahara, around Merzouga or Zagora."
        },
        {
          "q": "Can you stay overnight in the Agafay desert?",
          "a": "Yes, many camps offer tents and lodges for the night, from simple to luxurious, often with dinner and breakfast included. Check what is included when you book."
        }
      ]
    },
    "fr": {
      "name": "Désert d'Agafay",
      "title": "Désert d'Agafay depuis Marrakech : que faire, camps et quad | AtlasTaxiTransfers",
      "description": "Désert d'Agafay près de Marrakech : un désert de pierre pour le quad, le dromadaire, le dîner au coucher du soleil et les camps. Conseils. Taxi sur WhatsApp.",
      "h1": "Le désert d'Agafay, le désert aux portes de Marrakech",
      "intro": "Le désert d'Agafay est un désert de pierre fait de collines nues et ondulées, au sud-ouest de Marrakech, avec le Haut Atlas à l'horizon. Ce n'est pas une mer de dunes comme le Sahara, mais ses grands espaces silencieux, ses camps et ses couchers de soleil en font le désert le plus accessible depuis Marrakech.",
      "sections": [
        {
          "heading": "Un désert de pierre près de Marrakech",
          "paragraphs": [
            "Agafay est un plateau de collines ocre et beiges, presque sans végétation, entaillé de lits de rivières asséchés. Ses couleurs changent au fil de la journée, pâles sous le soleil de midi, dorées et rosées au crépuscule. Par temps clair, les sommets enneigés de l'Atlas se dressent derrière, et le lac Lalla Takerkoust borde le plateau.",
            "Si proche de la ville, il est devenu l'échappée idéale pour une demi-journée, une soirée ou une nuit sous les étoiles, sans la longue route vers les grandes dunes du Sud."
          ]
        },
        {
          "heading": "Que faire dans le désert d'Agafay ?",
          "paragraphs": [
            "Le quad et le buggy sur les pistes sont parmi les activités les plus prisées, avec un guide et un casque fourni. Les balades à dromadaire ou à cheval offrent une façon plus lente de découvrir le paysage, souvent en fin de journée.",
            "Beaucoup de camps disposent d'une piscine, idéale pour passer l'après-midi au calme avant le coucher du soleil. Des vols en montgolfière au-dessus de la région sont aussi proposés par des sociétés spécialisées ; interrogez-les sur les conditions et la sécurité."
          ]
        },
        {
          "heading": "Dîner au coucher du soleil et nuit en camp",
          "paragraphs": [
            "Le coucher de soleil sur Agafay est le grand moment de la journée. De nombreux camps proposent un dîner face au couchant, avec cuisine marocaine traditionnelle, parfois musique et feu de camp, sous un ciel étoilé loin des lumières de la ville.",
            "Pour prolonger l'expérience, passez la nuit dans un camp : des tentes berbères simples aux lodges confortables avec salle de bains privée. Se réveiller dans le silence et la lumière du matin sur les collines est inoubliable. Réservez un camp bien noté et vérifiez ce qui est inclus."
          ]
        },
        {
          "heading": "Quand aller au désert d'Agafay et comment s'habiller",
          "paragraphs": [
            "Le printemps et l'automne sont les meilleures saisons, avec des journées douces et des soirées agréables. L'été, les journées sont très chaudes : privilégiez la fin d'après-midi. L'hiver, les journées sont souvent ensoleillées mais les nuits sont froides dans le désert : emportez une veste chaude.",
            "Portez des vêtements légers et couvrants, des chaussures fermées, un chapeau ou un chèche contre le soleil et la poussière, et des lunettes de soleil. Prévoyez crème solaire, eau et appareil photo pour le coucher du soleil."
          ]
        },
        {
          "heading": "Comment aller au désert d'Agafay depuis Marrakech",
          "paragraphs": [
            "Les camps et centres d'activités sont dispersés sur le plateau et desservis par de petites routes et des pistes : l'adresse exacte compte. Le plus simple est d'y aller en taxi privé depuis votre hôtel à Marrakech ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Comment aller au désert d'Agafay depuis Marrakech ?",
          "a": "Il n'y a pas de transport public régulier jusqu'aux camps. Le plus simple est un taxi privé depuis votre hôtel, avec l'adresse exacte de votre camp ou de votre activité."
        },
        {
          "q": "Quand aller au désert d'Agafay ?",
          "a": "Le printemps et l'automne sont idéaux. L'été, partez en fin de journée ; l'hiver, profitez du soleil mais prévoyez des vêtements chauds pour les nuits froides."
        },
        {
          "q": "Y a-t-il des dunes de sable à Agafay ?",
          "a": "Non, Agafay est un désert de pierre aux collines rocheuses. Pour les grandes dunes de sable, il faut aller au Sahara, vers Merzouga ou Zagora."
        },
        {
          "q": "Comment s'habiller pour aller au désert d'Agafay ?",
          "a": "Vêtements légers et couvrants, chaussures fermées, chapeau ou chèche et lunettes de soleil, plus une couche chaude pour le soir, surtout en hiver."
        }
      ]
    }
  },
  "ourika-valley-imlil": {
    "en": {
      "name": "Ourika Valley and Imlil",
      "title": "Ourika Valley and Imlil from Marrakech: Atlas Day Guide | AtlasTaxiTransfers",
      "description": "Ourika Valley and Imlil from Marrakech: Setti Fatma waterfalls, Berber villages and High Atlas hikes near Toubkal, with tips. Book a private taxi on WhatsApp.",
      "h1": "Ourika Valley and Imlil, the High Atlas next to Marrakech",
      "intro": "The Ourika Valley and Imlil are the two favourite gateways to the High Atlas from Marrakech. Ourika follows a green river valley up to the waterfalls of Setti Fatma, while Imlil is a mountain village at the foot of Toubkal, the starting point for walks among Berber villages and walnut trees.",
      "sections": [
        {
          "heading": "Two valleys of the High Atlas",
          "paragraphs": [
            "Leaving the plain of Marrakech, the road soon climbs into the foothills, and the dry landscape turns green along the rivers. Ourika and Imlil lie in two different valleys, each with its own road. Ourika is easier and more lively, with riverside cafés and a festive atmosphere at weekends; Imlil is higher, quieter and more about hiking.",
            "Both are home to Amazigh (Berber) villages of stone and earth houses clinging to the slopes, terraced fields, orchards and small mosques, a world away from the city."
          ]
        },
        {
          "heading": "The Ourika Valley waterfalls",
          "paragraphs": [
            "The Ourika Valley road runs along the river, lined with cafés and restaurants where tables sometimes stand right by the water. At the end of the road, the village of Setti Fatma is the starting point of the walk to the Ourika Valley waterfalls, a series of cascades up a rocky side valley.",
            "The first falls are fairly easy to reach, but the path then becomes steep, with rocks to climb and sometimes slippery passages. Good shoes are essential, and local guides offer to accompany visitors. Travellers sometimes ask about the Ourika waterfalls or Ouzoud: Ourika is closer to Marrakech and more of a mountain walk, while Ouzoud is a single, much bigger waterfall further away."
          ]
        },
        {
          "heading": "Imlil and the Toubkal hikes",
          "paragraphs": [
            "Imlil is a mountain village set among walnut trees, apple orchards and terraced fields, surrounded by high peaks. It is the base for climbs of Jebel Toubkal, the highest summit of North Africa, inside Toubkal National Park, but it is also perfect for easy day walks.",
            "The classic Imlil hikes lead to the nearby village of Aroumd, across the valley and up to viewpoints over the mountains, with mint tea in a guesthouse along the way. Many people ask about an Imlil hike without a guide: short walks on clear paths are possible, but for longer routes, the summit or bad weather, a local mountain guide is strongly recommended."
          ]
        },
        {
          "heading": "Best time to visit and practical tips",
          "paragraphs": [
            "Spring is the best time to visit the Ourika Valley and Imlil, with green fields, blossoms and flowing water. Summer is a welcome escape from the heat of Marrakech, autumn is mild, and winter can bring snow on the peaks and cold days in Imlil.",
            "Bring warm layers, as the mountains are much cooler than the city, and sturdy shoes. Mountain rivers can rise quickly after storms, so stay away from riverbeds when the weather turns. Dress modestly in the villages and ask before photographing people. You can choose one valley for a relaxed day, or combine both if you start early."
          ]
        },
        {
          "heading": "Getting there from Marrakech",
          "paragraphs": [
            "Both valleys are reached by mountain roads from Marrakech. They are easiest by private taxi from your hotel in Marrakech or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is the Ourika Valley waterfalls hike difficult?",
          "a": "The first waterfalls are accessible to most people with good shoes. Going higher means climbing over rocks on steep, sometimes slippery paths, so take your time or go with a local guide."
        },
        {
          "q": "Can you hike in Imlil without a guide?",
          "a": "Short walks on clear paths around Imlil are possible on your own. For longer routes, Toubkal or uncertain weather, hire a local mountain guide."
        },
        {
          "q": "Ourika waterfalls or Ouzoud: which one to choose?",
          "a": "Ourika is closer to Marrakech and offers a mountain valley with small cascades; Ouzoud is one large, spectacular waterfall further away. Choose by the time you have and the scenery you want."
        },
        {
          "q": "What is the best time to visit the Ourika Valley?",
          "a": "Spring is ideal for green landscapes and full waterfalls. Summer offers cool air, while winter can be cold, with snow on the peaks."
        }
      ]
    },
    "fr": {
      "name": "Vallée de l'Ourika et Imlil",
      "title": "Vallée de l'Ourika et Imlil depuis Marrakech : guide | AtlasTaxiTransfers",
      "description": "Vallée de l'Ourika et Imlil depuis Marrakech : cascades de Setti Fatma, villages berbères et randonnées au pied du Toubkal, avec nos conseils. Taxi sur WhatsApp.",
      "h1": "La vallée de l'Ourika et Imlil, le Haut Atlas aux portes de Marrakech",
      "intro": "La vallée de l'Ourika et Imlil sont les deux portes d'entrée préférées vers le Haut Atlas depuis Marrakech. L'Ourika suit une vallée verdoyante jusqu'aux cascades de Setti Fatma, tandis qu'Imlil est un village de montagne au pied du Toubkal, point de départ de balades entre villages berbères et noyers.",
      "sections": [
        {
          "heading": "Deux vallées du Haut Atlas",
          "paragraphs": [
            "En quittant la plaine de Marrakech, la route grimpe vite dans les contreforts et le paysage sec reverdit le long des rivières. L'Ourika et Imlil se trouvent dans deux vallées différentes, chacune avec sa route. L'Ourika est plus facile et plus animée, avec ses cafés au bord de l'eau et son ambiance festive le week-end ; Imlil est plus haut, plus calme et tourné vers la randonnée.",
            "Les deux abritent des villages amazighs (berbères) aux maisons de pierre et de terre accrochées aux pentes, des cultures en terrasses, des vergers et de petites mosquées : un autre monde que la ville."
          ]
        },
        {
          "heading": "Les cascades de l'Ourika à Setti Fatma",
          "paragraphs": [
            "La route de la vallée de l'Ourika longe la rivière, bordée de cafés et de restaurants dont les tables sont parfois installées au bord de l'eau. Au bout de la route, le village de Setti Fatma est le point de départ de la marche vers les cascades de l'Ourika, une succession de chutes dans un vallon rocheux.",
            "Les premières cascades sont assez faciles d'accès, mais le sentier devient ensuite raide, avec des rochers à escalader et des passages parfois glissants. De bonnes chaussures sont indispensables, et des guides locaux proposent d'accompagner les visiteurs. On nous demande souvent : cascade de l'Ourika ou Ouzoud ? L'Ourika est plus proche de Marrakech et tient de la balade en montagne, alors qu'Ouzoud est une seule chute, bien plus grande et plus éloignée."
          ]
        },
        {
          "heading": "Que voir à Imlil : randonnées au pied du Toubkal",
          "paragraphs": [
            "Imlil est un village de montagne entouré de noyers, de pommiers et de cultures en terrasses, sous de hauts sommets. C'est la base pour l'ascension du Jbel Toubkal, le plus haut sommet d'Afrique du Nord, au sein du parc national du Toubkal, mais aussi un lieu parfait pour des balades à la journée.",
            "Les randonnées classiques mènent au village voisin d'Aroumd, de l'autre côté de la vallée, et jusqu'à des points de vue sur les montagnes, avec un thé à la menthe dans un gîte en chemin. Les petites balades sur des sentiers clairs se font seul, mais pour les itinéraires plus longs, le sommet ou en cas de mauvais temps, un guide de montagne local est vivement conseillé."
          ]
        },
        {
          "heading": "Quand visiter la vallée de l'Ourika et nos conseils",
          "paragraphs": [
            "Le printemps est la meilleure saison pour l'Ourika et Imlil : champs verts, arbres en fleurs et rivières bien remplies. L'été offre une échappée bienvenue loin de la chaleur de Marrakech, l'automne est doux, et l'hiver peut apporter de la neige sur les sommets et des journées froides à Imlil.",
            "Prévoyez des vêtements chauds, car la montagne est bien plus fraîche que la ville, et de bonnes chaussures. Les rivières de montagne peuvent monter vite après un orage : éloignez-vous des lits de rivière quand le temps se gâte. Portez une tenue correcte dans les villages et demandez avant de photographier les habitants. Choisissez une vallée pour une journée tranquille, ou combinez les deux en partant tôt."
          ]
        },
        {
          "heading": "Comment y aller depuis Marrakech",
          "paragraphs": [
            "Les deux vallées se rejoignent par des routes de montagne depuis Marrakech. Le plus simple est d'y aller en taxi privé depuis votre hôtel à Marrakech ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "La randonnée des cascades de l'Ourika est-elle difficile ?",
          "a": "Les premières cascades sont accessibles à la plupart des visiteurs avec de bonnes chaussures. Plus haut, il faut escalader des rochers sur des sentiers raides et parfois glissants : prenez votre temps ou faites appel à un guide local."
        },
        {
          "q": "Cascade de l'Ourika ou Ouzoud : laquelle choisir ?",
          "a": "L'Ourika est plus proche de Marrakech et offre une vallée de montagne avec de petites cascades ; Ouzoud est une seule chute spectaculaire, plus éloignée. Choisissez selon votre temps et le paysage recherché."
        },
        {
          "q": "Que voir à Imlil ?",
          "a": "Le village et ses vergers, le hameau d'Aroumd, les points de vue sur le massif du Toubkal et les sentiers entre villages berbères, avec une pause thé dans un gîte."
        },
        {
          "q": "Quand visiter la vallée de l'Ourika ?",
          "a": "Le printemps est idéal pour la verdure et les cascades bien remplies. L'été apporte de la fraîcheur, l'hiver peut être froid avec de la neige sur les sommets."
        }
      ]
    }
  },
  "bab-bou-jeloud": {
    "en": {
      "name": "Bab Bou Jeloud",
      "title": "Bab Bou Jeloud, the Blue Gate of Fes: History and Tips | AtlasTaxiTransfers",
      "description": "Bab Bou Jeloud, the Blue Gate of Fes: tiled blue outside and green inside, the main entrance to the medina, with history and tips. Book a taxi on WhatsApp.",
      "h1": "Bab Bou Jeloud, the Blue Gate into the Fes medina",
      "intro": "Bab Bou Jeloud, also written Bab Boujloud, is the famous Blue Gate of Fes and the entrance most visitors use to step into the old medina of Fes el-Bali. Covered in glazed tiles, blue on the outside and green on the inside, it is one of the most photographed monuments in Morocco.",
      "sections": [
        {
          "heading": "Bab Bou Jeloud history",
          "paragraphs": [
            "Fes has many gates in its old walls, some of them centuries old. Bab Bou Jeloud as we see it today is younger: the decorated gate was built in the early 20th century, during the French protectorate, next to an older and simpler gateway that still stands nearby. It was designed as a grand entrance to the medina, in a traditional Moorish style with three horseshoe arches.",
            "Its nickname, the Blue Gate, comes from the zellige tiles on the outer face. The colours are often explained as blue for Fes, the colour of the city's famous pottery, and green for Islam, on the side that faces the medina."
          ]
        },
        {
          "heading": "What to see at the Blue Gate of Fes",
          "paragraphs": [
            "Stand outside the gate to admire the blue tiles, the calligraphy and the carved patterns, then walk through and turn around to see the green side. Through the arches, you can frame the minarets of the medina, including the elegant tower of the Bou Inania Madrasa, one of the classic photos of Fes.",
            "The small square in front of the gate is lively from morning to night, with cafés, snack stands and people meeting before heading into the lanes. It is a good place to sit with a mint tea and watch daily life go by."
          ]
        },
        {
          "heading": "Entering the Fes medina",
          "paragraphs": [
            "Just inside Bab Bou Jeloud start the two main streets of the medina, Talaa Kebira and Talaa Seghira. Both run downhill into the heart of Fes el-Bali, the old city listed by UNESCO as a World Heritage site, towards the Al Quaraouiyine Mosque and the Chouara tannery. Many visitors simply follow one street down and come back by the other.",
            "The medina is a maze of narrow, car-free lanes, so a map app or a licensed local guide is useful on a first visit. Politely refuse unofficial guides who approach you near the gate. Wear comfortable shoes, keep your bag close in crowds and watch out for loaded mules and handcarts in the lanes."
          ]
        },
        {
          "heading": "Nearby places to combine",
          "paragraphs": [
            "A short walk from the gate, the Jnan Sbil garden offers shade, fountains and a calm break. The Batha area, with its museum housed in a former palace, is also close by. From here you can continue through the whole medina, or go up to the Marinid Tombs viewpoint at the end of the day for the view over the old town."
          ]
        },
        {
          "heading": "Getting there",
          "paragraphs": [
            "Cars cannot enter the medina, but they can stop near Bab Bou Jeloud, which is why many trips into old Fes start here. It is easiest by private taxi from your hotel in Fes or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Why is Bab Bou Jeloud called the Blue Gate?",
          "a": "Because its outer face is covered with blue zellige tiles. The inner side, facing the medina, is decorated in green."
        },
        {
          "q": "Is there parking near Bab Bou Jeloud?",
          "a": "Cars and taxis can stop and park close to the gate, since vehicles cannot enter the medina. A private taxi can drop you close to the entrance."
        },
        {
          "q": "What is the history of Bab Bou Jeloud?",
          "a": "The decorated gate dates from the early 20th century, under the French protectorate, built as a monumental entrance to the old medina next to an older gate."
        },
        {
          "q": "Where does Bab Bou Jeloud lead?",
          "a": "To the two main streets of the Fes el-Bali medina, Talaa Kebira and Talaa Seghira, which lead down towards Al Quaraouiyine and the tanneries."
        }
      ]
    },
    "fr": {
      "name": "Bab Bou Jeloud",
      "title": "Bab Boujloud, la porte bleue de Fès : histoire et conseils | AtlasTaxiTransfers",
      "description": "Bab Boujloud, la porte bleue de Fès : bleue côté ville, verte côté médina, entrée principale de Fès el-Bali. Histoire et conseils. Réservez un taxi sur WhatsApp.",
      "h1": "Bab Boujloud, la porte bleue de la médina de Fès",
      "intro": "Bab Boujloud, aussi écrite Bab Bou Jeloud, est la célèbre porte bleue de Fès et l'entrée que la plupart des visiteurs empruntent pour pénétrer dans la vieille médina de Fès el-Bali. Couverte de carreaux émaillés, bleus à l'extérieur et verts à l'intérieur, c'est l'un des monuments les plus photographiés du Maroc.",
      "sections": [
        {
          "heading": "Bab Boujloud : un peu d'histoire",
          "paragraphs": [
            "Les remparts de Fès sont percés de nombreuses portes, dont certaines ont plusieurs siècles. Bab Boujloud, telle qu'on la voit aujourd'hui, est plus récente : la porte décorée a été construite au début du XXe siècle, sous le protectorat français, à côté d'une porte plus ancienne et plus simple qui existe toujours. Elle a été pensée comme une entrée monumentale de la médina, dans un style mauresque traditionnel à trois arcs outrepassés.",
            "Son surnom de porte bleue vient des zelliges de sa façade extérieure. On explique souvent ses couleurs ainsi : le bleu pour Fès, couleur de sa célèbre céramique, et le vert pour l'islam, du côté qui regarde la médina."
          ]
        },
        {
          "heading": "Que voir à la porte bleue de Fès ?",
          "paragraphs": [
            "Placez-vous devant la porte pour admirer les carreaux bleus, la calligraphie et les motifs sculptés, puis passez de l'autre côté et retournez-vous pour découvrir la face verte. À travers les arcs, on cadre les minarets de la médina, dont la belle tour de la médersa Bou Inania : une photo incontournable de Fès.",
            "La petite place devant la porte est animée du matin au soir, avec ses cafés, ses stands de snacks et ses rendez-vous avant de plonger dans les ruelles. Idéal pour boire un thé à la menthe en regardant passer la vie locale."
          ]
        },
        {
          "heading": "Entrer dans la médina de Fès",
          "paragraphs": [
            "Juste derrière Bab Boujloud commencent les deux grandes rues de la médina, Talaa Kebira et Talaa Seghira. Elles descendent toutes deux vers le cœur de Fès el-Bali, la vieille ville inscrite au patrimoine mondial de l'UNESCO, en direction de la mosquée Al Quaraouiyine et de la tannerie Chouara. Beaucoup de visiteurs descendent par l'une et remontent par l'autre.",
            "La médina est un dédale de ruelles sans voitures : une application de cartes ou un guide local agréé est utile lors d'une première visite. Déclinez poliment les guides non officiels qui vous abordent près de la porte. Portez des chaussures confortables, gardez votre sac près de vous dans la foule et faites attention aux mulets chargés et aux charrettes."
          ]
        },
        {
          "heading": "À voir autour de Bab Boujloud",
          "paragraphs": [
            "À quelques pas de la porte, le jardin Jnan Sbil offre ombre, fontaines et une pause au calme. Le quartier du Batha, avec son musée installé dans un ancien palais, est lui aussi tout proche. De là, vous pouvez parcourir toute la médina, ou monter en fin de journée au belvédère des Tombeaux mérinides pour la vue sur la vieille ville."
          ]
        },
        {
          "heading": "Comment y aller",
          "paragraphs": [
            "Les voitures n'entrent pas dans la médina, mais elles peuvent s'arrêter près de Bab Boujloud : c'est pourquoi tant de visites du vieux Fès commencent ici. Le plus simple est d'y aller en taxi privé depuis votre hôtel à Fès ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Pourquoi Bab Boujloud est-elle appelée la porte bleue ?",
          "a": "Parce que sa façade extérieure est couverte de zelliges bleus. La face intérieure, tournée vers la médina, est décorée de vert."
        },
        {
          "q": "Y a-t-il un parking près de Bab Boujloud ?",
          "a": "Les voitures et les taxis peuvent s'arrêter et stationner près de la porte, puisque les véhicules n'entrent pas dans la médina. Un taxi privé peut vous déposer tout près."
        },
        {
          "q": "Quelle est l'histoire de Bab Boujloud ?",
          "a": "La porte décorée date du début du XXe siècle, sous le protectorat français. Elle a été construite comme entrée monumentale de la médina, à côté d'une porte plus ancienne."
        },
        {
          "q": "Où mène la porte Bab Boujloud ?",
          "a": "Aux deux rues principales de la médina de Fès el-Bali, Talaa Kebira et Talaa Seghira, qui descendent vers Al Quaraouiyine et les tanneries."
        }
      ]
    }
  },
  "al-quaraouiyine": {
    "en": {
      "name": "Al Quaraouiyine",
      "title": "Al Quaraouiyine, Fes: Oldest University in the World | AtlasTaxiTransfers",
      "description": "Al Quaraouiyine in Fes: the mosque and university founded in 859 by Fatima al-Fihri, its library and how to see it as a visitor. Book a private taxi on WhatsApp.",
      "h1": "Al Quaraouiyine, the mosque and university at the heart of Fes",
      "intro": "Al Quaraouiyine, also spelled Al Qarawiyyin, is the great mosque and university of Fes, founded in 859 and often described as the oldest existing university in the world. Hidden among the lanes of the Fes el-Bali medina, it has been a centre of faith and learning for more than a thousand years.",
      "sections": [
        {
          "heading": "Fatima al-Fihri, the founder",
          "paragraphs": [
            "The university was founded by Fatima al-Fihri, the educated daughter of a wealthy merchant family that had settled in Fes from Kairouan, in today's Tunisia. She used her inheritance to build a mosque for the growing community of her quarter, and it soon became a place of teaching as well as prayer.",
            "Her story makes Al Quaraouiyine special: one of the world's most famous seats of learning was founded by a woman. The name of the mosque recalls the people of Kairouan who lived in this part of the city."
          ]
        },
        {
          "heading": "Is Al Quaraouiyine the oldest university in the world?",
          "paragraphs": [
            "Al Quaraouiyine is widely recognised as the oldest existing educational institution that has kept teaching without interruption, and it is often called the oldest university in the world. For centuries scholars came here from across the Islamic world and beyond to study religion, law, grammar, astronomy and mathematics.",
            "It is still a university today, now part of the modern Moroccan higher-education system, specialising in Islamic studies and Arabic."
          ]
        },
        {
          "heading": "The mosque and its architecture",
          "paragraphs": [
            "Over the centuries the mosque was enlarged by several dynasties, becoming one of the largest in Morocco. Its prayer hall is a forest of arches, and its courtyard, paved with zellige, has fountains and elegant pavilions added in later centuries. From the rooftops of the medina, look for its wide green-tiled roofs, one of the landmarks of Fes.",
            "The Al Qarawiyyin library is among the oldest libraries in the world, holding precious manuscripts. It has been carefully restored, but access is limited, so ask locally whether any part can be visited."
          ]
        },
        {
          "heading": "Can you visit Al Quaraouiyine?",
          "paragraphs": [
            "Al Quaraouiyine is an active mosque, and non-Muslims cannot enter. You can, however, look into the courtyard through the great doorways, where the tiles, arches and fountains are visible from the threshold. Stay discreet, do not block the entrance and avoid photographing worshippers, especially at prayer time.",
            "Dress modestly in this area. Some rooftop terraces of nearby shops and cafés give a view over the green roofs; ask politely before going up."
          ]
        },
        {
          "heading": "Nearby places and getting there",
          "paragraphs": [
            "Al Quaraouiyine stands in the heart of the medina, next to the Attarine Madrasa with its fine carved decoration and close to Seffarine square, where coppersmiths hammer pots and trays. The Chouara tannery is a short walk away. Cars cannot enter the medina, so you finish on foot: it is easiest by private taxi to the nearest medina gate from your hotel in Fes or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Who founded Al Quaraouiyine?",
          "a": "Fatima al-Fihri, the daughter of a wealthy family from Kairouan, founded the mosque in 859. It soon became a renowned place of teaching."
        },
        {
          "q": "Is Al Quaraouiyine really the oldest university in the world?",
          "a": "It is widely recognised as the oldest existing institution of learning that has operated continuously, which is why it is often called the oldest university in the world."
        },
        {
          "q": "Can non-Muslims visit the Al Quaraouiyine Mosque?",
          "a": "Non-Muslims cannot go inside, but they can look into the courtyard from the doorways and see the green roofs from nearby terraces."
        },
        {
          "q": "Can you visit the Al Qarawiyyin library?",
          "a": "The library has been restored, but public access is limited. Ask locally or with the official authorities before planning a visit."
        }
      ]
    },
    "fr": {
      "name": "Al Quaraouiyine",
      "title": "Université Al Quaraouiyine, Fès : histoire et visite | AtlasTaxiTransfers",
      "description": "Université Al Quaraouiyine à Fès : mosquée fondée en 859 par Fatima al-Fihri, sa bibliothèque et comment l'apercevoir en visiteur. Réservez un taxi sur WhatsApp.",
      "h1": "Al Quaraouiyine, mosquée et université au cœur de Fès",
      "intro": "L'université Al Quaraouiyine est la grande mosquée-université de Fès, fondée en 859 et souvent présentée comme la plus ancienne université encore en activité au monde. Nichée dans les ruelles de la médina de Fès el-Bali, elle est depuis plus de mille ans un foyer de foi et de savoir.",
      "sections": [
        {
          "heading": "Al Quaraouiyine : histoire d'une fondation",
          "paragraphs": [
            "La mosquée a été fondée par Fatima al-Fihri, fille instruite d'une riche famille de marchands venue de Kairouan, dans l'actuelle Tunisie, et installée à Fès. Elle consacra son héritage à la construction d'une mosquée pour la communauté grandissante de son quartier, qui devint vite un lieu d'enseignement autant que de prière.",
            "Cette histoire rend Al Quaraouiyine unique : l'un des foyers de savoir les plus célèbres au monde a été fondé par une femme. Son nom rappelle d'ailleurs les Kairouanais qui vivaient dans ce quartier de la ville."
          ]
        },
        {
          "heading": "La plus ancienne université du monde ?",
          "paragraphs": [
            "Al Quaraouiyine est largement reconnue comme le plus ancien établissement d'enseignement existant à avoir fonctionné sans interruption, d'où son titre de plus ancienne université du monde. Pendant des siècles, des savants venus de tout le monde islamique et d'ailleurs y ont étudié la religion, le droit, la grammaire, l'astronomie et les mathématiques.",
            "C'est toujours une université aujourd'hui, intégrée à l'enseignement supérieur marocain moderne et spécialisée dans les études islamiques et la langue arabe."
          ]
        },
        {
          "heading": "La mosquée Al Quaraouiyine et son architecture",
          "paragraphs": [
            "Au fil des siècles, plusieurs dynasties ont agrandi la mosquée, qui compte parmi les plus vastes du Maroc. Sa salle de prière est une forêt d'arcs, et sa cour pavée de zelliges abrite fontaines et pavillons élégants ajoutés plus tard. Depuis les terrasses de la médina, repérez ses grands toits de tuiles vertes, l'un des repères de Fès.",
            "La bibliothèque Al Quaraouiyine compte parmi les plus anciennes du monde et conserve des manuscrits précieux. Elle a été soigneusement restaurée, mais son accès reste limité : renseignez-vous sur place pour savoir si une partie se visite."
          ]
        },
        {
          "heading": "Peut-on visiter Al Quaraouiyine ?",
          "paragraphs": [
            "Al Quaraouiyine est une mosquée en activité, interdite aux non-musulmans. On peut toutefois apercevoir la cour depuis les grandes portes, où zelliges, arcs et fontaines se dévoilent dès le seuil. Restez discret, ne bloquez pas l'entrée et évitez de photographier les fidèles, surtout à l'heure de la prière.",
            "Adoptez une tenue correcte dans ce quartier. Certaines terrasses de boutiques et de cafés voisins offrent une vue sur les toits verts ; demandez poliment avant de monter."
          ]
        },
        {
          "heading": "À voir autour et comment y aller",
          "paragraphs": [
            "Al Quaraouiyine se dresse au cœur de la médina, à côté de la médersa Attarine et de son décor finement sculpté, et près de la place Seffarine, où les dinandiers martèlent marmites et plateaux. La tannerie Chouara est à deux pas. Les voitures n'entrent pas dans la médina, on termine donc à pied : le plus simple est de prendre un taxi privé jusqu'à la porte la plus proche, depuis votre hôtel à Fès ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qui a fondé l'université Al Quaraouiyine ?",
          "a": "Fatima al-Fihri, fille d'une riche famille originaire de Kairouan, a fondé la mosquée en 859. Elle est rapidement devenue un lieu d'enseignement réputé."
        },
        {
          "q": "Al Quaraouiyine est-elle vraiment la plus ancienne université du monde ?",
          "a": "Elle est largement reconnue comme le plus ancien établissement d'enseignement encore en activité sans interruption, d'où ce titre souvent cité."
        },
        {
          "q": "Peut-on visiter la mosquée Al Quaraouiyine ?",
          "a": "Les non-musulmans ne peuvent pas entrer, mais ils peuvent regarder la cour depuis les portes et voir les toits verts depuis des terrasses voisines."
        },
        {
          "q": "Peut-on visiter la bibliothèque Al Quaraouiyine ?",
          "a": "La bibliothèque a été restaurée, mais l'accès du public reste limité. Renseignez-vous sur place avant de prévoir une visite."
        }
      ]
    }
  },
  "marinid-tombs": {
    "en": {
      "name": "Marinid Tombs viewpoint",
      "title": "Marinid Tombs Fes: Best Viewpoint over the Medina | AtlasTaxiTransfers",
      "description": "Marinid Tombs in Fes: the hilltop ruins with the best viewpoint over the medina, magical at sunset, plus tips for a safe visit. Book a private taxi on WhatsApp.",
      "h1": "The Marinid Tombs, the great viewpoint over Fes",
      "intro": "The Marinid Tombs are the ruins of royal tombs on a hill just north of the Fes medina, and the best viewpoint over the whole old town. From here, the thousands of rooftops, minarets and green tiled roofs of Fes el-Bali spread out below you, a view that is especially beautiful at the end of the day.",
      "sections": [
        {
          "heading": "Ruins of a royal dynasty",
          "paragraphs": [
            "The Marinids were the dynasty that ruled Morocco in the Middle Ages and made Fes their capital, filling it with madrasas such as Bou Inania and Attarine. On this hill above the city they built tombs for members of the royal family, overlooking the town they had embellished.",
            "Today the tombs are roofless ruins of stone and earth, with a few arches and fragments of walls. There is little decoration left and not much to visit inside, but the setting is dramatic, and the crumbling silhouettes make a striking foreground for photos of the medina."
          ]
        },
        {
          "heading": "The best viewpoint over Fes",
          "paragraphs": [
            "Most visitors come for the view. Below the hill, Fes el-Bali fills the valley like a sea of cubes, with minarets rising here and there and the wide green roofs of Al Quaraouiyine and the shrine of Moulay Idriss II marking the centre. Around the medina, cemeteries, olive groves and hills complete the picture.",
            "It is one of the few places where you understand the size and shape of the old city at a glance, which makes it a great first or last stop on a visit to Fes."
          ]
        },
        {
          "heading": "Marinid Tombs at sunset",
          "paragraphs": [
            "The end of the day is the best time to visit. The low sun turns the city golden, the white houses take on pink tones, and as the light fades, the call to prayer rises from dozens of mosques at once and echoes across the valley. It is one of the most moving moments of a trip to Morocco.",
            "Early morning is another lovely time, with soft light and fewer people. In the middle of the day the light is harsh and the view looks flatter."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "The hill is open ground, with uneven paths and loose stones, so wear comfortable shoes and bring water. There is little shade. Go with your group or a guide rather than alone, and do not linger in the ruins after dark. Keep an eye on your belongings, as you would at any popular viewpoint.",
            "Nearby, the Borj Nord fortress also overlooks the medina. You can combine the viewpoint with a drive along the hills around Fes, or with the Bab Bou Jeloud area just below."
          ]
        },
        {
          "heading": "Getting there",
          "paragraphs": [
            "The tombs stand on the hill road just outside the medina walls, where cars can stop close to the viewpoint. It is easiest by private taxi from your hotel in Fes or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is the best viewpoint in Fes?",
          "a": "The Marinid Tombs hill is the most famous viewpoint, with a panorama over the entire Fes el-Bali medina. The Borj Nord area nearby offers similar views."
        },
        {
          "q": "When is the best time to visit the Marinid Tombs?",
          "a": "At the end of the day for the golden light and the call to prayer echoing over the city, or early in the morning for calm and soft light."
        },
        {
          "q": "Is it safe to visit the Marinid Tombs?",
          "a": "It is a popular spot, but it is better to go with others or a guide, watch your belongings and avoid staying in the ruins after dark."
        },
        {
          "q": "Can you go inside the Marinid Tombs?",
          "a": "The tombs are open ruins, so you walk around them freely. There is little decoration left: the visit is mostly about the view."
        }
      ]
    },
    "fr": {
      "name": "Belvédère des Tombeaux mérinides",
      "title": "Tombeaux mérinides de Fès : la plus belle vue sur la médina | AtlasTaxiTransfers",
      "description": "Tombeaux mérinides de Fès : ruines sur la colline et plus beau belvédère sur la médina, magique au coucher du soleil, avec nos conseils. Taxi privé sur WhatsApp.",
      "h1": "Les Tombeaux mérinides, le grand belvédère sur Fès",
      "intro": "Les Tombeaux mérinides sont les ruines de tombeaux royaux sur une colline juste au nord de la médina de Fès, et le plus beau belvédère sur toute la vieille ville. De là, des milliers de toits, de minarets et de toitures vertes de Fès el-Bali s'étalent à vos pieds, une vue particulièrement belle en fin de journée.",
      "sections": [
        {
          "heading": "Les ruines d'une dynastie royale",
          "paragraphs": [
            "Les Mérinides ont régné sur le Maroc au Moyen Âge et ont fait de Fès leur capitale, qu'ils ont dotée de médersas comme Bou Inania et Attarine. Sur cette colline dominant la ville, ils ont élevé des tombeaux pour des membres de la famille royale, face à la cité qu'ils avaient embellie.",
            "Aujourd'hui, les tombeaux ne sont plus que des ruines sans toit, en pierre et en terre, avec quelques arcs et pans de murs. Il reste peu de décor et pas grand-chose à visiter à l'intérieur, mais le site est spectaculaire, et ces silhouettes en ruine forment un premier plan saisissant pour photographier la médina."
          ]
        },
        {
          "heading": "La plus belle vue sur Fès",
          "paragraphs": [
            "On vient surtout pour le panorama. Au pied de la colline, Fès el-Bali remplit la vallée comme une mer de cubes, d'où émergent des minarets, tandis que les grands toits verts d'Al Quaraouiyine et du sanctuaire de Moulay Idriss II marquent le centre. Autour de la médina, cimetières, oliveraies et collines complètent le tableau.",
            "C'est l'un des rares endroits où l'on saisit d'un coup d'œil la taille et la forme de la vieille ville : une étape idéale au début ou à la fin d'une visite de Fès."
          ]
        },
        {
          "heading": "Les Tombeaux mérinides au coucher du soleil",
          "paragraphs": [
            "La fin de journée est le meilleur moment. Le soleil bas dore la ville, les maisons blanches prennent des teintes rosées et, quand la lumière décline, l'appel à la prière s'élève de dizaines de mosquées à la fois et résonne dans la vallée. L'un des moments les plus émouvants d'un voyage au Maroc.",
            "Le petit matin est aussi très beau, avec une lumière douce et moins de monde. En milieu de journée, la lumière est dure et la vue paraît plus plate."
          ]
        },
        {
          "heading": "Nos conseils pour la visite",
          "paragraphs": [
            "La colline est un terrain ouvert aux chemins inégaux et aux pierres instables : portez de bonnes chaussures et emportez de l'eau, car l'ombre est rare. Venez en groupe ou avec un guide plutôt que seul, et ne vous attardez pas dans les ruines à la nuit tombée. Surveillez vos affaires, comme sur tout belvédère fréquenté.",
            "Tout près, la forteresse du Borj Nord domine elle aussi la médina. Vous pouvez associer le belvédère à un tour des collines autour de Fès, ou au quartier de Bab Boujloud, juste en contrebas."
          ]
        },
        {
          "heading": "Comment y aller",
          "paragraphs": [
            "Les tombeaux se trouvent sur la route des collines, juste à l'extérieur des remparts, et les voitures peuvent s'arrêter près du belvédère. Le plus simple est d'y aller en taxi privé depuis votre hôtel à Fès ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où avoir la plus belle vue sur Fès ?",
          "a": "La colline des Tombeaux mérinides est le belvédère le plus célèbre, avec un panorama sur toute la médina de Fès el-Bali. Le secteur du Borj Nord, tout proche, offre une vue comparable."
        },
        {
          "q": "Quand aller aux Tombeaux mérinides ?",
          "a": "En fin de journée pour la lumière dorée et l'appel à la prière qui résonne sur la ville, ou tôt le matin pour le calme et la douceur de la lumière."
        },
        {
          "q": "Les Tombeaux mérinides sont-ils sûrs ?",
          "a": "C'est un lieu fréquenté, mais il vaut mieux y aller à plusieurs ou avec un guide, surveiller ses affaires et éviter de rester dans les ruines après la tombée de la nuit."
        },
        {
          "q": "Peut-on entrer dans les Tombeaux mérinides ?",
          "a": "Ce sont des ruines ouvertes, on circule librement autour. Il reste peu de décor : la visite tient surtout au panorama."
        }
      ]
    }
  },
  "chellah": {
    "en": {
      "name": "Chellah",
      "title": "Chellah Rabat: Roman Ruins, Marinid Necropolis and Storks | AtlasTaxiTransfers",
      "description": "Chellah in Rabat: Roman ruins and a Marinid necropolis in a walled garden, with storks nesting on the walls. History and visit tips. Book a taxi on WhatsApp.",
      "h1": "Chellah, Rabat's garden of ruins and storks",
      "intro": "Chellah in Rabat is an ancient walled site where Roman ruins and a medieval Marinid necropolis lie together in a peaceful garden above the Bou Regreg valley. With storks nesting on the old walls and minaret, it is one of the most atmospheric places to visit in the Moroccan capital.",
      "sections": [
        {
          "heading": "Chellah Rabat history",
          "paragraphs": [
            "Long before Rabat existed, a town stood here near the river. Under the Romans it was known as Sala, a port and trading town on the edge of their province, and you can still trace its main street, forum and the foundations of public buildings and baths.",
            "After the town was abandoned, the site found a new life in the Middle Ages. The Marinid sultans chose it as a royal necropolis, surrounded it with high walls and built a mosque, tombs and a religious school inside. Chellah is part of the UNESCO World Heritage listing of Rabat, together with other monuments of the city."
          ]
        },
        {
          "heading": "The Chellah necropolis and the Marinid gate",
          "paragraphs": [
            "You enter through a monumental Marinid gate flanked by towers, with carved stone decoration and inscriptions, one of the finest gateways in the city. Inside, paths lead down through the gardens to the Islamic part of the site: the ruins of the mosque, a minaret still decorated with colourful tiles, the remains of the tombs and the walls of the old madrasa.",
            "A little lower lie the Roman ruins, laid out among trees and grass. The mix of classical stones, Islamic arches, flowers and wild plants gives Chellah a romantic, slightly mysterious feeling."
          ]
        },
        {
          "heading": "The storks of Chellah",
          "paragraphs": [
            "Chellah is famous for its white storks. They build huge nests on top of the minaret, the walls and the trees, and you can watch them clattering their beaks and flying over the ruins. Spring is a wonderful time to see them busy with their nests, but they are present for much of the year.",
            "Bring a camera with a zoom if you can: the nests on the old minaret are one of the most iconic images of Rabat."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "The paths slope down and up again, with some steps and uneven stones, so wear comfortable shoes. The gardens are pleasant in the morning or late afternoon, when the light is soft and the heat is lower. Take your time: Chellah is a place to wander rather than rush.",
            "Ticket prices and opening hours change, so check on site or on the official site before going. Chellah sometimes hosts cultural events, which can affect access to parts of the site."
          ]
        },
        {
          "heading": "Nearby places and getting there",
          "paragraphs": [
            "Chellah is close to the Hassan Tower and the Mausoleum of Mohammed V, and a short drive from the Kasbah of the Udayas and the medina, so it fits easily into a day of sightseeing in Rabat. It is easiest by private taxi from your hotel in Rabat or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is the history of Chellah in Rabat?",
          "a": "It was first a Roman town called Sala, then, centuries later, a royal necropolis of the Marinid dynasty, who built its walls, gate, mosque and tombs."
        },
        {
          "q": "Are there storks at Chellah?",
          "a": "Yes, white storks nest on the minaret, the walls and the trees of Chellah. They are one of the highlights of a visit, especially in spring."
        },
        {
          "q": "Do you need tickets for the Chellah necropolis?",
          "a": "Yes, there is an entrance fee. Prices and opening hours change, so check on site or on the official site before your visit."
        },
        {
          "q": "Is Chellah worth visiting?",
          "a": "Yes, for its unique mix of Roman ruins, Islamic monuments, gardens and storks. It is one of the most peaceful and photogenic sites in Rabat."
        }
      ]
    },
    "fr": {
      "name": "Chellah",
      "title": "Chellah Rabat : nécropole mérinide, ruines et cigognes | AtlasTaxiTransfers",
      "description": "Chellah à Rabat : ruines romaines et nécropole mérinide dans un jardin fortifié, avec les cigognes sur les murs. Histoire et conseils. Réservez un taxi sur WhatsApp.",
      "h1": "Le Chellah, jardin de ruines et de cigognes à Rabat",
      "intro": "Le Chellah, à Rabat, est un site fortifié où ruines romaines et nécropole mérinide se côtoient dans un jardin paisible dominant la vallée du Bou Regreg. Avec ses cigognes nichées sur les vieux murs et le minaret, c'est l'un des lieux les plus envoûtants de la capitale marocaine.",
      "sections": [
        {
          "heading": "Le Chellah : histoire d'un site millénaire",
          "paragraphs": [
            "Bien avant Rabat, une ville s'élevait ici, près du fleuve. À l'époque romaine, elle s'appelait Sala : un port et un comptoir aux confins de leur province, dont on distingue encore la rue principale, le forum et les fondations de bâtiments publics et de thermes.",
            "Après l'abandon de la ville, le site a connu une seconde vie au Moyen Âge. Les sultans mérinides en ont fait une nécropole royale, l'ont entourée de hautes murailles et y ont bâti une mosquée, des tombeaux et une école religieuse. Le Chellah fait partie du site de Rabat inscrit au patrimoine mondial de l'UNESCO, avec d'autres monuments de la ville."
          ]
        },
        {
          "heading": "La nécropole du Chellah et sa porte mérinide",
          "paragraphs": [
            "On entre par une porte monumentale mérinide flanquée de tours, ornée de pierre sculptée et d'inscriptions, l'une des plus belles de la ville. À l'intérieur, des allées descendent à travers les jardins vers la partie islamique : les ruines de la mosquée, un minaret encore paré de céramiques colorées, les restes des tombeaux et les murs de l'ancienne médersa.",
            "Un peu plus bas s'étendent les ruines romaines, entre arbres et herbes folles. Ce mélange de pierres antiques, d'arcs islamiques, de fleurs et de plantes sauvages donne au Chellah une atmosphère romantique et un peu mystérieuse."
          ]
        },
        {
          "heading": "Les cigognes du Chellah",
          "paragraphs": [
            "Le Chellah est célèbre pour ses cigognes blanches. Elles bâtissent d'énormes nids au sommet du minaret, des murs et des arbres, et on les regarde claquer du bec et survoler les ruines. Le printemps est idéal pour les voir s'affairer autour des nids, mais elles sont présentes une grande partie de l'année.",
            "Emportez si possible un appareil avec zoom : les nids sur le vieux minaret forment l'une des images emblématiques de Rabat."
          ]
        },
        {
          "heading": "Visiter le Chellah : nos conseils",
          "paragraphs": [
            "Les allées descendent puis remontent, avec quelques marches et des pierres irrégulières : prévoyez de bonnes chaussures. Les jardins sont agréables le matin ou en fin d'après-midi, quand la lumière est douce et la chaleur moins forte. Prenez votre temps : le Chellah se savoure en flânant.",
            "Les tarifs et les horaires évoluent : vérifiez sur place ou sur le site officiel avant d'y aller. Le Chellah accueille parfois des événements culturels qui peuvent limiter l'accès à certaines parties du site."
          ]
        },
        {
          "heading": "À voir autour et comment y aller",
          "paragraphs": [
            "Le Chellah est proche de la tour Hassan et du mausolée Mohammed V, et à peu de distance de la kasbah des Oudayas et de la médina : il s'intègre facilement à une journée de visite de Rabat. Le plus simple est d'y aller en taxi privé depuis votre hôtel à Rabat ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelle est l'histoire du Chellah de Rabat ?",
          "a": "C'était d'abord une ville romaine appelée Sala, puis, des siècles plus tard, une nécropole royale de la dynastie mérinide, qui a construit ses murailles, sa porte, sa mosquée et ses tombeaux."
        },
        {
          "q": "Y a-t-il des cigognes au Chellah ?",
          "a": "Oui, des cigognes blanches nichent sur le minaret, les murs et les arbres du Chellah. C'est l'un des grands plaisirs de la visite, surtout au printemps."
        },
        {
          "q": "Quel est le prix de la visite du Chellah ?",
          "a": "L'entrée est payante. Les tarifs et les horaires changent : vérifiez sur place ou sur le site officiel avant votre visite."
        },
        {
          "q": "Le Chellah vaut-il la visite ?",
          "a": "Oui, pour son mélange unique de ruines romaines, de monuments islamiques, de jardins et de cigognes. C'est l'un des sites les plus paisibles et photogéniques de Rabat."
        }
      ]
    }
  },
  "rabat-medina": {
    "en": {
      "name": "Medina and Rue des Consuls",
      "title": "Rabat Medina and Rue des Consuls: Shopping and Walks | AtlasTaxiTransfers",
      "description": "Rabat medina and Rue des Consuls: a calm, walled old town for carpets, leather and everyday shopping, next to the Kasbah of the Udayas. Book a taxi on WhatsApp.",
      "h1": "The Rabat medina and Rue des Consuls, a relaxed old town",
      "intro": "The Rabat medina is the small walled old town of the Moroccan capital, between the modern city, the ocean and the Bou Regreg river. It is a relaxed place to shop for carpets, leather and everyday goods, and its most charming street, Rue des Consuls, leads you straight to the Kasbah of the Udayas.",
      "sections": [
        {
          "heading": "What is a medina in Morocco?",
          "paragraphs": [
            "A medina is the historic walled town of a Moroccan city, with narrow lanes, markets, mosques and traditional houses built around courtyards. Rabat's medina is smaller and calmer than those of Fes or Marrakech, with a regular grid of main streets that makes it easy to explore.",
            "It is part of the UNESCO World Heritage listing of Rabat, and it remains very much a living neighbourhood, where families shop for food, clothes and household goods every day."
          ]
        },
        {
          "heading": "Rue des Consuls, Rabat's most famous street",
          "paragraphs": [
            "Rue des Consuls owes its name to the foreign consuls and merchants who lived along it in the past, when Rabat and its twin town of Salé traded with Europe. Today the street is lined with carpet and rug sellers, leather shops, jewellery, slippers, ceramics and painted wood.",
            "Shaded by woven canopies in places, it climbs gently towards the Kasbah of the Udayas, so it is the perfect way to combine shopping with a visit to the kasbah, its Andalusian garden and the view over the river mouth."
          ]
        },
        {
          "heading": "Rabat medina shopping and market streets",
          "paragraphs": [
            "Beyond Rue des Consuls, the main shopping street of the medina is lined with clothing, shoes and everyday items, while side lanes hold the food market, with olives, spices, fresh bread and sweets. It is a good place to see daily life and to taste street snacks.",
            "Shopping in the Rabat medina is generally low-pressure: sellers are less insistent than in some other cities. You can still bargain politely for crafts and carpets. Compare quality and take your time before buying a rug."
          ]
        },
        {
          "heading": "Is Rabat worth visiting? Tips for the medina",
          "paragraphs": [
            "Rabat is often praised for its calm and its monuments, and the medina is a big part of its charm. Mornings are quiet and pleasant for a stroll, while late afternoon and evening are livelier, when people come out to shop. Shop hours vary, so check locally for a specific shop.",
            "Wear comfortable shoes, dress respectfully and keep your belongings close in busy lanes. Small cafés and restaurants inside and around the medina serve Moroccan dishes and mint tea."
          ]
        },
        {
          "heading": "Nearby places and getting there",
          "paragraphs": [
            "From the medina you can walk to the Kasbah of the Udayas and the beach, and the Hassan Tower and Chellah are a short drive away. Cars stay outside the walls: it is easiest by private taxi to one of the medina gates from your hotel in Rabat or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What can you buy in the Rabat medina?",
          "a": "Carpets and rugs, leather goods, babouche slippers, jewellery, ceramics and spices, as well as everyday clothes and food. Rue des Consuls is the best street for crafts."
        },
        {
          "q": "Where is Rue des Consuls in Rabat?",
          "a": "In the northern part of the medina, running up towards the Kasbah of the Udayas, which makes it easy to combine with a visit to the kasbah."
        },
        {
          "q": "Is the Rabat medina safe and relaxed?",
          "a": "Yes, it is known as one of the calmest medinas in Morocco, with little pressure from sellers. Usual precautions with your belongings apply in crowded lanes."
        },
        {
          "q": "What are the Rabat medina opening hours?",
          "a": "The medina is a neighbourhood, open all the time, but each shop has its own hours, which vary with the season and the day. Check locally for a specific shop."
        }
      ]
    },
    "fr": {
      "name": "Médina et rue des Consuls",
      "title": "Médina de Rabat et rue des Consuls : visite et shopping | AtlasTaxiTransfers",
      "description": "Médina de Rabat et rue des Consuls : une vieille ville tranquille pour les tapis, le cuir et le shopping, près de la kasbah des Oudayas. Réservez un taxi sur WhatsApp.",
      "h1": "La médina de Rabat et la rue des Consuls, une vieille ville paisible",
      "intro": "La médina de Rabat est la petite vieille ville fortifiée de la capitale, entre la ville moderne, l'océan et le Bou Regreg. On y fait tranquillement ses achats de tapis, de cuir et d'objets du quotidien, et sa rue la plus charmante, la rue des Consuls, mène tout droit à la kasbah des Oudayas.",
      "sections": [
        {
          "heading": "La médina de Rabat, une vieille ville à taille humaine",
          "paragraphs": [
            "Une médina, c'est la ville historique fortifiée d'une cité marocaine : ruelles, marchés, mosquées et maisons traditionnelles organisées autour de patios. Celle de Rabat est plus petite et plus calme que celles de Fès ou Marrakech, avec un réseau régulier de rues principales qui la rend facile à parcourir.",
            "Elle fait partie du site de Rabat inscrit au patrimoine mondial de l'UNESCO, et reste un quartier bien vivant, où les familles achètent chaque jour nourriture, vêtements et articles ménagers."
          ]
        },
        {
          "heading": "La rue des Consuls, la rue la plus célèbre de Rabat",
          "paragraphs": [
            "La rue des Consuls doit son nom aux consuls et marchands étrangers qui y vivaient autrefois, quand Rabat et sa ville jumelle, Salé, commerçaient avec l'Europe. Elle est aujourd'hui bordée de marchands de tapis, de maroquiniers, de bijoutiers, de vendeurs de babouches, de céramiques et de bois peint.",
            "Ombragée par endroits de toiles tressées, elle monte doucement vers la kasbah des Oudayas : le moyen idéal d'associer shopping et visite de la kasbah, de son jardin andalou et de sa vue sur l'embouchure du fleuve."
          ]
        },
        {
          "heading": "Shopping et marchés dans l'ancienne médina",
          "paragraphs": [
            "Au-delà de la rue des Consuls, la grande rue commerçante de la médina aligne vêtements, chaussures et articles du quotidien, tandis que les ruelles voisines abritent le marché alimentaire : olives, épices, pain frais et pâtisseries. Une belle occasion d'observer la vie locale et de goûter quelques en-cas de rue.",
            "Faire ses achats dans la médina de Rabat est plutôt détendu : les vendeurs y sont moins insistants qu'ailleurs. On peut tout de même négocier poliment l'artisanat et les tapis. Comparez la qualité et prenez votre temps avant d'acheter un tapis."
          ]
        },
        {
          "heading": "Visiter la médina de Rabat : nos conseils",
          "paragraphs": [
            "Rabat est appréciée pour son calme et ses monuments, et la médina contribue beaucoup à son charme. Le matin est tranquille et agréable pour flâner ; la fin d'après-midi et le soir sont plus animés, quand les habitants sortent faire leurs courses. Les horaires des boutiques varient : renseignez-vous sur place pour une boutique précise.",
            "Portez des chaussures confortables, une tenue respectueuse, et gardez vos affaires près de vous dans les ruelles fréquentées. De petits cafés et restaurants, dans la médina et autour, servent plats marocains et thé à la menthe."
          ]
        },
        {
          "heading": "À voir autour et comment y aller",
          "paragraphs": [
            "Depuis la médina, on rejoint à pied la kasbah des Oudayas et la plage, tandis que la tour Hassan et le Chellah sont à courte distance en voiture. Les voitures restent hors des remparts : le plus simple est de prendre un taxi privé jusqu'à l'une des portes de la médina, depuis votre hôtel à Rabat ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'acheter dans la médina de Rabat ?",
          "a": "Tapis, maroquinerie, babouches, bijoux, céramiques et épices, mais aussi vêtements et produits du quotidien. La rue des Consuls est la meilleure adresse pour l'artisanat."
        },
        {
          "q": "Où se trouve la rue des Consuls à Rabat ?",
          "a": "Dans la partie nord de la médina ; elle monte vers la kasbah des Oudayas, ce qui permet de combiner facilement les deux visites."
        },
        {
          "q": "La médina de Rabat est-elle agréable à visiter ?",
          "a": "Oui, elle passe pour l'une des médinas les plus calmes du Maroc, avec peu d'insistance des vendeurs. Les précautions habituelles s'appliquent dans les ruelles bondées."
        },
        {
          "q": "Quels sont les horaires de la médina de Rabat ?",
          "a": "La médina est un quartier, accessible à toute heure, mais chaque boutique a ses propres horaires, variables selon la saison et le jour. Renseignez-vous sur place."
        }
      ]
    }
  },
  "mmvi-museum-rabat": {
    "en": {
      "name": "Mohammed VI Museum of Modern and Contemporary Art",
      "title": "Mohammed VI Museum of Modern Art Rabat (MMVI): Visit Guide | AtlasTaxiTransfers",
      "description": "Mohammed VI Museum of Modern and Contemporary Art in Rabat (MMVI): Moroccan and international art in the city centre, with visit tips. Book a taxi on WhatsApp.",
      "h1": "The Mohammed VI Museum of Modern and Contemporary Art in Rabat",
      "intro": "The Mohammed VI Museum of Modern and Contemporary Art, known as MMVI, is Rabat's major art museum, showing Moroccan and international art in the city centre. Opened in 2014, it was the first large museum in Morocco built specially for modern and contemporary art, and it is a great cultural stop in the capital.",
      "sections": [
        {
          "heading": "A landmark for art in Morocco",
          "paragraphs": [
            "The MMVI was created to give Moroccan modern art a home worthy of it, and to bring major international exhibitions to the country. Its opening was an important moment for culture in Morocco, and it has since become one of the reference museums of the capital.",
            "The building itself blends modern museum spaces with Moroccan architectural touches, such as carved stone, geometric patterns and a central patio, so the visit starts as soon as you arrive at the façade.",
            "For travellers, the MMVI is also a good way to see another side of Morocco: a young, creative scene that looks at the country's identity, its cities, its crafts and its place in Africa and the Mediterranean through painting, photography and installations. It is a perfect counterpoint to the medinas and historic monuments of Rabat."
          ]
        },
        {
          "heading": "What to see at the MMVI",
          "paragraphs": [
            "The permanent collection traces the story of Moroccan painting and sculpture from the twentieth century onwards, from the pioneers who invented a modern Moroccan art to today's contemporary artists. It is a rare chance to discover painters who are famous in Morocco but less known abroad.",
            "Alongside it, temporary exhibitions bring works by major international artists as well as themed shows on photography, design or African art. The programme changes regularly, so check what is on before your visit; there is often something new to see even if you have been before."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "The museum is compact and easy to visit, which makes it ideal for a half day in Rabat combined with other sights. Mornings are usually calm, and the galleries are air-conditioned, a pleasant break on hot days.",
            "Ticket prices and opening hours change, and some periods may be dedicated to installing new exhibitions, so check on site or on the official site of the museum before going. Photography rules can differ from one exhibition to another; ask at the entrance."
          ]
        },
        {
          "heading": "Other museums and sights in Rabat",
          "paragraphs": [
            "If you enjoy museums, Rabat has others worth adding, such as the Museum of History and Civilisations with its archaeological finds. Monuments like the Hassan Tower, the Mausoleum of Mohammed V, Chellah and the Kasbah of the Udayas are all close to the city centre, so you can easily build a full day of culture around the MMVI."
          ]
        },
        {
          "heading": "Getting there",
          "paragraphs": [
            "The museum stands in central Rabat, close to the main boulevards and the old medina. It is easiest by private taxi from your hotel in Rabat or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is the MMVI in Rabat?",
          "a": "It is the Mohammed VI Museum of Modern and Contemporary Art, the leading art museum of Rabat, showing Moroccan modern art and international temporary exhibitions."
        },
        {
          "q": "Do you need tickets for the Mohammed VI Museum?",
          "a": "Yes, there is an entrance ticket. Prices and opening hours change, so check on site or on the museum's official site before your visit."
        },
        {
          "q": "What exhibitions are on at the MMVI?",
          "a": "The museum has a permanent collection of Moroccan modern and contemporary art and changing temporary exhibitions. Check the current programme before you go."
        },
        {
          "q": "Is the Mohammed VI Museum worth visiting?",
          "a": "Yes, especially if you want to discover Moroccan modern art, which is rarely shown abroad. It is easy to combine with Rabat's main monuments."
        }
      ]
    },
    "fr": {
      "name": "Musée Mohammed VI d'art moderne et contemporain",
      "title": "Musée Mohammed VI d'art moderne et contemporain (MMVI) Rabat | AtlasTaxiTransfers",
      "description": "Musée Mohammed VI d'art moderne et contemporain (MMVI) à Rabat : art marocain et international au centre-ville, nos conseils de visite. Taxi privé sur WhatsApp.",
      "h1": "Le musée Mohammed VI d'art moderne et contemporain de Rabat",
      "intro": "Le musée Mohammed VI d'art moderne et contemporain, ou MMVI, est le grand musée d'art de Rabat, consacré à l'art marocain et international, en plein centre-ville. Inauguré en 2014, c'est le premier grand musée du Maroc conçu spécialement pour l'art moderne et contemporain, et une très belle étape culturelle dans la capitale.",
      "sections": [
        {
          "heading": "Un musée de référence pour l'art au Maroc",
          "paragraphs": [
            "Le MMVI a été créé pour offrir à l'art moderne marocain un écrin à sa mesure et accueillir de grandes expositions internationales. Son ouverture a marqué la vie culturelle du pays, et il compte depuis parmi les musées de référence de la capitale.",
            "Le bâtiment lui-même associe des espaces muséaux modernes à des touches d'architecture marocaine, pierre sculptée, motifs géométriques et patio central : la visite commence dès la façade.",
            "Pour le voyageur, le MMVI dévoile aussi un autre visage du Maroc : une scène jeune et créative qui interroge l'identité du pays, ses villes, son artisanat et sa place en Afrique et en Méditerranée à travers la peinture, la photographie et les installations. Un contrepoint parfait aux médinas et aux monuments historiques de Rabat."
          ]
        },
        {
          "heading": "Que voir au musée Mohammed VI ?",
          "paragraphs": [
            "La collection permanente retrace l'histoire de la peinture et de la sculpture marocaines depuis le XXe siècle, des pionniers qui ont inventé un art moderne marocain jusqu'aux artistes contemporains. Une occasion rare de découvrir des peintres célèbres au Maroc mais encore peu connus à l'étranger.",
            "En parallèle, des expositions temporaires présentent des œuvres de grands artistes internationaux ou explorent des thèmes comme la photographie, le design ou l'art africain. Le programme change régulièrement : consultez-le avant votre visite, il y a souvent du nouveau, même si vous êtes déjà venu."
          ]
        },
        {
          "heading": "Nos conseils et avis pour la visite",
          "paragraphs": [
            "Le musée est compact et facile à parcourir, idéal pour une demi-journée à Rabat combinée à d'autres visites. Le matin est généralement calme, et les salles climatisées offrent une pause agréable les jours de chaleur.",
            "Les tarifs et les horaires évoluent, et certaines périodes sont consacrées au montage des expositions : vérifiez sur place ou sur le site officiel du musée avant d'y aller. Les règles pour la photo peuvent varier d'une exposition à l'autre ; renseignez-vous à l'entrée."
          ]
        },
        {
          "heading": "Autres musées et sites à Rabat",
          "paragraphs": [
            "Si vous aimez les musées, Rabat en compte d'autres à ajouter au programme, comme le musée de l'Histoire et des Civilisations et ses collections archéologiques. Les monuments, tour Hassan, mausolée Mohammed V, Chellah et kasbah des Oudayas, sont tous proches du centre : de quoi bâtir une vraie journée culturelle autour du MMVI."
          ]
        },
        {
          "heading": "Comment y aller",
          "paragraphs": [
            "Le musée se trouve dans le centre de Rabat, près des grands boulevards et de la médina. Le plus simple est d'y aller en taxi privé depuis votre hôtel à Rabat ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce que le MMVI à Rabat ?",
          "a": "C'est le musée Mohammed VI d'art moderne et contemporain, principal musée d'art de Rabat, qui présente l'art moderne marocain et des expositions temporaires internationales."
        },
        {
          "q": "Quel est le prix du musée Mohammed VI à Rabat ?",
          "a": "L'entrée est payante. Les tarifs et les horaires changent : vérifiez sur place ou sur le site officiel du musée avant votre visite."
        },
        {
          "q": "Quel est le programme du musée Mohammed VI ?",
          "a": "Le musée associe une collection permanente d'art moderne et contemporain marocain à des expositions temporaires qui changent régulièrement. Consultez le programme en cours avant d'y aller."
        },
        {
          "q": "Le musée Mohammed VI vaut-il la visite ?",
          "a": "Oui, surtout pour découvrir l'art moderne marocain, rarement exposé à l'étranger. Il se combine facilement avec les grands monuments de Rabat."
        }
      ]
    }
  },
  "el-hedim-square": {
    "en": {
      "name": "El Hedim square",
      "title": "El Hedim Square Meknes: The Heart of the Old Town | AtlasTaxiTransfers",
      "description": "El Hedim Square in Meknes: the lively square between the medina and Bab Mansour, with cafés, a food market and evening life. Book a private taxi on WhatsApp.",
      "h1": "El Hedim Square, the meeting point of old Meknes",
      "intro": "El Hedim Square, also written Lahdim, is the main square of Meknes, at the meeting point between the old medina and the imperial city of Sultan Moulay Ismail. Facing the monumental gate of Bab Mansour, it is the place where locals and visitors gather, especially in the evening.",
      "sections": [
        {
          "heading": "Between the medina and the imperial city",
          "paragraphs": [
            "Meknes became an imperial capital under Moulay Ismail, the powerful Alaouite sultan of the late 17th and early 18th centuries, who built palaces, walls, gates and granaries on a gigantic scale. El Hedim Square was laid out as a vast open space in front of his imperial city, linking it to the older medina.",
            "Today it is the obvious starting point for exploring the historic city of Meknes, listed by UNESCO as a World Heritage site. On one side rises Bab Mansour, the most famous gate in Morocco, covered in tiles and carved patterns; on the other, the lanes of the medina begin."
          ]
        },
        {
          "heading": "What to see around the square",
          "paragraphs": [
            "On the edge of the square, the Dar Jamai Museum is set in a 19th-century palace with a garden, and displays Moroccan arts and crafts. Next to the square, the covered food market is a colourful stop, with pyramids of olives, preserved lemons, dates, spices and pastries; it is a great place to taste local products.",
            "From the square, the souks of the medina lead to the Bou Inania Madrasa of Meknes and the Grand Mosque, while the road through Bab Mansour takes you into the imperial city towards the Mausoleum of Moulay Ismail and Heri es-Souani."
          ]
        },
        {
          "heading": "El Hedim in the evening",
          "paragraphs": [
            "Like a smaller, calmer Jemaa el-Fna, El Hedim comes alive at the end of the day. Families stroll, children play, musicians and storytellers gather small circles of onlookers, and stalls sell snacks and sweets. The lights on Bab Mansour make it a beautiful sight after dark.",
            "The cafés and restaurants with terraces around the square are the best seats in town: order a mint tea and watch the scene, with the great gate in front of you."
          ]
        },
        {
          "heading": "Tips for visiting Meknes in a day",
          "paragraphs": [
            "Many travellers visit Meknes in a day, often from Fes, and combine it with Volubilis and Moulay Idriss Zerhoun. El Hedim is the natural base for this: start with Bab Mansour and the square, walk into the imperial city, then come back for lunch or a sunset tea on a terrace.",
            "Wear comfortable shoes, as the imperial city is spread out. Mornings are good for monuments, evenings for the square. Keep an eye on your belongings in the evening crowd."
          ]
        },
        {
          "heading": "Getting there",
          "paragraphs": [
            "Cars can drop you close to the square, at the edge of the medina. It is easiest by private taxi from your hotel in Meknes, from Fes or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is El Hedim Square in Meknes?",
          "a": "It is the main square of Meknes, between the old medina and the imperial city of Moulay Ismail, facing the famous Bab Mansour gate."
        },
        {
          "q": "When is the best time to visit El Hedim Square?",
          "a": "In the late afternoon and evening, when families, musicians and stalls fill the square and Bab Mansour is lit up."
        },
        {
          "q": "What is there to see near Place El Hedim?",
          "a": "Bab Mansour, the Dar Jamai Museum, the covered food market, the medina souks and the imperial city with the Mausoleum of Moulay Ismail and Heri es-Souani."
        },
        {
          "q": "Can you visit Meknes in one day?",
          "a": "Yes, the main sights can be seen in a day from El Hedim. Many visitors also add Volubilis and Moulay Idriss Zerhoun nearby."
        }
      ]
    },
    "fr": {
      "name": "Place El Hedim",
      "title": "Place El Hedim Meknès : le cœur de la vieille ville | AtlasTaxiTransfers",
      "description": "Place El Hedim à Meknès : la grande place animée entre la médina et Bab Mansour, avec ses cafés, son marché couvert et ses soirées. Taxi privé sur WhatsApp.",
      "h1": "La place El Hedim, le cœur battant de Meknès",
      "intro": "La place El Hedim, aussi écrite Lahdim, est la grande place de Meknès, au point de rencontre entre la vieille médina et la ville impériale du sultan Moulay Ismaïl. Face à la porte monumentale de Bab Mansour, c'est là que se retrouvent habitants et visiteurs, surtout le soir.",
      "sections": [
        {
          "heading": "Entre la médina et la ville impériale",
          "paragraphs": [
            "Meknès est devenue capitale impériale sous Moulay Ismaïl, puissant sultan alaouite de la fin du XVIIe et du début du XVIIIe siècle, qui fit construire palais, remparts, portes et greniers à une échelle gigantesque. La place El Hedim a été aménagée comme un vaste espace ouvert devant sa ville impériale, reliant celle-ci à la médina plus ancienne.",
            "C'est aujourd'hui le point de départ naturel pour découvrir la ville historique de Meknès, inscrite au patrimoine mondial de l'UNESCO. D'un côté se dresse Bab Mansour, la plus célèbre porte du Maroc, couverte de céramiques et de motifs sculptés ; de l'autre commencent les ruelles de la médina."
          ]
        },
        {
          "heading": "Que voir autour de la place El Hedim ?",
          "paragraphs": [
            "En bordure de la place, le musée Dar Jamaï occupe un palais du XIXe siècle avec jardin et présente les arts et l'artisanat marocains. Juste à côté, le marché couvert est une halte haute en couleur : pyramides d'olives, citrons confits, dattes, épices et pâtisseries, idéal pour goûter les produits locaux.",
            "Depuis la place, les souks de la médina mènent à la médersa Bou Inania de Meknès et à la Grande Mosquée, tandis que la route qui passe Bab Mansour conduit dans la ville impériale, vers le mausolée de Moulay Ismaïl et Heri es-Souani."
          ]
        },
        {
          "heading": "La place El Hedim le soir",
          "paragraphs": [
            "Comme une Jemaa el-Fna plus petite et plus calme, El Hedim s'anime en fin de journée. Les familles se promènent, les enfants jouent, musiciens et conteurs rassemblent de petits cercles de curieux, et des stands vendent en-cas et douceurs. Illuminée, Bab Mansour offre un très beau spectacle à la nuit tombée.",
            "Les cafés et restaurants à terrasse autour de la place sont les meilleures loges de la ville : commandez un thé à la menthe et profitez de la scène, face à la grande porte."
          ]
        },
        {
          "heading": "Visiter Meknès en un jour : nos conseils",
          "paragraphs": [
            "Beaucoup de voyageurs visitent Meknès en une journée, souvent depuis Fès, en l'associant à Volubilis et Moulay Idriss Zerhoun. La place El Hedim est la base idéale : commencez par Bab Mansour et la place, entrez dans la ville impériale, puis revenez déjeuner ou prendre un thé au coucher du soleil sur une terrasse.",
            "Portez de bonnes chaussures, car la ville impériale est étendue. Le matin convient aux monuments, le soir à la place. Surveillez vos affaires dans la foule du soir."
          ]
        },
        {
          "heading": "Comment y aller",
          "paragraphs": [
            "Les voitures peuvent vous déposer près de la place, en bordure de la médina. Le plus simple est d'y aller en taxi privé depuis votre hôtel à Meknès, depuis Fès ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce que la place El Hedim à Meknès ?",
          "a": "C'est la grande place de Meknès, entre la vieille médina et la ville impériale de Moulay Ismaïl, face à la célèbre porte Bab Mansour."
        },
        {
          "q": "Quand aller sur la place El Hedim ?",
          "a": "En fin d'après-midi et le soir, quand familles, musiciens et stands animent la place et que Bab Mansour s'illumine."
        },
        {
          "q": "Quoi visiter à Meknès autour de la place ?",
          "a": "Bab Mansour, le musée Dar Jamaï, le marché couvert, les souks de la médina et la ville impériale avec le mausolée de Moulay Ismaïl et Heri es-Souani."
        },
        {
          "q": "Peut-on visiter Meknès en un jour ?",
          "a": "Oui, l'essentiel se voit en une journée depuis la place El Hedim. Beaucoup de visiteurs y ajoutent Volubilis et Moulay Idriss Zerhoun, tout proches."
        }
      ]
    }
  },
  "heri-es-souani": {
    "en": {
      "name": "Heri es-Souani",
      "title": "Heri es-Souani Meknes: Royal Granaries and Stables | AtlasTaxiTransfers",
      "description": "Heri es-Souani in Meknes: Moulay Ismail's huge granaries and royal stables with rows of arches, next to the Sahrij Swani basin. Book a private taxi on WhatsApp.",
      "h1": "Heri es-Souani, the giant granaries of Moulay Ismail",
      "intro": "Heri es-Souani is the vast complex of royal granaries and stables built by Sultan Moulay Ismail in Meknes. Its cool vaulted halls and endless rows of arches show the ambition of the sultan who wanted his imperial capital to withstand any siege.",
      "sections": [
        {
          "heading": "Heri es-Souani history",
          "paragraphs": [
            "Moulay Ismail, the Alaouite sultan who made Meknes his capital at the end of the 17th century, built an imperial city on a gigantic scale, with palaces, gardens, walls and gates. To feed his court, his army and his horses, even during a long siege or a drought, he needed enormous reserves of grain and water.",
            "Heri es-Souani was the answer: a huge storehouse for grain and fodder, with wells and water channels, designed to keep supplies safe for a long time. The name is often translated as the granary or storehouse of the waterwheels, a reminder of the system that drew water up from the wells."
          ]
        },
        {
          "heading": "The royal granaries",
          "paragraphs": [
            "Inside, the visit leads through high, vaulted halls with very thick earth walls. This massive construction kept the interior cool and dry in all seasons, protecting the grain from heat and humidity. Look for the old wells inside and the openings in the walls and roofs that helped the air circulate.",
            "The scale and the silence of these rooms are impressive, and the play of light through the openings makes them very photogenic."
          ]
        },
        {
          "heading": "The royal stables",
          "paragraphs": [
            "Next to the granaries stretch the ruins of the royal stables, which once housed a vast number of horses for the sultan's cavalry. Today their roofs have gone, leaving long rows of arches standing in the open air, a striking forest of earth pillars that has served as a set for films.",
            "The ruins are fragile, and access to some parts may be restricted from time to time for safety or restoration. Follow the paths and the signs on site."
          ]
        },
        {
          "heading": "Sahrij Swani and the imperial city",
          "paragraphs": [
            "Right beside Heri es-Souani lies the Sahrij Swani, a great water basin built to supply the gardens and the imperial city. Its calm surface, lined with trees and walkways, is a pleasant place for a stroll, and locals come here to relax in the evening.",
            "Heri es-Souani is part of the imperial city of Meknes, listed by UNESCO. Combine it with Bab Mansour, El Hedim Square and the Mausoleum of Moulay Ismail. Wear comfortable shoes and bring water and a hat for the walk between the monuments. Ticket prices and opening hours change, so check on site before going."
          ]
        },
        {
          "heading": "Getting there",
          "paragraphs": [
            "Heri es-Souani lies at the southern end of the imperial city, a long walk from the medina, so many visitors come by car. It is easiest by private taxi from your hotel in Meknes, from Fes or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is Heri es-Souani?",
          "a": "It is the giant complex of granaries and stables built by Sultan Moulay Ismail in Meknes to store grain, fodder and water for his court, army and horses."
        },
        {
          "q": "Can you visit the royal stables in Meknes?",
          "a": "The ruins of the stables, with their long rows of arches, are next to the granaries. Some parts may be closed at times for safety or restoration; follow the signs on site."
        },
        {
          "q": "What is the Sahrij Swani?",
          "a": "It is the large water basin next to Heri es-Souani, built under Moulay Ismail to supply the imperial city and its gardens. It is a nice place for a walk."
        },
        {
          "q": "Do you need tickets for Heri es-Souani?",
          "a": "Yes, there is an entrance ticket. Prices and opening hours change, so check on site before your visit."
        }
      ]
    },
    "fr": {
      "name": "Heri es-Souani",
      "title": "Heri es-Souani Meknès : greniers et écuries de Moulay Ismaïl | AtlasTaxiTransfers",
      "description": "Heri es-Souani à Meknès : les immenses greniers et écuries royales de Moulay Ismaïl, leurs rangées d'arcs et le bassin Sahrij Swani. Taxi privé sur WhatsApp.",
      "h1": "Heri es-Souani, les greniers géants de Moulay Ismaïl",
      "intro": "Heri es-Souani est l'immense ensemble de greniers et d'écuries royales construit par le sultan Moulay Ismaïl à Meknès. Ses salles voûtées et fraîches et ses rangées d'arcs à perte de vue disent l'ambition d'un sultan qui voulait une capitale capable de résister à tous les sièges.",
      "sections": [
        {
          "heading": "Heri es-Souani : un peu d'histoire",
          "paragraphs": [
            "Moulay Ismaïl, sultan alaouite qui fit de Meknès sa capitale à la fin du XVIIe siècle, y bâtit une ville impériale démesurée : palais, jardins, remparts et portes. Pour nourrir sa cour, son armée et ses chevaux, même pendant un long siège ou une sécheresse, il lui fallait d'énormes réserves de grain et d'eau.",
            "Heri es-Souani fut la réponse : un gigantesque entrepôt de grain et de fourrage, doté de puits et de canalisations, conçu pour conserver les provisions longtemps. On traduit souvent son nom par le grenier ou l'entrepôt des norias, en souvenir du système qui remontait l'eau des puits."
          ]
        },
        {
          "heading": "Les greniers de Moulay Ismaïl",
          "paragraphs": [
            "À l'intérieur, la visite traverse de hautes salles voûtées aux murs de terre très épais. Cette construction massive gardait l'intérieur frais et sec en toute saison, protégeant le grain de la chaleur et de l'humidité. Repérez les anciens puits et les ouvertures dans les murs et les toits qui faisaient circuler l'air.",
            "L'échelle et le silence de ces salles impressionnent, et les jeux de lumière à travers les ouvertures les rendent très photogéniques."
          ]
        },
        {
          "heading": "Les écuries royales",
          "paragraphs": [
            "À côté des greniers s'étendent les ruines des écuries royales, qui abritaient autrefois un très grand nombre de chevaux pour la cavalerie du sultan. Les toits ont disparu, laissant de longues rangées d'arcs à ciel ouvert, une forêt de piliers de terre spectaculaire qui a servi de décor à des films.",
            "Les ruines sont fragiles, et certaines parties peuvent être fermées par moments pour des raisons de sécurité ou de restauration. Suivez les chemins et la signalétique sur place."
          ]
        },
        {
          "heading": "Le bassin Sahrij Swani et la ville impériale",
          "paragraphs": [
            "Juste à côté de Heri es-Souani s'étend le Sahrij Swani, un grand bassin construit pour alimenter les jardins et la ville impériale. Sa surface calme, bordée d'arbres et de promenades, invite à flâner, et les habitants viennent s'y détendre le soir.",
            "Heri es-Souani fait partie de la ville impériale de Meknès, inscrite au patrimoine mondial de l'UNESCO. Associez-le à Bab Mansour, à la place El Hedim et au mausolée de Moulay Ismaïl. Portez de bonnes chaussures et prévoyez eau et chapeau pour marcher entre les monuments. Les tarifs et horaires évoluent : vérifiez sur place avant d'y aller."
          ]
        },
        {
          "heading": "Comment y aller",
          "paragraphs": [
            "Heri es-Souani se trouve à l'extrémité sud de la ville impériale, assez loin à pied de la médina : beaucoup de visiteurs y viennent en voiture. Le plus simple est d'y aller en taxi privé depuis votre hôtel à Meknès, depuis Fès ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce que Heri es-Souani ?",
          "a": "C'est l'ensemble géant de greniers et d'écuries construit par le sultan Moulay Ismaïl à Meknès pour stocker grain, fourrage et eau pour sa cour, son armée et ses chevaux."
        },
        {
          "q": "Peut-on visiter les écuries royales de Meknès ?",
          "a": "Les ruines des écuries, avec leurs longues rangées d'arcs, jouxtent les greniers. Certaines parties peuvent être fermées par moments pour sécurité ou restauration ; suivez la signalétique."
        },
        {
          "q": "Qu'est-ce que le bassin Sahrij Swani ?",
          "a": "C'est le grand bassin voisin de Heri es-Souani, créé sous Moulay Ismaïl pour alimenter la ville impériale et ses jardins. Un lieu agréable pour une promenade."
        },
        {
          "q": "Faut-il un billet pour Heri es-Souani ?",
          "a": "Oui, l'entrée est payante. Les tarifs et les horaires changent : vérifiez sur place avant votre visite."
        }
      ]
    }
  },
  "moulay-idriss-zerhoun": {
    "en": {
      "name": "Moulay Idriss Zerhoun",
      "title": "Moulay Idriss Zerhoun: Holy Town near Volubilis | AtlasTaxiTransfers",
      "description": "Moulay Idriss Zerhoun near Meknes: the holy white town on two hills, its history, viewpoints and how to combine it with Volubilis. Book a private taxi on WhatsApp.",
      "h1": "Moulay Idriss Zerhoun, the holy white town on two hills",
      "intro": "Moulay Idriss Zerhoun is a holy town of white houses spread over two hills on the slopes of Mount Zerhoun, near Meknes and right next to the Roman ruins of Volubilis. It grew around the tomb of Moulay Idriss I, the founder of the first Muslim dynasty of Morocco, and remains one of the most sacred places in the country.",
      "sections": [
        {
          "heading": "Moulay Idriss Zerhoun history",
          "paragraphs": [
            "At the end of the 8th century, Idriss ibn Abdallah, a descendant of the Prophet Muhammad, fled the East and found refuge in the region of Volubilis. He was welcomed by the local Amazigh (Berber) tribes, who recognised him as their leader. Known as Moulay Idriss I, he founded the Idrisid dynasty, considered the first Islamic state of Morocco, and his son Moulay Idriss II went on to develop Fes.",
            "After his death, Moulay Idriss I was buried here, and a town grew around his tomb. It became a major place of pilgrimage, and Moroccans still come from all over the country to pray at his shrine."
          ]
        },
        {
          "heading": "The mausoleum and the holy town",
          "paragraphs": [
            "The mausoleum of Moulay Idriss, with its green-tiled roofs, stands at the heart of the town, between the two hills. It is reserved for Muslims, and non-Muslims cannot enter the shrine or its sacred area, marked by a wooden bar across the passage.",
            "The rest of the town is a delight to explore: steep lanes, stairways, small squares and white houses climbing the hillsides. Look for the rare cylindrical minaret covered in green tiles with Quranic inscriptions, an unusual sight in a country of square minarets."
          ]
        },
        {
          "heading": "Moulay Idriss viewpoint",
          "paragraphs": [
            "The best way to understand the town is from above. Climb the lanes to one of the terraces on the hills, known locally as viewpoints, for a panorama over the white houses, the green roofs of the mausoleum and the olive groves of the Zerhoun. On clear days you can see the plain all the way to Volubilis.",
            "Locals sometimes offer to show you the way to the best terraces; agree on any guiding before you set off."
          ]
        },
        {
          "heading": "Is Moulay Idriss worth visiting? Tips",
          "paragraphs": [
            "Yes: it is a peaceful, authentic town with little mass tourism, and it shows a side of Moroccan spiritual life you rarely see elsewhere. Dress modestly, with shoulders and knees covered, behave respectfully near the shrine and ask before photographing people.",
            "Wear good shoes for the steep lanes. The town is lively during the annual pilgrimage season and on religious occasions, when accommodation and streets fill up; check locally if you plan to visit at that time."
          ]
        },
        {
          "heading": "Volubilis, Meknes and getting there",
          "paragraphs": [
            "Moulay Idriss is the perfect companion to Volubilis, the great Roman site just below the town, and to Meknes. Most visitors combine the three in one day, from Meknes or from Fes. It is easiest by private taxi from your hotel in Meknes or Fes, or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Who was Moulay Idriss?",
          "a": "Moulay Idriss I was a descendant of the Prophet who arrived in Morocco at the end of the 8th century and founded the Idrisid dynasty, the first Islamic state of Morocco. He is buried in the town that bears his name."
        },
        {
          "q": "Can non-Muslims visit Moulay Idriss Zerhoun?",
          "a": "Yes, everyone can visit the town, its lanes and viewpoints. Only the mausoleum and its sacred area are reserved for Muslims."
        },
        {
          "q": "Is Moulay Idriss worth visiting?",
          "a": "Yes, for its white houses on two hills, its spiritual atmosphere, its viewpoints and its location right next to Volubilis."
        },
        {
          "q": "Can you combine Moulay Idriss and Volubilis?",
          "a": "Yes, the two are neighbours and are usually visited together, often in a day trip with Meknes."
        }
      ]
    },
    "fr": {
      "name": "Moulay Idriss Zerhoun",
      "title": "Moulay Idriss Zerhoun : histoire et visite de la ville sainte | AtlasTaxiTransfers",
      "description": "Moulay Idriss Zerhoun près de Meknès : la ville sainte blanche sur deux collines, son histoire, ses belvédères et la visite avec Volubilis. Taxi privé sur WhatsApp.",
      "h1": "Moulay Idriss Zerhoun, la ville sainte blanche sur deux collines",
      "intro": "Moulay Idriss Zerhoun est une ville sainte aux maisons blanches étagées sur deux collines, sur les pentes du mont Zerhoun, près de Meknès et juste à côté des ruines romaines de Volubilis. Elle s'est formée autour du tombeau de Moulay Idriss Ier, fondateur de la première dynastie musulmane du Maroc, et reste l'un des lieux les plus sacrés du pays.",
      "sections": [
        {
          "heading": "Moulay Idriss Zerhoun : histoire",
          "paragraphs": [
            "À la fin du VIIIe siècle, Idriss ibn Abdallah, descendant du prophète Mahomet, fuit l'Orient et trouve refuge dans la région de Volubilis. Les tribus amazighes (berbères) locales l'accueillent et le reconnaissent pour chef. Devenu Moulay Idriss Ier, il fonde la dynastie idrisside, considérée comme le premier État islamique du Maroc, et son fils Moulay Idriss II développera Fès.",
            "À sa mort, Moulay Idriss Ier est inhumé ici, et une ville naît autour de son tombeau. Elle devient un grand lieu de pèlerinage, et les Marocains viennent encore de tout le pays prier dans son sanctuaire."
          ]
        },
        {
          "heading": "Le mausolée et la ville sainte",
          "paragraphs": [
            "Le mausolée de Moulay Idriss, coiffé de toits de tuiles vertes, occupe le cœur de la ville, entre les deux collines. Il est réservé aux musulmans : les non-musulmans ne peuvent entrer ni dans le sanctuaire ni dans son périmètre sacré, signalé par une barre de bois en travers du passage.",
            "Le reste de la ville se découvre avec bonheur : ruelles pentues, escaliers, petites places et maisons blanches à flanc de colline. Repérez le rare minaret cylindrique recouvert de céramiques vertes portant des inscriptions coraniques, une curiosité dans un pays de minarets carrés."
          ]
        },
        {
          "heading": "Les belvédères de Moulay Idriss",
          "paragraphs": [
            "Pour comprendre la ville, il faut la voir d'en haut. Montez par les ruelles jusqu'à l'une des terrasses des collines, que l'on appelle ici belvédères, pour un panorama sur les maisons blanches, les toits verts du mausolée et les oliveraies du Zerhoun. Par temps clair, on voit la plaine jusqu'à Volubilis.",
            "Des habitants proposent parfois de vous guider vers les plus belles terrasses ; mettez-vous d'accord sur le service avant de partir."
          ]
        },
        {
          "heading": "Visiter Moulay Idriss Zerhoun : nos conseils",
          "paragraphs": [
            "La ville vaut vraiment le détour : paisible, authentique, peu touchée par le tourisme de masse, elle dévoile une facette de la vie spirituelle marocaine rarement visible ailleurs. Portez une tenue correcte, épaules et genoux couverts, restez respectueux près du sanctuaire et demandez avant de photographier les habitants.",
            "Prévoyez de bonnes chaussures pour les ruelles raides. La ville s'anime pendant la saison du pèlerinage annuel et lors des fêtes religieuses, quand l'hébergement et les rues se remplissent : renseignez-vous sur place si vous visitez à cette période."
          ]
        },
        {
          "heading": "Volubilis, Meknès et comment y aller",
          "paragraphs": [
            "Moulay Idriss est le complément idéal de Volubilis, le grand site romain juste en contrebas, et de Meknès. La plupart des visiteurs réunissent les trois en une journée, depuis Meknès ou Fès. Le plus simple est d'y aller en taxi privé depuis votre hôtel à Meknès ou à Fès, ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qui était Moulay Idriss Ier ?",
          "a": "Descendant du Prophète arrivé au Maroc à la fin du VIIIe siècle, il a fondé la dynastie idrisside, premier État islamique du Maroc. Il repose dans la ville qui porte son nom."
        },
        {
          "q": "Les non-musulmans peuvent-ils visiter Moulay Idriss Zerhoun ?",
          "a": "Oui, tout le monde peut visiter la ville, ses ruelles et ses belvédères. Seuls le mausolée et son périmètre sacré sont réservés aux musulmans."
        },
        {
          "q": "Peut-on visiter Moulay Idriss et Volubilis le même jour ?",
          "a": "Oui, les deux sites sont voisins et se visitent généralement ensemble, souvent lors d'une journée qui inclut aussi Meknès."
        },
        {
          "q": "Pourquoi visiter Moulay Idriss Zerhoun ?",
          "a": "Pour ses maisons blanches sur deux collines, son atmosphère spirituelle, ses belvédères et sa situation juste à côté de Volubilis."
        }
      ]
    }
  },
  "casablanca-art-deco": {
    "en": {
      "name": "Casablanca Art Deco city centre",
      "title": "Casablanca Art Deco: Downtown Buildings and Walk | AtlasTaxiTransfers",
      "description": "Casablanca Art Deco downtown: carved facades on Boulevard Mohammed V, the Central Market and tips for a self-guided walk. Book a private taxi on WhatsApp.",
      "h1": "Casablanca Art Deco: a walk through the city centre",
      "intro": "Casablanca Art Deco is the city's best-kept secret: a whole downtown of carved facades, curved balconies and old cinemas around Boulevard Mohammed V and the Central Market. Most visitors drive straight past it on the way to the Hassan II Mosque, yet a slow walk with your eyes raised shows a side of Morocco that few people expect.",
      "sections": [
        {
          "heading": "A modern city born in the 20th century",
          "paragraphs": [
            "When the French protectorate began in 1912, Casablanca was still a modest port. Within a few decades it grew into the economic capital of Morocco, and architects came from France and elsewhere to build offices, apartment blocks, hotels, banks and cinemas for a fast-growing population. Many worked in the Art Deco style of their time, with geometric lines, stepped corners and sculpted friezes.",
            "Others blended these lines with Moroccan craft: zellige tiles, carved plaster, green tiled roofs and wooden screens. This mix, often called Neo-Moorish or Mauresque, gives Casablanca architecture a look of its own, halfway between Paris and Fès."
          ]
        },
        {
          "heading": "Art Deco buildings to look for downtown",
          "paragraphs": [
            "Boulevard Mohammed V, the old main avenue of the European town, is the backbone of the Art Deco district of Casablanca. Arcades shelter shop windows at street level, while the upper floors show ironwork balconies, rounded corners, flagpoles and stylised flowers in stone. Wander into the side streets as well: some of the finest apartment buildings hide there, their names still written above the doors.",
            "Further on, Place Mohammed V gathers grand administrative buildings in the Neo-Moorish style, around a wide square with fountains and pigeons. The white former Sacré-Cœur cathedral, now used for cultural events, stands a little further, near the Arab League Park."
          ]
        },
        {
          "heading": "The Central Market of Casablanca",
          "paragraphs": [
            "Halfway along Boulevard Mohammed V, the Central Market is the lively heart of downtown. Behind its arched gateway, stalls are piled with fish and shellfish fresh from the Atlantic, oysters, olives, fruit, spices and cut flowers. Small eateries around the market cook seafood simply, and it is a good place to watch daily life in Casablanca before or after your architecture walk."
          ]
        },
        {
          "heading": "Tips for a Casablanca Art Deco walking tour",
          "paragraphs": [
            "You can easily walk the district on your own with a map: start at the Central Market, follow Boulevard Mohammed V, then loop through the side streets towards Place Mohammed V. Look up, because the best details are on the upper floors. Morning light is softer for photos, and the streets are calmer early in the day.",
            "Most buildings are private homes, offices or shops, so admire them from the street. Some have been carefully restored while others are waiting for repairs. As for the dress code, Casablanca is the most modern city in Morocco: casual, respectful clothing is perfectly fine, and comfortable shoes are a must."
          ]
        },
        {
          "heading": "Combine it with other Casablanca sights",
          "paragraphs": [
            "The old medina and the port are close to the Art Deco centre, and the Hassan II Mosque sits on the ocean a little further along the coast. The Habous quarter, the 'new medina' with its arcades and pastry shops, makes a good stop on the same day. The easiest way to link them is by private taxi from Casablanca or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is the Art Deco district in Casablanca?",
          "a": "It is the downtown area around Boulevard Mohammed V, the Central Market and Place Mohammed V, built mainly during the first half of the 20th century."
        },
        {
          "q": "Can I do a Casablanca Art Deco walking tour on my own?",
          "a": "Yes. The district is compact and flat, and a self-guided walk with a map works well. Remember that most buildings are private and are best admired from the street."
        },
        {
          "q": "What is the Central Market in Casablanca known for?",
          "a": "For its fresh fish, shellfish and oysters, along with fruit, olives and flowers, and for the small eateries around it that cook seafood."
        },
        {
          "q": "Is there a dress code in Casablanca?",
          "a": "Not a strict one. Casablanca is relaxed and modern; light, respectful clothing is fine for walking around the city centre."
        }
      ]
    },
    "fr": {
      "name": "Le centre-ville Art déco de Casablanca",
      "title": "Casablanca Art déco : immeubles et balade en centre-ville | AtlasTaxiTransfers",
      "description": "Casablanca Art déco : façades sculptées du boulevard Mohammed V, Marché central et conseils pour une balade à pied. Réservez votre taxi privé par WhatsApp.",
      "h1": "Casablanca Art déco : balade dans le centre-ville",
      "intro": "Le Casablanca Art déco est un trésor que beaucoup de visiteurs ignorent : tout un centre-ville de façades sculptées, de balcons arrondis et d'anciens cinémas, autour du boulevard Mohammed V et du Marché central. Il suffit de lever les yeux pour découvrir une ville très différente de l'image habituelle du Maroc.",
      "sections": [
        {
          "heading": "Une ville moderne née au XXe siècle",
          "paragraphs": [
            "Au début du protectorat français, en 1912, Casablanca n'est encore qu'un port modeste. En quelques décennies, elle devient la capitale économique du pays, et des architectes venus de France et d'ailleurs y construisent bureaux, immeubles de rapport, hôtels, banques et salles de cinéma. Beaucoup adoptent le style Art déco de l'époque : lignes géométriques, angles à redans, frises sculptées.",
            "D'autres mêlent ces lignes à l'artisanat marocain : zellige, plâtre ciselé, toits de tuiles vertes, moucharabiehs en bois. Ce mélange, qu'on appelle souvent style néo-mauresque, donne à l'architecture Art déco de Casablanca une identité unique, quelque part entre Paris et Fès."
          ]
        },
        {
          "heading": "Les immeubles Art déco à ne pas manquer",
          "paragraphs": [
            "Le boulevard Mohammed V, ancienne grande artère de la ville européenne, forme la colonne vertébrale du quartier Art déco de Casablanca. Au rez-de-chaussée, des arcades abritent les vitrines ; aux étages, ferronneries, angles arrondis, mâts de drapeau et fleurs stylisées dans la pierre. Aventurez-vous aussi dans les rues voisines : certains des plus beaux immeubles s'y cachent, leur nom encore gravé au-dessus de la porte.",
            "Plus loin, la place Mohammed V réunit de grands bâtiments administratifs de style néo-mauresque autour d'une vaste esplanade avec fontaines et pigeons. L'ancienne cathédrale du Sacré-Cœur, toute blanche et aujourd'hui lieu d'événements culturels, se dresse un peu plus loin, près du parc de la Ligue arabe."
          ]
        },
        {
          "heading": "Le Marché central de Casablanca",
          "paragraphs": [
            "À mi-chemin du boulevard Mohammed V, le Marché central est le cœur vivant du centre-ville. Derrière son portail en arc, les étals débordent de poisson et de fruits de mer de l'Atlantique, d'huîtres, d'olives, de fruits, d'épices et de fleurs coupées. Autour, de petits restaurants préparent le poisson simplement. Le marché fait partie de l'histoire du centre moderne et reste un excellent endroit pour observer la vie casablancaise."
          ]
        },
        {
          "heading": "Conseils pour une visite Art déco à pied",
          "paragraphs": [
            "Le quartier se découvre facilement seul, plan en main : partez du Marché central, suivez le boulevard Mohammed V, puis faites une boucle par les rues voisines jusqu'à la place Mohammed V. Levez la tête : les plus beaux détails sont aux étages. La lumière du matin est plus douce pour les photos et les rues sont plus calmes.",
            "La plupart des immeubles sont des logements, des bureaux ou des commerces privés : on les admire depuis la rue. Certains ont été restaurés avec soin, d'autres attendent encore des travaux. Côté tenue, Casablanca est la ville la plus moderne du pays : des vêtements simples et corrects suffisent, avec de bonnes chaussures de marche."
          ]
        },
        {
          "heading": "À combiner avec les autres visites de Casablanca",
          "paragraphs": [
            "L'ancienne médina et le port sont tout proches du centre Art déco, et la mosquée Hassan II se dresse au bord de l'océan un peu plus loin. Le quartier des Habous, la « nouvelle médina » aux arcades et pâtisseries traditionnelles, complète bien la journée. Le plus simple pour relier ces lieux est un taxi privé depuis Casablanca ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouve le quartier Art déco de Casablanca ?",
          "a": "C'est le centre-ville autour du boulevard Mohammed V, du Marché central et de la place Mohammed V, construit surtout pendant la première moitié du XXe siècle."
        },
        {
          "q": "Peut-on faire une visite Art déco de Casablanca sans guide ?",
          "a": "Oui. Le quartier est compact et plat, une balade libre avec un plan fonctionne très bien. Les immeubles étant privés, on les admire depuis la rue."
        },
        {
          "q": "Que trouve-t-on au Marché central de Casablanca ?",
          "a": "Surtout du poisson, des fruits de mer et des huîtres, mais aussi des fruits, des olives et des fleurs, avec de petits restaurants de poisson tout autour."
        },
        {
          "q": "Quelle est la différence entre Art déco et Art nouveau à Casablanca ?",
          "a": "L'Art nouveau, aux courbes végétales, apparaît dans les premiers immeubles ; l'Art déco, plus géométrique, domine ensuite. Les deux se côtoient dans le centre-ville, souvent mêlés à des décors marocains."
        }
      ]
    }
  },
  "habous-quarter": {
    "en": {
      "name": "Habous quarter",
      "title": "Habous Quarter Casablanca: the New Medina Guide | AtlasTaxiTransfers",
      "description": "Habous quarter in Casablanca: the 'new medina' of arcades, olive stalls, bookshops and Moroccan pastry shops, with visit tips. Book a private taxi on WhatsApp.",
      "h1": "Habous quarter, Casablanca's new medina",
      "intro": "The Habous quarter of Casablanca is a calm, elegant neighbourhood of white arcades, small squares and shady lanes, often called the 'new medina'. It feels like a traditional Moroccan old town, yet it was built in the 20th century, and it is one of the most pleasant places in the city to shop, sip mint tea and taste Moroccan pastries.",
      "sections": [
        {
          "heading": "Habous Casablanca history: a medina built from scratch",
          "paragraphs": [
            "In the early years of the French protectorate, Casablanca was growing so fast that its small old medina could no longer house the many Moroccans arriving from the countryside. Planners decided to build a new Moroccan quarter inland, designed in the spirit of a traditional medina but with modern streets, water and drainage.",
            "The result was the Habous quarter, named after the religious foundation (habous) that owned part of the land. Its architecture mixes arcades, carved wooden doors, green tiles and whitewashed walls in a neat, orderly layout. Next to it stand a royal palace and the old courthouse of the pasha, the Mahkama, a fine example of Moroccan craftsmanship."
          ]
        },
        {
          "heading": "What to see in the Habous quarter",
          "paragraphs": [
            "Wander under the arcades around the main squares, where shops sell leather slippers, brass lanterns, carpets, ceramics and traditional clothing. The olive market is a highlight: stalls piled with green, black and violet olives, preserved lemons and harissa. Further on, bookshops line the lanes, many of them specialised in Arabic books and religious texts.",
            "Look out for the mosques of the quarter, with their simple minarets and green tiled roofs, and for the Mahkama du Pacha, whose courtyards and carved ceilings can sometimes be seen during visits; ask locally, as access changes."
          ]
        },
        {
          "heading": "Pastry shops and cafés",
          "paragraphs": [
            "The Habous quarter is famous for its traditional pastry shops. Gazelle horns, chebakia with honey and sesame, ghriba and almond briouats are piled high in the windows, and many Casablanca families come here to buy sweets for celebrations. Sit at a café terrace in one of the small squares for a mint tea: it is the perfect pause during a city tour."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "The quarter is relaxed and safe, and sellers are less insistent than in the big tourist medinas. Bargaining is normal in craft shops, less so in pastry shops and bookshops where prices are set. Mornings are calm; late afternoon is lively when locals come shopping. Shop opening hours vary, so it is best to check on site. Dress casually but respectfully, as you are close to mosques and a royal palace."
          ]
        },
        {
          "heading": "Old medina and Habous quarter in one day",
          "paragraphs": [
            "Many visitors pair the Habous quarter with the old medina by the port, the Art Deco city centre and the Hassan II Mosque. They are spread across the city, so the easiest way to link them is by private taxi from Casablanca or the airport, with time to stroll at each stop."
          ]
        }
      ],
      "faq": [
        {
          "q": "Why is the Habous quarter called the new medina?",
          "a": "Because it was built in the 20th century in the style of a traditional medina, to house Moroccans when the old medina of Casablanca became too small."
        },
        {
          "q": "What can you buy in the Habous market?",
          "a": "Olives and preserved lemons, Moroccan pastries, leather slippers, lanterns, ceramics, carpets, traditional clothing and books."
        },
        {
          "q": "What are the Habous Casablanca opening hours?",
          "a": "The quarter is a public neighbourhood you can walk through freely. Each shop keeps its own hours, which change, so check on site."
        }
      ]
    },
    "fr": {
      "name": "Quartier des Habous",
      "title": "Quartier Habous Casablanca : visite de la nouvelle médina | AtlasTaxiTransfers",
      "description": "Quartier Habous à Casablanca : nouvelle médina aux arcades blanches, marché aux olives, librairies et pâtisseries marocaines. Réservez un taxi par WhatsApp.",
      "h1": "Le quartier Habous, la nouvelle médina de Casablanca",
      "intro": "Le quartier Habous de Casablanca est un quartier paisible et élégant, fait d'arcades blanches, de petites places et de ruelles ombragées, qu'on surnomme la « nouvelle médina ». Il a l'allure d'une vieille ville marocaine, mais il date du XXe siècle, et c'est l'un des endroits les plus agréables de la ville pour flâner, boire un thé et goûter des pâtisseries.",
      "sections": [
        {
          "heading": "Histoire du quartier Habous de Casablanca",
          "paragraphs": [
            "Dans les premières années du protectorat français, Casablanca grandit si vite que sa petite médina ne suffit plus à loger les Marocains venus des campagnes. On décide alors de bâtir un nouveau quartier marocain, à l'intérieur des terres, dans l'esprit d'une médina traditionnelle mais avec des rues tracées, l'eau courante et l'assainissement.",
            "Ainsi naît le quartier des Habous, du nom de la fondation religieuse (les habous) propriétaire d'une partie des terrains. On y retrouve arcades, portes en bois sculpté, tuiles vertes et murs blanchis à la chaux, dans un plan ordonné. Tout près se trouvent un palais royal et l'ancien tribunal du pacha, la Mahkama, bel exemple d'artisanat marocain."
          ]
        },
        {
          "heading": "Que voir dans le quartier Habous ?",
          "paragraphs": [
            "Flânez sous les arcades autour des places, où les boutiques vendent babouches, lanternes en cuivre, tapis, céramiques et vêtements traditionnels. Le souk aux olives est un incontournable : montagnes d'olives vertes, noires et violettes, citrons confits et harissa. Plus loin, les librairies se succèdent, souvent spécialisées dans les livres en arabe et les ouvrages religieux.",
            "Remarquez aussi les mosquées du quartier, aux minarets sobres et toits de tuiles vertes, et la Mahkama du Pacha, dont les patios et plafonds sculptés se visitent parfois : renseignez-vous sur place, car l'accès varie."
          ]
        },
        {
          "heading": "Pâtisseries et cafés des Habous",
          "paragraphs": [
            "Le quartier Habous est réputé pour ses pâtisseries traditionnelles. Cornes de gazelle, chebakia au miel et au sésame, ghriba et briouates aux amandes s'empilent dans les vitrines, et de nombreuses familles casablancaises viennent y acheter les douceurs des fêtes. Installez-vous ensuite à la terrasse d'un café, sur l'une des petites places, pour un thé à la menthe."
          ]
        },
        {
          "heading": "Conseils pour visiter le quartier Habous",
          "paragraphs": [
            "Le quartier est tranquille et sûr, et les commerçants sont moins insistants que dans les grandes médinas touristiques. On marchande dans les boutiques d'artisanat, beaucoup moins dans les pâtisseries et les librairies. Le matin est calme ; la fin d'après-midi plus animée, quand les habitants viennent faire leurs courses. Les horaires des boutiques varient : mieux vaut vérifier sur place. Gardez une tenue correcte, les mosquées et le palais royal sont tout proches."
          ]
        },
        {
          "heading": "Ancienne médina et Habous dans la même journée",
          "paragraphs": [
            "Beaucoup de visiteurs associent le quartier Habous à l'ancienne médina près du port, au centre-ville Art déco et à la mosquée Hassan II. Ces lieux sont dispersés dans la ville : le plus simple est de les relier en taxi privé depuis Casablanca ou l'aéroport, en prenant le temps de flâner à chaque étape."
          ]
        }
      ],
      "faq": [
        {
          "q": "Pourquoi appelle-t-on le quartier Habous la nouvelle médina ?",
          "a": "Parce qu'il a été construit au XXe siècle sur le modèle d'une médina traditionnelle, quand l'ancienne médina de Casablanca est devenue trop petite."
        },
        {
          "q": "Que faut-il acheter au souk des Habous ?",
          "a": "Des olives et citrons confits, des pâtisseries marocaines, des babouches, des lanternes, de la céramique, des tapis, des vêtements traditionnels et des livres."
        },
        {
          "q": "Quels sont les horaires du quartier Habous à Casablanca ?",
          "a": "C'est un quartier public, on s'y promène librement. Chaque boutique a ses propres horaires, qui changent : vérifiez sur place."
        }
      ]
    }
  },
  "casablanca-old-medina": {
    "en": {
      "name": "Old medina of Casablanca",
      "title": "Old Medina Casablanca: History, Souk and Walk | AtlasTaxiTransfers",
      "description": "Old medina of Casablanca: walls by the port, the Skala bastion, local souks and history behind the city's old name. Book a private taxi on WhatsApp.",
      "h1": "The old medina of Casablanca, by the port",
      "intro": "The old medina of Casablanca is the small walled town where the city began, squeezed between the port and the modern centre. It is far smaller and quieter than the medinas of Fès or Marrakech, but a short walk through its lanes, souks and seaside bastion shows the human side of Morocco's largest city.",
      "sections": [
        {
          "heading": "Old medina Casablanca history and the city's old name",
          "paragraphs": [
            "Long before the skyscrapers, a town called Anfa stood on this coast. It was destroyed by the Portuguese in the 15th century, and the site lay mostly in ruins until the 18th century, when Sultan Sidi Mohammed ben Abdallah rebuilt walls, a mosque and a fort here. The town took the name Dar el Beida, the 'white house' in Arabic, which Spanish and Portuguese traders called Casa Blanca.",
            "For about a century the medina was the whole of Casablanca. Then the 20th century brought the new port and the modern city around it, and the old town became a working-class neighbourhood of narrow lanes, small houses and local markets."
          ]
        },
        {
          "heading": "Things to do in the old medina",
          "paragraphs": [
            "Enter through one of the gates near the clock tower and simply wander. The souk streets sell everything people need day to day: clothes, shoes, kitchenware, spices, fruit and phone accessories, with a few craft and souvenir shops in between. It is a real neighbourhood, not a museum, which is exactly its charm.",
            "On the sea side, the Skala is an old bastion lined with bronze cannons, looking over the ocean and the port. Small mosques, old consulate buildings and fountains hide in the lanes. At the edge of the medina, a famous café-restaurant recreates the atmosphere of the film Casablanca, a favourite photo stop for movie fans."
          ]
        },
        {
          "heading": "Casablanca medina souk and food",
          "paragraphs": [
            "The medina is a good place to try simple Moroccan street food: grilled sardines, harira soup, msemen pancakes and mint tea at a corner café. Fish stalls and small restaurants near the port serve the catch of the day. Eat where locals queue, and enjoy the lively, unpolished atmosphere."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "The lanes are compact, so a visit is short and easy. Go in daylight, keep an eye on your bag in busy streets, as in any big city, and dress casually but respectfully. The medina is a living neighbourhood without opening hours, though shops open and close at their own pace. Some people ask whether the Casablanca medina is dangerous: it is generally calm in the day, and after dark it is better to stay on the main streets."
          ]
        },
        {
          "heading": "What to see in Casablanca in one day",
          "paragraphs": [
            "The old medina sits right next to the Hassan II Mosque, the Art Deco centre and the Central Market, so it fits easily into a one-day tour. Add the Habous quarter for pastries and the Corniche of Ain Diab for the sunset. The easiest way to get to the old medina of Casablanca is by private taxi from your hotel in Casablanca or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What was the old name of Casablanca?",
          "a": "The town was first called Anfa. After it was rebuilt in the 18th century it took the Arabic name Dar el Beida, the 'white house', which became Casa Blanca in Spanish."
        },
        {
          "q": "Is the old medina of Casablanca worth visiting?",
          "a": "Yes, for a short walk. It is smaller and less touristy than other Moroccan medinas, and shows the everyday life of the city next to its main sights."
        },
        {
          "q": "Is the Casablanca medina dangerous?",
          "a": "It is generally calm during the day. As in any big city, watch your belongings in crowds and keep to the main streets after dark."
        },
        {
          "q": "How do I get to the old medina of Casablanca?",
          "a": "It is next to the port and the city centre. The simplest way is a private taxi from your hotel or from Casablanca airport."
        }
      ]
    },
    "fr": {
      "name": "L'ancienne médina de Casablanca",
      "title": "Ancienne médina de Casablanca : histoire, souk et balade | AtlasTaxiTransfers",
      "description": "Ancienne médina de Casablanca : remparts près du port, bastion de la Sqala, souks populaires et histoire de Dar el Beida. Réservez un taxi privé par WhatsApp.",
      "h1": "L'ancienne médina de Casablanca, entre port et centre-ville",
      "intro": "L'ancienne médina de Casablanca est la petite ville fortifiée où tout a commencé, coincée entre le port et le centre moderne. Bien plus modeste que les médinas de Fès ou de Marrakech, elle mérite pourtant une balade : ses ruelles, ses souks et son bastion face à l'océan racontent le visage populaire de la plus grande ville du Maroc.",
      "sections": [
        {
          "heading": "Histoire de l'ancienne médina de Casablanca",
          "paragraphs": [
            "Bien avant les tours de verre, une cité nommée Anfa occupait cette côte. Détruite par les Portugais au XVe siècle, elle reste presque en ruine jusqu'au XVIIIe siècle, quand le sultan Sidi Mohammed ben Abdallah y fait bâtir remparts, mosquée et fortin. La ville prend alors le nom de Dar el Beida, « la maison blanche » en arabe, que les marchands espagnols et portugais traduisent par Casa Blanca.",
            "Pendant environ un siècle, la médina est toute la ville. Puis le XXe siècle apporte le nouveau port et la cité moderne tout autour, et la vieille ville devient un quartier populaire de ruelles étroites, de petites maisons et de marchés."
          ]
        },
        {
          "heading": "Visiter l'ancienne médina : que voir ?",
          "paragraphs": [
            "Entrez par l'une des portes proches de la tour de l'horloge et laissez-vous porter. Les rues commerçantes vendent tout ce dont on a besoin au quotidien : vêtements, chaussures, vaisselle, épices, fruits, accessoires de téléphone, avec quelques boutiques d'artisanat et de souvenirs. C'est un vrai quartier de vie, pas un musée, et c'est tout son charme.",
            "Côté mer, la Sqala est un ancien bastion garni de canons de bronze, tourné vers l'océan et le port. Petites mosquées, anciens consulats et fontaines se cachent dans les ruelles. En bordure de médina, un célèbre café-restaurant recrée l'ambiance du film Casablanca, une photo appréciée des cinéphiles."
          ]
        },
        {
          "heading": "Le souk de la médina et ses saveurs",
          "paragraphs": [
            "La médina est idéale pour goûter la cuisine de rue marocaine : sardines grillées, harira, msemen et thé à la menthe dans un café de quartier. Près du port, étals de poisson et petits restaurants servent la pêche du jour. Choisissez les adresses où les habitants font la queue et profitez de l'ambiance animée."
          ]
        },
        {
          "heading": "Conseils pratiques",
          "paragraphs": [
            "Les ruelles sont peu étendues : la visite est courte et facile. Venez de jour, surveillez votre sac dans la foule comme dans toute grande ville et gardez une tenue simple et correcte. La médina est un quartier ouvert, sans horaire de visite, mais les boutiques ouvrent et ferment à leur rythme. Le soir, mieux vaut rester dans les rues principales."
          ]
        },
        {
          "heading": "Que voir à Casablanca en une journée ?",
          "paragraphs": [
            "L'ancienne médina est voisine de la mosquée Hassan II, du centre Art déco et du Marché central : elle s'intègre facilement à une journée de visite. Ajoutez le quartier des Habous pour les pâtisseries et la corniche d'Aïn Diab pour le coucher du soleil. Pour l'itinéraire, le plus simple est un taxi privé depuis votre hôtel à Casablanca ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quel était l'ancien nom de Casablanca ?",
          "a": "La ville s'appelait d'abord Anfa. Reconstruite au XVIIIe siècle, elle prend le nom arabe de Dar el Beida, « la maison blanche », devenu Casa Blanca en espagnol."
        },
        {
          "q": "L'ancienne médina de Casablanca vaut-elle la visite ?",
          "a": "Oui, pour une balade. Plus petite et moins touristique que d'autres médinas, elle montre la vie quotidienne de la ville, à deux pas des grands sites."
        },
        {
          "q": "Quel itinéraire pour aller à l'ancienne médina de Casablanca ?",
          "a": "Elle se trouve entre le port et le centre-ville. Le plus simple est un taxi privé depuis votre hôtel ou depuis l'aéroport de Casablanca."
        }
      ]
    }
  },
  "tangier-kasbah": {
    "en": {
      "name": "Tangier Kasbah and its museum",
      "title": "Tangier Kasbah: Sultan's Palace, Museum and Views | AtlasTaxiTransfers",
      "description": "Tangier Kasbah: the old sultan's palace, now the Kasbah Museum, white lanes and views over the Strait of Gibraltar. Book a private taxi on WhatsApp.",
      "h1": "The Tangier Kasbah and its museum, above the strait",
      "intro": "The Tangier Kasbah crowns the top of the medina, a fortified quarter of white walls and quiet lanes looking out over the Strait of Gibraltar. At its heart stands the old sultan's palace, Dar el Makhzen, now the Kasbah Museum of Mediterranean Cultures, and around it are some of the best viewpoints in the city.",
      "sections": [
        {
          "heading": "Tangier Kasbah history",
          "paragraphs": [
            "Tangier has watched over the meeting point of the Mediterranean and the Atlantic since Antiquity, and the hilltop where the kasbah stands has long been its stronghold. After the English left the city in the late 17th century, Moroccan rulers rebuilt the fortress and the palace of the governors and sultans, Dar el Makhzen, with its courtyards, fountains, carved wood and painted ceilings.",
            "Over the centuries the kasbah became a residential quarter too. Its whitewashed houses, small mosques and gates later charmed painters, writers and travellers who made Tangier famous in the 20th century."
          ]
        },
        {
          "heading": "The Kasbah Museum of Mediterranean Cultures",
          "paragraphs": [
            "The old palace now houses the Kasbah Museum, which tells the long story of Tangier and northern Morocco through its rooms around the courtyards. Displays cover archaeology from prehistory and Antiquity, including Roman objects found in the region, along with Moroccan crafts, manuscripts and everyday objects. The building is a treasure in itself, with zellige, carved plaster and cedar wood.",
            "Behind the palace, the Sultan's Garden is a peaceful Andalusian-style garden of orange trees, flowers and shade. Ticket prices and opening hours of the Kasbah Museum change from time to time, so check them on site or with the official museum information before you go."
          ]
        },
        {
          "heading": "What to see around the kasbah",
          "paragraphs": [
            "The square in front of the palace, the Place de la Kasbah, opens onto the old gate of Bab el Kasbah and a terrace with a sweeping view of the strait. On clear days you can see the coast of Spain across the water. Take time to wander the white lanes around, where doors are painted blue or green and cats doze in the sun.",
            "Small cafés and rooftop restaurants around the kasbah serve mint tea and Moroccan dishes with a view, a pleasant way to rest after the climb."
          ]
        },
        {
          "heading": "Tips for visiting the Tangier Kasbah",
          "paragraphs": [
            "The kasbah sits at the top of the medina, and the lanes climb steeply, so wear comfortable shoes. Many visitors walk up through the medina and come back down another way. Mornings are quiet and the light is clear over the strait; late afternoon brings warm colours to the white walls. Unofficial guides may offer their help: a polite 'no, thank you' is enough if you prefer to explore on your own."
          ]
        },
        {
          "heading": "Tangier Kasbah and medina in one visit",
          "paragraphs": [
            "The kasbah is easily combined with the Grand Socco, the lanes of the medina and Café Hafa, on the cliffs a little further west. Cap Spartel and the Caves of Hercules make a good half-day outside the city. The easiest way to reach the kasbah, or to link these places, is by private taxi from Tangier or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is the kasbah in Tangier?",
          "a": "It is the fortified upper quarter of the medina, built around the old sultan's palace, Dar el Makhzen, which is now the Kasbah Museum."
        },
        {
          "q": "What is in the Kasbah Museum in Tangier?",
          "a": "Collections on the history of Tangier and northern Morocco, from prehistory and Roman times to Moroccan crafts, set in the rooms and courtyards of the old palace, with an Andalusian garden behind."
        },
        {
          "q": "What are the Kasbah Museum opening hours and ticket prices?",
          "a": "They change from time to time. Please check them on site or with the official museum information before your visit."
        },
        {
          "q": "Is Tangier worth visiting?",
          "a": "Yes. Its kasbah, medina, cliffs and views over two seas, along with its rich artistic history, make it one of the most characterful cities in Morocco."
        }
      ]
    },
    "fr": {
      "name": "La kasbah de Tanger et son musée",
      "title": "Kasbah de Tanger : palais du sultan, musée et vues | AtlasTaxiTransfers",
      "description": "Kasbah de Tanger : l'ancien palais du sultan devenu musée de la Kasbah, ruelles blanches et vue sur le détroit de Gibraltar. Réservez votre taxi par WhatsApp.",
      "h1": "La kasbah de Tanger et son musée, face au détroit",
      "intro": "La kasbah de Tanger couronne le haut de la médina : un quartier fortifié de murs blancs et de ruelles paisibles, tourné vers le détroit de Gibraltar. En son cœur, l'ancien palais du sultan, Dar el Makhzen, abrite aujourd'hui le musée de la Kasbah des cultures méditerranéennes, entouré de quelques-uns des plus beaux points de vue de la ville.",
      "sections": [
        {
          "heading": "Histoire de la kasbah de Tanger",
          "paragraphs": [
            "Depuis l'Antiquité, Tanger veille sur la rencontre de la Méditerranée et de l'Atlantique, et la colline de la kasbah en a toujours été la forteresse. Après le départ des Anglais à la fin du XVIIe siècle, les souverains marocains font rebâtir la citadelle et le palais des gouverneurs et des sultans, Dar el Makhzen, avec ses patios, ses fontaines, ses boiseries sculptées et ses plafonds peints.",
            "Au fil des siècles, la kasbah devient aussi un quartier d'habitation. Ses maisons blanchies à la chaux, ses petites mosquées et ses portes ont ensuite séduit peintres, écrivains et voyageurs, qui ont fait la légende de Tanger au XXe siècle."
          ]
        },
        {
          "heading": "Le musée de la Kasbah des cultures méditerranéennes",
          "paragraphs": [
            "L'ancien palais accueille le musée de la Kasbah, qui raconte la longue histoire de Tanger et du nord du Maroc de salle en salle, autour des patios. On y découvre l'archéologie de la préhistoire et de l'Antiquité, dont des objets romains trouvés dans la région, mais aussi l'artisanat marocain, des manuscrits et des objets du quotidien. Le bâtiment lui-même, avec ses zelliges, ses plâtres ciselés et son bois de cèdre, vaut la visite.",
            "Derrière le palais, le jardin du Sultan est un havre de paix à l'andalouse, planté d'orangers et de fleurs. Le prix d'entrée et les horaires du musée de la Kasbah évoluent : vérifiez-les sur place ou auprès des sources officielles avant de venir."
          ]
        },
        {
          "heading": "Que voir autour de la kasbah ?",
          "paragraphs": [
            "Devant le palais, la place de la Kasbah s'ouvre sur la porte de Bab el Kasbah et sur une terrasse avec une vue magnifique sur le détroit. Par temps clair, on distingue la côte espagnole de l'autre côté de l'eau. Prenez le temps de flâner dans les ruelles blanches alentour, aux portes peintes en bleu ou en vert, où les chats somnolent au soleil.",
            "Autour de la kasbah, petits cafés et restaurants en terrasse servent thé à la menthe et cuisine marocaine avec vue : parfait pour souffler après la montée."
          ]
        },
        {
          "heading": "Conseils pour visiter la kasbah de Tanger",
          "paragraphs": [
            "La kasbah domine la médina et les ruelles montent fort : prévoyez de bonnes chaussures. Beaucoup de visiteurs montent à pied par la médina et redescendent par un autre chemin. Le matin est calme et la lumière limpide sur le détroit ; en fin d'après-midi, les murs blancs prennent des tons chauds. Des guides non officiels proposent parfois leurs services : un « non merci » poli suffit si vous préférez explorer seul."
          ]
        },
        {
          "heading": "Kasbah et médina de Tanger dans la même visite",
          "paragraphs": [
            "La kasbah se combine facilement avec le Grand Socco, les ruelles de la médina et le café Hafa, sur la falaise un peu plus à l'ouest. Le cap Spartel et les grottes d'Hercule complètent bien une demi-journée hors de la ville. Le plus simple pour rejoindre la kasbah ou relier ces lieux est un taxi privé depuis Tanger ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce que la kasbah de Tanger ?",
          "a": "C'est le quartier fortifié du haut de la médina, construit autour de l'ancien palais du sultan, Dar el Makhzen, devenu le musée de la Kasbah."
        },
        {
          "q": "Que voir au musée de la Kasbah de Tanger ?",
          "a": "L'histoire de Tanger et du nord du Maroc, de la préhistoire à l'époque romaine jusqu'à l'artisanat marocain, dans les salles et patios de l'ancien palais, avec un jardin andalou."
        },
        {
          "q": "Quel est le prix du musée de la Kasbah de Tanger ?",
          "a": "Les tarifs et les horaires changent de temps en temps : renseignez-vous sur place ou auprès des sources officielles avant votre visite."
        },
        {
          "q": "Comment visiter la kasbah de Tanger ?",
          "a": "À pied, en montant par les ruelles de la médina. Pour arriver au plus près, le plus simple est un taxi privé depuis votre hôtel ou l'aéroport de Tanger."
        }
      ]
    }
  },
  "grand-socco-tangier": {
    "en": {
      "name": "Grand Socco and the Tangier medina",
      "title": "Grand Socco Tangier and the Medina: Visit Guide | AtlasTaxiTransfers",
      "description": "Grand Socco in Tangier: the square at the gate of the medina, the Petit Socco, souks and lanes down to the port, with visit tips. Book a taxi on WhatsApp.",
      "h1": "Grand Socco and the Tangier medina, from the square to the port",
      "intro": "The Grand Socco in Tangier is the big, lively square where the new town meets the old, and the natural starting point for a walk through the Tangier medina. From here, gates and lanes lead down through the souks to the Petit Socco and the port, or up to the kasbah.",
      "sections": [
        {
          "heading": "Grand Socco square, a crossroads of history",
          "paragraphs": [
            "For centuries the Grand Socco, the 'big market', was where country people came to sell their goods just outside the medina walls. Its official name today is Place du 9 Avril 1947, in memory of the day Sultan Mohammed V gave a famous speech in Tangier calling for the unity and independence of Morocco.",
            "The square has been redesigned with fountains and benches, and remains a meeting point for families in the evening. Around it you will see the colourful tiled minaret of the Sidi Bou Abib mosque, the old Cinéma Rif, now a cinema and café dedicated to film, and the shady Mendoubia gardens with their great old trees."
          ]
        },
        {
          "heading": "Into the Tangier medina",
          "paragraphs": [
            "Step through the gate of Bab Fahs and the street of the jewellers leads you into the medina. The lanes are narrow and busy, with small shops of leather, spices, fabrics, pottery and everyday goods. The Tangier medina souk is less vast than those of Fès or Marrakech, which makes it easier to explore without a guide.",
            "Don't miss the American Legation, a beautiful old house in the lower medina that became the first property owned by the United States abroad and is now a museum on the links between Morocco and America."
          ]
        },
        {
          "heading": "Grand Socco and Petit Socco",
          "paragraphs": [
            "Downhill from the Grand Socco, the Petit Socco is a small square lined with old cafés, once the busy heart of international Tangier, when diplomats, merchants, artists and writers from many countries lived in the city. Sitting there with a mint tea is the best way to feel that cosmopolitan past. From the Petit Socco, lanes continue down to the port and the seafront."
          ]
        },
        {
          "heading": "Tips for visiting the medina of Tangier",
          "paragraphs": [
            "Wear comfortable shoes, as the lanes are steep and paved. Bargaining is normal in the souks: smile, take your time and agree on a price before buying. Unofficial guides may approach you near the Grand Socco; a polite refusal is enough. The medina is pleasant in the morning when the markets are busy, and the Grand Socco is lively in the evening. Restaurants in the medina serve Moroccan dishes and fish from the strait."
          ]
        },
        {
          "heading": "Combine with the kasbah and Café Hafa",
          "paragraphs": [
            "From the medina, climb to the kasbah and its museum for the views over the strait, then walk to Café Hafa on the cliffs for a tea above the sea. The easiest way to reach the Grand Socco is by private taxi from Tangier or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is the Grand Socco in Tangier?",
          "a": "It is the main square at the entrance of the medina, a historic market place now officially called Place du 9 Avril 1947, surrounded by a mosque, gardens and the old Cinéma Rif."
        },
        {
          "q": "What is the difference between the Grand Socco and the Petit Socco?",
          "a": "The Grand Socco is the big square outside the medina gates; the Petit Socco is a small square of old cafés deeper inside the medina, on the way down to the port."
        },
        {
          "q": "Can you visit the Tangier medina without a guide?",
          "a": "Yes. It is compact and easy to explore on your own; just expect steep lanes and politely decline unofficial guides if you prefer."
        }
      ]
    },
    "fr": {
      "name": "Le Grand Socco et la médina de Tanger",
      "title": "Grand Socco et médina de Tanger : guide de visite | AtlasTaxiTransfers",
      "description": "Grand Socco de Tanger : la grande place à l'entrée de la médina, le Petit Socco, les souks et les ruelles jusqu'au port. Réservez un taxi privé par WhatsApp.",
      "h1": "Le Grand Socco et la médina de Tanger, de la place au port",
      "intro": "Le Grand Socco de Tanger est la grande place animée où la ville nouvelle rencontre la vieille ville, et le point de départ idéal pour visiter la médina de Tanger. De là, portes et ruelles descendent à travers les souks jusqu'au Petit Socco et au port, ou montent vers la kasbah.",
      "sections": [
        {
          "heading": "La place du Grand Socco, carrefour de l'histoire",
          "paragraphs": [
            "Pendant des siècles, le Grand Socco, le « grand marché », accueillait les paysans venus vendre leurs produits au pied des remparts de la médina. Son nom officiel est aujourd'hui place du 9 Avril 1947, en souvenir du jour où le sultan Mohammed V prononça à Tanger un célèbre discours pour l'unité et l'indépendance du Maroc.",
            "Réaménagée avec fontaines et bancs, la place reste un lieu de rendez-vous des familles le soir. Tout autour : le minaret aux tuiles colorées de la mosquée Sidi Bou Abib, l'ancien cinéma Rif, devenu cinémathèque et café, et les jardins de la Mendoubia, ombragés par de grands arbres centenaires."
          ]
        },
        {
          "heading": "Que voir dans la médina de Tanger ?",
          "paragraphs": [
            "Passez la porte de Bab Fahs : la rue des bijoutiers vous fait entrer dans la médina. Les ruelles sont étroites et animées, bordées d'échoppes de cuir, d'épices, de tissus, de poteries et d'articles du quotidien. Le souk de la médina de Tanger est moins vaste que ceux de Fès ou de Marrakech, et donc plus facile à explorer seul.",
            "Ne manquez pas la Légation américaine, belle demeure de la basse médina, premier bien immobilier des États-Unis à l'étranger, aujourd'hui musée consacré aux liens entre le Maroc et l'Amérique."
          ]
        },
        {
          "heading": "Du Grand Socco au Petit Socco",
          "paragraphs": [
            "En contrebas du Grand Socco, le Petit Socco est une petite place bordée de vieux cafés, autrefois cœur battant du Tanger international, quand diplomates, commerçants, artistes et écrivains du monde entier vivaient en ville. S'y asseoir devant un thé à la menthe est la meilleure façon de ressentir ce passé cosmopolite. Du Petit Socco, les ruelles descendent ensuite vers le port et le front de mer."
          ]
        },
        {
          "heading": "Conseils pour visiter la médina de Tanger",
          "paragraphs": [
            "Prévoyez de bonnes chaussures, car les ruelles pavées sont en pente. Le marchandage est normal dans les souks : souriez, prenez votre temps et fixez le prix avant d'acheter. Près du Grand Socco, des guides non officiels peuvent vous aborder ; un refus poli suffit. La médina est agréable le matin, quand les marchés battent leur plein, et le Grand Socco s'anime le soir. Les restaurants de la médina servent cuisine marocaine et poisson du détroit."
          ]
        },
        {
          "heading": "À combiner avec la kasbah et le café Hafa",
          "paragraphs": [
            "Depuis la médina, montez à la kasbah et à son musée pour la vue sur le détroit, puis marchez jusqu'au café Hafa, sur la falaise, pour un thé au-dessus de la mer. Le plus simple pour rejoindre le Grand Socco est un taxi privé depuis Tanger ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce que le Grand Socco de Tanger ?",
          "a": "C'est la grande place à l'entrée de la médina, ancien marché historique, aujourd'hui officiellement place du 9 Avril 1947, entourée d'une mosquée, de jardins et de l'ancien cinéma Rif."
        },
        {
          "q": "Quelle différence entre le Grand Socco et le Petit Socco ?",
          "a": "Le Grand Socco est la grande place devant les portes de la médina ; le Petit Socco est une petite place de vieux cafés, plus bas dans la médina, sur le chemin du port."
        },
        {
          "q": "Peut-on visiter la médina de Tanger sans guide ?",
          "a": "Oui. Elle est assez petite pour être explorée seul ; attendez-vous à des ruelles en pente et déclinez poliment les guides non officiels si vous préférez."
        }
      ]
    }
  },
  "cafe-hafa": {
    "en": {
      "name": "Café Hafa",
      "title": "Cafe Hafa Tangier: Mint Tea on Terraces Over the Sea | AtlasTaxiTransfers",
      "description": "Cafe Hafa in Tangier: a legendary café opened in 1921, with terraces stepping down the cliff over the strait, mint tea and sunsets. Book a taxi on WhatsApp.",
      "h1": "Cafe Hafa, Tangier's terraces above the sea",
      "intro": "Cafe Hafa in Tangier is one of the most famous cafés in Morocco, yet one of the simplest: a series of terraces stepping down the cliff above the Strait of Gibraltar, where you sit with a glass of mint tea and look at the sea. Opened in 1921, it has kept its old-fashioned charm for over a century.",
      "sections": [
        {
          "heading": "Café Hafa history",
          "paragraphs": [
            "The café opened in 1921 in the Marshan district, on the cliffs west of the kasbah, at a time when Tangier was becoming one of the most cosmopolitan cities of the Mediterranean. Over the decades, writers, musicians, painters and travellers who lived in or passed through Tangier made it one of their favourite places to talk, read and watch the sea.",
            "Despite its fame, Café Hafa has stayed remarkably modest: whitewashed walls, simple plastic or wooden chairs, small tables and no frills. That authenticity is exactly why locals and visitors keep coming back."
          ]
        },
        {
          "heading": "What to expect at Café Hafa",
          "paragraphs": [
            "The terraces descend the slope in levels, each with a slightly different view over the strait, the boats and, on clear days, the hills of Spain on the horizon. Students come to study, friends play cards, and families chat for hours over tea.",
            "The menu is short: fresh mint tea served in glasses, coffee, fruit juices, and bessara, the warm fava bean soup that locals enjoy with bread. It is not a place for a full meal, but for a long, slow break."
          ]
        },
        {
          "heading": "Cafe Hafa at sunset",
          "paragraphs": [
            "Late afternoon is the most popular time, when the light turns golden over the water and the sun sets towards the Atlantic. The terraces fill up quickly at this moment, especially in summer, so come a little earlier to find a table with a view. Mornings are much quieter, ideal if you want calm and the best seats."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "The café is reached by a narrow lane in a residential district, so the last few steps are on foot. Prices on the menu change, so check them on site; service is relaxed and you pay at the end. Bring a light jacket, as the wind from the strait can be cool even on sunny days. Dress casually: Café Hafa is a local hangout, not a trendy spot."
          ]
        },
        {
          "heading": "Nearby: Marshan and the kasbah",
          "paragraphs": [
            "A short walk away, along the cliffs of Marshan, you can see ancient tombs carved into the rock above the sea, a reminder of the very long history of Tangier. The kasbah and its museum, the medina and the Grand Socco are also close. The easiest way to get to Café Hafa is by private taxi from Tangier or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "When did Café Hafa open?",
          "a": "Café Hafa opened in 1921 and has kept its simple, old-fashioned style ever since."
        },
        {
          "q": "What should I order at Cafe Hafa?",
          "a": "Mint tea is the classic choice. The café also serves coffee, fruit juices and bessara, a warm fava bean soup eaten with bread."
        },
        {
          "q": "What is the best time to go to Cafe Hafa?",
          "a": "Late afternoon for the sunset over the strait, arriving a little early to find a table, or in the morning for a quieter visit."
        },
        {
          "q": "How do I get to Café Hafa in Tangier?",
          "a": "It is in the Marshan district, west of the kasbah. The simplest way is a private taxi from your hotel or Tangier airport, followed by a short walk down the lane."
        }
      ]
    },
    "fr": {
      "name": "Café Hafa",
      "title": "Café Hafa Tanger : thé à la menthe face au détroit | AtlasTaxiTransfers",
      "description": "Café Hafa à Tanger : un café mythique ouvert en 1921, en terrasses sur la falaise face au détroit, pour un thé à la menthe au coucher du soleil. Taxi par WhatsApp.",
      "h1": "Le café Hafa à Tanger, des terrasses au-dessus de la mer",
      "intro": "Le café Hafa à Tanger est l'un des cafés les plus célèbres du Maroc, et pourtant l'un des plus simples : des terrasses en escalier accrochées à la falaise au-dessus du détroit de Gibraltar, où l'on s'assoit devant un verre de thé à la menthe pour regarder la mer. Ouvert en 1921, il a gardé son charme d'autrefois depuis plus d'un siècle.",
      "sections": [
        {
          "heading": "Histoire du café Hafa",
          "paragraphs": [
            "Le café ouvre en 1921 dans le quartier du Marshan, sur les falaises à l'ouest de la kasbah, à l'époque où Tanger devient l'une des villes les plus cosmopolites de la Méditerranée. Au fil des décennies, écrivains, musiciens, peintres et voyageurs installés à Tanger ou de passage en font l'un de leurs lieux favoris pour discuter, lire et contempler la mer.",
            "Malgré sa réputation, le café Hafa est resté d'une grande sobriété : murs blanchis, chaises simples, petites tables, aucun décor superflu. C'est justement cette authenticité qui attire encore Tangérois et visiteurs."
          ]
        },
        {
          "heading": "Que trouver au café Hafa ?",
          "paragraphs": [
            "Les terrasses descendent la pente par paliers, chacune avec une vue un peu différente sur le détroit, les bateaux et, par temps clair, les collines d'Espagne à l'horizon. Les étudiants viennent y réviser, les amis jouer aux cartes, les familles bavarder des heures autour d'un thé.",
            "La carte est courte : thé à la menthe fraîche servi en verre, café, jus de fruits et bessara, la soupe chaude de fèves que les habitants dégustent avec du pain. On n'y vient pas pour un repas complet, mais pour une longue pause."
          ]
        },
        {
          "heading": "Le café Hafa au coucher du soleil",
          "paragraphs": [
            "La fin d'après-midi est le moment le plus prisé, quand la lumière dore la mer et que le soleil se couche vers l'Atlantique. Les terrasses se remplissent vite, surtout en été : arrivez un peu en avance pour trouver une table avec vue. Le matin, l'ambiance est bien plus calme, idéale pour choisir sa place."
          ]
        },
        {
          "heading": "Conseils pratiques",
          "paragraphs": [
            "On accède au café par une ruelle étroite d'un quartier résidentiel : les derniers pas se font à pied. Les prix de la carte évoluent, vérifiez-les sur place ; le service est décontracté et l'on paie à la fin. Prenez une petite veste, car le vent du détroit peut être frais même par beau temps. Tenue simple : le café Hafa est un lieu populaire, pas un endroit branché."
          ]
        },
        {
          "heading": "À voir à proximité : le Marshan et la kasbah",
          "paragraphs": [
            "À quelques pas, le long des falaises du Marshan, d'anciennes tombes creusées dans la roche face à la mer rappellent la très longue histoire de Tanger. La kasbah et son musée, la médina et le Grand Socco sont également proches. Pour l'itinéraire, le plus simple est un taxi privé depuis Tanger ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelle est l'histoire du café Hafa ?",
          "a": "Ouvert en 1921 dans le quartier du Marshan, il est devenu un lieu de rendez-vous d'artistes, d'écrivains et de Tangérois, tout en gardant son style simple d'origine."
        },
        {
          "q": "Que commander au café Hafa ?",
          "a": "Le thé à la menthe, bien sûr. On y sert aussi du café, des jus de fruits et la bessara, une soupe chaude de fèves servie avec du pain."
        },
        {
          "q": "Quand aller au café Hafa ?",
          "a": "En fin d'après-midi pour le coucher du soleil sur le détroit, en arrivant un peu tôt, ou le matin pour plus de calme."
        },
        {
          "q": "Comment aller au café Hafa à Tanger ?",
          "a": "Il se trouve dans le quartier du Marshan, à l'ouest de la kasbah. Le plus simple est un taxi privé depuis votre hôtel ou l'aéroport de Tanger, puis quelques pas à pied dans la ruelle."
        }
      ]
    }
  },
  "tetouan-hassan-ii-square": {
    "en": {
      "name": "Hassan II square, Tetouan",
      "title": "Hassan II Square Tetouan and the Royal Palace | AtlasTaxiTransfers",
      "description": "Hassan II square in Tetouan: the royal palace, Andalusian patterns and the meeting point of the medina and the Spanish-era town. Book a taxi on WhatsApp.",
      "h1": "Hassan II square, at the heart of Tetouan",
      "intro": "Hassan II square in Tetouan is the grand open space where the city's two faces meet: on one side the white medina, on the other the Spanish-era town. Facing the square, the royal palace with its white walls and green tiles gives the place its solemn, elegant look.",
      "sections": [
        {
          "heading": "A square between two worlds",
          "paragraphs": [
            "Tetouan was rebuilt at the end of the 15th century by Muslim and Jewish refugees from Andalusia, who gave its medina the white houses, gardens and crafts that earned it the nickname of 'the white dove'. The medina is listed by UNESCO as a World Heritage site.",
            "In the first half of the 20th century, Tetouan became the capital of the Spanish protectorate in northern Morocco, and a new town, the Ensanche, grew next to the old one. Hassan II square lies exactly at this meeting point, which makes it the best place to start a visit of the city."
          ]
        },
        {
          "heading": "Tetouan royal palace",
          "paragraphs": [
            "The royal palace, Dar el Makhzen, occupies one side of the square. Its long white facade, green tiled roofs, carved gates and guards in ceremonial uniform make a striking picture. The palace is an official royal residence and is not open to visitors: you admire it from the square, and it is wise to follow the guards' instructions about where you may stand and take photos.",
            "The square itself has been redesigned in a grand Andalusian style, with patterned paving, tall decorative columns and lanterns. Locals sometimes call it the 'monumental square'."
          ]
        },
        {
          "heading": "What to see around the square",
          "paragraphs": [
            "From Hassan II square, lanes lead straight into the medina, with its souks of leather, fabrics, spices and copper, and its many small mosques and fountains. In the other direction, Avenue Mohammed V crosses the Ensanche, where white buildings with balconies and iron railings recall the Spanish period. Cafés and pastry shops line the streets, and Spanish is still widely understood in the city."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "The square is most beautiful in the soft light of late afternoon, when families come out for an evening stroll. Dress respectfully, as you are next to a royal palace and the old town. Photos of the square and the facade are fine, but avoid pointing your camera at guards closely. Unofficial guides may offer to show you the medina: agree on everything in advance, or politely decline if you prefer to explore alone."
          ]
        },
        {
          "heading": "Combine with the medina and the coast",
          "paragraphs": [
            "Hassan II square fits naturally into a walk through the Tetouan medina and a visit to Dar Sanaa, the school of traditional crafts near the Bab el Okla gate. The beaches of Martil and M'diq are close by on the Mediterranean. The easiest way to get to Tetouan is by private taxi from Tangier or from Tangier airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can you visit the royal palace in Tetouan?",
          "a": "No, the palace is an official royal residence and is closed to the public. You can admire its facade from Hassan II square."
        },
        {
          "q": "What is Hassan II square in Tetouan known for?",
          "a": "For the royal palace that faces it, its Andalusian-style design, and its position between the UNESCO-listed medina and the Spanish-era town."
        },
        {
          "q": "Is it allowed to take photos at Tetouan royal palace?",
          "a": "Photos of the square and the facade from a distance are common, but follow any instruction from the guards and avoid photographing them closely."
        }
      ]
    },
    "fr": {
      "name": "Place Hassan II, Tétouan",
      "title": "Place Hassan II Tétouan : le palais royal et la médina | AtlasTaxiTransfers",
      "description": "Place Hassan II à Tétouan : le palais royal, les motifs andalous et la rencontre entre médina et ville espagnole. Réservez votre taxi privé par WhatsApp.",
      "h1": "La place Hassan II, au cœur de Tétouan",
      "intro": "La place Hassan II de Tétouan est la grande esplanade où se rencontrent les deux visages de la ville : d'un côté la médina blanche, de l'autre la ville de l'époque espagnole. Face à elle, le palais royal, ses murs blancs et ses tuiles vertes donnent au lieu une allure solennelle et élégante.",
      "sections": [
        {
          "heading": "Une place entre deux mondes",
          "paragraphs": [
            "Tétouan est rebâtie à la fin du XVe siècle par des réfugiés musulmans et juifs venus d'Andalousie, qui donnent à sa médina ses maisons blanches, ses jardins et son artisanat raffiné, d'où son surnom de « colombe blanche ». La médina est inscrite au patrimoine mondial de l'UNESCO.",
            "Dans la première moitié du XXe siècle, Tétouan devient la capitale du protectorat espagnol au nord du Maroc, et une ville nouvelle, l'Ensanche, se développe à côté de l'ancienne. La place Hassan II se trouve exactement à la jonction des deux : c'est le meilleur point de départ pour découvrir la ville."
          ]
        },
        {
          "heading": "Le palais royal de Tétouan",
          "paragraphs": [
            "Le palais royal, Dar el Makhzen, borde l'un des côtés de la place. Sa longue façade blanche, ses toits de tuiles vertes, ses portes sculptées et ses gardes en tenue d'apparat composent un tableau saisissant. C'est une résidence royale officielle, fermée à la visite : on l'admire depuis la place, en respectant les consignes des gardes sur les endroits où se tenir et photographier.",
            "La place a été réaménagée dans un grand style andalou, avec un pavement à motifs, de hautes colonnes décoratives et des lanternes. Les habitants l'appellent parfois la « place monumentale »."
          ]
        },
        {
          "heading": "Que voir autour de la place ?",
          "paragraphs": [
            "Depuis la place Hassan II, des ruelles mènent directement dans la médina, avec ses souks de cuir, de tissus, d'épices et de cuivre, ses petites mosquées et ses fontaines. De l'autre côté, l'avenue Mohammed V traverse l'Ensanche, dont les immeubles blancs à balcons et ferronneries rappellent la période espagnole. Cafés et pâtisseries bordent les rues, et l'espagnol reste largement compris en ville."
          ]
        },
        {
          "heading": "Conseils de visite",
          "paragraphs": [
            "La place est la plus belle dans la lumière douce de fin d'après-midi, quand les familles sortent se promener. Adoptez une tenue correcte, vous êtes à côté d'un palais royal et de la vieille ville. Photographier la place et la façade est courant, mais évitez de cadrer les gardes de près. Des guides non officiels peuvent proposer de vous montrer la médina : fixez tout à l'avance ou déclinez poliment."
          ]
        },
        {
          "heading": "À combiner avec la médina et la côte",
          "paragraphs": [
            "La place Hassan II s'intègre naturellement à une balade dans la médina de Tétouan et à une visite de Dar Sanaa, l'école des arts traditionnels près de la porte Bab el Okla. Les plages de Martil et de M'diq sont toutes proches, sur la Méditerranée. Le plus simple pour venir à Tétouan est un taxi privé depuis Tanger ou l'aéroport de Tanger."
          ]
        }
      ],
      "faq": [
        {
          "q": "Peut-on visiter le palais royal de Tétouan ?",
          "a": "Non, c'est une résidence royale officielle, fermée au public. On admire sa façade depuis la place Hassan II."
        },
        {
          "q": "Pourquoi la place Hassan II de Tétouan est-elle célèbre ?",
          "a": "Pour le palais royal qui la borde, son décor de style andalou et sa position entre la médina classée par l'UNESCO et la ville espagnole."
        },
        {
          "q": "Peut-on prendre des photos devant le palais royal de Tétouan ?",
          "a": "Les photos de la place et de la façade à distance sont courantes ; suivez les consignes des gardes et évitez de les photographier de près."
        }
      ]
    }
  },
  "dar-sanaa-tetouan": {
    "en": {
      "name": "Dar Sanaa craft school, Tetouan",
      "title": "Dar Sanaa Tetouan: Traditional Craft School Guide | AtlasTaxiTransfers",
      "description": "Dar Sanaa in Tetouan: the school where young artisans learn zellige, wood carving and embroidery, near the Bab el Okla gate. Book a private taxi on WhatsApp.",
      "h1": "Dar Sanaa, Tetouan's school of traditional crafts",
      "intro": "Dar Sanaa in Tetouan is a school of traditional arts and crafts where young Moroccans learn the skills of their elders: cutting zellige tiles, carving and painting wood, embroidering silk. It is one of the rare places in Morocco where you can see these crafts being taught, in a beautiful building at the edge of the medina.",
      "sections": [
        {
          "heading": "A school to keep crafts alive",
          "paragraphs": [
            "Tetouan has a long tradition of fine craftsmanship, brought by the Andalusian families who rebuilt the city at the end of the 15th century. During the Spanish protectorate in the early 20th century, a school was created to train new generations of artisans and save these skills from disappearing. Known as Dar Sanaa, the 'house of crafts', it still teaches today.",
            "The building itself is a lesson in Moroccan architecture: a gateway decorated with zellige and carved wood opens onto courtyards, arcades and workshops built in the Andalusian style."
          ]
        },
        {
          "heading": "Crafts taught at Dar Sanaa",
          "paragraphs": [
            "Students follow master craftsmen for several years. In the zellige workshop, they cut small pieces of glazed tile by hand and assemble them into geometric stars. Elsewhere they learn to carve cedar wood and paint ceilings with flowers and arabesques, to sculpt plaster, and to embroider fabrics with the fine silk patterns typical of Tetouan.",
            "Seeing the young artisans at work, chisel or needle in hand, helps you understand how much time and skill go into the decoration you admire in palaces, mosques and riads across the country."
          ]
        },
        {
          "heading": "Visiting the craft school",
          "paragraphs": [
            "Dar Sanaa is a working school, not a museum, so access depends on the classes and the period of the year. Visitors are often allowed to look around the courtyards and some workshops; ask politely at the entrance. Opening hours and any entry conditions change, so check on site. Be discreet: ask before taking photos of students and do not disturb their work."
          ]
        },
        {
          "heading": "Bab el Okla and the ethnographic museum",
          "paragraphs": [
            "The school stands near Bab el Okla, one of the old gates of the Tetouan medina. Close by, the ethnographic museum presents traditional costumes, jewellery, musical instruments and household objects of the region, a good complement to a visit of the school. From the gate, the lanes of the medina lead to the tanneries, the souks of the craftsmen and the main squares."
          ]
        },
        {
          "heading": "Shopping for Tetouan handicrafts",
          "paragraphs": [
            "If the visit makes you want to bring home a piece of Tetouan, the medina has workshops of embroidery, leather, wood and copper. Buy directly from artisans when you can, take your time and agree on the price before paying. Combine your visit with Hassan II square and the royal palace, and with the beaches of Martil nearby. The easiest way to get to Tetouan is by private taxi from Tangier or Tangier airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is Dar Sanaa in Tetouan?",
          "a": "It is a school of traditional Moroccan arts and crafts, created during the Spanish protectorate, where young artisans learn zellige, wood carving and painting, plaster carving and embroidery."
        },
        {
          "q": "Can tourists visit Dar Sanaa?",
          "a": "Often yes, at least the courtyards and some workshops, but it is a working school and access varies. Ask at the entrance and check conditions on site."
        },
        {
          "q": "Where is Dar Sanaa in Tetouan?",
          "a": "At the edge of the medina, near the Bab el Okla gate and the ethnographic museum."
        },
        {
          "q": "What is Tetouan zellige?",
          "a": "Zellige is the mosaic of small hand-cut glazed tiles assembled into geometric patterns. Tetouan is known for its fine zellige work, which students learn at Dar Sanaa and which decorates many houses and fountains of the medina."
        }
      ]
    },
    "fr": {
      "name": "Dar Sanaa, l'école d'artisanat de Tétouan",
      "title": "Dar Sanaa Tétouan : l'école d'artisanat traditionnel | AtlasTaxiTransfers",
      "description": "Dar Sanaa à Tétouan : l'école où les jeunes artisans apprennent le zellige, le bois sculpté et la broderie, près de Bab el Okla. Taxi privé à réserver par WhatsApp.",
      "h1": "Dar Sanaa, l'école des arts traditionnels de Tétouan",
      "intro": "Dar Sanaa à Tétouan est une école des arts et métiers traditionnels où de jeunes Marocains apprennent les gestes de leurs aînés : tailler le zellige, sculpter et peindre le bois, broder la soie. C'est l'un des rares endroits du Maroc où l'on peut voir ces savoir-faire transmis, dans un bel édifice en bordure de médina.",
      "sections": [
        {
          "heading": "Une école pour faire vivre l'artisanat",
          "paragraphs": [
            "L'artisanat de Tétouan est réputé depuis que des familles andalouses ont rebâti la ville à la fin du XVe siècle. Pendant le protectorat espagnol, au début du XXe siècle, une école est créée pour former de nouvelles générations d'artisans et sauver ces savoir-faire de l'oubli. Appelée Dar Sanaa, la « maison des métiers », elle enseigne toujours.",
            "Le bâtiment est à lui seul une leçon d'architecture marocaine : un portail orné de zellige et de bois sculpté ouvre sur des patios, des arcades et des ateliers de style andalou."
          ]
        },
        {
          "heading": "Les métiers enseignés à Dar Sanaa",
          "paragraphs": [
            "Les élèves suivent des maîtres artisans pendant plusieurs années. À l'atelier de zellige, ils taillent à la main de petits morceaux de terre émaillée pour composer des étoiles géométriques. Ailleurs, ils apprennent à sculpter le cèdre et à peindre des plafonds de fleurs et d'arabesques, à ciseler le plâtre, ou à broder les tissus de fins motifs de soie typiques de Tétouan.",
            "Voir les jeunes artisans au travail, ciseau ou aiguille à la main, fait comprendre le temps et le talent nécessaires aux décors admirés dans les palais, les mosquées et les riads du pays."
          ]
        },
        {
          "heading": "Visiter l'école d'artisanat",
          "paragraphs": [
            "Dar Sanaa est une école en activité, pas un musée : l'accès dépend des cours et de la période de l'année. Les visiteurs peuvent souvent découvrir les patios et quelques ateliers ; demandez poliment à l'entrée. Les horaires et conditions d'accès changent, vérifiez-les sur place. Restez discret : demandez avant de photographier les élèves et ne dérangez pas leur travail."
          ]
        },
        {
          "heading": "Bab Okla et le musée ethnographique",
          "paragraphs": [
            "L'école se trouve près de Bab el Okla, l'une des anciennes portes de la médina de Tétouan. Juste à côté, le musée ethnographique présente costumes traditionnels, bijoux, instruments de musique et objets domestiques de la région, un bon complément à la visite. Depuis la porte, les ruelles de la médina mènent aux tanneries, aux souks des artisans et aux grandes places."
          ]
        },
        {
          "heading": "L'artisanat de Tétouan à rapporter",
          "paragraphs": [
            "Si la visite vous donne envie de rapporter un souvenir de Tétouan, la médina compte des ateliers de broderie, de cuir, de bois et de cuivre. Achetez directement aux artisans quand c'est possible, prenez votre temps et fixez le prix avant de payer. Combinez la visite avec la place Hassan II et le palais royal, puis les plages de Martil. Le plus simple pour venir à Tétouan est un taxi privé depuis Tanger ou l'aéroport de Tanger."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce que Dar Sanaa à Tétouan ?",
          "a": "C'est une école des arts et métiers traditionnels marocains, créée pendant le protectorat espagnol, où les jeunes apprennent le zellige, le bois sculpté et peint, le plâtre ciselé et la broderie."
        },
        {
          "q": "Peut-on visiter l'école d'artisanat de Tétouan ?",
          "a": "Souvent oui, au moins les patios et quelques ateliers, mais c'est une école en activité et l'accès varie. Renseignez-vous à l'entrée."
        },
        {
          "q": "Où se trouve Dar Sanaa à Tétouan ?",
          "a": "En bordure de la médina, près de la porte Bab el Okla et du musée ethnographique."
        },
        {
          "q": "Qu'est-ce que le zellige de Tétouan ?",
          "a": "Le zellige est une mosaïque de petits carreaux de terre émaillée taillés à la main et assemblés en motifs géométriques. Tétouan est réputée pour la finesse de son zellige, enseigné à Dar Sanaa et visible sur de nombreuses maisons et fontaines de la médina."
        }
      ]
    }
  },
  "outa-el-hammam-square": {
    "en": {
      "name": "Outa el Hammam square",
      "title": "Outa el Hammam Square, Chefchaouen: Kasbah and Cafés | AtlasTaxiTransfers",
      "description": "Outa el Hammam square in Chefchaouen: the red kasbah, the Great Mosque's eight-sided minaret and café terraces in the blue town. Book a taxi on WhatsApp.",
      "h1": "Outa el Hammam square, the heart of Chefchaouen",
      "intro": "Outa el Hammam square is the beating heart of Chefchaouen, a cobbled plaza shaded by trees and lined with café terraces in the middle of the blue medina. On one side rise the red-ochre walls of the kasbah, on the other the Great Mosque with its unusual eight-sided minaret.",
      "sections": [
        {
          "heading": "Chefchaouen kasbah history",
          "paragraphs": [
            "Chefchaouen was founded in the 15th century in the Rif mountains, as a fortress against the Portuguese who held towns on the coast. The kasbah, the fortified citadel with its crenellated walls and towers, was the centre of power of the town, and the square in front of it became its main meeting place.",
            "Over the centuries, families from Andalusia settled here, shaping the white and later blue houses, the tiled roofs and the narrow lanes that make Chefchaouen famous today. Several explanations are given for the blue colour of the walls, from religious symbolism to keeping houses cool, and locals will happily tell you their own version. Whatever the reason, the square remains the best starting point to explore the blue lanes."
          ]
        },
        {
          "heading": "Visiting the kasbah and its museum",
          "paragraphs": [
            "Behind the thick walls, the kasbah hides a lush Andalusian garden, a small ethnographic museum with old weapons, costumes, musical instruments and photos of the town, and a space for exhibitions. You can climb one of the towers for a beautiful view over the square, the rooftops of the medina and the mountains above.",
            "Kasbah opening hours and entrance prices change over time, so check them on site before your visit."
          ]
        },
        {
          "heading": "The Great Mosque and its minaret",
          "paragraphs": [
            "Next to the kasbah, the Great Mosque is easy to recognise by its octagonal minaret, a shape rarely seen in Morocco, where most minarets are square. As in most Moroccan mosques, entry is reserved for Muslims, but the minaret is one of the most photographed sights of the square."
          ]
        },
        {
          "heading": "Cafés, food and evening atmosphere",
          "paragraphs": [
            "Outa el Hammam square is the place to sit, people-watch and eat. Restaurants serve tagines, goat's cheese from the Rif mountains, bissara and fresh orange juice under the trees. Prices are usually shown on the menus; check them before ordering, as they vary from one terrace to another. In the evening, the square fills with families, travellers and the smell of grills, and the walls of the kasbah glow in the lamplight. The terraces on upper floors give a lovely view of the square from above."
          ]
        },
        {
          "heading": "Tips and nearby places",
          "paragraphs": [
            "Come in the morning to enjoy the square almost empty, or in the late afternoon for the lively atmosphere. The lanes around are steep, so comfortable shoes help. From the square, it is a short walk to Ras el-Maa spring and the path up to the Spanish Mosque for the sunset. The easiest way to reach Chefchaouen is by private taxi from Tangier, from Fès or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is Outa el Hammam square?",
          "a": "It is the main square of the Chefchaouen medina, home to the kasbah, the Great Mosque and many cafés and restaurants."
        },
        {
          "q": "What is inside the Chefchaouen kasbah?",
          "a": "An Andalusian garden, a small ethnographic museum, an exhibition space and towers you can climb for views over the town."
        },
        {
          "q": "Why is the minaret of Chefchaouen's Great Mosque special?",
          "a": "It is octagonal, with eight sides, while most minarets in Morocco are square."
        },
        {
          "q": "Is Chefchaouen worth visiting?",
          "a": "Yes. Its blue medina, mountain setting and relaxed atmosphere make it one of the most charming towns in Morocco."
        }
      ]
    },
    "fr": {
      "name": "Place Outa el Hammam",
      "title": "Place Outa el Hammam, Chefchaouen : kasbah et cafés | AtlasTaxiTransfers",
      "description": "Place Outa el Hammam à Chefchaouen : la kasbah ocre, le minaret octogonal de la Grande Mosquée et les terrasses de la ville bleue. Réservez un taxi par WhatsApp.",
      "h1": "La place Outa el Hammam, cœur de Chefchaouen",
      "intro": "La place Outa el Hammam est le cœur battant de Chefchaouen : une place pavée, ombragée d'arbres et bordée de terrasses de cafés, au milieu de la médina bleue. D'un côté se dressent les murailles ocre de la kasbah, de l'autre la Grande Mosquée et son étonnant minaret à huit côtés.",
      "sections": [
        {
          "heading": "Histoire de la kasbah de Chefchaouen",
          "paragraphs": [
            "Chefchaouen est fondée au XVe siècle dans les montagnes du Rif, comme place forte face aux Portugais installés sur la côte. La kasbah, citadelle aux murs crénelés et aux tours massives, était le siège du pouvoir, et la place devant elle est devenue le grand lieu de rencontre de la ville.",
            "Au fil des siècles, des familles venues d'Andalousie s'installent ici et façonnent les maisons blanches puis bleues, les toits de tuiles et les ruelles étroites qui font aujourd'hui la renommée de Chefchaouen. Plusieurs explications circulent sur l'origine du bleu des murs, du symbole religieux à la fraîcheur des maisons, et chaque habitant a sa version. Quelle qu'en soit la raison, la place reste le meilleur point de départ pour explorer les ruelles bleues."
          ]
        },
        {
          "heading": "Visiter la kasbah et son musée",
          "paragraphs": [
            "Derrière ses épais remparts, la kasbah cache un jardin andalou luxuriant, un petit musée ethnographique avec armes anciennes, costumes, instruments de musique et photos de la ville, ainsi qu'un espace d'exposition. On peut grimper dans l'une des tours pour une belle vue sur la place, les toits de la médina et les montagnes.",
            "Les horaires et le prix d'entrée de la kasbah évoluent : vérifiez-les sur place avant votre visite."
          ]
        },
        {
          "heading": "La Grande Mosquée et son minaret",
          "paragraphs": [
            "À côté de la kasbah, la Grande Mosquée se reconnaît à son minaret octogonal, une forme rare au Maroc où la plupart des minarets sont carrés. Comme dans la plupart des mosquées marocaines, l'entrée est réservée aux musulmans, mais le minaret est l'une des images les plus photographiées de la place."
          ]
        },
        {
          "heading": "Cafés, cuisine et ambiance du soir",
          "paragraphs": [
            "La place Outa el Hammam est l'endroit idéal pour s'asseoir, regarder passer les gens et manger. Les restaurants servent tajines, fromage de chèvre du Rif, bissara et jus d'orange frais sous les arbres. Les prix figurent en général sur les cartes : vérifiez-les avant de commander, ils varient d'une terrasse à l'autre. Le soir, la place se remplit de familles et de voyageurs, et les murs de la kasbah s'illuminent. Les terrasses en étage offrent une jolie vue plongeante sur la place."
          ]
        },
        {
          "heading": "Conseils et visites à proximité",
          "paragraphs": [
            "Venez le matin pour profiter de la place presque vide, ou en fin d'après-midi pour l'animation. Les ruelles alentour sont en pente : de bonnes chaussures aident. De la place, quelques minutes de marche mènent à la source de Ras el-Maa et au sentier de la mosquée espagnole pour le coucher du soleil. Le plus simple pour rejoindre Chefchaouen est un taxi privé depuis Tanger, Fès ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce que la place Outa el Hammam ?",
          "a": "C'est la place principale de la médina de Chefchaouen, où se trouvent la kasbah, la Grande Mosquée et de nombreux cafés et restaurants."
        },
        {
          "q": "Que voir dans la kasbah de Chefchaouen ?",
          "a": "Un jardin andalou, un petit musée ethnographique, un espace d'exposition et des tours d'où l'on voit toute la ville."
        },
        {
          "q": "Quels sont les horaires et le prix de la kasbah de Chefchaouen ?",
          "a": "Ils changent régulièrement : renseignez-vous sur place avant votre visite."
        },
        {
          "q": "Pourquoi le minaret de la Grande Mosquée est-il original ?",
          "a": "Il est octogonal, à huit côtés, alors que la plupart des minarets du Maroc sont carrés."
        }
      ]
    }
  },
  "ras-el-maa-chefchaouen": {
    "en": {
      "name": "Ras el-Maa",
      "title": "Ras el-Maa Chefchaouen: the Spring and Small Waterfall | AtlasTaxiTransfers",
      "description": "Ras el-Maa in Chefchaouen: the mountain spring at the edge of the blue medina, its small waterfall, old washhouses and cafés. Book a private taxi on WhatsApp.",
      "h1": "Ras el-Maa, the spring of Chefchaouen",
      "intro": "Ras el-Maa in Chefchaouen is the spring where fresh mountain water bursts out at the edge of the blue medina, tumbling down in small cascades between the rocks. Its name means 'head of the water', and for centuries it has given the town its water and a cool, peaceful place to rest.",
      "sections": [
        {
          "heading": "The source of the town",
          "paragraphs": [
            "Chefchaouen grew in a fold of the Rif mountains precisely because of this spring. Water from the mountain emerges here and flows down as a small river along the eastern edge of the medina. It supplied the houses, the fountains and the gardens of the town, and its presence explains the green trees and terraces around this corner of Chefchaouen.",
            "Even on hot days, the sound of the water and the shade make Ras el-Maa one of the most pleasant spots in town."
          ]
        },
        {
          "heading": "What to see at Ras el-Maa",
          "paragraphs": [
            "The main attraction is the little waterfall and the clear stream, crossed by small bridges and lined with rocks where visitors and locals sit to cool their feet. Downstream, traditional stone washhouses are still used by local women to wash clothes and carpets in the running water, a scene of daily life to observe with respect, without photographing people up close.",
            "Simple cafés and small restaurants have set tables near the water, perfect for a mint tea or fresh orange juice with the sound of the stream."
          ]
        },
        {
          "heading": "Chefchaouen waterfall: what to expect",
          "paragraphs": [
            "Many visitors search for the 'Chefchaouen waterfall'. Ras el-Maa is a small, charming cascade right next to the medina, ideal for a short walk. The large, spectacular waterfalls and gorges of the region are at Akchour, in the mountains outside town, which makes a separate day trip. The flow at Ras el-Maa is strongest after the winter and spring rains and can be weaker at the end of a dry summer."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "Ras el-Maa is reached on foot from the medina by following the lanes downhill to the eastern gate. The rocks near the water can be slippery, so wear shoes with good grip. Early morning is the calmest time; in the late afternoon, the area gets busier as people head up to the Spanish Mosque for the sunset."
          ]
        },
        {
          "heading": "Combine with the Spanish Mosque and the medina",
          "paragraphs": [
            "From Ras el-Maa, a bridge and a path climb the hill to the Spanish Mosque, the classic sunset viewpoint over the blue town. Outa el Hammam square and the kasbah are a short walk back into the medina. The easiest way to reach Chefchaouen is by private taxi from Tangier, from Fès or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What does Ras el-Maa mean?",
          "a": "It means 'head of the water' in Arabic, the name given to the spring where the river of Chefchaouen comes out of the mountain."
        },
        {
          "q": "Is there a waterfall in Chefchaouen?",
          "a": "Yes, a small one at Ras el-Maa, at the edge of the medina. The big waterfalls of the area are at Akchour, outside the town."
        },
        {
          "q": "Can you swim at Ras el-Maa?",
          "a": "It is not a swimming spot: the stream is shallow and used by locals. Visitors simply sit by the water to cool off."
        },
        {
          "q": "How do you get to Ras el-Maa from the medina?",
          "a": "On foot, by following the lanes downhill to the eastern edge of the medina, where the stream and the cafés are."
        }
      ]
    },
    "fr": {
      "name": "Ras el-Maa",
      "title": "Ras el-Maa Chefchaouen : la source et sa petite cascade | AtlasTaxiTransfers",
      "description": "Ras el-Maa à Chefchaouen : la source de montagne au bord de la médina bleue, sa petite cascade, ses lavoirs et ses cafés. Réservez votre taxi par WhatsApp.",
      "h1": "Ras el-Maa, la source de Chefchaouen",
      "intro": "Ras el-Maa à Chefchaouen est la source où l'eau fraîche de la montagne jaillit au bord de la médina bleue, avant de dévaler en petites cascades entre les rochers. Son nom signifie « la tête de l'eau » : depuis des siècles, elle alimente la ville et offre un coin de fraîcheur paisible.",
      "sections": [
        {
          "heading": "La source qui a fait naître la ville",
          "paragraphs": [
            "Chefchaouen s'est installée dans un repli des montagnes du Rif justement grâce à cette source. L'eau sort ici de la montagne et descend en petite rivière le long de la médina, côté est. Elle alimentait les maisons, les fontaines et les jardins, et explique la verdure et les terrasses de ce coin de la ville.",
            "Même par forte chaleur, le bruit de l'eau et l'ombre des arbres font de Ras el-Maa l'un des endroits les plus agréables de Chefchaouen."
          ]
        },
        {
          "heading": "Que voir à Ras el-Maa ?",
          "paragraphs": [
            "La petite cascade et le ruisseau limpide en sont le cœur, enjambés par de petits ponts et bordés de rochers où visiteurs et habitants s'assoient pour se rafraîchir les pieds. Un peu plus bas, des lavoirs traditionnels en pierre servent encore aux femmes du quartier pour laver linge et tapis dans l'eau courante : une scène de vie à observer avec respect, sans photographier les personnes de près.",
            "Des cafés simples et de petits restaurants ont installé leurs tables au bord de l'eau, parfaits pour un thé à la menthe ou un jus d'orange au son du ruisseau."
          ]
        },
        {
          "heading": "Cascade de Chefchaouen : à quoi s'attendre ?",
          "paragraphs": [
            "Beaucoup de visiteurs cherchent « la cascade de Chefchaouen ». Ras el-Maa est une petite cascade charmante, juste à côté de la médina, idéale pour une courte balade. Les grandes cascades et gorges spectaculaires de la région se trouvent à Akchour, dans la montagne, pour une excursion à part. Le débit de la source est plus fort après les pluies d'hiver et de printemps, plus faible à la fin d'un été sec."
          ]
        },
        {
          "heading": "Conseils pour la visite",
          "paragraphs": [
            "On rejoint Ras el-Maa à pied depuis la médina, en descendant les ruelles vers la porte est. Les rochers près de l'eau peuvent être glissants : prévoyez des chaussures qui accrochent. Tôt le matin, c'est le moment le plus calme ; en fin d'après-midi, l'endroit s'anime, car beaucoup partent de là vers la mosquée espagnole pour le coucher du soleil."
          ]
        },
        {
          "heading": "À combiner avec la mosquée espagnole et la médina",
          "paragraphs": [
            "Depuis Ras el-Maa, un pont puis un sentier montent sur la colline jusqu'à la mosquée espagnole, le point de vue incontournable au coucher du soleil sur la ville bleue. La place Outa el Hammam et la kasbah sont à quelques pas, de retour dans la médina. Le plus simple pour rejoindre Chefchaouen est un taxi privé depuis Tanger, Fès ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Que signifie Ras el-Maa ?",
          "a": "« La tête de l'eau » en arabe : c'est le nom de la source où la rivière de Chefchaouen sort de la montagne."
        },
        {
          "q": "Y a-t-il une cascade à Chefchaouen ?",
          "a": "Oui, une petite, à Ras el-Maa, au bord de la médina. Les grandes cascades de la région se trouvent à Akchour, hors de la ville."
        },
        {
          "q": "Peut-on se baigner à Ras el-Maa ?",
          "a": "Ce n'est pas un lieu de baignade : le ruisseau est peu profond et utilisé par les habitants. On s'assoit simplement au bord de l'eau."
        },
        {
          "q": "Comment aller à Ras el-Maa depuis la médina ?",
          "a": "À pied, en descendant les ruelles jusqu'au bord est de la médina, où se trouvent le ruisseau et les cafés."
        }
      ]
    }
  },
  "spanish-mosque-chefchaouen": {
    "en": {
      "name": "The Spanish Mosque, Chefchaouen",
      "title": "Spanish Mosque Chefchaouen: Sunset Viewpoint and Hike | AtlasTaxiTransfers",
      "description": "Spanish Mosque in Chefchaouen: the short hike from Ras el-Maa to the hilltop viewpoint for the sunset over the blue town, with tips. Book a taxi on WhatsApp.",
      "h1": "The Spanish Mosque, Chefchaouen's sunset viewpoint",
      "intro": "The Spanish Mosque in Chefchaouen is a small white mosque perched on the hill facing the town, and the best viewpoint over the blue medina. Walking up to it for the sunset has become a ritual for travellers, who watch the houses turn from blue to pink and gold as the light fades.",
      "sections": [
        {
          "heading": "Spanish Mosque Chefchaouen history",
          "paragraphs": [
            "The mosque was built by the Spanish administration during the protectorate, in the first half of the 20th century, when Chefchaouen was part of the Spanish zone of northern Morocco. Its simple whitewashed walls and square minaret stand alone on the hillside, east of the town.",
            "After independence, the building was little used and fell into disrepair, before being restored. Today it is above all a landmark and a viewpoint, loved by visitors and locals alike."
          ]
        },
        {
          "heading": "The hike up to the Spanish Mosque",
          "paragraphs": [
            "The path starts near Ras el-Maa spring, at the eastern edge of the medina. Cross the bridge over the stream, then follow the wide, partly stony trail that zigzags up the hillside through olive trees and wild plants. The walk is short and accessible to most people, but it climbs steadily and has little shade, so take your time.",
            "Along the way, the view keeps opening up over the blue houses, the kasbah and the mountains behind."
          ]
        },
        {
          "heading": "The best sunset viewpoint in Chefchaouen",
          "paragraphs": [
            "From the terrace around the mosque, the whole of Chefchaouen spreads out below, set against the peaks of the Rif. The town looks its best just before sunset, when the low light warms the blue walls and the first lamps come on in the lanes. Many people bring a snack and sit on the low walls to watch the show; the call to prayer rising from the town adds to the atmosphere."
          ]
        },
        {
          "heading": "Tips for the walk",
          "paragraphs": [
            "Wear good shoes and carry water, especially in summer. Leave early enough to arrive before the sun goes down, and bring a phone light for the walk back, as the path gets dark quickly. Is Chefchaouen safe? The path is popular and generally safe at sunset, when many people walk it; it is better to go in a group and avoid lingering alone after dark. Entry conditions to the mosque building may change, so check on site."
          ]
        },
        {
          "heading": "How many days in Chefchaouen?",
          "paragraphs": [
            "One full day lets you see the medina, Outa el Hammam square, Ras el-Maa and the Spanish Mosque at sunset; two or three days let you add a hike to the Akchour waterfalls and enjoy the slow pace of the town. The easiest way to reach Chefchaouen is by private taxi from Tangier, from Fès or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "How do you get to the Spanish Mosque in Chefchaouen?",
          "a": "On foot from Ras el-Maa spring: cross the bridge over the stream and follow the path up the hill facing the town."
        },
        {
          "q": "Is the hike to the Spanish Mosque difficult?",
          "a": "No, it is a short walk accessible to most people, but it climbs steadily with little shade. Good shoes and water are enough."
        },
        {
          "q": "Why is it called the Spanish Mosque?",
          "a": "Because it was built by the Spanish administration during the protectorate, in the first half of the 20th century."
        },
        {
          "q": "When is the best time to visit the Spanish Mosque?",
          "a": "Just before sunset, for the warm light over the blue medina. Bring a light for the walk back down."
        }
      ]
    },
    "fr": {
      "name": "La mosquée espagnole de Chefchaouen",
      "title": "Mosquée espagnole Chefchaouen : coucher de soleil et vue | AtlasTaxiTransfers",
      "description": "Mosquée espagnole de Chefchaouen : la courte montée depuis Ras el-Maa jusqu'au point de vue sur la ville bleue au coucher du soleil. Taxi privé par WhatsApp.",
      "h1": "La mosquée espagnole, le belvédère de Chefchaouen",
      "intro": "La mosquée espagnole de Chefchaouen est une petite mosquée blanche perchée sur la colline face à la ville, et le plus beau point de vue sur la médina bleue. Y monter au coucher du soleil est devenu un rituel pour les voyageurs, qui regardent les maisons passer du bleu au rose puis à l'or.",
      "sections": [
        {
          "heading": "Histoire de la mosquée espagnole",
          "paragraphs": [
            "La mosquée a été construite par l'administration espagnole pendant le protectorat, dans la première moitié du XXe siècle, quand Chefchaouen faisait partie de la zone espagnole du nord du Maroc. Ses murs blanchis et son minaret carré se dressent seuls sur le versant, à l'est de la ville.",
            "Après l'indépendance, le bâtiment est peu utilisé et se dégrade, avant d'être restauré. C'est aujourd'hui avant tout un repère et un belvédère, apprécié des visiteurs comme des habitants."
          ]
        },
        {
          "heading": "La randonnée jusqu'à la mosquée espagnole",
          "paragraphs": [
            "Le sentier part près de la source de Ras el-Maa, au bord est de la médina. Traversez le pont sur le ruisseau, puis suivez le large chemin, en partie caillouteux, qui monte en lacets parmi les oliviers et les plantes sauvages. La balade est courte et accessible à la plupart des gens, mais elle grimpe régulièrement et offre peu d'ombre : prenez votre temps.",
            "À chaque virage, la vue s'ouvre davantage sur les maisons bleues, la kasbah et les montagnes."
          ]
        },
        {
          "heading": "Le plus beau point de vue de Chefchaouen",
          "paragraphs": [
            "Depuis l'esplanade de la mosquée, tout Chefchaouen s'étale en contrebas, adossé aux sommets du Rif. La ville est à son plus beau juste avant le coucher du soleil, quand la lumière rasante réchauffe les murs bleus et que les premières lampes s'allument dans les ruelles. Beaucoup s'installent sur les murets avec un en-cas pour profiter du spectacle, porté par l'appel à la prière qui monte de la ville. Le matin, la lumière est plus douce et le sentier presque désert : une belle alternative pour les photos."
          ]
        },
        {
          "heading": "Conseils pour la montée",
          "paragraphs": [
            "Prévoyez de bonnes chaussures et de l'eau, surtout en été. Partez assez tôt pour arriver avant que le soleil ne se couche, et emportez une lampe pour la descente, car le chemin s'assombrit vite. Le sentier est fréquenté et généralement sûr au coucher du soleil ; mieux vaut toutefois y aller à plusieurs et ne pas s'attarder seul à la nuit tombée. Les conditions d'accès au bâtiment peuvent changer : renseignez-vous sur place."
          ]
        },
        {
          "heading": "Combien de jours à Chefchaouen ?",
          "paragraphs": [
            "Une journée complète permet de voir la médina, la place Outa el Hammam, Ras el-Maa et la mosquée espagnole au coucher du soleil ; deux ou trois jours laissent le temps d'ajouter la randonnée des cascades d'Akchour et de profiter du rythme paisible de la ville. Le plus simple pour rejoindre Chefchaouen est un taxi privé depuis Tanger, Fès ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Comment aller à la mosquée espagnole de Chefchaouen ?",
          "a": "À pied depuis la source de Ras el-Maa : traversez le pont sur le ruisseau et suivez le sentier qui monte sur la colline face à la ville."
        },
        {
          "q": "La montée à la mosquée espagnole est-elle difficile ?",
          "a": "Non, c'est une courte marche accessible à la plupart des gens, mais elle grimpe régulièrement et offre peu d'ombre."
        },
        {
          "q": "Pourquoi l'appelle-t-on la mosquée espagnole ?",
          "a": "Parce qu'elle a été construite par l'administration espagnole pendant le protectorat, dans la première moitié du XXe siècle."
        },
        {
          "q": "Quel est le meilleur moment pour y aller ?",
          "a": "Juste avant le coucher du soleil, pour la lumière chaude sur la médina bleue. Prévoyez une lampe pour redescendre."
        }
      ]
    }
  },
  "essaouira-medina": {
    "en": {
      "name": "Essaouira medina",
      "title": "Essaouira Medina: UNESCO Old Town of Mogador | AtlasTaxiTransfers",
      "description": "Essaouira medina, the old Mogador: straight lanes, thuya wood workshops, art galleries, spice souks and UNESCO heritage. Book a private taxi on WhatsApp.",
      "h1": "Essaouira medina, the old town of Mogador",
      "intro": "Essaouira medina is one of the most relaxed old towns in Morocco: a walled grid of white houses with blue shutters, straight lanes, art galleries and craft workshops, wrapped by ramparts against the Atlantic. Known in the past as Mogador, it is listed by UNESCO as a World Heritage site.",
      "sections": [
        {
          "heading": "Essaouira medina history",
          "paragraphs": [
            "The coast here has attracted sailors since Antiquity, and the Portuguese built a fort nearby in the 16th century. But the town you see today was founded in the 18th century by Sultan Sidi Mohammed ben Abdallah, who wanted a royal port open to foreign trade. He called on European engineers, among them the Frenchman Théodore Cornut, to design it.",
            "The result is a rare blend: a Moroccan medina laid out on a regular plan, with straight streets and squares, protected by sea ramparts in the European military style. Muslim, Jewish and foreign merchants lived side by side, and the town became a busy trading hub between Africa and Europe. Its old name, Mogador, is still used in the UNESCO listing."
          ]
        },
        {
          "heading": "What to see in the old town",
          "paragraphs": [
            "Enter through one of the old town gates, such as Bab Doukkala or Bab Sbaa, and follow the main avenue lined with shops. Side streets lead to the spice and food markets, the jewellers' souk and the old Jewish quarter, the Mellah, whose houses recall the town's mixed past. Place Moulay Hassan, by the sea, is the place to sit at a café and watch the seagulls.",
            "Under the ramparts of the Skala, workshops of thuya wood carvers fill the air with the scent of this local wood, turned into boxes, chess sets and inlaid furniture. Art galleries showcase painters from Essaouira, whose colourful naive style is famous across Morocco."
          ]
        },
        {
          "heading": "Shopping in the Essaouira medina market",
          "paragraphs": [
            "The souks of Essaouira are calmer than those of Marrakech, and sellers are generally less insistent, which makes shopping a pleasure. Look for thuya wood objects, argan oil and cosmetics from the region, silver jewellery, rugs, leather and spices. Bargaining is expected in most craft shops; take your time and stay friendly."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "The straight lanes make the medina easy to explore without a guide, and a simple map is enough. Essaouira is known as a windy city, so bring a light jacket even on sunny days. Is Essaouira safe? It has a reputation as one of the most laid-back towns in Morocco; usual city precautions are enough. Wear comfortable shoes and allow time to get lost in the side streets, where the most charming corners hide."
          ]
        },
        {
          "heading": "Things to see around the medina",
          "paragraphs": [
            "The medina sits between the fishing port, with its blue boats and fish market, the Skala ramparts and their bronze cannons, and the long sandy beach that curves south. Many visitors spend two or three days in Essaouira to enjoy its slow pace. The easiest way to get to Essaouira is by private taxi from Marrakech, from Agadir or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is the medina of Essaouira a UNESCO site?",
          "a": "Yes, the medina of Essaouira, formerly Mogador, is on the UNESCO World Heritage list as a well-preserved example of an 18th-century fortified port town."
        },
        {
          "q": "Why are the streets of Essaouira straight?",
          "a": "Because the town was designed in the 18th century on a regular plan by engineers working for the sultan, unlike older medinas that grew organically."
        },
        {
          "q": "Is Essaouira worth visiting?",
          "a": "Yes. Its relaxed medina, ocean ramparts, port, beach and art scene make it a favourite stop between Marrakech and Agadir."
        },
        {
          "q": "What are the Essaouira medina opening hours?",
          "a": "The medina is a living town open at all times. Shops, museums and galleries keep their own hours, which change, so check on site."
        }
      ]
    },
    "fr": {
      "name": "La médina d'Essaouira",
      "title": "Médina d'Essaouira : visite de l'ancienne Mogador | AtlasTaxiTransfers",
      "description": "Médina d'Essaouira, l'ancienne Mogador : ruelles droites, ateliers de thuya, galeries d'art, souks d'épices et patrimoine UNESCO. Taxi privé à réserver par WhatsApp.",
      "h1": "La médina d'Essaouira, l'ancienne Mogador",
      "intro": "La médina d'Essaouira est l'une des vieilles villes les plus paisibles du Maroc : un damier fortifié de maisons blanches aux volets bleus, de rues droites, de galeries d'art et d'ateliers d'artisans, enserré par des remparts face à l'Atlantique. Appelée autrefois Mogador, elle est inscrite au patrimoine mondial de l'UNESCO.",
      "sections": [
        {
          "heading": "Histoire de la médina d'Essaouira",
          "paragraphs": [
            "Cette côte attire les marins depuis l'Antiquité, et les Portugais y construisent un fort au XVIe siècle. Mais la ville actuelle est fondée au XVIIIe siècle par le sultan Sidi Mohammed ben Abdallah, qui veut un port royal ouvert au commerce étranger. Il fait appel à des ingénieurs européens, dont le Français Théodore Cornut, pour la dessiner.",
            "Le résultat est un mélange rare : une médina marocaine tracée selon un plan régulier, avec des rues droites et des places, protégée par des remparts maritimes à l'européenne. Commerçants musulmans, juifs et étrangers y vivent côte à côte, et la ville devient un grand comptoir entre l'Afrique et l'Europe. Son ancien nom, Mogador, figure toujours dans l'inscription de l'UNESCO."
          ]
        },
        {
          "heading": "Que voir dans la vieille ville ?",
          "paragraphs": [
            "Entrez par l'une des anciennes portes, comme Bab Doukkala ou Bab Sbaa, et suivez l'artère principale bordée de boutiques. Les rues voisines mènent aux marchés d'épices et d'alimentation, au souk des bijoutiers et à l'ancien quartier juif, le Mellah, dont les maisons rappellent le passé cosmopolite de la ville. Près de la mer, la place Moulay Hassan invite à s'asseoir en terrasse pour regarder les mouettes.",
            "Sous les remparts de la Skala, les ateliers des ébénistes du thuya embaument ce bois local, transformé en coffrets, jeux d'échecs et meubles marquetés. Les galeries exposent les peintres d'Essaouira, dont le style naïf et coloré est célèbre dans tout le Maroc."
          ]
        },
        {
          "heading": "Les souks et le shopping",
          "paragraphs": [
            "Les souks d'Essaouira sont plus calmes que ceux de Marrakech et les commerçants généralement moins insistants : faire du shopping y est un plaisir. Cherchez les objets en thuya, l'huile d'argan et les cosmétiques de la région, les bijoux en argent, les tapis, le cuir et les épices. Le marchandage est d'usage dans la plupart des boutiques d'artisanat : prenez votre temps et restez souriant."
          ]
        },
        {
          "heading": "Conseils pour visiter la médina",
          "paragraphs": [
            "Grâce à ses rues droites, la médina se visite facilement sans guide, un simple plan suffit. Essaouira est la « ville des vents » : prévoyez une petite veste, même par beau temps. La ville a la réputation d'être l'une des plus tranquilles du Maroc ; les précautions habituelles suffisent. Portez de bonnes chaussures et prenez le temps de vous perdre dans les ruelles, où se cachent les coins les plus charmants."
          ]
        },
        {
          "heading": "Que faire à Essaouira autour de la médina ?",
          "paragraphs": [
            "La médina est entourée du port de pêche, de ses barques bleues et de sa criée, des remparts de la Skala avec leurs canons de bronze, et de la longue plage de sable qui s'étire vers le sud. Beaucoup de visiteurs restent deux ou trois jours pour profiter du rythme de la ville. Le plus simple pour venir à Essaouira est un taxi privé depuis Marrakech, Agadir ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "La médina d'Essaouira est-elle classée par l'UNESCO ?",
          "a": "Oui, la médina d'Essaouira, ancienne Mogador, est inscrite au patrimoine mondial comme exemple remarquable de ville portuaire fortifiée du XVIIIe siècle."
        },
        {
          "q": "Pourquoi les rues d'Essaouira sont-elles droites ?",
          "a": "Parce que la ville a été dessinée au XVIIIe siècle selon un plan régulier par des ingénieurs au service du sultan, contrairement aux médinas plus anciennes."
        },
        {
          "q": "Que faire à Essaouira en un ou deux jours ?",
          "a": "Flâner dans la médina, longer la Skala, voir le port et ses barques bleues, puis marcher sur la plage au coucher du soleil."
        },
        {
          "q": "Quels sont les horaires de la médina d'Essaouira ?",
          "a": "La médina est une ville vivante, ouverte en permanence. Boutiques, musées et galeries ont leurs propres horaires, qui changent : vérifiez sur place."
        }
      ]
    }
  },
  "essaouira-beach": {
    "en": {
      "name": "Essaouira beach",
      "title": "Essaouira Beach: Kitesurf, Camel Rides and Walks | AtlasTaxiTransfers",
      "description": "Essaouira beach: a long sandy bay for walks, horse and camel rides, kitesurfing and windsurfing, with tips on wind and swimming. Book a taxi on WhatsApp.",
      "h1": "Essaouira beach, a long bay shaped by the wind",
      "intro": "Essaouira beach is a wide, golden bay that curves south from the ramparts of the medina, with the island of Mogador offshore. Shaped by the strong Atlantic wind, it is less a place for lazy sunbathing than for long walks, horse and camel rides, and some of the best kitesurfing and windsurfing in Morocco.",
      "sections": [
        {
          "heading": "A bay between the medina and the dunes",
          "paragraphs": [
            "The beach starts right at the foot of the old town and runs for a long way south, backed by a promenade near the town, then by dunes and scrubland further on. Offshore lie the Purpurarian Islands, with the main island of Mogador, a protected nature reserve and nesting site for the rare Eleonora's falcon. Landing on the islands is not allowed without special permission, but they make a beautiful backdrop.",
            "At the southern end of the bay, the small village of Diabat and the ruins of an old fort half-buried in the sand are a popular goal for a long walk or a ride."
          ]
        },
        {
          "heading": "Essaouira kitesurf and windsurf",
          "paragraphs": [
            "Essaouira is nicknamed the 'wind city', and the steady trade winds turn the bay into a playground for kitesurfers and windsurfers. Schools along the beach offer lessons and equipment rental for beginners and experienced riders. The wind is usually strongest in the warmer months, while calmer days in winter can suit surfers. Beginners should always learn with a school, as the wind and currents can be powerful."
          ]
        },
        {
          "heading": "Camel and horse rides on the beach",
          "paragraphs": [
            "Camel and horse rides along the sand are a classic of Essaouira beach, from a short ride to a longer outing towards Diabat and the dunes. Prices change and depend on the length of the ride, so agree on the price and the route before you start. Choose handlers whose animals look healthy and well cared for, and do not hesitate to say no if they do not."
          ]
        },
        {
          "heading": "Can you swim in Essaouira?",
          "paragraphs": [
            "Yes, on calmer days, especially near the town where the bay is more sheltered. The Atlantic water is cool all year, and waves and currents can be strong, so swim only where others do, follow the flags and lifeguards when present, and keep an eye on children. Because of the wind, a windbreak or a sheltered café terrace helps if you want to spend the afternoon on the sand. Normal swimwear is fine on the beach; cover up when you walk back into the medina."
          ]
        },
        {
          "heading": "Tips and nearby places",
          "paragraphs": [
            "Sunset is the most beautiful moment, when the light turns golden over the bay and the island. Beach cafés and restaurants near the town serve grilled fish and drinks. Combine the beach with the medina, the Skala ramparts and the fishing port, all within walking distance. Kite and surf fans also like Sidi Kaouki, a wild beach further south. The easiest way to get to Essaouira is by private taxi from Marrakech, from Agadir or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can you swim at Essaouira beach?",
          "a": "Yes, on calm days and near the town, but the water is cool and waves and currents can be strong. Swim where others do and follow any flags or lifeguards."
        },
        {
          "q": "When is the kitesurfing season in Essaouira?",
          "a": "The wind blows much of the year, and is usually strongest in the warmer months. Ask a local school about conditions for your level."
        },
        {
          "q": "Is a camel ride on Essaouira beach worth it?",
          "a": "It is a pleasant way to see the bay and the dunes. Agree on the price and route before starting, and choose well-cared-for animals."
        }
      ]
    },
    "fr": {
      "name": "La plage d'Essaouira",
      "title": "Plage d'Essaouira : kitesurf, balade à cheval et chameau | AtlasTaxiTransfers",
      "description": "Plage d'Essaouira : une longue baie de sable pour marcher, faire du cheval ou du chameau, du kitesurf et de la planche à voile. Réservez votre taxi par WhatsApp.",
      "h1": "La plage d'Essaouira, une longue baie sculptée par le vent",
      "intro": "La plage d'Essaouira est une large baie dorée qui s'étire vers le sud depuis les remparts de la médina, face à l'île de Mogador. Façonnée par le vent de l'Atlantique, elle se prête moins au farniente qu'aux longues marches, aux balades à cheval ou à dos de chameau, et à l'un des meilleurs spots de kitesurf et de planche à voile du Maroc.",
      "sections": [
        {
          "heading": "Une baie entre médina et dunes",
          "paragraphs": [
            "La plage commence au pied de la vieille ville et s'étend loin vers le sud, longée d'une promenade près du centre, puis de dunes et de broussailles. Au large, les îles Purpuraires, dont la principale est l'île de Mogador, forment une réserve naturelle où niche le rare faucon d'Éléonore. On ne peut pas y débarquer sans autorisation spéciale, mais elles composent un magnifique décor.",
            "Au bout de la baie, le petit village de Diabat et les ruines d'un ancien fort à moitié ensablé sont un but de promenade très apprécié, à pied ou à cheval."
          ]
        },
        {
          "heading": "Kitesurf et planche à voile à Essaouira",
          "paragraphs": [
            "Surnommée la « ville des vents », Essaouira profite d'alizés réguliers qui font de la baie un terrain de jeu pour les kitesurfeurs et les véliplanchistes. Les écoles installées sur la plage proposent cours et location de matériel, pour débutants comme pour confirmés. Le vent est en général le plus fort pendant la saison chaude, tandis que les journées plus calmes de l'hiver conviennent souvent au surf. Les débutants apprennent toujours avec une école, car vent et courants peuvent être puissants."
          ]
        },
        {
          "heading": "Balade à cheval et à dos de chameau",
          "paragraphs": [
            "Les balades à cheval ou à dos de chameau sur le sable sont un classique de la plage d'Essaouira, de la courte promenade à la sortie plus longue vers Diabat et les dunes. Les prix changent selon la durée : fixez le tarif et l'itinéraire avant de partir. Choisissez des loueurs dont les animaux semblent en bonne santé et bien soignés, et n'hésitez pas à refuser dans le cas contraire."
          ]
        },
        {
          "heading": "Peut-on se baigner à Essaouira ?",
          "paragraphs": [
            "Oui, les jours calmes, surtout près de la ville où la baie est plus abritée. L'eau de l'Atlantique reste fraîche toute l'année, et vagues et courants peuvent être forts : baignez-vous là où d'autres se baignent, respectez les drapeaux et les sauveteurs lorsqu'ils sont présents, et surveillez les enfants. Avec le vent, un paravent ou une terrasse abritée est bienvenu pour passer l'après-midi. Le maillot de bain est normal sur la plage ; couvrez-vous pour retourner dans la médina."
          ]
        },
        {
          "heading": "Conseils et alentours",
          "paragraphs": [
            "Le coucher du soleil est le plus beau moment, quand la lumière dore la baie et l'île. Les cafés et restaurants de plage près de la ville servent poisson grillé et boissons. Combinez la plage avec la médina, les remparts de la Skala et le port de pêche, accessibles à pied. Les amateurs de kite et de surf apprécient aussi Sidi Kaouki, une plage sauvage plus au sud. Le plus simple pour venir à Essaouira est un taxi privé depuis Marrakech, Agadir ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Peut-on se baigner à la plage d'Essaouira ?",
          "a": "Oui, par temps calme et près de la ville, mais l'eau est fraîche et les courants peuvent être forts. Baignez-vous là où d'autres se baignent et suivez les consignes de sécurité."
        },
        {
          "q": "Quelle est la meilleure saison pour le kitesurf à Essaouira ?",
          "a": "Le vent souffle une grande partie de l'année, en général plus fort pendant la saison chaude. Demandez conseil à une école locale selon votre niveau."
        },
        {
          "q": "Où faire une balade à cheval sur la plage d'Essaouira ?",
          "a": "Des loueurs proposent chevaux et chameaux sur la plage, avec des sorties vers Diabat et les dunes. Fixez le prix et le parcours avant de partir."
        }
      ]
    }
  },
  "gnaoua-festival": {
    "en": {
      "name": "Gnaoua festival",
      "title": "Gnaoua Festival Essaouira and the Gnawa Music Guide | AtlasTaxiTransfers",
      "description": "Gnaoua festival in Essaouira: open-air concerts of Gnawa and world music, the origin and instruments of Gnawa music, and visitor tips. Book a taxi on WhatsApp.",
      "h1": "The Gnaoua festival of Essaouira and the soul of Gnawa music",
      "intro": "The Gnaoua festival in Essaouira is one of the best-known music festivals in Africa, when the whole town vibrates to the deep bass of the guembri and the metallic rhythm of the qraqeb. Officially called the Gnaoua and World Music Festival, it brings Gnawa masters together with jazz, blues and world musicians on stages set up across the town.",
      "sections": [
        {
          "heading": "Gnawa music origin and meaning",
          "paragraphs": [
            "Gnawa (or Gnaoua) music was born among communities descended from people of sub-Saharan Africa who were brought to Morocco over the centuries, many of them in slavery. Over time it blended African rhythms with Sufi devotion to form a spiritual music, practised by brotherhoods led by a master musician, the maâlem.",
            "At its heart is the lila, a night-long ceremony of music, chants, colours and incense, where the music is believed to have a healing and spiritual power and dancers may enter trance. In recognition of this living tradition, Gnawa practices are listed by UNESCO as intangible cultural heritage of humanity."
          ]
        },
        {
          "heading": "Gnawa music instruments",
          "paragraphs": [
            "The guembri, also called sintir or hajhouj, is the soul of the music: a three-string lute with a long neck and a body covered with animal skin, played by the maâlem with a deep, hypnotic bass sound. Around him, musicians play the qraqeb, large iron castanets whose clatter drives the rhythm, and sometimes the tbel, a big drum. Call-and-response chants and spinning dances complete the scene, with musicians dressed in colourful robes and caps decorated with cowrie shells."
          ]
        },
        {
          "heading": "The Gnaoua festival in Essaouira",
          "paragraphs": [
            "The festival turned Essaouira into the world capital of Gnawa music. Big open-air concerts take place on stages in the town's main squares and by the sea, while smaller, more intimate concerts are held in historic venues of the medina. The magic happens in the fusions, when a Gnawa maâlem shares the stage with jazz, blues, rock or African musicians, improvising together in front of huge crowds.",
            "The festival is held once a year, and its dates and programme change from one edition to the next. Always check the official festival website for this year's programme before planning your trip."
          ]
        },
        {
          "heading": "Tips for festival visitors",
          "paragraphs": [
            "During the festival, Essaouira welcomes many more visitors than usual, so book your accommodation and transport well in advance. The main concerts are crowded: keep an eye on your belongings, agree on a meeting point with your group and stay hydrated. Bring a warm layer for the evenings, as the wind from the ocean can be cool. Early in the day, you may catch musicians rehearsing or playing informally in the lanes of the medina."
          ]
        },
        {
          "heading": "Hearing Gnawa music the rest of the year",
          "paragraphs": [
            "You do not need the festival to discover Gnawa music. In Essaouira, small Gnawa groups often play in cafés, restaurants and cultural houses of the medina, and in Marrakech Gnawa musicians perform on Jemaa el-Fna square. The easiest way to get to Essaouira, for the festival or any time, is by private taxi from Marrakech, from Agadir or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is Gnawa music?",
          "a": "A spiritual music of Moroccan brotherhoods descended from sub-Saharan Africans, mixing African rhythms and Sufi devotion, played on the guembri and qraqeb. It is listed by UNESCO as intangible cultural heritage."
        },
        {
          "q": "When is the Gnaoua festival in Essaouira?",
          "a": "It takes place once a year, but the dates change from one edition to the next. Please check the official festival website for this year's dates and programme."
        },
        {
          "q": "Where can you hear Gnawa music in Morocco?",
          "a": "In Essaouira, the home of the festival, where small groups often play in the medina, and in Marrakech on Jemaa el-Fna square. Gnawa brotherhoods also exist in other Moroccan cities."
        },
        {
          "q": "What instruments are used in Gnawa music?",
          "a": "Mainly the guembri, a three-string bass lute, and the qraqeb, large iron castanets, sometimes with a big drum called the tbel."
        }
      ]
    },
    "fr": {
      "name": "Festival Gnaoua",
      "title": "Festival Gnaoua Essaouira : guide de la musique gnawa | AtlasTaxiTransfers",
      "description": "Festival Gnaoua d'Essaouira : concerts en plein air de musique gnawa et musiques du monde, origines et instruments du gnawa, conseils. Taxi privé par WhatsApp.",
      "h1": "Le festival Gnaoua d'Essaouira et l'âme de la musique gnawa",
      "intro": "Le festival Gnaoua d'Essaouira est l'un des festivals de musique les plus célèbres d'Afrique : toute la ville vibre alors au son grave du guembri et au cliquetis métallique des qraqeb. De son nom officiel festival Gnaoua et Musiques du Monde, il réunit des maîtres gnawa et des musiciens de jazz, de blues et du monde entier sur des scènes dressées dans toute la ville.",
      "sections": [
        {
          "heading": "Musique gnaoua : origine et signification",
          "paragraphs": [
            "La musique gnaoua (ou gnawa) est née au sein de communautés descendant de populations d'Afrique subsaharienne amenées au Maroc au fil des siècles, souvent en esclavage. Elle a peu à peu mêlé rythmes africains et dévotion soufie pour devenir une musique spirituelle, pratiquée par des confréries guidées par un maître musicien, le maâlem.",
            "Au cœur de cette tradition se trouve la lila, une cérémonie nocturne de musique, de chants, de couleurs et d'encens, où l'on prête à la musique un pouvoir de guérison et où certains danseurs entrent en transe. Les pratiques gnawa sont inscrites par l'UNESCO au patrimoine culturel immatériel de l'humanité."
          ]
        },
        {
          "heading": "Les instruments de la musique gnawa",
          "paragraphs": [
            "Le guembri, appelé aussi sintir ou hajhouj, est l'âme de cette musique : un luth à trois cordes au long manche et à la caisse tendue de peau, dont le maâlem tire une basse profonde et hypnotique. Autour de lui, les musiciens jouent des qraqeb, grandes castagnettes en fer qui martèlent le rythme, parfois accompagnés du tbel, un grand tambour. Chants en question-réponse et danses tournoyantes complètent le tableau, avec des tenues colorées et des bonnets ornés de cauris."
          ]
        },
        {
          "heading": "Le festival Gnaoua et Musiques du Monde",
          "paragraphs": [
            "Le festival a fait d'Essaouira la capitale mondiale de la musique gnaoua. De grands concerts en plein air ont lieu sur des scènes installées sur les places principales et en bord de mer, tandis que des concerts plus intimistes se tiennent dans des lieux historiques de la médina. La magie naît des fusions, quand un maâlem gnawa partage la scène avec des musiciens de jazz, de blues, de rock ou d'Afrique, improvisant devant une foule immense.",
            "Le festival a lieu une fois par an, mais ses dates et sa programmation changent d'une édition à l'autre. Consultez toujours le site officiel du festival pour le programme de l'année avant d'organiser votre voyage."
          ]
        },
        {
          "heading": "Conseils pour les festivaliers",
          "paragraphs": [
            "Pendant le festival, Essaouira accueille beaucoup plus de visiteurs que d'habitude : réservez hébergement et transport longtemps à l'avance. Les grands concerts sont très fréquentés : surveillez vos affaires, convenez d'un point de rendez-vous avec votre groupe et buvez régulièrement. Prévoyez une couche chaude pour le soir, car le vent de l'océan peut être frais. En journée, on surprend parfois des musiciens qui répètent ou jouent librement dans les ruelles."
          ]
        },
        {
          "heading": "Écouter la musique gnaoua toute l'année",
          "paragraphs": [
            "Pas besoin du festival pour découvrir la musique gnaoua. À Essaouira, de petits groupes jouent souvent dans les cafés, restaurants et maisons culturelles de la médina, et à Marrakech, des musiciens gnawa se produisent sur la place Jemaa el-Fna. Le plus simple pour venir à Essaouira, pendant le festival ou à tout autre moment, est un taxi privé depuis Marrakech, Agadir ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce que la musique gnaoua ?",
          "a": "Une musique spirituelle de confréries marocaines descendant de populations d'Afrique subsaharienne, mêlant rythmes africains et soufisme, jouée au guembri et aux qraqeb. Elle est inscrite au patrimoine immatériel de l'UNESCO."
        },
        {
          "q": "Quelle est la date du festival Gnaoua d'Essaouira ?",
          "a": "Le festival a lieu une fois par an, mais ses dates changent d'une édition à l'autre. Consultez le site officiel du festival pour les dates et le programme de l'année."
        },
        {
          "q": "Où écouter de la musique gnaoua au Maroc ?",
          "a": "À Essaouira, berceau du festival, où de petits groupes jouent souvent dans la médina, et à Marrakech sur la place Jemaa el-Fna. Des confréries gnawa existent aussi dans d'autres villes du Maroc."
        },
        {
          "q": "Quels sont les instruments de la musique gnawa ?",
          "a": "Surtout le guembri, un luth basse à trois cordes, et les qraqeb, grandes castagnettes en fer, parfois avec un grand tambour, le tbel."
        }
      ]
    }
  },
  "el-jadida-beaches": {
    "en": {
      "name": "El Jadida beaches",
      "title": "El Jadida Beach and Sidi Bouzid: Atlantic Beach Guide | AtlasTaxiTransfers",
      "description": "El Jadida beach and Sidi Bouzid: the town beach by the Portuguese city, sunsets, surf and seafood cafés on the Atlantic, with tips. Book a taxi on WhatsApp.",
      "h1": "El Jadida beach guide, from the town beach to Sidi Bouzid",
      "intro": "El Jadida beach stretches along the Atlantic right next to the old Portuguese city, and a little further south lies Sidi Bouzid, the town's favourite spot for sunsets, surf and seafood. Together they make El Jadida one of the most popular seaside towns for Moroccan families in summer.",
      "sections": [
        {
          "heading": "A seaside town with a Portuguese past",
          "paragraphs": [
            "El Jadida means 'the new one' in Arabic. The Portuguese, who built the fortified town of Mazagan here in the 16th century, left behind ramparts and a famous underground cistern, today listed by UNESCO as the Portuguese City of Mazagan. After the Portuguese left, the town was rebuilt and renamed, and it grew into a busy port and a beach resort for people from Casablanca, Marrakech and the interior.",
            "The beaches are the other face of El Jadida: wide, sandy and lively, with a relaxed, local atmosphere that feels far from the big tourist resorts."
          ]
        },
        {
          "heading": "The town beach of El Jadida",
          "paragraphs": [
            "The main beach runs along the seafront promenade, close to the centre and the Portuguese City. It is wide and sandy, with space for football games, family picnics and long walks at low tide. In the evening, the promenade fills with families enjoying the breeze, ice creams and grilled corn. It is the easiest beach to reach if you are staying in town or visiting the old city."
          ]
        },
        {
          "heading": "Sidi Bouzid beach",
          "paragraphs": [
            "Just south of the town, Sidi Bouzid is the beach locals love for its setting and its sunsets. Cafés and restaurants line the seafront here, with terraces looking straight over the ocean, perfect for a mint tea or a plate of fish as the sun goes down. Sidi Bouzid is also El Jadida's main surf spot, with waves suited to beginners on calmer days and schools offering lessons.",
            "North of the town, towards Azemmour, Haouzia beach is a long, quieter stretch of sand next to a large golf and beach resort, for those looking for more space."
          ]
        },
        {
          "heading": "Tips for the beaches of El Jadida",
          "paragraphs": [
            "El Jadida is very busy in summer, when Moroccan families come for their holidays; in spring and autumn the beaches are much calmer. The Atlantic can be powerful, with waves and currents: swim only in supervised areas when lifeguards are present, follow the flags and watch children closely. Bring sun protection and a windbreak or parasol. Beachwear is normal on the sand; cover up when you go back into town."
          ]
        },
        {
          "heading": "Things to do in El Jadida besides the beach",
          "paragraphs": [
            "Combine a day at the beach with a walk on the ramparts of the Portuguese City and a visit to its cistern, where light falls through the vaulted ceiling onto the water. The white old town of Azemmour, on the Oum Er-Rbia river, is close by. The easiest way to get to El Jadida is by private taxi from Casablanca or from Casablanca airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is the best beach in El Jadida?",
          "a": "Sidi Bouzid, just south of the town, is the favourite for its sunset terraces and surf. The town beach is the most convenient, and Haouzia, to the north, is quieter."
        },
        {
          "q": "Can you swim at El Jadida beach?",
          "a": "Yes, especially in summer in supervised areas. The Atlantic can have strong currents, so follow the flags and lifeguards' instructions."
        },
        {
          "q": "Is El Jadida worth visiting?",
          "a": "Yes, for its UNESCO-listed Portuguese City, its relaxed beaches and its seafood, all close to Casablanca."
        },
        {
          "q": "What does El Jadida mean?",
          "a": "It means 'the new one' in Arabic, the name given to the town when it was rebuilt after the Portuguese period, when it was called Mazagan."
        }
      ]
    },
    "fr": {
      "name": "Les plages d'El Jadida",
      "title": "Plage El Jadida et Sidi Bouzid : guide des plages | AtlasTaxiTransfers",
      "description": "Plage d'El Jadida et Sidi Bouzid : la plage de la ville près de la cité portugaise, couchers de soleil, surf et cafés face à l'Atlantique. Réservez un taxi par WhatsApp.",
      "h1": "Plage d'El Jadida et Sidi Bouzid, les plages de la ville",
      "intro": "La plage d'El Jadida s'étire le long de l'Atlantique, juste à côté de l'ancienne cité portugaise, et un peu plus au sud se trouve Sidi Bouzid, le coin préféré des habitants pour le coucher du soleil, le surf et le poisson frais. Ensemble, elles font d'El Jadida l'une des stations balnéaires les plus prisées des familles marocaines en été.",
      "sections": [
        {
          "heading": "Une ville balnéaire au passé portugais",
          "paragraphs": [
            "El Jadida signifie « la nouvelle » en arabe. Les Portugais, qui ont bâti ici la ville fortifiée de Mazagan au XVIe siècle, ont laissé des remparts et une célèbre citerne souterraine, aujourd'hui inscrites au patrimoine mondial de l'UNESCO sous le nom de Cité portugaise de Mazagan. Après leur départ, la ville est reconstruite et renommée, puis devient un port actif et une station balnéaire pour les habitants de Casablanca, de Marrakech et de l'intérieur.",
            "Les plages sont l'autre visage d'El Jadida : larges, sablonneuses et animées, avec une ambiance détendue et locale, loin des grandes stations touristiques."
          ]
        },
        {
          "heading": "La plage de la ville",
          "paragraphs": [
            "La plage principale longe la promenade du front de mer, près du centre et de la cité portugaise. Large et sablonneuse, elle laisse de la place aux parties de football, aux pique-niques en famille et aux longues marches à marée basse. Le soir, la promenade se remplit de familles qui profitent de la brise, des glaces et du maïs grillé. C'est la plage la plus facile d'accès si vous logez en ville ou visitez la vieille cité."
          ]
        },
        {
          "heading": "La plage de Sidi Bouzid",
          "paragraphs": [
            "Juste au sud de la ville, Sidi Bouzid est la plage que les Jdidis adorent pour son cadre et ses couchers de soleil. Cafés et restaurants bordent ici le front de mer, avec des terrasses face à l'océan, parfaites pour un thé à la menthe ou un plat de poisson au soleil couchant. Sidi Bouzid est aussi le principal spot de surf d'El Jadida, avec des vagues adaptées aux débutants les jours calmes et des écoles qui donnent des cours.",
            "Au nord de la ville, en direction d'Azemmour, la plage de Haouzia déroule un long ruban de sable plus tranquille, près d'un grand complexe de golf et de plage."
          ]
        },
        {
          "heading": "Conseils pour les plages d'El Jadida",
          "paragraphs": [
            "El Jadida est très fréquentée en été, quand les familles marocaines y passent leurs vacances ; au printemps et en automne, les plages sont bien plus calmes. L'Atlantique peut être puissant, avec vagues et courants : baignez-vous dans les zones surveillées quand les sauveteurs sont présents, respectez les drapeaux et surveillez les enfants. Pensez à la protection solaire et à un parasol ou un paravent. Le maillot est normal sur le sable ; couvrez-vous pour retourner en ville."
          ]
        },
        {
          "heading": "Que voir à El Jadida après la plage ?",
          "paragraphs": [
            "Associez une journée de plage à une balade sur les remparts de la cité portugaise et à la visite de sa citerne, où la lumière tombe de la voûte sur l'eau. La vieille ville blanche d'Azemmour, au bord de l'Oum Er-Rbia, est toute proche. Le plus simple pour rejoindre El Jadida est un taxi privé depuis Casablanca ou l'aéroport de Casablanca."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelle est la meilleure plage d'El Jadida ?",
          "a": "Sidi Bouzid, juste au sud de la ville, est la préférée pour ses terrasses au coucher du soleil et son surf. La plage de la ville est la plus pratique, et Haouzia, au nord, la plus tranquille."
        },
        {
          "q": "Peut-on se baigner à la plage d'El Jadida ?",
          "a": "Oui, surtout en été dans les zones surveillées. L'Atlantique peut avoir de forts courants : suivez les drapeaux et les consignes des sauveteurs."
        },
        {
          "q": "Que signifie El Jadida ?",
          "a": "« La nouvelle » en arabe : c'est le nom donné à la ville reconstruite après la période portugaise, quand elle s'appelait Mazagan."
        }
      ]
    }
  },
  "azemmour": {
    "en": {
      "name": "Azemmour",
      "title": "Azemmour, Morocco: Old Medina on the Oum Er-Rbia | AtlasTaxiTransfers",
      "description": "Azemmour, Morocco: a quiet white medina on the Oum Er-Rbia river near El Jadida, with Portuguese walls, artists and a long history. Book a private taxi on WhatsApp.",
      "h1": "Azemmour, the white town above the Oum Er-Rbia",
      "intro": "Azemmour is a small town in Morocco whose white medina rises on a cliff above the Oum Er-Rbia, one of the country's great rivers, close to where it meets the Atlantic. Far quieter than its neighbour El Jadida, it is a place of old walls, artists' studios and peaceful lanes, perfect for a slow half-day visit.",
      "sections": [
        {
          "heading": "Azemmour history",
          "paragraphs": [
            "Azemmour is one of the oldest towns on this coast, settled since ancient times thanks to the river and its fertile banks. In the 16th century, the Portuguese occupied it for a few decades and strengthened its walls, before leaving for their new fortress at Mazagan, today's El Jadida.",
            "The town is also the birthplace of a remarkable traveller: Mustafa al-Azemmouri, known in Spanish as Estevanico. Taken to Spain as a slave, he took part in a Spanish expedition to Florida in the early 16th century and became one of its very few survivors, crossing on foot a vast part of what is now the southern United States and Mexico. He is remembered as one of the first Africans to explore North America."
          ]
        },
        {
          "heading": "The old medina of Azemmour",
          "paragraphs": [
            "The ancienne médina of Azemmour sits within thick ochre walls, with whitewashed houses and blue or green doors. Walk along the ramparts for a wonderful view over the wide brown river, the palm trees and the fields of the opposite bank. Inside the walls you will find the old Jewish quarter, the Mellah, small mosques and Dar el Baroud, an old fortified building whose name means 'house of gunpowder'.",
            "Some buildings are restored while others are crumbling, which gives the town an authentic, slightly melancholic charm."
          ]
        },
        {
          "heading": "Artists and crafts",
          "paragraphs": [
            "Azemmour has long attracted painters and artists, drawn by its light and calm. You will find small galleries and studios in the medina, and painted details on walls and doors. The town is also known for Azemmour embroidery, a traditional style of needlework with stylised animals and plants, which you may still see in local shops and cooperatives."
          ]
        },
        {
          "heading": "Tips for visiting Azemmour",
          "paragraphs": [
            "The medina is small and quiet, easy to explore on your own in a couple of hours. Wear comfortable shoes for the uneven paving and dress respectfully, as this is a traditional town with few tourists. Morning and late afternoon offer the best light over the river. Simple cafés near the medina serve mint tea and local dishes. Ask before photographing people."
          ]
        },
        {
          "heading": "Azemmour and the beach",
          "paragraphs": [
            "Azemmour lies near the coast: Haouzia beach, a long stretch of Atlantic sand, runs between the mouth of the Oum Er-Rbia and El Jadida. Many visitors combine Azemmour with the Portuguese City of El Jadida and its cistern on the same day. The easiest way to get to Azemmour is by private taxi from Casablanca, from El Jadida or from Casablanca airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Azemmour worth visiting?",
          "a": "Yes, for travellers who like quiet, authentic places: its white medina on the river, its ramparts and its artistic atmosphere make a lovely half-day trip, often combined with El Jadida."
        },
        {
          "q": "Who was Estevanico of Azemmour?",
          "a": "Mustafa al-Azemmouri, called Estevanico, was born in Azemmour and became one of the few survivors of a 16th-century Spanish expedition to North America, which he crossed on foot."
        },
        {
          "q": "What river flows through Azemmour?",
          "a": "The Oum Er-Rbia, one of the longest rivers in Morocco, which reaches the Atlantic just below the town."
        },
        {
          "q": "Is there a beach in Azemmour?",
          "a": "Yes, Haouzia beach stretches along the coast between Azemmour and El Jadida."
        }
      ]
    },
    "fr": {
      "name": "Azemmour",
      "title": "Azemmour, Maroc : la médina blanche sur l'Oum Er-Rbia | AtlasTaxiTransfers",
      "description": "Azemmour, Maroc : une paisible médina blanche au bord de l'Oum Er-Rbia, près d'El Jadida, avec remparts, artistes et longue histoire. Taxi privé par WhatsApp.",
      "h1": "Azemmour, la ville blanche au-dessus de l'Oum Er-Rbia",
      "intro": "Azemmour est une petite ville du Maroc dont la médina blanche se dresse sur une falaise au-dessus de l'Oum Er-Rbia, l'un des grands fleuves du pays, tout près de son embouchure sur l'Atlantique. Bien plus calme que sa voisine El Jadida, c'est une ville de vieux remparts, d'ateliers d'artistes et de ruelles paisibles, idéale pour une visite sans hâte.",
      "sections": [
        {
          "heading": "Histoire d'Azemmour",
          "paragraphs": [
            "Azemmour est l'une des plus anciennes villes de cette côte, habitée depuis l'Antiquité grâce au fleuve et à ses rives fertiles. Au XVIe siècle, les Portugais l'occupent quelques décennies et renforcent ses murailles, avant de partir pour leur nouvelle forteresse de Mazagan, l'actuelle El Jadida.",
            "La ville a aussi vu naître un voyageur hors du commun : Mustafa al-Azemmouri, connu en espagnol sous le nom d'Estevanico. Emmené en Espagne comme esclave, il participe au début du XVIe siècle à une expédition espagnole vers la Floride et devient l'un de ses très rares survivants, traversant à pied une immense partie du sud des actuels États-Unis et du Mexique. On le considère comme l'un des premiers Africains à avoir exploré l'Amérique du Nord."
          ]
        },
        {
          "heading": "L'ancienne médina d'Azemmour",
          "paragraphs": [
            "L'ancienne médina d'Azemmour s'abrite derrière d'épais remparts ocre, avec ses maisons blanchies à la chaux et ses portes bleues ou vertes. Marchez sur les remparts pour une vue superbe sur le large fleuve brun, les palmiers et les champs de l'autre rive. À l'intérieur des murs, on découvre l'ancien quartier juif, le Mellah, de petites mosquées et Dar el Baroud, un ancien bâtiment fortifié dont le nom signifie « la maison de la poudre ».",
            "Certaines maisons sont restaurées, d'autres tombent en ruine, ce qui donne à la ville un charme authentique, un peu mélancolique."
          ]
        },
        {
          "heading": "Artistes et artisanat",
          "paragraphs": [
            "Azemmour attire depuis longtemps peintres et artistes, séduits par sa lumière et son calme. On trouve dans la médina de petites galeries et des ateliers, et des détails peints sur les murs et les portes. La ville est aussi connue pour la broderie d'Azemmour, un style traditionnel aux motifs d'animaux et de plantes stylisés, qu'on peut encore voir dans les boutiques et coopératives locales."
          ]
        },
        {
          "heading": "Que voir à Azemmour : conseils de visite",
          "paragraphs": [
            "La médina est petite et tranquille, facile à découvrir seul en une matinée ou un après-midi. Portez de bonnes chaussures pour les pavés irréguliers et une tenue correcte, car c'est une ville traditionnelle, peu touristique. Le matin et la fin d'après-midi offrent la plus belle lumière sur le fleuve. De simples cafés près de la médina servent thé à la menthe et plats locaux. Demandez avant de photographier les habitants."
          ]
        },
        {
          "heading": "Azemmour et la plage",
          "paragraphs": [
            "Azemmour est proche de la côte : la plage de Haouzia, long ruban de sable atlantique, s'étend entre l'embouchure de l'Oum Er-Rbia et El Jadida. Beaucoup de visiteurs associent Azemmour à la cité portugaise d'El Jadida et à sa citerne dans la même journée. Le plus simple pour rejoindre Azemmour est un taxi privé depuis Casablanca, El Jadida ou l'aéroport de Casablanca."
          ]
        }
      ],
      "faq": [
        {
          "q": "Azemmour vaut-elle la visite ?",
          "a": "Oui, pour les voyageurs qui aiment les lieux calmes et authentiques : sa médina blanche sur le fleuve, ses remparts et son ambiance artistique en font une belle étape, souvent combinée avec El Jadida."
        },
        {
          "q": "Qui était Estevanico d'Azemmour ?",
          "a": "Mustafa al-Azemmouri, dit Estevanico, est né à Azemmour et fut l'un des rares survivants d'une expédition espagnole du XVIe siècle en Amérique du Nord, qu'il traversa à pied."
        },
        {
          "q": "Quel fleuve traverse Azemmour ?",
          "a": "L'Oum Er-Rbia, l'un des plus longs fleuves du Maroc, qui rejoint l'Atlantique juste en aval de la ville."
        },
        {
          "q": "Y a-t-il une plage à Azemmour ?",
          "a": "Oui, la plage de Haouzia s'étend le long de la côte entre Azemmour et El Jadida."
        }
      ]
    }
  },
  "agadir-beach": {
    "en": {
      "name": "Agadir beach and promenade",
      "title": "Agadir Beach and Promenade: Swimming and Seafront Guide | AtlasTaxiTransfers",
      "description": "Agadir beach and its seafront promenade: swimming in the bay, cafés on the corniche, sunset walks and safety tips. Book a private taxi to the beach by WhatsApp.",
      "h1": "Agadir beach and its seafront promenade",
      "intro": "Agadir beach is the long, sandy bay that made the city one of Morocco's favourite seaside resorts. Behind it runs a wide seafront promenade, the corniche, lined with cafés, restaurants and hotels, where locals and visitors walk from morning until late at night.",
      "sections": [
        {
          "heading": "A sheltered bay at the foot of the Atlas",
          "paragraphs": [
            "The beach curves along the bay between the marina and the hill of Agadir Oufella to the north and the river mouth of the Souss to the south. The sand is fine, flat and very wide, so even busy days never feel crowded for long. The bay is more sheltered than many beaches of the Atlantic coast, which is one reason why Agadir became a resort for families and winter sun seekers.",
            "After the earthquake of 1960 destroyed most of the old city, Agadir was rebuilt as a modern town facing the sea, and the beachfront became its living room. Palm trees, gardens and low buildings give it a relaxed, open feel quite different from the medinas of the interior."
          ]
        },
        {
          "heading": "Walking the Agadir beach promenade",
          "paragraphs": [
            "The Agadir corniche is a paved promenade that follows the beach for a long way, with benches, lawns and playgrounds along it. In the morning it belongs to joggers and cyclists; in the afternoon families come down for a stroll and an ice cream; at sunset the whole city seems to be out. The northern part, close to the marina, has the most cafés and terraces, while the southern part, near the big hotels, is quieter.",
            "Along the promenade restaurants serve grilled fish, tagines, pizza and international dishes, often with a view of the sea. On the sand, horse and camel rides are offered, and you can rent a sunbed and a parasol in front of the beach clubs."
          ]
        },
        {
          "heading": "Can you swim in the sea in Agadir?",
          "paragraphs": [
            "Yes, the bay is one of the best places on this coast for swimming, but it is still the Atlantic Ocean. The water is cool for much of the year and warmest at the end of summer and in early autumn. Waves are usually moderate, yet currents can be strong on some days, so stay in front of the supervised areas when they exist, respect the flags and keep an eye on children.",
            "Beginners also take their first surf lessons on the beach when the waves are small, while experienced surfers head north to the points of Taghazout."
          ]
        },
        {
          "heading": "Agadir beach at night and tips for your visit",
          "paragraphs": [
            "In the evening the promenade fills with families, groups of friends and street vendors, and the restaurants and bars along the beach stay lively. It is generally a busy and friendly place, but keep your phone and bag close, as in any crowded seafront. Swimming at night is not a good idea.",
            "The sun is strong all year: bring a hat, sunscreen and water. Dress code on the beach is relaxed, but cover up a little when you go into the town. The light is softest early in the morning and before sunset, the best moments for photos."
          ]
        },
        {
          "heading": "Nearby places to combine",
          "paragraphs": [
            "From the beach you can continue to the marina, climb to the kasbah of Agadir Oufella for the view over the bay, or head inland to Souk El Had. The easiest way to reach the beach from your hotel, Agadir airport or Taghazout is by private taxi."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Agadir beach safe to swim?",
          "a": "In normal conditions, yes: the bay is sheltered and popular with families. The Atlantic can still have strong currents, so follow the flags and any lifeguard instructions, and avoid swimming alone or after dark."
        },
        {
          "q": "What is the best beach in Agadir for swimming?",
          "a": "The main city beach in the bay is the easiest choice, with calm water on most days, cafés and facilities nearby. The beaches north towards Taghazout have more waves and suit surfers better."
        },
        {
          "q": "Is Agadir beach busy at night?",
          "a": "Yes, the promenade is one of the liveliest places in the city in the evening, with families walking, restaurants open and music from the beach bars."
        },
        {
          "q": "Can you walk along the whole Agadir beach?",
          "a": "Yes, the promenade and the sand let you walk along most of the bay, from the marina in the north towards the quieter southern end."
        }
      ]
    },
    "fr": {
      "name": "La plage et la promenade d'Agadir",
      "title": "Plage d'Agadir et corniche : baignade et front de mer | AtlasTaxiTransfers",
      "description": "Plage d'Agadir et corniche : baignade dans la baie, cafés du front de mer, balade au coucher du soleil et conseils pratiques. Réservez un taxi privé sur WhatsApp.",
      "h1": "La plage d'Agadir et sa corniche",
      "intro": "La plage d'Agadir, c'est cette longue baie de sable fin qui a fait de la ville l'une des stations balnéaires préférées du Maroc. Juste derrière s'étire la corniche, une large promenade bordée de cafés, de restaurants et d'hôtels, où l'on se balade du matin jusque tard dans la soirée.",
      "sections": [
        {
          "heading": "Une baie abritée au pied de l'Atlas",
          "paragraphs": [
            "La plage dessine un arc entre la marina et la colline d'Agadir Oufella, au nord, et l'embouchure de l'oued Souss, au sud. Le sable est fin, plat et très large : même les jours d'affluence, on trouve facilement sa place. La baie est mieux protégée que bien des plages de la côte atlantique, ce qui explique en partie le succès d'Agadir auprès des familles et des amateurs de soleil d'hiver.",
            "Après le séisme de 1960, qui a détruit la plus grande partie de l'ancienne ville, Agadir a été reconstruite tournée vers la mer, et le front de mer est devenu son véritable salon. Palmiers, jardins et immeubles bas lui donnent une ambiance ouverte et détendue, bien loin des médinas de l'intérieur."
          ]
        },
        {
          "heading": "Se promener sur la corniche d'Agadir",
          "paragraphs": [
            "La corniche d'Agadir est une promenade piétonne qui longe la plage sur une bonne distance, avec bancs, pelouses et aires de jeux. Le matin, elle appartient aux joggeurs et aux cyclistes ; l'après-midi, les familles descendent pour une glace ; au coucher du soleil, toute la ville semble s'y retrouver. La partie nord, près de la marina, concentre le plus de cafés et de terrasses, tandis que le sud, du côté des grands hôtels, est plus calme.",
            "Les restaurants du bord de mer servent poisson grillé, tajines, pizzas et cuisine internationale, souvent avec vue sur l'océan. Sur le sable, on vous proposera des promenades à cheval ou à dos de dromadaire, et l'on peut louer transat et parasol devant les clubs de plage."
          ]
        },
        {
          "heading": "Baignade à Agadir : ce qu'il faut savoir",
          "paragraphs": [
            "La baie compte parmi les meilleurs endroits de la côte pour se baigner, mais c'est bien l'Atlantique : l'eau reste fraîche une grande partie de l'année et n'est vraiment douce qu'en fin d'été et au début de l'automne. Les vagues sont en général modérées, mais certains jours les courants peuvent être forts. Baignez-vous dans les zones surveillées quand il y en a, respectez les drapeaux et gardez un œil sur les enfants.",
            "Quand les vagues sont petites, la plage d'Agadir sert aussi de terrain d'initiation au surf ; les surfeurs confirmés, eux, filent vers les pointes de Taghazout, plus au nord."
          ]
        },
        {
          "heading": "La corniche d'Agadir la nuit et nos conseils",
          "paragraphs": [
            "Le soir, la promenade se remplit de familles, de bandes d'amis et de vendeurs ambulants, et les restaurants et bars de plage restent animés. L'ambiance est en général conviviale, mais gardez sac et téléphone près de vous, comme sur tout front de mer fréquenté. Évitez de vous baigner une fois la nuit tombée.",
            "Le soleil tape toute l'année : chapeau, crème solaire et eau sont indispensables. Sur la plage, la tenue est libre, mais couvrez-vous un peu pour aller en ville. La lumière la plus douce, idéale pour les photos, se trouve tôt le matin et juste avant le coucher du soleil."
          ]
        },
        {
          "heading": "À combiner avec la plage",
          "paragraphs": [
            "Depuis la plage, poursuivez vers la marina, montez à la kasbah d'Agadir Oufella pour la vue sur toute la baie, ou partez à l'intérieur de la ville vers le souk El Had. Le plus simple pour rejoindre la plage depuis votre hôtel, l'aéroport d'Agadir ou Taghazout reste le taxi privé."
          ]
        }
      ],
      "faq": [
        {
          "q": "Peut-on se baigner à Agadir ?",
          "a": "Oui, la baie est abritée et très fréquentée par les familles. L'Atlantique peut toutefois avoir des courants forts : suivez les drapeaux et les consignes des sauveteurs, et ne vous baignez ni seul ni de nuit."
        },
        {
          "q": "Quand l'eau est-elle la plus chaude pour la baignade à Agadir ?",
          "a": "En fin d'été et au début de l'automne. Le reste de l'année, l'eau reste fraîche, même quand l'air est doux."
        },
        {
          "q": "La corniche d'Agadir est-elle animée la nuit ?",
          "a": "Oui, c'est l'un des endroits les plus vivants de la ville en soirée, avec les familles en promenade, les restaurants ouverts et la musique des bars de plage."
        },
        {
          "q": "Peut-on surfer sur la plage d'Agadir ?",
          "a": "Oui, surtout pour débuter, quand les vagues sont petites. Les surfeurs plus expérimentés préfèrent les spots de Taghazout et de Tamraght, au nord de la ville."
        }
      ]
    }
  },
  "souk-el-had-agadir": {
    "en": {
      "name": "Souk El Had",
      "title": "Souk El Had Agadir: Market Guide, Gates and Tips | AtlasTaxiTransfers",
      "description": "Souk El Had Agadir: one of Morocco's biggest markets, with fruit, spices, argan oil and crafts, plus tips on gates and bargaining. Book a private taxi by WhatsApp.",
      "h1": "Souk El Had Agadir, the great market of the Souss",
      "intro": "Souk El Had Agadir is the city's huge walled market and one of the largest souks in Morocco. Behind its ochre walls and many gates, thousands of people come to buy fresh produce, spices, argan oil, clothes, household goods and crafts in a lively, very local atmosphere.",
      "sections": [
        {
          "heading": "Agadir's main market, for locals first",
          "paragraphs": [
            "Unlike the old souks of Marrakech or Fès, hidden in medieval lanes, Souk El Had is a modern market built inside a large rectangular enclosure. That makes it easier to explore, but no less colourful. It is above all the market where families from Agadir and the Souss valley do their shopping, so prices are less inflated and the pace is calmer than in the big tourist medinas.",
            "The name comes from the old tradition of weekly country markets, each named after the day it was held. Today the souk is a permanent market, and the name has stayed."
          ]
        },
        {
          "heading": "What to buy at Souk El Had",
          "paragraphs": [
            "The heart of the market is food: mountains of oranges, dates, figs and vegetables from the Souss plain, olives in every colour, fresh mint and the bright pyramids of the spice stalls. The region is the home of the argan tree, so this is a good place to find argan oil for cooking or cosmetics, and amlou, the local spread of argan oil, almonds and honey.",
            "Further in, you will find aisles of babouches, leather bags, djellabas and kaftans, carpets, pottery, lanterns, silver jewellery, wooden boxes and everyday kitchenware. Agadir market clothes and fabrics take up a whole area of their own."
          ]
        },
        {
          "heading": "Souk El Had gates and how to find your way",
          "paragraphs": [
            "The souk is surrounded by a wall pierced with numbered gates, and each part of the market is roughly organised by trade. Inside, the aisles look alike and it is easy to lose your sense of direction. Take a photo of the gate number where you entered: it is the simplest way to find your way out and to meet your driver afterwards.",
            "Small cafés and snack stalls inside and around the market serve mint tea, fresh juices and simple grilled dishes if you need a break."
          ]
        },
        {
          "heading": "Tips for shopping and opening times",
          "paragraphs": [
            "Bargaining is normal for crafts and souvenirs, less so for fruit and vegetables. Start lower than the price you are ready to pay, stay friendly and walk away if you are not happy. For argan oil, buying from a cooperative stand or a trusted shop is the best way to get the real product.",
            "The market does not open every day, and its hours change with the seasons and during Ramadan, so check locally before you go. Mornings are the most pleasant moment: cooler, with the freshest produce. Keep your wallet in a front pocket, as in any crowded market."
          ]
        },
        {
          "heading": "Souk agadir vs Marrakech, and what to combine",
          "paragraphs": [
            "If you have seen the souks of Marrakech, Souk El Had feels more relaxed and more practical, with fewer guides and more everyday life. Combine it with a visit to the Medina Polizzi or an afternoon on the beach. The souk is a short ride inland from the seafront hotels, and the easiest way to get there and back with your shopping is a private taxi."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Souk El Had open every day?",
          "a": "No, it closes one day a week, and opening times change with the seasons and during Ramadan. Ask your hotel or check locally before you go."
        },
        {
          "q": "What can you buy at Souk El Had Agadir?",
          "a": "Fruit, vegetables, spices, olives, argan oil and amlou, but also clothes, leather goods, carpets, pottery, lanterns and silver jewellery."
        },
        {
          "q": "Is Souk El Had better than the souks of Marrakech?",
          "a": "It is different: larger and more modern in layout, more local and calmer, with less pressure from sellers. Marrakech has more historic atmosphere."
        },
        {
          "q": "How do you find your way in Souk El Had?",
          "a": "Note the number of the gate you used to enter. The aisles look alike, and the gate number makes it easy to get out and meet your driver."
        }
      ]
    },
    "fr": {
      "name": "Souk El Had",
      "title": "Souk El Had Agadir : guide du grand marché | AtlasTaxiTransfers",
      "description": "Souk El Had Agadir : l'un des plus grands souks du Maroc, fruits, épices, huile d'argan et artisanat, avec nos conseils sur les portes. Taxi privé sur WhatsApp.",
      "h1": "Le Souk El Had d'Agadir, grand marché du Souss",
      "intro": "Le Souk El Had d'Agadir est l'immense marché fermé de la ville et l'un des plus grands souks du Maroc. Derrière ses murs ocre et ses nombreuses portes, on vient acheter produits frais, épices, huile d'argan, vêtements, articles de maison et artisanat dans une ambiance très locale.",
      "sections": [
        {
          "heading": "Le marché d'Agadir, d'abord celui des habitants",
          "paragraphs": [
            "Rien à voir avec les vieux souks de Marrakech ou de Fès, nichés dans des ruelles médiévales : le Souk El Had est un marché moderne, aménagé dans une vaste enceinte rectangulaire. On s'y repère plus facilement, mais il n'en est pas moins coloré. C'est avant tout là que les familles d'Agadir et de la vallée du Souss font leurs courses, si bien que les prix sont moins gonflés et le rythme plus tranquille que dans les grandes médinas touristiques.",
            "Son nom rappelle la tradition des souks hebdomadaires des campagnes, chacun désigné par le jour où il se tenait. Le marché est devenu permanent, mais le nom est resté."
          ]
        },
        {
          "heading": "Que trouver au souk d'Agadir ?",
          "paragraphs": [
            "Le cœur du marché, c'est l'alimentaire : montagnes d'oranges, de dattes, de figues et de légumes de la plaine du Souss, olives de toutes les couleurs, menthe fraîche et pyramides d'épices. La région est le pays de l'arganier : c'est un bon endroit pour trouver de l'huile d'argan alimentaire ou cosmétique, et de l'amlou, la pâte locale à base d'argan, d'amandes et de miel.",
            "Plus loin s'alignent babouches, sacs en cuir, djellabas et caftans, tapis, poteries, lanternes, bijoux en argent, boîtes en bois et ustensiles de cuisine. Les vêtements et les tissus occupent tout un quartier du souk."
          ]
        },
        {
          "heading": "Les portes du Souk El Had et le plan du marché",
          "paragraphs": [
            "Le souk est entouré d'un mur percé de portes numérotées, et chaque zone regroupe à peu près le même type de commerce. À l'intérieur, les allées se ressemblent et l'on perd vite le nord. Photographiez le numéro de la porte par laquelle vous êtes entré : c'est le moyen le plus simple de ressortir au bon endroit et de retrouver votre chauffeur.",
            "Des petits cafés et des stands de snacks, dedans comme autour du marché, servent thé à la menthe, jus frais et grillades simples pour une pause."
          ]
        },
        {
          "heading": "Horaires, ouverture et conseils d'achat",
          "paragraphs": [
            "Le marchandage est d'usage pour l'artisanat et les souvenirs, beaucoup moins pour les fruits et légumes. Proposez moins que ce que vous êtes prêt à payer, restez aimable et n'hésitez pas à partir si l'affaire ne vous convient pas. Pour l'huile d'argan, préférez un stand de coopérative ou une boutique de confiance.",
            "Le souk n'ouvre pas tous les jours, et ses horaires changent selon la saison et pendant le ramadan : renseignez-vous sur place avant d'y aller. Le matin reste le meilleur moment, plus frais et avec les produits du jour. Gardez votre portefeuille dans une poche avant, comme dans toute foule."
          ]
        },
        {
          "heading": "Souk d'Agadir ou souks de Marrakech ?",
          "paragraphs": [
            "Si vous connaissez Marrakech, le Souk El Had vous paraîtra plus détendu et plus pratique, avec moins de rabatteurs et davantage de vie quotidienne. Associez-le à la médina Polizzi ou à un après-midi à la plage. Le souk se trouve à l'intérieur de la ville, à l'écart du front de mer : le plus simple pour y aller et rentrer avec vos achats reste le taxi privé."
          ]
        }
      ],
      "faq": [
        {
          "q": "Le Souk El Had d'Agadir est-il ouvert tous les jours ?",
          "a": "Non, il ferme un jour par semaine, et ses horaires varient selon la saison et pendant le ramadan. Renseignez-vous auprès de votre hôtel ou sur place."
        },
        {
          "q": "Le souk d'Agadir est-il le plus grand du Maroc ?",
          "a": "Il compte parmi les plus grands souks du pays, avec des milliers d'échoppes réparties dans une immense enceinte."
        },
        {
          "q": "Que peut-on acheter au Souk El Had ?",
          "a": "Fruits, légumes, épices, olives, huile d'argan et amlou, mais aussi vêtements, maroquinerie, tapis, poteries, lanternes et bijoux en argent."
        },
        {
          "q": "Comment se repérer dans le Souk El Had ?",
          "a": "Notez le numéro de la porte par laquelle vous entrez : les allées se ressemblent, et ce numéro permet de ressortir au bon endroit et de retrouver votre chauffeur."
        }
      ]
    }
  },
  "agadir-marina": {
    "en": {
      "name": "Agadir marina",
      "title": "Agadir Marina: Restaurants, Boats and Evening Walks | AtlasTaxiTransfers",
      "description": "Agadir marina at the north end of the beach: restaurants with a view, boat trips, shops and relaxed evenings by the yachts. Book a private taxi there by WhatsApp.",
      "h1": "Agadir marina, restaurants and boats by the bay",
      "intro": "Agadir marina is the elegant harbour for yachts and pleasure boats at the northern end of the city's beach. Around its basin, restaurants, cafés and shops open onto the water, making it one of the most pleasant places in Agadir for a meal or an evening walk.",
      "sections": [
        {
          "heading": "A modern harbour below the kasbah hill",
          "paragraphs": [
            "The marina lies where the long beach ends, between the seafront promenade and the busy commercial and fishing port. Above it rises the hill of Agadir Oufella with its kasbah walls. Sailing boats and motor yachts are moored along the pontoons, surrounded by modern residences and arcades in a neat, car-free setting.",
            "It is a newer part of the city, very different from the souks, and many visitors come here simply to sit on a terrace and watch the boats and the light on the bay."
          ]
        },
        {
          "heading": "Agadir marina restaurants and cafés",
          "paragraphs": [
            "The quays are lined with restaurants for every taste: grilled fish and seafood, Moroccan dishes, Italian, Asian and international cuisine, as well as ice cream parlours and coffee shops. Many have terraces facing the water, which makes them some of the best restaurants with a view in Agadir, especially at sunset.",
            "For a simpler and very local seafood meal, the fishing port next door is known for its stalls where fish is grilled fresh from the boats."
          ]
        },
        {
          "heading": "Boat trips and things to do at the marina",
          "paragraphs": [
            "The marina is the departure point for boat trips along the bay and the coast, from relaxed cruises to sea fishing outings; conditions and programmes vary, so check them directly before booking. You can also browse the shops for clothes, souvenirs and beach gear, or simply walk along the pontoons.",
            "From the marina, the promenade leads south along the beach, so it is easy to combine a meal here with a seaside walk."
          ]
        },
        {
          "heading": "Agadir marina at night and tips for your visit",
          "paragraphs": [
            "In the evening the marina is calm and well lit, a favourite spot for couples and families after a day at the beach. Some bars and lounges keep the atmosphere going later. Terraces fill up quickly at sunset during the high season, so arrive a little early for a table by the water.",
            "Bring a light jacket: the breeze from the ocean can be cool in the evening, even after a hot day."
          ]
        },
        {
          "heading": "Nearby places to combine",
          "paragraphs": [
            "The marina sits at the foot of Agadir Oufella, so the viewpoint and the kasbah walls are a natural next stop, along with the fishing port and the beach promenade. The easiest way to reach the marina from your hotel, the airport or Taghazout is a private taxi."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is there to do at Agadir marina?",
          "a": "Eat at a terrace by the water, walk along the pontoons, browse the shops, take a boat trip along the coast or continue on foot to the beach promenade."
        },
        {
          "q": "Are there good fish restaurants at Agadir marina?",
          "a": "Yes, several restaurants around the basin specialise in fish and seafood, and the fishing port next door has simple stalls grilling the day's catch."
        },
        {
          "q": "Is Agadir marina nice at night?",
          "a": "Yes, it is one of the calmest and most pleasant places in the city in the evening, with lit quays, open restaurants and views of the bay."
        },
        {
          "q": "Can you take a boat trip from Agadir marina?",
          "a": "Yes, boat trips leave from the marina for a cruise in the bay or a sea fishing outing. Check the programme, the weather and the conditions directly with the operator before booking."
        }
      ]
    },
    "fr": {
      "name": "La marina d'Agadir",
      "title": "Marina d'Agadir : restaurants, bateaux et balades | AtlasTaxiTransfers",
      "description": "Marina d'Agadir, au nord de la plage : restaurants face à l'eau, sorties en bateau, boutiques et soirées au calme près des yachts. Taxi privé à réserver sur WhatsApp.",
      "h1": "La marina d'Agadir, entre restaurants et bateaux",
      "intro": "La marina d'Agadir est le port de plaisance de la ville, installé à l'extrémité nord de la grande plage. Autour de son bassin, restaurants, cafés et boutiques s'ouvrent sur l'eau : c'est l'un des coins les plus agréables d'Agadir pour un repas ou une balade du soir.",
      "sections": [
        {
          "heading": "Un port de plaisance au pied de la kasbah",
          "paragraphs": [
            "La marina occupe l'endroit où s'achève la plage, entre la promenade du front de mer et le port de commerce et de pêche. Juste au-dessus se dresse la colline d'Agadir Oufella et les murailles de sa kasbah. Voiliers et yachts sont amarrés le long des pontons, entourés de résidences modernes et d'arcades, dans un cadre soigné et sans voitures.",
            "C'est un quartier récent, à l'opposé de l'ambiance des souks, où beaucoup viennent simplement s'asseoir en terrasse pour regarder les bateaux et la lumière sur la baie."
          ]
        },
        {
          "heading": "Restaurants et cafés de la marina d'Agadir",
          "paragraphs": [
            "Les quais alignent des restaurants pour tous les goûts : poisson grillé et fruits de mer, cuisine marocaine, italienne, asiatique ou internationale, sans oublier glaciers et salons de café. Beaucoup ont une terrasse face à l'eau, parmi les plus belles vues de la ville au coucher du soleil.",
            "Pour un repas de poisson plus simple et très local, le port de pêche voisin est réputé pour ses petites gargotes où l'on grille le poisson tout juste débarqué."
          ]
        },
        {
          "heading": "Sorties en bateau et boutiques",
          "paragraphs": [
            "La marina est le point de départ des sorties en bateau dans la baie et le long de la côte, de la croisière tranquille à la pêche en mer ; les programmes varient, renseignez-vous directement avant de réserver. Les boutiques proposent vêtements, souvenirs et articles de plage, et l'on peut flâner le long des pontons.",
            "De la marina, la promenade file vers le sud le long de la plage : facile d'enchaîner déjeuner en terrasse et balade au bord de l'eau."
          ]
        },
        {
          "heading": "La marina le soir : ambiance et conseils",
          "paragraphs": [
            "Le soir, la marina est calme et bien éclairée, appréciée des couples et des familles après une journée de plage. Quelques bars et lounges prolongent la soirée. En haute saison, les terrasses se remplissent vite au coucher du soleil : arrivez un peu en avance pour une table au bord de l'eau.",
            "Prévoyez une petite veste : la brise de l'océan rafraîchit vite l'air le soir, même après une journée chaude."
          ]
        },
        {
          "heading": "À voir autour du port de plaisance",
          "paragraphs": [
            "La marina se trouve au pied d'Agadir Oufella : le belvédère et les remparts de la kasbah sont l'étape suivante idéale, tout comme le port de pêche et la corniche. Le plus simple pour rejoindre la marina depuis votre hôtel, l'aéroport ou Taghazout reste le taxi privé."
          ]
        }
      ],
      "faq": [
        {
          "q": "Que faire à la marina d'Agadir ?",
          "a": "Déjeuner ou dîner en terrasse face à l'eau, se promener sur les pontons, faire du shopping, partir en sortie en mer ou rejoindre à pied la promenade de la plage."
        },
        {
          "q": "Où manger du poisson à la marina d'Agadir ?",
          "a": "Plusieurs restaurants du bassin sont spécialisés dans le poisson et les fruits de mer, et le port de pêche voisin propose des gargotes simples qui grillent la pêche du jour."
        },
        {
          "q": "Peut-on faire une sortie en bateau depuis la marina d'Agadir ?",
          "a": "Oui, des sorties en mer partent de la marina, pour une croisière dans la baie ou une partie de pêche. Vérifiez le programme et les conditions directement avant de réserver."
        }
      ]
    }
  },
  "medina-polizzi-agadir": {
    "en": {
      "name": "Medina Polizzi",
      "title": "Medina Polizzi Agadir: The New Medina of Coco Polizzi | AtlasTaxiTransfers",
      "description": "Medina Polizzi Agadir: a medina rebuilt in the traditional way by Coco Polizzi, with craft workshops, gates and quiet lanes. Book a private taxi by WhatsApp.",
      "h1": "Medina Polizzi Agadir, a medina built by hand",
      "intro": "Medina Polizzi Agadir is a walled village of lanes, arches and workshops built in the traditional Moroccan way by the architect Coco Polizzi. Often simply called the medina of Agadir, it gives the city the kind of old quarter it lost in the earthquake of 1960.",
      "sections": [
        {
          "heading": "The story of the Agadir medina",
          "paragraphs": [
            "When the earthquake of 1960 destroyed Agadir, the old kasbah and the historic quarters disappeared with it, and the city was rebuilt in a modern style. Decades later, Coco Polizzi set out to recreate the spirit of a southern Moroccan medina on the edge of the city, in the area of Ben Sergao.",
            "The project relied on local craftsmen and traditional techniques: walls of stone and earth, wooden doors and ceilings, mosaics of zellige tiles, polished lime plaster and wrought iron. The result is a new medina that looks old, inspired by the villages and kasbahs of the Souss and the Anti-Atlas, and by Morocco's architectural heritage more widely."
          ]
        },
        {
          "heading": "What to see in Medina Polizzi",
          "paragraphs": [
            "Enter through the monumental gate and wander at your own pace through lanes, small squares and passageways, with ramparts, towers and carved doorways around every corner. The details are the real show: painted ceilings, fountains, mosaics and doors studded with metal.",
            "Many corners are occupied by workshops where craftsmen work in front of visitors: woodwork, pottery, jewellery, painting, leather and weaving. You can watch them, ask questions and buy directly from the makers, which makes the medina a good alternative to the busier souks."
          ]
        },
        {
          "heading": "Visiting the medina d'Agadir: tips",
          "paragraphs": [
            "The site is a private place with an entrance fee; prices and opening times change, so check them on site or with your hotel before going. Most visitors spend a relaxed morning or afternoon here, without any need to rush.",
            "Wear comfortable shoes for the cobbled lanes and bring a hat, as some squares have little shade. The medina is a photographer's favourite: the earth-coloured walls glow in the warm light of the late afternoon. Bargaining is possible in the shops, but gently, as many items are handmade on the spot."
          ]
        },
        {
          "heading": "Medina Polizzi or the souk?",
          "paragraphs": [
            "Medina Polizzi is a quiet, almost museum-like setting for architecture and crafts, while Souk El Had is the noisy, everyday market of the city. Both are worth seeing, and they fit well in the same day: start with the market in the morning, when the produce is fresh, then enjoy the calm of the medina in the softer light of the afternoon. You can add the Agadir Oufella viewpoint or the beach at sunset to complete the visit."
          ]
        },
        {
          "heading": "Getting to Medina Polizzi",
          "paragraphs": [
            "The medina lies south of the city centre, away from the beachfront hotels, and is easiest to reach by private taxi from Agadir, Taghazout or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Who built the medina of Agadir?",
          "a": "The architect Coco Polizzi, who designed it with local craftsmen using traditional techniques and materials, after the old quarters of Agadir were lost in the earthquake of 1960."
        },
        {
          "q": "Is Medina Polizzi worth visiting?",
          "a": "Yes, if you like architecture, crafts and quiet places. It is a calm, photogenic walk with workshops where you can watch artisans and buy from them directly."
        },
        {
          "q": "Is there an entrance fee for Medina Polizzi?",
          "a": "Yes, there is an entrance fee. Prices and opening times change, so check them on site or ask your hotel before going."
        },
        {
          "q": "Is Medina Polizzi a real old medina?",
          "a": "No, it is a recent creation, but it was built by hand with traditional materials and techniques, so it looks and feels like an old fortified village of southern Morocco."
        }
      ]
    },
    "fr": {
      "name": "Médina Polizzi",
      "title": "Médina Polizzi Agadir : la médina de Coco Polizzi | AtlasTaxiTransfers",
      "description": "Médina Polizzi à Agadir : une médina bâtie à l'ancienne par Coco Polizzi, avec ateliers d'artisans, remparts et ruelles calmes. Réservez un taxi privé sur WhatsApp.",
      "h1": "La médina Polizzi, la médina d'Agadir bâtie à la main",
      "intro": "La médina Polizzi est un village fortifié de ruelles, d'arcades et d'ateliers construit selon les techniques marocaines traditionnelles par l'architecte Coco Polizzi. Souvent appelée simplement la médina d'Agadir, elle rend à la ville un peu de l'âme des vieux quartiers disparus lors du séisme de 1960.",
      "sections": [
        {
          "heading": "L'histoire de la médina d'Agadir",
          "paragraphs": [
            "Quand le tremblement de terre de 1960 a rasé Agadir, la vieille kasbah et les quartiers anciens ont disparu, et la ville a été rebâtie dans un style moderne. Bien plus tard, Coco Polizzi a imaginé recréer l'esprit d'une médina du Sud marocain en bordure de la ville, du côté de Ben Sergao.",
            "Le chantier a fait appel à des artisans de la région et aux savoir-faire anciens : murs de pierre et de terre, portes et plafonds en bois, zelliges, enduits à la chaux polie, fer forgé. Le résultat : une médina neuve qui semble ancienne, inspirée des villages et des kasbahs du Souss et de l'Anti-Atlas, et plus largement du patrimoine architectural marocain."
          ]
        },
        {
          "heading": "Que voir dans la médina Polizzi ?",
          "paragraphs": [
            "On entre par une porte monumentale, puis on se perd volontiers entre ruelles, placettes et passages couverts, au milieu des remparts, des tours et des portes sculptées. Ici, ce sont les détails qui font le spectacle : plafonds peints, fontaines, mosaïques, portes cloutées de métal.",
            "De nombreux recoins abritent des ateliers où les artisans travaillent sous vos yeux : bois, poterie, bijoux, peinture, cuir, tissage. On peut les regarder, discuter et acheter directement auprès d'eux, une belle alternative aux souks plus agités."
          ]
        },
        {
          "heading": "Visiter la médina d'Agadir : horaires et conseils",
          "paragraphs": [
            "Le site est privé et l'entrée est payante ; tarifs et horaires évoluent, vérifiez-les sur place ou auprès de votre hôtel avant d'y aller. Pour la durée de visite, comptez une matinée ou un après-midi tranquille, sans vous presser.",
            "Prévoyez de bonnes chaussures pour les ruelles pavées et un chapeau, certaines places étant peu ombragées. Les photographes adorent l'endroit : les murs couleur terre s'embrasent dans la lumière de fin d'après-midi. On peut marchander dans les boutiques, mais avec mesure, beaucoup d'objets étant faits sur place."
          ]
        },
        {
          "heading": "Médina Polizzi ou souk El Had ?",
          "paragraphs": [
            "La médina Polizzi offre un cadre calme, presque muséal, consacré à l'architecture et à l'artisanat, tandis que le souk El Had est le marché bruyant et quotidien de la ville. Les deux valent le détour et se combinent bien dans la même journée, avec en prime le belvédère d'Agadir Oufella ou la plage au coucher du soleil."
          ]
        },
        {
          "heading": "Comment aller à la médina Polizzi ?",
          "paragraphs": [
            "La médina se trouve au sud du centre-ville, à l'écart des hôtels du front de mer : le plus simple est d'y aller en taxi privé depuis Agadir, Taghazout ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qui a construit la médina d'Agadir ?",
          "a": "L'architecte Coco Polizzi, avec des artisans locaux et selon des techniques et matériaux traditionnels, après la disparition des vieux quartiers d'Agadir lors du séisme de 1960."
        },
        {
          "q": "La médina Polizzi vaut-elle la visite ?",
          "a": "Oui, si vous aimez l'architecture, l'artisanat et les lieux calmes. La balade est paisible et photogénique, avec des ateliers où l'on peut voir les artisans et acheter chez eux."
        },
        {
          "q": "L'entrée de la médina d'Agadir est-elle payante ?",
          "a": "Oui. Les tarifs et les horaires changent : vérifiez-les sur place ou demandez à votre hôtel avant de partir."
        },
        {
          "q": "La médina Polizzi est-elle une vraie médina ancienne ?",
          "a": "Non, c'est une création récente, mais bâtie à la main avec des matériaux et des techniques traditionnels : on a vraiment l'impression de flâner dans un vieux village fortifié du Sud marocain."
        }
      ]
    }
  },
  "olhao-garden-agadir": {
    "en": {
      "name": "Olhao garden and Memories of Agadir",
      "title": "Olhao Garden Agadir and the Memoire d'Agadir Museum | AtlasTaxiTransfers",
      "description": "Olhao garden in Agadir, the Jardin Olhao: a shady park with the small Memoire d'Agadir museum on the 1960 earthquake. Book a private taxi there by WhatsApp.",
      "h1": "Olhao garden Agadir and the memory of the earthquake",
      "intro": "The Olhao garden in Agadir, known locally as the Jardin Olhao, is a quiet, shady park in the city centre. Inside its walls, the small museum Mémoire d'Agadir tells the story of the city before and after the earthquake of 1960, which changed Agadir forever.",
      "sections": [
        {
          "heading": "A garden named after a Portuguese town",
          "paragraphs": [
            "The garden takes its name from Olhão, a fishing town in the Algarve, in southern Portugal, linked to Agadir by a twinning. It is a calm green space in the middle of the modern city, with paths under the trees, flower beds, benches and a play area for children, surrounded by walls in a style inspired by the traditional architecture of the south.",
            "Families come here for a break in the shade, and it is a pleasant stop when the sun is strong on the beach."
          ]
        },
        {
          "heading": "The Memoire d'Agadir museum",
          "paragraphs": [
            "In a corner of the garden, the Mémoire d'Agadir is a small museum dedicated to the history of the city and above all to the earthquake. Its collection is mostly made of old photographs, documents and press clippings showing the lost quarters of old Agadir, the kasbah on its hill, the streets and the port, then the destruction and the rebuilding.",
            "The visit is short but moving. For many visitors it is the best way to understand why Agadir looks so different from other Moroccan cities, with its wide avenues and modern buildings instead of an old medina."
          ]
        },
        {
          "heading": "The Agadir earthquake of 1960",
          "paragraphs": [
            "The earthquake struck Agadir at night at the end of February 1960. Although it was not one of the strongest earthquakes on record, it was centred almost directly under the city and lasted only a few seconds, yet it destroyed most of the buildings and killed many thousands of people, a large share of the population at the time. The kasbah of Agadir Oufella and the old quarters were ruined.",
            "The city was then rebuilt a little further south under a new plan with rules for safer construction, and it grew into the modern resort known today. The hill of Agadir Oufella remains the main place of memory."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "The garden and the museum are close to the city's main avenues and easy to combine with shopping or a walk to the beach. Opening hours and any entrance fee for the museum change from time to time, so check on site before you go. Captions in the museum are not always available in every language, so a little background reading helps.",
            "Remember that the earthquake is still a painful memory for many families in Agadir: visit the museum with respect."
          ]
        },
        {
          "heading": "Nearby places to combine",
          "paragraphs": [
            "After the museum, climb to the kasbah of Agadir Oufella to see the hill where the old town stood, then end the day at the marina or on the beach promenade. A private taxi is the easiest way to link these places, or to reach the garden from your hotel or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "When was the earthquake in Agadir?",
          "a": "At the end of February 1960, at night. It destroyed most of the city and killed many thousands of people, and Agadir was rebuilt afterwards a little further south."
        },
        {
          "q": "What is the Memoire d'Agadir museum?",
          "a": "A small museum in the Olhao garden that shows old photographs and documents of Agadir before the earthquake, the destruction of 1960 and the rebuilding of the city."
        },
        {
          "q": "Why is it called the Olhao garden?",
          "a": "It is named after Olhão, a town in southern Portugal twinned with Agadir."
        },
        {
          "q": "What are the opening hours of the Jardin Olhao?",
          "a": "Opening hours change with the season and are best checked locally or with your hotel before you go."
        }
      ]
    },
    "fr": {
      "name": "Jardin Olhao et Mémoire d'Agadir",
      "title": "Jardin Olhao Agadir et musée Mémoire d'Agadir | AtlasTaxiTransfers",
      "description": "Jardin Olhao à Agadir : un parc ombragé au cœur de la ville et le petit musée Mémoire d'Agadir sur le séisme de 1960. Réservez votre taxi privé sur WhatsApp.",
      "h1": "Le jardin Olhao d'Agadir et la mémoire du séisme",
      "intro": "Le jardin Olhao, à Agadir, est un parc calme et ombragé en plein centre-ville. Entre ses murs, le petit musée Mémoire d'Agadir raconte la ville d'avant et d'après le tremblement de terre de 1960, qui a bouleversé son destin.",
      "sections": [
        {
          "heading": "Le jardin de Olhão, un nom venu du Portugal",
          "paragraphs": [
            "Le jardin doit son nom à Olhão, ville de pêcheurs de l'Algarve, dans le sud du Portugal, jumelée avec Agadir. C'est un îlot de verdure au milieu de la ville moderne : allées sous les arbres, massifs fleuris, bancs et aire de jeux pour les enfants, le tout entouré de murs inspirés de l'architecture traditionnelle du Sud.",
            "Les familles viennent y chercher l'ombre, et c'est une halte agréable quand le soleil tape trop fort sur la plage."
          ]
        },
        {
          "heading": "Le musée Mémoire d'Agadir",
          "paragraphs": [
            "Dans un coin du jardin, la Mémoire d'Agadir est un petit musée consacré à l'histoire de la ville et surtout au séisme. On y voit principalement des photographies anciennes, des documents et des coupures de presse : les quartiers disparus du vieil Agadir, la kasbah sur sa colline, les rues et le port, puis les ruines et la reconstruction.",
            "La visite est courte mais émouvante. C'est sans doute la meilleure façon de comprendre pourquoi Agadir ressemble si peu aux autres villes marocaines, avec ses larges avenues et ses immeubles modernes au lieu d'une vieille médina."
          ]
        },
        {
          "heading": "Le tremblement de terre d'Agadir en 1960",
          "paragraphs": [
            "Le séisme a frappé Agadir de nuit, à la fin du mois de février 1960. Sans être parmi les plus puissants jamais enregistrés, il s'est produit presque à la verticale de la ville et n'a duré que quelques secondes : la plupart des bâtiments se sont effondrés et des milliers d'habitants ont péri, une part importante de la population de l'époque. La kasbah d'Agadir Oufella et les vieux quartiers ont été détruits.",
            "La ville a ensuite été reconstruite un peu plus au sud, selon un nouveau plan et des règles de construction plus sûres, avant de devenir la station balnéaire que l'on connaît. La colline d'Agadir Oufella reste le principal lieu de mémoire."
          ]
        },
        {
          "heading": "Horaires et conseils de visite",
          "paragraphs": [
            "Le jardin et le musée sont proches des grandes avenues du centre, faciles à combiner avec du shopping ou une balade jusqu'à la plage. Les horaires et l'éventuel droit d'entrée du musée changent de temps en temps : vérifiez sur place avant d'y aller. Les légendes ne sont pas toujours traduites dans toutes les langues, un peu de lecture préalable aide.",
            "Le séisme reste une blessure pour bien des familles d'Agadir : visitez le musée avec respect."
          ]
        },
        {
          "heading": "À combiner avec le jardin Olhao",
          "paragraphs": [
            "Après le musée, montez à la kasbah d'Agadir Oufella pour voir la colline où se dressait la vieille ville, puis terminez la journée à la marina ou sur la corniche. Le taxi privé est le moyen le plus simple de relier ces lieux, ou de rejoindre le jardin depuis votre hôtel ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quand a eu lieu le tremblement de terre d'Agadir ?",
          "a": "À la fin du mois de février 1960, en pleine nuit. Il a détruit l'essentiel de la ville et fait des milliers de victimes ; Agadir a ensuite été reconstruite un peu plus au sud."
        },
        {
          "q": "Que voit-on au musée Mémoire d'Agadir ?",
          "a": "Des photographies et des documents anciens sur Agadir avant le séisme, sur la catastrophe de 1960 et sur la reconstruction de la ville."
        },
        {
          "q": "Pourquoi le jardin s'appelle-t-il Olhao ?",
          "a": "Il porte le nom d'Olhão, ville du sud du Portugal jumelée avec Agadir."
        },
        {
          "q": "Quels sont les horaires du jardin Olhao ?",
          "a": "Ils varient selon la saison : mieux vaut les vérifier sur place ou auprès de votre hôtel avant de partir."
        }
      ]
    }
  },
  "souss-massa-national-park": {
    "en": {
      "name": "Souss-Massa National Park",
      "title": "Souss-Massa National Park: Birds, Dunes and Bald Ibis | AtlasTaxiTransfers",
      "description": "Souss-Massa National Park south of Agadir: river mouths, dunes and some of the last wild northern bald ibis, with birdwatching tips. Book a private taxi by WhatsApp.",
      "h1": "Souss-Massa National Park, a coast of birds and dunes",
      "intro": "Souss-Massa National Park protects a wild stretch of Atlantic coast just south of Agadir, from the mouth of the Souss river to the mouth of the Massa. Its dunes, cliffs, wetlands and argan steppe are one of Morocco's best places for birdwatching, and home to the rare northern bald ibis.",
      "sections": [
        {
          "heading": "Two river mouths and a protected coast",
          "paragraphs": [
            "The park follows the shore for a long way, between the sea and the farmland of the Souss plain. Its landscapes change as you go: estuaries with reeds and mudflats, high sand dunes, low cliffs above empty beaches and dry steppe dotted with argan trees and euphorbias. The two rivers that give the park its name create wetlands that are rare on this dry coast and attract huge numbers of birds.",
            "Fishing villages and small farms still live inside and around the park, so it is a lived-in landscape rather than an empty wilderness."
          ]
        },
        {
          "heading": "Souss-Massa National Park birds and the bald ibis",
          "paragraphs": [
            "The star of the park is the northern bald ibis, a dark bird with a bare red face and a curved red bill, once common around the Mediterranean and now one of the most threatened birds in the world. The coast of Souss-Massa and the area around it shelter one of its very last wild populations, which feed on the steppe and nest on the sea cliffs.",
            "The river mouths are also excellent for flamingos, spoonbills, herons, waders, gulls and terns, and many species of small birds live in the scrub. Spring and autumn migration and the winter months are the richest times for birdwatching."
          ]
        },
        {
          "heading": "Animals of the park",
          "paragraphs": [
            "Beyond the birds, the park has been used to bring back animals that had disappeared from the region, such as antelopes, gazelles and ostriches, kept in fenced protected areas. Their reserves are not always open to visitors, so ask locally or with a specialised guide about what can be seen.",
            "On the dunes and in the steppe you may also spot foxes, jackals or reptiles, and the shore is a good place to watch seabirds."
          ]
        },
        {
          "heading": "How to visit and tips",
          "paragraphs": [
            "The best way to discover the park is with a local birding guide who knows where the ibis feed and which tracks are allowed. Bring binoculars, water, a hat and layers, as the coast can be windy and cool in the morning. Early morning and late afternoon are the best moments for birds and for the light.",
            "Stay on paths and tracks, keep your distance from nesting areas and do not disturb the wildlife. Any entrance fees or rules for guided visits can change, so check them locally before you go."
          ]
        },
        {
          "heading": "Getting there from Agadir",
          "paragraphs": [
            "The park is easiest to reach by private taxi from Agadir, Taghazout or Agadir airport, for a half-day at the Souss estuary or a full day further south towards the Massa."
          ]
        }
      ],
      "faq": [
        {
          "q": "What animals can you see in Souss-Massa National Park?",
          "a": "Mostly birds: the rare northern bald ibis, flamingos, spoonbills, herons, waders and seabirds. Antelopes, gazelles and ostriches have been reintroduced in fenced areas that are not always open to visitors."
        },
        {
          "q": "Where can you see the northern bald ibis in Morocco?",
          "a": "On the coast of Souss-Massa and the area around it, south and north of Agadir, which shelter one of the last wild populations. A local guide gives you the best chance to see them."
        },
        {
          "q": "Can you visit Souss-Massa National Park from Agadir?",
          "a": "Yes, it starts right at the southern edge of the city. A half-day is enough for the Souss estuary, while the Massa river mouth deserves a full day trip."
        }
      ]
    },
    "fr": {
      "name": "Parc national de Souss-Massa",
      "title": "Parc national Souss-Massa : oiseaux, dunes et ibis | AtlasTaxiTransfers",
      "description": "Parc national Souss-Massa au sud d'Agadir : embouchures, dunes et l'un des derniers refuges de l'ibis chauve, avec nos conseils. Réservez un taxi privé sur WhatsApp.",
      "h1": "Le parc national Souss-Massa, côte sauvage des oiseaux",
      "intro": "Le parc national Souss-Massa protège une côte atlantique encore sauvage juste au sud d'Agadir, de l'embouchure de l'oued Souss à celle de l'oued Massa. Dunes, falaises, zones humides et steppe à arganiers en font l'un des meilleurs sites d'observation des oiseaux du Maroc, et le refuge du rarissime ibis chauve.",
      "sections": [
        {
          "heading": "Deux embouchures et une côte protégée",
          "paragraphs": [
            "Le parc longe le littoral sur une belle distance, entre l'océan et les terres agricoles de la plaine du Souss. Les paysages se succèdent : estuaires bordés de roseaux et de vasières, hautes dunes, petites falaises au-dessus de plages désertes, steppe sèche piquée d'arganiers et d'euphorbes. Les deux oueds qui lui donnent son nom forment des zones humides rares sur cette côte aride, où les oiseaux se comptent par milliers.",
            "Villages de pêcheurs et petites exploitations agricoles vivent toujours dans et autour du parc : c'est un paysage habité plus qu'un désert intact."
          ]
        },
        {
          "heading": "L'ibis chauve et les oiseaux du parc",
          "paragraphs": [
            "La vedette du parc est l'ibis chauve, un oiseau sombre à la tête nue et rouge et au long bec recourbé, autrefois présent tout autour de la Méditerranée et aujourd'hui parmi les oiseaux les plus menacés du monde. Le littoral de Souss-Massa et ses environs abritent l'une de ses toutes dernières populations sauvages, qui se nourrit dans la steppe et niche sur les falaises marines.",
            "Les embouchures attirent aussi flamants roses, spatules, hérons, limicoles, goélands et sternes, tandis que de nombreux passereaux peuplent les broussailles. Les migrations de printemps et d'automne, ainsi que l'hiver, sont les saisons les plus riches pour l'observation."
          ]
        },
        {
          "heading": "Les animaux du parc national",
          "paragraphs": [
            "Au-delà des oiseaux, le parc a servi à réintroduire des animaux disparus de la région, comme des antilopes, des gazelles et des autruches, gardés dans des enclos protégés. Ces réserves ne sont pas toujours ouvertes au public : renseignez-vous sur place ou auprès d'un guide spécialisé.",
            "Sur les dunes et dans la steppe, on peut aussi croiser renards, chacals ou reptiles, et le rivage se prête bien à l'observation des oiseaux marins."
          ]
        },
        {
          "heading": "Visiter le parc Souss-Massa : conseils",
          "paragraphs": [
            "Le mieux est de partir avec un guide ornithologue local, qui sait où se nourrissent les ibis et quelles pistes sont autorisées. Emportez jumelles, eau, chapeau et une couche chaude : la côte est souvent ventée et fraîche le matin. Tôt le matin et en fin d'après-midi, les oiseaux sont plus actifs et la lumière plus belle.",
            "Restez sur les sentiers et les pistes, gardez vos distances avec les zones de nidification et ne dérangez pas la faune. Les éventuels droits d'entrée et les règles des visites guidées peuvent changer : vérifiez-les sur place."
          ]
        },
        {
          "heading": "Y aller depuis Agadir",
          "paragraphs": [
            "Le plus simple pour rejoindre le parc est le taxi privé depuis Agadir, Taghazout ou l'aéroport d'Agadir, pour une demi-journée à l'estuaire du Souss ou une journée entière plus au sud, vers l'embouchure de l'oued Massa."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quels animaux voir au parc national Souss-Massa ?",
          "a": "Surtout des oiseaux : l'ibis chauve, les flamants roses, spatules, hérons, limicoles et oiseaux marins. Antilopes, gazelles et autruches ont été réintroduites dans des enclos pas toujours ouverts au public."
        },
        {
          "q": "Où voir l'ibis chauve au Maroc ?",
          "a": "Sur le littoral de Souss-Massa et dans ses environs, autour d'Agadir, qui abritent l'une des dernières populations sauvages. Un guide local vous donne les meilleures chances de l'observer."
        },
        {
          "q": "Peut-on visiter le parc Souss-Massa depuis Agadir ?",
          "a": "Oui, il commence à la sortie sud de la ville. Une demi-journée suffit pour l'estuaire du Souss ; l'embouchure de l'oued Massa mérite une journée complète."
        }
      ]
    }
  },
  "taghazout-surf-lessons": {
    "en": {
      "name": "Surf lessons in Taghazout and Tamraght",
      "title": "Surf Lessons Taghazout: Learn to Surf in Morocco | AtlasTaxiTransfers",
      "description": "Surf lessons in Taghazout and Tamraght: beginner beaches, levels, seasons and what to expect from your first sessions. Book a private taxi to the coast by WhatsApp.",
      "h1": "Surf lessons in Taghazout: learning to surf on Morocco's coast",
      "intro": "Taking surf lessons in Taghazout is one of the most popular reasons to visit this stretch of coast north of Agadir. Between Taghazout and Tamraght, sandy beaches with gentle waves sit right next to world-class point breaks, so you can learn, progress and watch experienced surfers in the same place.",
      "sections": [
        {
          "heading": "Why learn to surf in Taghazout and Tamraght?",
          "paragraphs": [
            "Is Morocco good for surfing? This part of the Atlantic coast receives regular swell for much of the year, and its many bays and beaches face different directions, so there is almost always a spot that suits your level. The climate is sunny and mild, the villages are built around surfing, and you will find board and wetsuit rental, surf camps and coaching on every street.",
            "Taghazout is famous for its long right-hand points, like Anchor Point, which are for experienced surfers only. Beginners learn on the sandy beaches around, where the waves break more softly."
          ]
        },
        {
          "heading": "Taghazout beginner surf spots",
          "paragraphs": [
            "Most first lessons take place on beaches between Tamraght and Aourir, such as Banana Beach and Devil's Rock, or on other sandy bays chosen each day according to the swell, the tide and the wind. The teachers move to wherever the conditions are safest and the waves smallest, which is one of the main advantages of taking lessons rather than going alone.",
            "Surfing in Tamraght is a good option if you want a quieter base close to these beginner beaches."
          ]
        },
        {
          "heading": "What to expect from your first surf lessons",
          "paragraphs": [
            "A beginner lesson usually starts on the sand with a warm-up, safety rules and the basic movement of standing up on the board. You then go into the whitewater with a large, soft foam board, catching broken waves and learning to paddle, pop up and keep your balance. Over the following sessions, you move on to unbroken green waves, learn to choose your wave, turn and read the ocean.",
            "Lessons can be group or private, and many surf camps combine coaching, equipment, transport to the beaches and accommodation. Children can learn too, with adapted lessons and close supervision. Prices and formulas vary a lot, so compare what is included before you book."
          ]
        },
        {
          "heading": "Best time to surf in Taghazout",
          "paragraphs": [
            "The main surf season runs from autumn to spring, when Atlantic swells are bigger and more regular and the famous points come to life. For beginners, smaller days are common in this season too, especially on sheltered beaches. In summer the waves are generally smaller and gentler, which suits complete beginners, but the wind can pick up in the afternoon.",
            "The water stays cool all year, so a wetsuit is needed in every season, thicker in winter. Early morning sessions often have the cleanest conditions."
          ]
        },
        {
          "heading": "Safety and surf etiquette",
          "paragraphs": [
            "Always surf at a spot that matches your level, ask about currents and rocks, and never paddle out alone at a point break when you are learning. Respect priority: the surfer closest to the peak has the wave, and you should not drop in on someone already riding. Protect yourself from the sun, drink plenty of water and wear booties if the bottom is rocky.",
            "From Agadir, the airport or Taghazout, a private taxi is the easiest way to reach the beaches for your lessons."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Taghazout good for beginner surfers?",
          "a": "Yes. The famous points are for experienced surfers, but the sandy beaches around Taghazout and Tamraght have gentle waves that are ideal for first lessons."
        },
        {
          "q": "What is the best month to surf in Taghazout?",
          "a": "Autumn to spring is the main season, with the most consistent swell. Beginners can learn all year, and the smaller summer waves are often easier for a very first try."
        },
        {
          "q": "Do I need a wetsuit to surf in Taghazout?",
          "a": "Yes, the Atlantic stays cool all year. A thinner wetsuit is enough in summer and a thicker one is better in winter; schools and shops rent them with the boards."
        },
        {
          "q": "Should I choose a surf camp or single lessons?",
          "a": "A surf camp suits you if you want coaching, equipment, transport to the beaches and accommodation in one package. Single lessons are better if you only want to try surfing during a wider trip."
        }
      ]
    },
    "fr": {
      "name": "Cours de surf à Taghazout et Tamraght",
      "title": "Cours de surf Taghazout : apprendre à surfer au Maroc | AtlasTaxiTransfers",
      "description": "Cours de surf à Taghazout et Tamraght : plages pour débutants, niveaux, saisons et déroulement des premières séances. Taxi privé vers la côte à réserver sur WhatsApp.",
      "h1": "Cours de surf à Taghazout : apprendre à surfer au Maroc",
      "intro": "Prendre des cours de surf à Taghazout est l'une des grandes raisons de venir sur cette côte, au nord d'Agadir. Entre Taghazout et Tamraght, des plages de sable aux vagues douces côtoient des pointes de renommée mondiale : on y apprend, on y progresse, et l'on regarde les meilleurs surfer à deux pas.",
      "sections": [
        {
          "heading": "Pourquoi apprendre le surf au Maroc, à Taghazout ?",
          "paragraphs": [
            "Cette partie de l'Atlantique reçoit une houle régulière une grande partie de l'année, et ses nombreuses baies orientées différemment offrent presque toujours un spot adapté à votre niveau. Le climat est doux et ensoleillé, les villages vivent au rythme du surf, et l'on trouve partout location de planches et de combinaisons, surf camps et encadrement.",
            "Taghazout est célèbre pour ses longues droites de pointe, comme Anchor Point, réservées aux surfeurs confirmés. Les débutants, eux, apprennent sur les plages de sable voisines, où les vagues cassent plus doucement."
          ]
        },
        {
          "heading": "Où faire une initiation au surf à Taghazout ?",
          "paragraphs": [
            "La plupart des premiers cours se déroulent sur les plages entre Tamraght et Aourir, comme Banana Beach ou Devil's Rock, ou sur d'autres baies sableuses choisies chaque jour selon la houle, la marée et le vent. Les moniteurs se déplacent là où les conditions sont les plus sûres et les vagues les plus petites : c'est l'un des grands avantages d'un cours encadré.",
            "Le surf à Tamraght est une bonne option si vous cherchez une base plus calme, tout près de ces plages pour débutants."
          ]
        },
        {
          "heading": "Le déroulement d'un cours de surf débutant",
          "paragraphs": [
            "Un cours débutant commence en général sur le sable : échauffement, règles de sécurité et apprentissage du « take-off », le geste pour se lever sur la planche. On part ensuite dans la mousse avec une grande planche souple, pour prendre des vagues déjà cassées, ramer, se lever et trouver son équilibre. Au fil des séances, on passe aux vagues vertes, non déferlées : choisir sa vague, tourner, lire l'océan.",
            "Les cours se font en groupe ou en particulier, et beaucoup de surf camps proposent des stages qui combinent encadrement, matériel, transport vers les plages et hébergement. Les cours de surf pour enfants existent aussi, avec un encadrement adapté. Les formules et les tarifs varient beaucoup : comparez bien ce qui est inclus avant de réserver."
          ]
        },
        {
          "heading": "Meilleure période pour surfer à Taghazout",
          "paragraphs": [
            "La grande saison du surf va de l'automne au printemps, quand les houles atlantiques sont plus fortes et plus régulières et que les pointes célèbres se réveillent. Les débutants trouvent aussi des petits jours à cette saison, surtout sur les plages abritées. L'été, les vagues sont en général plus petites et plus douces, idéales pour une toute première fois, mais le vent se lève souvent l'après-midi.",
            "L'eau reste fraîche toute l'année : la combinaison est indispensable en toute saison, plus épaisse en hiver. Les sessions du matin offrent souvent les conditions les plus propres."
          ]
        },
        {
          "heading": "Sécurité et règles de l'eau",
          "paragraphs": [
            "Surfez toujours sur un spot adapté à votre niveau, renseignez-vous sur les courants et les rochers, et ne partez jamais seul sur une pointe quand vous débutez. Respectez la priorité : le surfeur le plus proche du pic a la vague, on ne lui « taxe » pas. Protégez-vous du soleil, buvez beaucoup et portez des chaussons si le fond est rocheux.",
            "Depuis Agadir, l'aéroport ou Taghazout, le taxi privé reste le moyen le plus simple de rejoindre les plages pour vos cours."
          ]
        }
      ],
      "faq": [
        {
          "q": "Taghazout convient-il aux surfeurs débutants ?",
          "a": "Oui. Les pointes célèbres sont réservées aux surfeurs confirmés, mais les plages de sable autour de Taghazout et de Tamraght offrent des vagues douces, parfaites pour débuter."
        },
        {
          "q": "Quelle est la meilleure période pour surfer à Taghazout ?",
          "a": "De l'automne au printemps pour la houle la plus régulière. On peut toutefois apprendre toute l'année, et les petites vagues d'été sont souvent plus faciles pour une première fois."
        },
        {
          "q": "Faut-il une combinaison pour surfer à Taghazout ?",
          "a": "Oui, l'Atlantique reste frais toute l'année : une combinaison fine suffit en été, une plus épaisse est conseillée en hiver. Elle se loue facilement avec la planche."
        },
        {
          "q": "Surf camp ou cours à la carte ?",
          "a": "Le surf camp convient si vous voulez cours, matériel, transport vers les plages et hébergement en un seul forfait. Les cours à la carte sont plus adaptés pour tester le surf au fil d'un voyage plus large."
        }
      ]
    }
  },
  "banana-beach-tamraght": {
    "en": {
      "name": "Banana Beach and Tamraght",
      "title": "Banana Beach Tamraght: Surf, Sand and Village Life | AtlasTaxiTransfers",
      "description": "Banana Beach and Tamraght, north of Agadir: a long sandy beach with gentler waves, Banana Point and a laid-back surf village. Book a private taxi by WhatsApp.",
      "h1": "Banana Beach and Tamraght, the gentle side of the surf coast",
      "intro": "Banana Beach, below the village of Tamraght, is one of the friendliest beaches on the coast north of Agadir. Its long stretch of sand and softer waves make it a favourite for beginner surfers, families and anyone looking for a quieter alternative to Taghazout.",
      "sections": [
        {
          "heading": "Where is Banana Beach in Morocco?",
          "paragraphs": [
            "The beach lies at the mouth of a river valley between Aourir and Tamraght, on the coast road from Agadir to Taghazout. Aourir is nicknamed Banana Village for the banana plantations of the valley, and you will see stalls selling the small local bananas along the road: this is where the beach gets its name.",
            "Above the beach, the village of Tamraght climbs the hillside, with its colourful houses, rooftop terraces and views over the ocean."
          ]
        },
        {
          "heading": "Banana Beach surf and Banana Point",
          "paragraphs": [
            "On most days the waves on the sandy beach are softer than on the famous points further north, which is why many surf lessons take place here. At the river mouth, Banana Point is a point break that works when the bigger swells arrive, mostly in autumn and winter, and is better suited to intermediate and experienced surfers.",
            "Conditions change with the tide and the swell, so ask locally before you paddle out, and watch out for currents near the river mouth."
          ]
        },
        {
          "heading": "Tamraght, Morocco: things to do",
          "paragraphs": [
            "Tamraght is a real village that has grown into a relaxed surf base. Its lanes are full of surf houses, small shops, yoga spaces and simple cafés, while daily life goes on around the mosque and the local market. It is calmer than Taghazout and many visitors choose it to stay close to the beginner beaches.",
            "Besides surfing, you can walk along the shore at low tide, ride a horse or a camel on the sand, practise yoga or simply watch the sunset from a terrace above the bay."
          ]
        },
        {
          "heading": "Tamraght restaurants and tips for your visit",
          "paragraphs": [
            "Restaurants and cafés in Tamraght and along the beach serve fresh fish, tagines, smoothie bowls and international dishes. Prices and menus change, so look around before you choose. The sun is strong even when the breeze feels cool: bring sunscreen, a hat and water. On the beach, keep valuables out of sight, and dress a little more modestly when you walk through the village.",
            "Late afternoon is the nicest moment, when the surfers come out of the water and the light turns golden over the bay."
          ]
        },
        {
          "heading": "Nearby places to combine",
          "paragraphs": [
            "Banana Beach is close to Taghazout and its famous point breaks, to Paradise Valley in the hills and to the city of Agadir. The easiest way to get there from Agadir or the airport is a private taxi along the coast road."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Banana Beach good for beginners?",
          "a": "Yes, the sandy beach usually has softer waves than the points of Taghazout, and it is one of the main beaches for surf lessons on this coast."
        },
        {
          "q": "Why is it called Banana Beach?",
          "a": "Because of the banana plantations of the nearby village of Aourir, known as Banana Village, where local bananas are sold along the road."
        },
        {
          "q": "Is Tamraght better than Taghazout?",
          "a": "It depends on your plans. Tamraght is quieter and closer to the beginner beaches, while Taghazout has more restaurants, nightlife and the famous point breaks."
        },
        {
          "q": "Can you swim at Banana Beach?",
          "a": "Yes, on calm days, but it is an open Atlantic beach used by surfers. Swim away from the surf lessons, avoid the river mouth where currents form and stay close to shore."
        }
      ]
    },
    "fr": {
      "name": "Banana Beach et Tamraght",
      "title": "Banana Beach Tamraght : plage, surf et village | AtlasTaxiTransfers",
      "description": "Banana Beach et Tamraght, au nord d'Agadir : longue plage de sable aux vagues plus douces, Banana Point et village surf décontracté. Taxi privé à réserver sur WhatsApp.",
      "h1": "Banana Beach et Tamraght, le côté doux de la côte du surf",
      "intro": "Banana Beach, au pied du village de Tamraght, est l'une des plages les plus accueillantes de la côte au nord d'Agadir. Son long ruban de sable et ses vagues plus douces séduisent surfeurs débutants, familles et voyageurs en quête d'une alternative plus calme à Taghazout.",
      "sections": [
        {
          "heading": "Où se trouve Banana Beach au Maroc ?",
          "paragraphs": [
            "La plage s'étend à l'embouchure d'une vallée, entre Aourir et Tamraght, sur la route côtière qui mène d'Agadir à Taghazout. Aourir est surnommé « Banana Village » pour les bananeraies de sa vallée, et des étals vendent les petites bananes locales au bord de la route : c'est de là que vient le nom de la plage.",
            "Au-dessus de la plage, le village de Tamraght grimpe sur la colline, avec ses maisons colorées, ses terrasses sur les toits et sa vue sur l'océan."
          ]
        },
        {
          "heading": "Surfer à Banana Beach et à Banana Point",
          "paragraphs": [
            "La plupart du temps, les vagues de la plage de sable sont plus douces que celles des pointes célèbres plus au nord : c'est pourquoi beaucoup de cours de surf ont lieu ici. À l'embouchure, Banana Point est une vague de pointe qui fonctionne avec les grosses houles, surtout en automne et en hiver, et convient mieux aux surfeurs de niveau intermédiaire et confirmé.",
            "Les conditions changent avec la marée et la houle : renseignez-vous sur place avant d'aller à l'eau et méfiez-vous des courants près de l'embouchure."
          ]
        },
        {
          "heading": "Que faire à Tamraght ?",
          "paragraphs": [
            "Tamraght est un vrai village devenu une base de surf décontractée. Ses ruelles alignent surf houses, petites boutiques, espaces de yoga et cafés simples, tandis que la vie quotidienne continue autour de la mosquée et du marché. Plus calme que Taghazout, il attire ceux qui veulent loger près des plages pour débutants.",
            "En dehors du surf, on se promène le long du rivage à marée basse, on fait une balade à cheval ou à dos de dromadaire sur le sable, on pratique le yoga ou l'on regarde simplement le coucher du soleil depuis une terrasse."
          ]
        },
        {
          "heading": "Restaurants de Tamraght et conseils pratiques",
          "paragraphs": [
            "Les restaurants et cafés de Tamraght et du bord de plage servent poisson frais, tajines, bowls et cuisine internationale ; menus et tarifs évoluent, faites un petit tour avant de choisir. Le soleil tape même quand la brise rafraîchit : crème solaire, chapeau et eau sont de mise. Sur la plage, gardez vos objets de valeur hors de vue, et couvrez-vous un peu pour traverser le village.",
            "La fin d'après-midi est le plus beau moment, quand les surfeurs sortent de l'eau et que la lumière se dore sur la baie."
          ]
        },
        {
          "heading": "À combiner avec Banana Beach",
          "paragraphs": [
            "Banana Beach est toute proche de Taghazout et de ses pointes célèbres, de Paradise Valley dans les collines et de la ville d'Agadir. Le plus simple pour y aller depuis Agadir ou l'aéroport est le taxi privé par la route côtière."
          ]
        }
      ],
      "faq": [
        {
          "q": "Banana Beach convient-elle aux débutants ?",
          "a": "Oui, la plage de sable offre en général des vagues plus douces que les pointes de Taghazout, et c'est l'une des principales plages de cours de surf de la côte."
        },
        {
          "q": "Pourquoi l'appelle-t-on Banana Beach ?",
          "a": "À cause des bananeraies du village voisin d'Aourir, surnommé « Banana Village », où l'on vend les bananes locales au bord de la route."
        },
        {
          "q": "Faut-il loger à Tamraght ou à Taghazout ?",
          "a": "Tout dépend de vos envies : Tamraght est plus calme et plus proche des plages pour débutants, Taghazout offre plus de restaurants, de vie le soir et les pointes célèbres."
        },
        {
          "q": "Peut-on se baigner à Banana Beach ?",
          "a": "Oui, par mer calme, mais c'est une plage atlantique ouverte et fréquentée par les surfeurs. Baignez-vous à l'écart des cours de surf, évitez l'embouchure où se forment des courants et restez près du bord."
        }
      ]
    }
  },
  "taghazout-village": {
    "en": {
      "name": "Taghazout village and its terraces",
      "title": "Taghazout Village, Morocco: Terraces, Port and Sunset | AtlasTaxiTransfers",
      "description": "Taghazout village in Morocco: blue and white houses, the fishing beach, rooftop terraces for sunset, yoga and things to do. Book a private taxi from Agadir by WhatsApp.",
      "h1": "Taghazout village, fishermen, surfers and sunset terraces",
      "intro": "Taghazout village is a small fishing village north of Agadir that became Morocco's best-known surf town. Its blue and white houses tumble down the hillside to the beach, where fishing boats rest on the sand and rooftop terraces fill up every evening for the sunset.",
      "sections": [
        {
          "heading": "From fishing village to surf town",
          "paragraphs": [
            "For generations, Taghazout lived from fishing, and the colourful boats pulled up on the beach are still part of daily life. From the late twentieth century, travelling surfers discovered the long point breaks around the village, and Taghazout slowly turned into a meeting place for surfers from all over the world.",
            "Today the village mixes both worlds: fishermen mending nets next to surf shops, mint tea in small cafés and smoothie bars, Amazigh families and long-term visitors. South of the village, the newer Taghazout Bay area has added large hotels and a golf course, while the old village keeps its narrow lanes and village feel."
          ]
        },
        {
          "heading": "Taghazout things to do",
          "paragraphs": [
            "Walk through the lanes of painted houses and murals, then down to the beach to watch the fishing boats come in and the catch being sold. Surfing is the main activity, from lessons on nearby beaches to the famous points like Anchor Point for experienced surfers. Yoga is the other big theme: many places offer classes, often on rooftops facing the ocean.",
            "You can also hike the coastal paths, ride a horse along the shore, or take a day trip inland to Paradise Valley."
          ]
        },
        {
          "heading": "Taghazout sunset and the rooftop terraces",
          "paragraphs": [
            "The village faces west over the Atlantic, so every evening the sun goes down straight into the ocean. Rooftop terraces of cafés, restaurants and guesthouses are the classic sunset spots, along with the rocks at the edge of the beach and the viewpoints above Anchor Point.",
            "Arrive a little early to find a seat, order a mint tea or a fresh juice and watch the last surfers catch waves in the golden light."
          ]
        },
        {
          "heading": "Taghazout restaurants and tips",
          "paragraphs": [
            "Taghazout restaurants range from simple grills serving the day's fish to cafés with healthy bowls, tagines, pizza and international dishes. Taghazout is still a traditional village: dress modestly away from the beach, respect the rhythm of prayer times and ask before photographing people.",
            "The lanes are steep and sandy, so wear comfortable shoes. Evenings are quiet and relaxed rather than a party scene; for nightlife, people usually head to Agadir. If you are staying for a few days, a morning walk on the beach while the fishermen sort their catch is one of the most authentic moments of the village."
          ]
        },
        {
          "heading": "Getting to Taghazout from Agadir",
          "paragraphs": [
            "Taghazout lies on the coast road north of Agadir, and the easiest way to get there from the city or Agadir airport is a private taxi."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is Taghazout known for?",
          "a": "Surfing above all, with world-famous point breaks, but also its relaxed fishing village atmosphere, yoga and rooftop sunsets over the Atlantic."
        },
        {
          "q": "Where is the best sunset spot in Taghazout?",
          "a": "The rooftop terraces of the village, which face west over the ocean, and the rocks and viewpoints at the edge of the bay near Anchor Point."
        },
        {
          "q": "What to do in Taghazout in the evening?",
          "a": "Watch the sunset from a terrace, have dinner in a village restaurant and stroll along the beach. Evenings are calm; for nightlife, people go to Agadir."
        },
        {
          "q": "Is Taghazout worth visiting if you don't surf?",
          "a": "Yes, for its village atmosphere, yoga, coastal walks, fresh fish and sunsets, and as a base for Paradise Valley and the beaches around."
        }
      ]
    },
    "fr": {
      "name": "Le village de Taghazout et ses terrasses",
      "title": "Village de Taghazout : terrasses, port et coucher de soleil | AtlasTaxiTransfers",
      "description": "Village de Taghazout, au Maroc : maisons bleues et blanches, plage des pêcheurs, terrasses pour le coucher de soleil et yoga. Réservez un taxi privé sur WhatsApp.",
      "h1": "Le village de Taghazout, entre pêcheurs, surfeurs et terrasses",
      "intro": "Le village de Taghazout est un petit port de pêche au nord d'Agadir devenu la station de surf la plus célèbre du Maroc. Ses maisons bleues et blanches dévalent la colline jusqu'à la plage, où les barques reposent sur le sable et où les terrasses se remplissent chaque soir pour le coucher du soleil.",
      "sections": [
        {
          "heading": "Du village de pêcheurs au village surf",
          "paragraphs": [
            "Pendant des générations, Taghazout a vécu de la pêche, et les barques colorées tirées sur la plage font toujours partie du décor. À partir de la fin du vingtième siècle, des surfeurs voyageurs ont découvert les longues vagues de pointe autour du village, qui est peu à peu devenu un lieu de rendez-vous pour les surfeurs du monde entier.",
            "Aujourd'hui, les deux mondes se mêlent : pêcheurs réparant leurs filets à côté des surf shops, thé à la menthe dans les petits cafés et bars à smoothies, familles amazighes et voyageurs au long cours. Au sud, le nouveau quartier de Taghazout Bay a ajouté grands hôtels et golf, tandis que le vieux village garde ses ruelles étroites et son âme villageoise."
          ]
        },
        {
          "heading": "Que faire à Taghazout ?",
          "paragraphs": [
            "Flânez dans les ruelles aux maisons peintes et aux fresques murales, puis descendez à la plage voir rentrer les barques et vendre la pêche du jour. Le surf est l'activité reine, des cours sur les plages voisines jusqu'aux pointes célèbres comme Anchor Point pour les confirmés. L'autre grand thème, c'est le yoga : de nombreux lieux proposent des séances, souvent sur des toits face à l'océan.",
            "On peut aussi randonner sur les sentiers côtiers, faire une balade à cheval au bord de l'eau ou partir à la journée vers Paradise Valley."
          ]
        },
        {
          "heading": "Coucher de soleil à Taghazout : les terrasses",
          "paragraphs": [
            "Le village est tourné vers l'ouest : chaque soir, le soleil plonge droit dans l'Atlantique. Les terrasses sur les toits des cafés, restaurants et maisons d'hôtes sont les spots de coucher de soleil classiques, tout comme les rochers au bout de la plage et les points de vue au-dessus d'Anchor Point.",
            "Arrivez un peu en avance pour trouver une place, commandez un thé à la menthe ou un jus frais et regardez les derniers surfeurs glisser dans la lumière dorée."
          ]
        },
        {
          "heading": "Restaurants de Taghazout et conseils",
          "paragraphs": [
            "Les restaurants de Taghazout vont de la simple grillade de poisson du jour aux cafés à bowls, tajines, pizzas et plats internationaux. Taghazout reste un village traditionnel : couvrez-vous en dehors de la plage, respectez le rythme de la vie locale et demandez avant de photographier les gens.",
            "Les ruelles sont en pente et sablonneuses, prévoyez de bonnes chaussures. Que faire à Taghazout le soir ? Les soirées sont calmes et détendues plutôt que festives ; pour sortir, on va plutôt à Agadir."
          ]
        },
        {
          "heading": "Aller à Taghazout depuis Agadir",
          "paragraphs": [
            "Taghazout se trouve sur la route côtière au nord d'Agadir : le plus simple pour y aller depuis la ville ou l'aéroport d'Agadir est le taxi privé."
          ]
        }
      ],
      "faq": [
        {
          "q": "Pourquoi Taghazout est-il si connu ?",
          "a": "Pour le surf avant tout, avec ses vagues de pointe réputées dans le monde entier, mais aussi pour son ambiance de village de pêcheurs, le yoga et ses couchers de soleil sur l'Atlantique."
        },
        {
          "q": "Où voir le coucher de soleil à Taghazout ?",
          "a": "Depuis les terrasses sur les toits du village, tournées vers l'ouest, ou depuis les rochers et les points de vue au bout de la baie, près d'Anchor Point."
        },
        {
          "q": "Taghazout vaut-il le détour sans surfer ?",
          "a": "Oui, pour l'ambiance du village, le yoga, les balades sur la côte, le poisson frais et les couchers de soleil, et comme base pour Paradise Valley et les plages voisines."
        }
      ]
    }
  },
  "imsouane-cathedral": {
    "en": {
      "name": "Cathedral, Imsouane",
      "title": "Cathedral Imsouane: The Powerful Surf Spot | AtlasTaxiTransfers",
      "description": "Cathedral Imsouane: the more exposed and powerful wave on the other side of the village, for confident surfers, with tips on level and safety. Book a taxi by WhatsApp.",
      "h1": "Cathedral Imsouane, the stronger wave of the village",
      "intro": "Cathedral Imsouane is the second famous wave of this small fishing village, on the opposite side from the long, gentle Bay. More open to the Atlantic swell, it breaks faster and with more power, and it is the spot where confident surfers head when they want more speed and challenge.",
      "sections": [
        {
          "heading": "Imsouane surf spots: the Bay and Cathedral",
          "paragraphs": [
            "Imsouane sits on a headland between Agadir and Essaouira. On one side, the Bay is sheltered and famous for its very long, slow right-hander, perfect for longboards and improving surfers. On the other side of the village, Cathedral faces the open ocean and catches much more of the swell.",
            "This difference makes Imsouane a great place to stay: when the Bay is too small, Cathedral often still has waves, and when the swell is big, the Bay comes to life while Cathedral can become heavy."
          ]
        },
        {
          "heading": "What Cathedral waves are like",
          "paragraphs": [
            "The waves at Cathedral are shorter, steeper and more powerful than in the Bay, with several peaks along the beach and the rocky edges of the point. On good days they offer fast walls and hollow sections for experienced surfers; on smaller days, intermediate surfers can also enjoy it with care.",
            "The spot is very sensitive to the tide, the swell direction and the wind, so conditions can change a lot within the same day. Watch for a while from the cliff before you paddle out: see where the waves break, where the others paddle out and how strong the current is along the beach."
          ]
        },
        {
          "heading": "Who should surf Cathedral?",
          "paragraphs": [
            "Cathedral is best for surfers who already catch green waves on their own, paddle well and can deal with currents and a crowded line-up. Complete beginners should start with lessons in the Bay or on another gentle beach, and only try Cathedral on small days with an instructor.",
            "Respect priority, especially in front of the local surfers, and be careful of the rocks near the point at lower tides."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "The main surf season runs from autumn to spring, when Atlantic swells are more regular. The ocean stays cool, so bring a wetsuit outside high summer, and booties can help near the rocks. The cliff above the spot is a great place for non-surfers to watch the action and, at the end of the day, to enjoy the sunset.",
            "The village is small and simple: bring what you need, including cash, sun protection and wax."
          ]
        },
        {
          "heading": "Getting to Imsouane",
          "paragraphs": [
            "Imsouane is easiest to reach by private taxi from Agadir, Taghazout, Agadir airport or Essaouira, with a private car and driver for your group."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Cathedral Imsouane good for beginners?",
          "a": "Not really. It is a more powerful and exposed wave for intermediate and experienced surfers. Beginners should learn in the Bay, the gentle wave on the other side of the village."
        },
        {
          "q": "What is the difference between the Bay and Cathedral in Imsouane?",
          "a": "The Bay is sheltered, slow and very long, ideal for longboards. Cathedral faces the open ocean, catches more swell and breaks faster and harder."
        },
        {
          "q": "When is the best season to surf Cathedral?",
          "a": "From autumn to spring, when Atlantic swells are bigger and more regular. Conditions change quickly with tide and wind, so check them locally."
        },
        {
          "q": "Can you watch the surfers at Cathedral without surfing?",
          "a": "Yes, the cliff above the spot is a natural grandstand. It is a great place to watch the best surfers of the day, take photos and stay for the sunset."
        }
      ]
    },
    "fr": {
      "name": "Cathedral, Imsouane",
      "title": "Cathedral Imsouane : le spot de surf puissant | AtlasTaxiTransfers",
      "description": "Cathedral Imsouane : la vague plus exposée et plus puissante de l'autre côté du village, pour surfeurs à l'aise, avec nos conseils. Réservez un taxi privé sur WhatsApp.",
      "h1": "Cathedral à Imsouane, la vague la plus engagée du village",
      "intro": "Cathedral, à Imsouane, est la deuxième vague célèbre de ce petit village de pêcheurs, à l'opposé de la longue et douce Baie. Plus ouverte à la houle atlantique, elle casse plus vite et plus fort : c'est là que vont les surfeurs à l'aise en quête de vitesse et de sensations.",
      "sections": [
        {
          "heading": "Les spots de surf d'Imsouane : la Baie et la Cathédrale",
          "paragraphs": [
            "Imsouane occupe un promontoire entre Agadir et Essaouira. D'un côté, la Baie, abritée, est célèbre pour sa droite lente et interminable, idéale en longboard et pour progresser. De l'autre côté du village, Cathedral fait face au large et reçoit beaucoup plus de houle.",
            "Cette complémentarité fait tout le charme d'Imsouane : quand la Baie est trop petite, la Cathédrale a souvent encore des vagues, et quand la houle grossit, la Baie se réveille tandis que Cathedral peut devenir musclée."
          ]
        },
        {
          "heading": "À quoi ressemble la vague de Cathedral ?",
          "paragraphs": [
            "Les vagues y sont plus courtes, plus creuses et plus puissantes que dans la Baie, avec plusieurs pics le long de la plage et des bords rocheux de la pointe. Les bons jours, elles offrent des murs rapides et des sections creuses aux surfeurs expérimentés ; les petits jours, les intermédiaires peuvent aussi en profiter, avec prudence.",
            "Le spot est très sensible à la marée, à l'orientation de la houle et au vent : les conditions changent beaucoup dans la même journée. Observez un moment depuis la falaise avant d'aller à l'eau : repérez où cassent les vagues, par où les autres surfeurs rament au large et la force du courant le long de la plage."
          ]
        },
        {
          "heading": "Pour quel niveau de surf ?",
          "paragraphs": [
            "Cathedral convient aux surfeurs qui prennent déjà seuls des vagues vertes, rament bien et savent gérer les courants et un line-up chargé. Les vrais débutants commenceront par des cours dans la Baie ou sur une plage douce, et ne tenteront Cathedral que par petite houle, avec un moniteur.",
            "Respectez la priorité, en particulier vis-à-vis des surfeurs locaux, et méfiez-vous des rochers près de la pointe à marée plus basse."
          ]
        },
        {
          "heading": "Conseils pour surfer à Imsouane",
          "paragraphs": [
            "La grande saison va de l'automne au printemps, quand les houles atlantiques sont plus régulières. L'océan reste frais : prévoyez une combinaison en dehors du plein été, et des chaussons peuvent aider près des rochers. La falaise au-dessus du spot est parfaite pour regarder les surfeurs et, en fin de journée, admirer le coucher du soleil.",
            "Le village est petit et simple : apportez ce dont vous avez besoin, espèces, crème solaire et wax compris."
          ]
        },
        {
          "heading": "Aller à Imsouane",
          "paragraphs": [
            "Le plus simple pour rejoindre Imsouane est le taxi privé depuis Agadir, Taghazout, l'aéroport d'Agadir ou Essaouira, avec voiture et chauffeur privés pour votre groupe."
          ]
        }
      ],
      "faq": [
        {
          "q": "Cathedral à Imsouane convient-il aux débutants ?",
          "a": "Pas vraiment : c'est une vague plus puissante et plus exposée, pour surfeurs intermédiaires et confirmés. Les débutants apprendront plutôt dans la Baie, la vague douce de l'autre côté du village."
        },
        {
          "q": "Quelle différence entre la Baie et Cathedral à Imsouane ?",
          "a": "La Baie est abritée, lente et très longue, idéale en longboard. Cathedral fait face au large, reçoit plus de houle et casse plus vite et plus fort."
        },
        {
          "q": "Quelle est la meilleure saison pour surfer Cathedral ?",
          "a": "De l'automne au printemps, quand les houles atlantiques sont plus fortes et plus régulières. Les conditions changent vite avec la marée et le vent : renseignez-vous sur place."
        },
        {
          "q": "Peut-on regarder les surfeurs à Cathedral sans surfer ?",
          "a": "Oui, la falaise au-dessus du spot forme une tribune naturelle : idéal pour regarder les meilleurs surfeurs du jour, prendre des photos et rester pour le coucher du soleil."
        }
      ]
    }
  },
  "imsouane-sunset-cliffs": {
    "en": {
      "name": "Sunset on the cliffs of Imsouane",
      "title": "Imsouane Sunset: Cafés and Terraces on the Cliffs | AtlasTaxiTransfers",
      "description": "Imsouane sunset on the cliffs: cafés and terraces above the bay, surfers in the last light and the best things to do in the village. Book a private taxi by WhatsApp.",
      "h1": "Imsouane sunset, the cliff-top ritual of the village",
      "intro": "The Imsouane sunset is the daily ritual of this small surf and fishing village between Agadir and Essaouira. As the day ends, people gather in the cafés and on the terraces along the cliff above the bay to watch the sun sink into the Atlantic while the last surfers ride the waves below.",
      "sections": [
        {
          "heading": "Imsouane, Morocco: a village on the cliffs",
          "paragraphs": [
            "Imsouane is built on a rocky headland, with low cliffs dropping to the ocean on both sides. On one side lies the long, gentle wave of the Bay; on the other, the more powerful wave known as Cathedral, and in between the small fishing port, where colourful boats come and go.",
            "The village has stayed small and simple, with surf houses, a few shops and cafés, and much of its charm comes from this sense of being at the end of the road."
          ]
        },
        {
          "heading": "The best Imsouane sunset spots",
          "paragraphs": [
            "The cliff edge above the bay is lined with cafés and terraces, from simple places with plastic chairs to more stylish rooftops with cushions and music. Order a mint tea, a fresh juice or a snack and watch the light change over the water.",
            "You can also sit on the rocks or walk along the cliff path, away from the crowd, for a quieter view. From the top, the lines of swell, the boats in the port and the surfers make a beautiful scene as the sky turns orange and pink."
          ]
        },
        {
          "heading": "Things to do in Imsouane",
          "paragraphs": [
            "Surfing is the heart of village life, with lessons and long rides in the Bay for all levels and more challenging waves at Cathedral. Visit the fishing port in the morning to see the catch arrive, then enjoy grilled fish at a simple restaurant nearby. Yoga classes, walks along the coast and lazy afternoons on the beach complete the picture.",
            "There is no big nightlife here: evenings are about the sunset, a meal and an early night before the morning surf."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "Arrive a little before sunset to find a good seat, especially in the busy season. The wind can be cool on the cliff once the sun has gone, so bring a jacket. Be careful near the edge, as there are no barriers in many places, and keep an eye on children.",
            "The village has limited services, so bring cash and anything you might need. Photographers should come early: the best light often comes just before the sun touches the horizon, and again a little after, when the sky glows above the bay."
          ]
        },
        {
          "heading": "Getting to Imsouane",
          "paragraphs": [
            "Imsouane is a perfect stop on the coastal road between Agadir and Essaouira, and it is easiest to reach by private taxi from Agadir, Taghazout, Agadir airport or Essaouira."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is the best place to watch the sunset in Imsouane?",
          "a": "The cafés and terraces on the cliff above the bay, or the rocks and the cliff path a little further along for a quieter view."
        },
        {
          "q": "What is there to do in Imsouane?",
          "a": "Surf the Bay or Cathedral, take a lesson, visit the fishing port, eat fresh grilled fish, do yoga, walk along the coast and end the day with the sunset on the cliffs."
        },
        {
          "q": "Can you visit Imsouane between Agadir and Essaouira?",
          "a": "Yes, it is a popular stop on the coast road between the two cities, for an afternoon or a few days of surf and rest."
        },
        {
          "q": "Is Imsouane worth visiting if you don't surf?",
          "a": "Yes, for its calm village atmosphere, the fishing port, fresh fish, coastal walks and above all the sunset from the cliffs, one of the most beautiful on this coast."
        }
      ]
    },
    "fr": {
      "name": "Coucher de soleil sur les falaises d'Imsouane",
      "title": "Coucher de soleil à Imsouane : cafés sur la falaise | AtlasTaxiTransfers",
      "description": "Coucher de soleil à Imsouane : cafés et terrasses sur la falaise, surfeurs dans la dernière lumière et que faire au village. Réservez un taxi privé sur WhatsApp.",
      "h1": "Le coucher de soleil à Imsouane, rituel du soir sur la falaise",
      "intro": "Le coucher de soleil à Imsouane est le rituel quotidien de ce petit village de surf et de pêche, entre Agadir et Essaouira. En fin de journée, on se retrouve dans les cafés et sur les terrasses qui bordent la falaise pour regarder le soleil plonger dans l'Atlantique, tandis que les derniers surfeurs glissent en contrebas.",
      "sections": [
        {
          "heading": "Imsouane, un village sur la falaise",
          "paragraphs": [
            "Imsouane est bâti sur un promontoire rocheux, bordé de petites falaises qui tombent dans l'océan de chaque côté. D'un côté s'étire la longue vague douce de la Baie, de l'autre la vague plus puissante surnommée Cathedral ; entre les deux, le petit port de pêche et ses barques colorées.",
            "Le village est resté petit et simple, avec ses surf houses, quelques boutiques et cafés : une bonne part de son charme tient à cette impression de bout du monde."
          ]
        },
        {
          "heading": "Où voir le coucher de soleil à Imsouane ?",
          "paragraphs": [
            "Le bord de la falaise au-dessus de la baie est jalonné de cafés et de terrasses, de la simple chaise en plastique au rooftop plus soigné avec coussins et musique. Commandez un thé à la menthe, un jus frais ou un en-cas et regardez la lumière changer sur l'eau.",
            "Pour plus de calme, asseyez-vous sur les rochers ou suivez le sentier de la falaise, un peu à l'écart. D'en haut, les lignes de houle, les barques du port et les surfeurs composent un tableau superbe quand le ciel vire à l'orange et au rose."
          ]
        },
        {
          "heading": "Que faire à Imsouane ?",
          "paragraphs": [
            "Le surf rythme la vie du village : cours et longues glisses dans la Baie pour tous les niveaux, vagues plus engagées à Cathedral. Le matin, passez au port voir arriver la pêche, puis goûtez le poisson grillé dans une petite gargote. Yoga, balades sur la côte et après-midi tranquilles à la plage complètent le programme.",
            "Pas de vie nocturne ici : le soir, c'est coucher de soleil, dîner et nuit tôt avant la session du matin."
          ]
        },
        {
          "heading": "Nos conseils pour la falaise d'Imsouane",
          "paragraphs": [
            "Arrivez un peu avant le coucher du soleil pour trouver une bonne place, surtout en saison. Le vent fraîchit vite sur la falaise une fois le soleil couché : prévoyez une veste. Attention au bord, souvent sans barrière, et surveillez les enfants.",
            "Les services sont limités au village : prévoyez des espèces et tout ce dont vous pourriez avoir besoin."
          ]
        },
        {
          "heading": "Comment aller à Imsouane ?",
          "paragraphs": [
            "Imsouane est une étape idéale sur la route côtière entre Agadir et Essaouira : le plus simple est d'y aller en taxi privé depuis Agadir, Taghazout, l'aéroport d'Agadir ou Essaouira."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où admirer le coucher de soleil à Imsouane ?",
          "a": "Depuis les cafés et terrasses de la falaise au-dessus de la baie, ou depuis les rochers et le sentier un peu plus loin pour une vue plus tranquille."
        },
        {
          "q": "Que faire à Imsouane quand on ne surfe pas ?",
          "a": "Visiter le port de pêche, manger du poisson grillé, faire du yoga, marcher le long de la côte, regarder les surfeurs depuis la falaise et terminer la journée par le coucher de soleil."
        },
        {
          "q": "Peut-on s'arrêter à Imsouane entre Agadir et Essaouira ?",
          "a": "Oui, c'est une étape très appréciée sur la route côtière entre les deux villes, le temps d'un après-midi ou de quelques jours de surf et de repos."
        },
        {
          "q": "Quelle est la plus belle heure pour la falaise d'Imsouane ?",
          "a": "La fin de journée : juste avant que le soleil ne touche l'horizon, puis quelques instants après, quand le ciel s'embrase au-dessus de la baie."
        }
      ]
    }
  },
  "taroudant-souks": {
    "en": {
      "name": "The souks of Taroudant",
      "title": "Taroudant Souk Guide: Arab Souk and Berber Market | AtlasTaxiTransfers",
      "description": "Taroudant souk guide: the Arab souk for silver, leather and crafts, the Berber market for spices and daily life, with tips. Book a private taxi from Agadir by WhatsApp.",
      "h1": "Taroudant souk: the two markets of the walled town",
      "intro": "The Taroudant souk is one of the most authentic in southern Morocco, and in fact the town has two: the Arab souk, for crafts and jewellery, and the Berber market, for food and everyday goods. Inside the ochre ramparts, they show a market town that lives for its own people more than for tourists.",
      "sections": [
        {
          "heading": "A market town of the Souss",
          "paragraphs": [
            "Taroudant has long been the trading centre of the fertile Souss valley, between the High Atlas and the Anti-Atlas. Farmers, shepherds and craftsmen from the mountains came here to sell their produce and buy what they needed, and the souks grew around this exchange.",
            "Today the town is calmer and smaller than Marrakech, often called its little sister, and its markets keep a relaxed, human scale where you can browse without much pressure."
          ]
        },
        {
          "heading": "The Arab souk: silver, leather and crafts",
          "paragraphs": [
            "The Arab souk lies in the heart of the medina, close to the main square, Place Assarag. Its covered lanes are the place for crafts: Berber silver jewellery with chunky necklaces, bracelets and fibulas, leather bags and babouches, carpets and blankets from the mountains, carved wood, copper and pottery.",
            "Taroudant has a strong reputation for silver jewellery in the traditional styles of the Souss and the Anti-Atlas. Take your time, compare the pieces and ask about their origin; good antique pieces are rare, and many new ones are made in the old style."
          ]
        },
        {
          "heading": "The Berber souk: spices and everyday life",
          "paragraphs": [
            "The Berber market, a short walk away, is more about daily life. Here you will find mounds of spices and dried herbs, olives, dates and nuts, fresh fruit and vegetables, argan oil and amlou, along with pots, baskets, clothes and household goods.",
            "It is the best place to watch the rhythm of the town: women buying vegetables, farmers selling their harvest, the smells of mint and cumin, and the bicycles and carts weaving through the crowd."
          ]
        },
        {
          "heading": "Shopping tips in Taroudant",
          "paragraphs": [
            "Bargaining is expected for crafts and souvenirs, but it is gentler here than in the big tourist cities. Be friendly, start below the price you are ready to pay and walk away politely if it does not suit you. Mornings and late afternoons are the liveliest moments, while the middle of the day is quiet, especially in the summer heat.",
            "Dress modestly, ask before photographing people and keep small change for small purchases."
          ]
        },
        {
          "heading": "Taroudant things to do around the souks",
          "paragraphs": [
            "Combine the souks with a calèche ride around the ramparts at the end of the day, a walk through the old kasbah quarter and a visit to the Tiout oasis nearby. Taroudant is an easy day trip, best reached by private taxi from Agadir or Agadir airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "How many souks are there in Taroudant?",
          "a": "Two main ones: the Arab souk, focused on crafts, silver jewellery and leather, and the Berber market, focused on food, spices and everyday goods."
        },
        {
          "q": "What should you buy in Taroudant?",
          "a": "Silver jewellery in the Berber style, leather goods, carpets and blankets from the mountains, spices, argan oil and amlou."
        },
        {
          "q": "Is Taroudant worth visiting from Agadir?",
          "a": "Yes, for its complete earthen ramparts, its relaxed souks and its authentic atmosphere. It makes a very good day trip from Agadir."
        },
        {
          "q": "When is the best time to visit the souks of Taroudant?",
          "a": "In the morning, when the produce is fresh and the air is cooler, or in the late afternoon. The middle of the day is quiet, and summer afternoons are very hot."
        }
      ]
    },
    "fr": {
      "name": "Les souks de Taroudant",
      "title": "Souk de Taroudant : souk arabe et marché berbère | AtlasTaxiTransfers",
      "description": "Souk de Taroudant : le souk arabe pour l'argent, le cuir et l'artisanat, le marché berbère pour les épices et la vie locale. Réservez un taxi privé sur WhatsApp.",
      "h1": "Le souk de Taroudant : deux marchés dans la ville aux remparts",
      "intro": "Le souk de Taroudant compte parmi les plus authentiques du Sud marocain, et la ville en possède même deux : le souk arabe, pour l'artisanat et les bijoux, et le souk berbère, pour l'alimentation et la vie de tous les jours. À l'abri des remparts ocre, ils racontent une ville de marché qui vit d'abord pour ses habitants.",
      "sections": [
        {
          "heading": "Une ville de marché au cœur du Souss",
          "paragraphs": [
            "Taroudant est depuis longtemps le grand centre d'échanges de la fertile vallée du Souss, entre Haut Atlas et Anti-Atlas. Paysans, bergers et artisans des montagnes venaient y vendre leurs produits et acheter ce qui leur manquait, et les souks se sont développés autour de ce commerce.",
            "Plus petite et plus calme que Marrakech, dont on la dit la petite sœur, la ville a gardé des marchés à taille humaine, où l'on flâne sans trop de pression."
          ]
        },
        {
          "heading": "Le souk arabe : argent, cuir et artisanat",
          "paragraphs": [
            "Le souk arabe se trouve au cœur de la médina, près de la place principale, la place Assarag. Ses allées couvertes sont le royaume de l'artisanat : bijoux berbères en argent, colliers massifs, bracelets et fibules, sacs et babouches en cuir, tapis et couvertures des montagnes, bois sculpté, cuivre et poteries.",
            "Taroudant est réputée pour ses bijoux en argent dans les styles traditionnels du Souss et de l'Anti-Atlas. Prenez le temps de comparer et d'interroger les vendeurs sur l'origine des pièces : les vrais bijoux anciens sont rares, et beaucoup de pièces neuves reprennent les modèles d'autrefois."
          ]
        },
        {
          "heading": "Le marché berbère : épices et vie quotidienne",
          "paragraphs": [
            "Le souk berbère, à quelques pas, est tourné vers la vie de tous les jours. On y trouve des montagnes d'épices et d'herbes séchées, olives, dattes et fruits secs, fruits et légumes frais, huile d'argan et amlou, mais aussi marmites, paniers, vêtements et articles de maison.",
            "C'est le meilleur endroit pour sentir le pouls de la ville : femmes faisant leur marché, paysans vendant leur récolte, parfums de menthe et de cumin, vélos et charrettes qui se faufilent dans la foule."
          ]
        },
        {
          "heading": "Conseils pour le marché de Taroudant",
          "paragraphs": [
            "Le marchandage est d'usage pour l'artisanat et les souvenirs, mais plus doux que dans les grandes villes touristiques. Restez aimable, proposez moins que ce que vous êtes prêt à payer et partez poliment si l'affaire ne vous convient pas. Le matin et la fin d'après-midi sont les moments les plus animés ; le milieu de journée est calme, surtout l'été.",
            "Tenue correcte de mise, demandez avant de photographier les gens et gardez de la petite monnaie pour les petits achats."
          ]
        },
        {
          "heading": "Que faire à Taroudant autour des souks ?",
          "paragraphs": [
            "Associez les souks à un tour des remparts en calèche en fin de journée, à une balade dans le vieux quartier de la kasbah et à une escapade vers l'oasis de Tiout toute proche. Taroudant se visite facilement à la journée : le plus simple est d'y aller en taxi privé depuis Agadir ou l'aéroport d'Agadir."
          ]
        }
      ],
      "faq": [
        {
          "q": "Combien y a-t-il de souks à Taroudant ?",
          "a": "Deux principaux : le souk arabe, consacré à l'artisanat, aux bijoux en argent et au cuir, et le souk berbère, consacré à l'alimentation, aux épices et aux articles du quotidien."
        },
        {
          "q": "Que rapporter de Taroudant ?",
          "a": "Des bijoux berbères en argent, de la maroquinerie, des tapis et couvertures des montagnes, des épices, de l'huile d'argan et de l'amlou."
        },
        {
          "q": "Taroudant vaut-elle le détour depuis Agadir ?",
          "a": "Oui, pour ses remparts de terre intacts, ses souks paisibles et son ambiance authentique : c'est une excellente excursion à la journée depuis Agadir."
        }
      ]
    }
  },
  "taroudant-kasbah": {
    "en": {
      "name": "The kasbah of Taroudant",
      "title": "Taroudant Kasbah: The Fortified Quarter and Its History | AtlasTaxiTransfers",
      "description": "Taroudant kasbah: the old fortified quarter inside the walls, its gate, history and quiet lanes, plus tips for a day trip from Agadir. Book a private taxi by WhatsApp.",
      "h1": "Taroudant kasbah, the fortified heart of the old town",
      "intro": "The Taroudant kasbah is the old fortified quarter tucked inside the town's famous ramparts. Once the seat of power of the governors, it is now a quiet residential neighbourhood of earthen walls, gates and lanes, and one of the most atmospheric corners of Taroudant.",
      "sections": [
        {
          "heading": "Taroudant history in a few lines",
          "paragraphs": [
            "Taroudant grew as the capital of the rich Souss valley, and in the sixteenth century it served as a capital of the Saadian dynasty before they took Marrakech. The town became a base for the conquest of southern Morocco and prospered thanks to the farming of the valley and the trade crossing the region.",
            "Like many Moroccan towns, Taroudant had a kasbah, a fortified district for the ruler, his family and his troops, separated from the rest of the medina by its own walls."
          ]
        },
        {
          "heading": "What to see in the kasbah",
          "paragraphs": [
            "You enter the kasbah through a monumental gate in its walls, known as Bab el Kasbah, a fine example of the town's earthen architecture. Inside, the atmosphere changes: the lanes are calmer, lined with high earthen walls, old doors and small houses, with glimpses of gardens and palms.",
            "Little remains of the original palaces, and most of the quarter is now homes, small shops and cafés. The pleasure is to wander slowly, watch daily life and admire the warm colours of the rammed earth, especially in the late afternoon."
          ]
        },
        {
          "heading": "The kasbah and the Taroudant medina",
          "paragraphs": [
            "The kasbah is part of a larger walled medina, still completely enclosed by its ochre ramparts. From the kasbah you can walk to the main square, Place Assarag, and the two souks, or follow the walls to see their towers and gates from the outside.",
            "A calèche ride around the ramparts at sunset is the classic way to end a visit and to understand how the kasbah fits into the whole town."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "The kasbah is a lived-in neighbourhood: walk quietly, dress modestly and ask before taking photos of people or homes. Summer days are very hot in the Souss, so explore in the morning or late afternoon. Unofficial guides may offer to show you around; agree clearly on what is included before accepting, or simply explore on your own. Bring water and a hat, as there is little shade in some lanes, and take a break in a café on the square afterwards."
          ]
        },
        {
          "heading": "Taroudant day trip from Agadir",
          "paragraphs": [
            "Taroudant is a classic day trip inland from Agadir, combining the kasbah, the ramparts, the souks and the Tiout oasis. The easiest way to get there is a private taxi from Agadir, Taghazout or Agadir airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is the kasbah of Taroudant?",
          "a": "The old fortified quarter of the town, inside the ramparts, where the governors and their troops once lived. Today it is a quiet residential area with its own walls and gate."
        },
        {
          "q": "Is the kasbah of Taroudant the same as the kasbah of Tiout?",
          "a": "No. The kasbah of Taroudant is a quarter inside the town walls, while the kasbah of Tiout stands above a palm grove in the countryside, outside the town."
        },
        {
          "q": "Can you visit Taroudant on a day trip from Agadir?",
          "a": "Yes, a day is enough to see the kasbah, the ramparts and the souks, and even to add the Tiout oasis."
        },
        {
          "q": "Do you need a guide to visit the kasbah of Taroudant?",
          "a": "No, the quarter is small and easy to explore on your own. A guide can add stories and history; if you take one, agree on what is included beforehand."
        }
      ]
    },
    "fr": {
      "name": "La kasbah de Taroudant",
      "title": "Kasbah de Taroudant : le quartier fortifié et son histoire | AtlasTaxiTransfers",
      "description": "Kasbah de Taroudant : le vieux quartier fortifié à l'abri des remparts, sa porte, son histoire et ses ruelles paisibles. Réservez votre taxi privé sur WhatsApp.",
      "h1": "La kasbah de Taroudant, cœur fortifié de la vieille ville",
      "intro": "La kasbah de Taroudant est le vieux quartier fortifié niché à l'intérieur des célèbres remparts de la ville. Ancien siège du pouvoir des gouverneurs, c'est aujourd'hui un quartier résidentiel paisible de murs de terre, de portes et de ruelles, l'un des coins les plus attachants de Taroudant.",
      "sections": [
        {
          "heading": "Taroudant, un peu d'histoire",
          "paragraphs": [
            "Taroudant s'est développée comme capitale de la riche vallée du Souss et, au seizième siècle, elle a servi de capitale à la dynastie saadienne avant que celle-ci ne s'empare de Marrakech. La ville fut une base pour la conquête du Sud marocain et prospéra grâce à l'agriculture de la vallée et au commerce qui traversait la région.",
            "Comme bien des villes marocaines, Taroudant possédait une kasbah, un quartier fortifié réservé au souverain, à sa famille et à ses troupes, séparé du reste de la médina par ses propres murailles."
          ]
        },
        {
          "heading": "Que voir dans la kasbah ?",
          "paragraphs": [
            "On entre dans la kasbah par une porte monumentale percée dans ses murs, appelée Bab el Kasbah, bel exemple de l'architecture de terre de la ville. À l'intérieur, l'ambiance change : ruelles plus calmes, hauts murs de terre, vieilles portes et petites maisons, avec ici et là un jardin ou un palmier.",
            "Il reste peu des palais d'origine, et le quartier est surtout fait d'habitations, de petites boutiques et de cafés. Le plaisir est de flâner sans se presser, d'observer la vie quotidienne et d'admirer les couleurs chaudes du pisé, surtout en fin d'après-midi."
          ]
        },
        {
          "heading": "La kasbah dans l'ancienne médina de Taroudant",
          "paragraphs": [
            "La kasbah fait partie d'une médina plus vaste, toujours entièrement ceinte de ses remparts ocre. De la kasbah, on rejoint à pied la place principale, la place Assarag, et les deux souks, ou l'on longe les murailles pour admirer tours et portes depuis l'extérieur.",
            "Un tour des remparts en calèche au coucher du soleil reste la façon classique de terminer la visite et de comprendre comment la kasbah s'inscrit dans la ville."
          ]
        },
        {
          "heading": "Conseils pour visiter Taroudant",
          "paragraphs": [
            "La kasbah est un quartier habité : marchez sans bruit, portez une tenue correcte et demandez avant de photographier les gens ou les maisons. L'été est très chaud dans le Souss, préférez le matin ou la fin d'après-midi. Des guides non officiels peuvent proposer leurs services : mettez-vous bien d'accord sur ce qui est compris avant d'accepter, ou explorez simplement seul. Emportez de l'eau et un chapeau, l'ombre étant rare dans certaines ruelles."
          ]
        },
        {
          "heading": "Excursion à Taroudant depuis Agadir",
          "paragraphs": [
            "Taroudant est une excursion classique dans l'arrière-pays d'Agadir, qui réunit kasbah, remparts, souks et oasis de Tiout. Le plus simple pour y aller est le taxi privé depuis Agadir, Taghazout ou l'aéroport d'Agadir."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce que la kasbah de Taroudant ?",
          "a": "Le vieux quartier fortifié de la ville, à l'intérieur des remparts, où vivaient autrefois les gouverneurs et leurs troupes. C'est aujourd'hui un quartier résidentiel calme, avec ses propres murs et sa porte."
        },
        {
          "q": "La kasbah de Taroudant et la kasbah de Tiout, est-ce la même chose ?",
          "a": "Non. La kasbah de Taroudant est un quartier à l'intérieur des remparts de la ville, alors que la kasbah de Tiout domine une palmeraie, à la campagne, en dehors de la ville."
        },
        {
          "q": "Peut-on visiter Taroudant à la journée depuis Agadir ?",
          "a": "Oui, une journée suffit pour la kasbah, les remparts et les souks, et même pour ajouter l'oasis de Tiout."
        },
        {
          "q": "Faut-il un guide pour visiter la kasbah de Taroudant ?",
          "a": "Non, le quartier est petit et facile à explorer seul. Un guide peut apporter histoires et anecdotes ; si vous en prenez un, fixez à l'avance ce qui est compris."
        }
      ]
    }
  },
  "safi-ceramics-museum": {
    "en": {
      "name": "National Ceramics Museum, Safi",
      "title": "National Ceramics Museum Safi, in the Kechla Fortress | AtlasTaxiTransfers",
      "description": "National Ceramics Museum in Safi: Moroccan pottery displayed in the old Kechla fortress above the medina, with views and tips. Book a private taxi to Safi by WhatsApp.",
      "h1": "The National Ceramics Museum of Safi, in the Kechla",
      "intro": "The National Ceramics Museum in Safi is housed in the Kechla, an old fortress that overlooks the medina and the ocean. In a town known across Morocco for its pottery, it is the best place to understand the story of Moroccan ceramics before visiting the workshops themselves.",
      "sections": [
        {
          "heading": "The Kechla of Safi",
          "paragraphs": [
            "The Kechla is a massive fortress on the high ground above the medina of Safi, with thick walls, towers and bastions. It was built in the sixteenth century, when the Portuguese held Safi, and later served as a garrison under the Moroccan rulers of the town, as its name, meaning barracks, recalls.",
            "Its walls offer some of the best views in Safi: the white medina tumbling towards the sea, the port, the Atlantic and, nearby, the potters' hill with its kilns."
          ]
        },
        {
          "heading": "What to see in the Safi ceramics museum",
          "paragraphs": [
            "The museum displays pottery and ceramics from Safi and from the other great centres of the craft in Morocco, such as Fès. Rooms present everyday pieces and decorative works side by side: plates, bowls, jars, tagines and tiles, with their glazes, colours and patterns, from traditional pieces to more contemporary creations.",
            "Looking closely, you learn to recognise regional styles and techniques, from simple rural pottery to fine glazed work. The setting itself, with vaulted rooms, courtyards and ramparts, is part of the visit. Take your time in front of the old glazed pieces: the shades of blue, green and honey, and the geometric and floral patterns, show how much the craft has been shaped by each town's history."
          ]
        },
        {
          "heading": "Safi pottery, a living tradition",
          "paragraphs": [
            "Safi has been a town of potters for centuries, thanks to the clay of the region and skills passed down through families. Its glazed ceramics, often in deep blues, greens and earthy tones, are sold all over the country.",
            "After the museum, walk to the potters' hill just outside the medina walls, where you can watch craftsmen throw, paint and fire pieces in traditional kilns, and buy directly from the workshops."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "The museum is a small, calm visit that fits easily into a day in Safi. Opening hours and entrance fees change, so check them on site before you go. Wear comfortable shoes for the slopes and steps of the fortress, and keep some time to enjoy the view from the walls, especially in the late afternoon light.",
            "Combine the museum with the medina, the Ksar el-Bahr sea fort and the potters' hill for a complete picture of the old town."
          ]
        },
        {
          "heading": "Getting to Safi",
          "paragraphs": [
            "Safi lies on the Atlantic coast between El Jadida and Essaouira, and is easiest to reach by private taxi from Marrakech, Casablanca, Agadir or Essaouira."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is the National Ceramics Museum in Safi?",
          "a": "In the Kechla, the old fortress on the high ground above the medina, close to the potters' hill."
        },
        {
          "q": "What can you see at the Safi ceramics museum?",
          "a": "Pottery and ceramics from Safi and other Moroccan centres such as Fès, from traditional everyday pieces to decorative and contemporary works, in the rooms of an old fortress."
        },
        {
          "q": "Why is Safi famous for pottery?",
          "a": "The region has excellent clay and a long tradition of potters, with family workshops on the potters' hill that still make and paint glazed ceramics by hand."
        },
        {
          "q": "What are the opening hours of the museum?",
          "a": "They change from time to time and can differ during Ramadan, so check them on site or with your hotel before going."
        }
      ]
    },
    "fr": {
      "name": "Musée national de la céramique de Safi",
      "title": "Musée national de la céramique de Safi, dans la Kechla | AtlasTaxiTransfers",
      "description": "Musée national de la céramique de Safi : la poterie marocaine exposée dans la Kechla, forteresse au-dessus de la médina. Réservez votre taxi privé pour Safi sur WhatsApp.",
      "h1": "Le musée national de la céramique de Safi, dans la Kechla",
      "intro": "Le musée national de la céramique de Safi occupe la Kechla, une ancienne forteresse qui domine la médina et l'océan. Dans une ville connue dans tout le Maroc pour sa poterie, c'est le meilleur endroit pour comprendre l'histoire de la céramique marocaine avant d'aller voir les ateliers.",
      "sections": [
        {
          "heading": "La Kechla de Safi",
          "paragraphs": [
            "La Kechla est une imposante forteresse dressée sur les hauteurs de la médina de Safi, avec ses murs épais, ses tours et ses bastions. Elle a été construite au seizième siècle, à l'époque où les Portugais tenaient Safi, puis a servi de caserne sous les gouvernants marocains de la ville, comme le rappelle son nom.",
            "Ses remparts offrent l'une des plus belles vues de Safi : la médina blanche qui dévale vers la mer, le port, l'Atlantique et, tout près, la colline des potiers et ses fours."
          ]
        },
        {
          "heading": "Que voir au musée de la céramique de Safi ?",
          "paragraphs": [
            "Le musée présente des poteries et céramiques de Safi et des autres grands centres marocains de cet art, comme Fès. Les salles mêlent pièces du quotidien et œuvres décoratives : assiettes, bols, jarres, tajines et carreaux, avec leurs émaux, leurs couleurs et leurs motifs, des pièces traditionnelles aux créations plus contemporaines.",
            "En regardant de près, on apprend à reconnaître les styles et les techniques de chaque région, de la poterie rurale toute simple aux pièces émaillées les plus fines. Le cadre lui-même, salles voûtées, cours et remparts, fait partie de la visite."
          ]
        },
        {
          "heading": "La poterie de Safi, une tradition vivante",
          "paragraphs": [
            "Safi est une ville de potiers depuis des siècles, grâce à l'argile de la région et à des savoir-faire transmis de génération en génération. Ses céramiques émaillées, souvent dans des bleus profonds, des verts et des tons de terre, se vendent dans tout le pays.",
            "Après le musée, rejoignez la colline des potiers, juste à l'extérieur des remparts de la médina : on y voit les artisans tourner, peindre et cuire les pièces dans des fours traditionnels, et l'on peut acheter directement dans les ateliers."
          ]
        },
        {
          "heading": "Conseils pour visiter Safi et son musée",
          "paragraphs": [
            "Le musée se visite tranquillement et s'intègre sans peine dans une journée à Safi. Les horaires et les tarifs d'entrée changent : vérifiez-les sur place avant d'y aller. Prévoyez de bonnes chaussures pour les pentes et les marches de la forteresse, et gardez du temps pour la vue depuis les remparts, surtout dans la lumière de fin d'après-midi.",
            "Associez le musée à la médina, au fort Ksar el-Bahr et à la colline des potiers pour découvrir toute la vieille ville."
          ]
        },
        {
          "heading": "Comment aller à Safi ?",
          "paragraphs": [
            "Safi se trouve sur la côte atlantique, entre El Jadida et Essaouira : le plus simple est d'y aller en taxi privé depuis Marrakech, Casablanca, Agadir ou Essaouira."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouve le musée national de la céramique de Safi ?",
          "a": "Dans la Kechla, l'ancienne forteresse sur les hauteurs de la médina, tout près de la colline des potiers."
        },
        {
          "q": "Que voir au musée de la poterie de Safi ?",
          "a": "Des poteries et céramiques de Safi et d'autres centres marocains comme Fès, des pièces traditionnelles du quotidien aux œuvres décoratives et contemporaines, dans les salles d'une ancienne forteresse."
        },
        {
          "q": "Pourquoi Safi est-elle la ville de la poterie ?",
          "a": "La région possède une excellente argile et une longue tradition de potiers ; les ateliers familiaux de la colline des potiers façonnent et peignent encore les céramiques émaillées à la main."
        },
        {
          "q": "Quels sont les horaires du musée ?",
          "a": "Ils changent de temps en temps et peuvent varier pendant le ramadan : vérifiez-les sur place ou auprès de votre hôtel avant d'y aller."
        }
      ]
    }
  },
  "safi-coast-surf": {
    "en": {
      "name": "The coast and surf of Safi",
      "title": "Safi Surf: The Famous Right and the Beaches of Safi | AtlasTaxiTransfers",
      "description": "Safi surf and coast: a world-famous right-hand wave for experienced surfers, cliffs and beaches such as Lalla Fatna, with tips. Book a private taxi to Safi by WhatsApp.",
      "h1": "Safi surf and coast, cliffs, beaches and a legendary wave",
      "intro": "Safi surf is known worldwide for one thing: a powerful right-hand wave that ranks among the best in the world when a big swell arrives. Around the town, the coast also offers high cliffs, wide beaches like Lalla Fatna and quiet fishing spots, far from the crowds of the better-known resorts.",
      "sections": [
        {
          "heading": "The Safi wave, for experienced surfers",
          "paragraphs": [
            "Close to town, a long reef point produces a fast, hollow right-hander that wraps along the coast when the large Atlantic swells of winter arrive. On its best days it offers long barrels and attracts some of the best surfers in the world, while on ordinary days it can be flat or messy.",
            "This is a heavy wave over a rocky bottom, with strong currents and a demanding line-up. It is for experienced surfers only; beginners and intermediates should watch from the shore or choose a gentler beach."
          ]
        },
        {
          "heading": "Safi beaches: Lalla Fatna and the north",
          "paragraphs": [
            "North of town, the coast rises into tall cliffs above sandy coves. Lalla Fatna beach, below the cliffs, is the best known: a wide crescent of sand sheltered by the rock walls, popular with families in summer and with surfers when the waves are right. Further north, the cape of Beddouza, with its lighthouse, has more beaches and open views of the ocean.",
            "These beaches face the open Atlantic, so swimming depends on the conditions: watch the waves and currents, and stay close to shore."
          ]
        },
        {
          "heading": "South of Safi",
          "paragraphs": [
            "South of town, the coast road follows a quieter shore of cliffs, rocky points and beaches such as Souiria, used by fishermen, local families and surfers looking for other peaks. It is a beautiful drive towards Essaouira, with many places to look at the sea.",
            "Safi itself is worth a visit too: its walled medina, the Portuguese sea fort of Ksar el-Bahr, the National Ceramics Museum and the potters' hill make a perfect plan for the days when the ocean is flat."
          ]
        },
        {
          "heading": "Best season and safety tips",
          "paragraphs": [
            "The big swells that light up the famous wave come mostly from late autumn to early spring. Summer brings smaller waves and is better for the beaches. The water is cool all year, so surfers need a wetsuit, and booties help on rocky reefs.",
            "Check the forecast and talk to local surfers before paddling out, respect the locals and the priority rules, and never surf a heavy spot beyond your level. The cliffs can be crumbly: stay away from the edges."
          ]
        },
        {
          "heading": "Getting to the coast of Safi",
          "paragraphs": [
            "Safi is easiest to reach by private taxi from Marrakech, Casablanca, Essaouira or Agadir, with a private car and driver for your group."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Safi good for surfing?",
          "a": "Yes, for experienced surfers: its famous right-hand wave is one of the best in the world on big winter swells. Beginners should choose gentler beaches or lessons elsewhere on the coast."
        },
        {
          "q": "What is the best beach in Safi?",
          "a": "Lalla Fatna, north of town, is the best known, with its sandy crescent below high cliffs. The beaches around Cap Beddouza are also very beautiful."
        },
        {
          "q": "When is the best time to surf in Safi?",
          "a": "From late autumn to early spring, when big Atlantic swells arrive. The famous wave needs a large swell to work well."
        },
        {
          "q": "Can you watch the surfers in Safi without surfing?",
          "a": "Yes, when the famous wave is breaking, surfers and spectators gather on the rocks and the coast nearby. Stay well back from the edge, as waves and spray can reach the rocks."
        }
      ]
    },
    "fr": {
      "name": "La côte et le surf de Safi",
      "title": "Surf à Safi : la droite mythique et les plages | AtlasTaxiTransfers",
      "description": "Surf à Safi : une droite de renommée mondiale pour surfeurs confirmés, falaises et plages comme Lalla Fatna, et nos conseils. Réservez un taxi privé sur WhatsApp.",
      "h1": "Surf à Safi : falaises, plages et vague de légende",
      "intro": "Le surf à Safi est connu dans le monde entier pour une raison : une droite puissante, parmi les meilleures de la planète quand une grosse houle arrive. Autour de la ville, la côte offre aussi de hautes falaises, de grandes plages comme Lalla Fatna et des coins de pêche tranquilles, loin de la foule des stations plus connues.",
      "sections": [
        {
          "heading": "La vague de Safi, pour surfeurs confirmés",
          "paragraphs": [
            "Tout près de la ville, une longue pointe de récif fait dérouler une droite rapide et creuse quand arrivent les grosses houles atlantiques de l'hiver. Les grands jours, elle offre de longs tubes et attire certains des meilleurs surfeurs du monde ; les jours ordinaires, elle peut être plate ou désordonnée.",
            "C'est une vague engagée, sur fond rocheux, avec des courants forts et un line-up exigeant. Elle est réservée aux surfeurs expérimentés : débutants et intermédiaires la regarderont depuis le rivage ou choisiront une plage plus douce."
          ]
        },
        {
          "heading": "Les plages de Safi : Lalla Fatna et le nord",
          "paragraphs": [
            "Au nord de la ville, la côte se dresse en hautes falaises au-dessus de criques de sable. La plage de Lalla Fatna, au pied des falaises, est la plus connue : un large croissant de sable abrité par les parois rocheuses, apprécié des familles l'été et des surfeurs quand les vagues sont là. Plus au nord, le cap Beddouza et son phare offrent d'autres plages et de grands panoramas sur l'océan.",
            "Ces plages font face à l'Atlantique ouvert : la baignade dépend des conditions, observez les vagues et les courants et restez près du bord."
          ]
        },
        {
          "heading": "Au sud de Safi",
          "paragraphs": [
            "Au sud de la ville, la route côtière longe un littoral plus calme de falaises, de pointes rocheuses et de plages comme Souiria, fréquentées par les pêcheurs, les familles et les surfeurs en quête d'autres pics. C'est une superbe route vers Essaouira, avec de nombreux arrêts possibles face à la mer."
          ]
        },
        {
          "heading": "Meilleure saison et sécurité",
          "paragraphs": [
            "Les grosses houles qui font fonctionner la vague célèbre arrivent surtout de la fin de l'automne au début du printemps. L'été apporte des vagues plus petites et se prête mieux aux plages. L'eau reste fraîche toute l'année : combinaison indispensable pour surfer, et chaussons utiles sur les récifs.",
            "Consultez les prévisions et parlez aux surfeurs locaux avant d'aller à l'eau, respectez les locaux et les règles de priorité, et ne surfez jamais un spot engagé au-dessus de votre niveau. Les falaises peuvent être friables : restez loin des bords."
          ]
        },
        {
          "heading": "Rejoindre la côte de Safi",
          "paragraphs": [
            "Le plus simple pour rejoindre Safi est le taxi privé depuis Marrakech, Casablanca, Essaouira ou Agadir, avec voiture et chauffeur privés pour votre groupe."
          ]
        }
      ],
      "faq": [
        {
          "q": "Peut-on surfer à Safi ?",
          "a": "Oui, si vous êtes confirmé : sa célèbre droite compte parmi les meilleures vagues du monde par grosse houle d'hiver. Les débutants choisiront des plages plus douces ou des cours ailleurs sur la côte."
        },
        {
          "q": "Quelle est la plus belle plage de Safi ?",
          "a": "Lalla Fatna, au nord de la ville, est la plus connue, avec son croissant de sable au pied de hautes falaises. Les plages autour du cap Beddouza sont aussi superbes."
        },
        {
          "q": "Quand surfer à Safi ?",
          "a": "De la fin de l'automne au début du printemps, quand arrivent les grosses houles atlantiques. La vague célèbre a besoin d'une houle importante pour bien fonctionner."
        },
        {
          "q": "Que faire à Safi les jours sans vagues ?",
          "a": "Visiter la médina, le fort portugais de Ksar el-Bahr, le musée national de la céramique et la colline des potiers, ou partir se promener vers les plages et le cap Beddouza."
        }
      ]
    }
  },
  "al-hoceima-beaches": {
    "en": {
      "name": "The beaches of Al Hoceima bay",
      "title": "Al Hoceima Beaches: Sfiha, Cala Bonita and the Bay | AtlasTaxiTransfers",
      "description": "Al Hoceima beaches on the Mediterranean: Sfiha, Cala Bonita, Quemado and quiet coves, with tips on when to go. Book a private taxi to the bay by WhatsApp.",
      "h1": "Al Hoceima beaches, from Sfiha to Cala Bonita",
      "intro": "The Al Hoceima beaches line a wide Mediterranean bay framed by the green and brown slopes of the Rif mountains. Some sit right below the town, others lie a short drive away at the foot of the hills, and all share the same clear water that made this coast a favourite summer escape in northern Morocco.",
      "sections": [
        {
          "heading": "A bay between the Rif and the Mediterranean",
          "paragraphs": [
            "Al Hoceima is built on hills that drop straight into the sea, so the coastline is a series of curves, headlands and small coves rather than one endless strip of sand. The water is often remarkably clear, shading from turquoise near the shore to deep blue further out. Behind the beaches, the mountains of the Rif rise quickly, which gives the whole bay a wild, unspoilt feel even when the town is busy."
          ]
        },
        {
          "heading": "Sfiha beach, the long sweep to the east",
          "paragraphs": [
            "Sfiha beach is the longest of the Al Hoceima beaches, a broad curve of sand east of the town near Ajdir. Its size means you can usually find space, even in high season, and the view over the bay with small islands offshore is one of the classic pictures of the region. Families come for the gentle entry into the water, while simple cafés and grills along the shore serve fresh fish in summer."
          ]
        },
        {
          "heading": "Cala Bonita and the coves close to town",
          "paragraphs": [
            "Cala Bonita is a small, sheltered cove close to the centre, tucked between rocks with clear water that is pleasant for swimming and snorkelling. Its name, Spanish for pretty cove, says a lot about its charm. Nearby, Quemado beach sits right below the town and the port, the easiest one to reach on foot. Further west, the coast of Al Hoceima National Park hides wilder coves that are reached by boat or by rough tracks."
          ]
        },
        {
          "heading": "Tips for a beach day in Al Hoceima",
          "paragraphs": [
            "Summer is the busy season: Moroccan families and many Moroccans living abroad come back to the region, and the town beaches fill up from late morning. Arrive early for a good spot, or choose Sfiha if you want more room. Spring and early autumn are calmer and still warm enough for a swim on sunny days. Some beaches are part sand and part pebbles, so beach shoes help, and the sun is strong, so bring shade and water. Dress codes are relaxed on the beach but more modest in town."
          ]
        },
        {
          "heading": "Combining the beaches with the rest of the bay",
          "paragraphs": [
            "A beach day pairs well with the viewpoints above the port at sunset, a walk through the town centre and a seafood dinner near the harbour. Nature lovers can spend another day in Al Hoceima National Park, with its cliffs and coves. Getting there is easiest by private taxi from Al Hoceima or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What are the best beaches in Al Hoceima?",
          "a": "Sfiha is the largest and the best choice for space, Cala Bonita is a small and pretty cove close to the centre, and Quemado is the town beach below the port. Wilder coves lie along the coast of the national park to the west."
        },
        {
          "q": "Where is Sfiha beach?",
          "a": "Sfiha beach lies east of Al Hoceima, near Ajdir, at the far side of the bay. It is a separate drive from the town centre, so most visitors come by car or taxi."
        },
        {
          "q": "Is the water good for swimming at Al Hoceima beaches?",
          "a": "Yes, the water is usually clear and calm in summer, though it can feel fresh compared with southern seas. Watch for wind and waves on rougher days and follow any local flags or advice."
        }
      ]
    },
    "fr": {
      "name": "Les plages de la baie d'Al Hoceima",
      "title": "Plages d'Al Hoceima : Sfiha, Cala Bonita et la baie | AtlasTaxiTransfers",
      "description": "Plage d'Al Hoceima : Sfiha, Cala Bonita, Quemado et criques de la Méditerranée, avec nos conseils pour bien choisir. Réservez votre taxi privé sur WhatsApp.",
      "h1": "Les plages d'Al Hoceima, de Sfiha à Cala Bonita",
      "intro": "Chaque plage d'Al Hoceima s'ouvre sur une large baie méditerranéenne, adossée aux pentes du Rif. Certaines sont au pied de la ville, d'autres un peu plus loin au bord des collines, mais toutes partagent une eau d'une clarté qui fait de cette côte l'une des escapades d'été préférées du nord du Maroc.",
      "sections": [
        {
          "heading": "Une baie entre le Rif et la Méditerranée",
          "paragraphs": [
            "Al Hoceima est construite sur des collines qui plongent directement dans la mer. Le littoral dessine donc une suite de courbes, de caps et de petites criques plutôt qu'une longue bande de sable. L'eau y est souvent remarquablement limpide, turquoise près du bord puis bleu profond au large. Derrière les plages, les montagnes du Rif s'élèvent très vite et donnent à la baie un air sauvage, même quand la ville est animée."
          ]
        },
        {
          "heading": "La plage de Sfiha, la grande courbe à l'est",
          "paragraphs": [
            "La plage de Sfiha est la plus longue des plages d'Al Hoceima : un vaste arc de sable à l'est de la ville, du côté d'Ajdir. On y trouve presque toujours de la place, même en pleine saison, et la vue sur la baie et ses petits îlots au large est l'une des images les plus connues de la région. Les familles apprécient son entrée dans l'eau en pente douce, et de petits cafés et grills servent du poisson frais en été."
          ]
        },
        {
          "heading": "Cala Bonita et les criques proches du centre",
          "paragraphs": [
            "Cala Bonita est une petite crique abritée près du centre-ville, nichée entre les rochers, avec une eau claire idéale pour nager ou observer les poissons avec un masque. Son nom espagnol, « jolie crique », lui va très bien. Juste à côté, la plage Quemado s'étend sous la ville et le port : c'est la plus facile à rejoindre à pied. Plus à l'ouest, la côte du parc national d'Al Hoceima cache des criques plus sauvages, accessibles en bateau ou par des pistes."
          ]
        },
        {
          "heading": "Nos conseils pour une journée à la plage",
          "paragraphs": [
            "L'été est la haute saison : les familles marocaines et de nombreux Marocains résidant à l'étranger reviennent dans la région, et les plages de la ville se remplissent dès la fin de matinée. Arrivez tôt pour avoir une bonne place, ou choisissez Sfiha pour plus d'espace. Le printemps et le début de l'automne sont plus calmes, et l'on peut encore se baigner par beau temps. Certaines plages mêlent sable et galets : des chaussures d'eau sont utiles. Prévoyez de l'ombre et de l'eau, et une tenue plus couverte en ville."
          ]
        },
        {
          "heading": "Que faire à Al Hoceima autour des plages",
          "paragraphs": [
            "Une journée à la plage se combine bien avec les belvédères au-dessus du port au coucher du soleil, une promenade dans le centre et un dîner de poisson près du port. Les amoureux de nature consacreront une autre journée au parc national d'Al Hoceima, entre falaises et criques. Le plus simple pour y aller reste le taxi privé depuis Al Hoceima ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelle est la plus belle plage d'Al Hoceima ?",
          "a": "Tout dépend de ce que vous cherchez : Sfiha pour l'espace et le sable, Cala Bonita pour une jolie crique près du centre, Quemado pour la plage de ville au pied du port. Les criques du parc national, à l'ouest, sont les plus sauvages."
        },
        {
          "q": "Comment aller à la plage de Sfiha ?",
          "a": "La plage de Sfiha se trouve à l'est d'Al Hoceima, près d'Ajdir, de l'autre côté de la baie. Elle n'est pas dans le centre : la plupart des visiteurs y vont en voiture ou en taxi."
        },
        {
          "q": "Peut-on se baigner sur les plages d'Al Hoceima ?",
          "a": "Oui, l'eau est en général claire et calme en été, même si elle peut sembler fraîche. Les jours de vent, restez prudent et suivez les drapeaux et les conseils sur place."
        }
      ]
    }
  },
  "al-hoceima-viewpoints": {
    "en": {
      "name": "The viewpoints of Al Hoceima",
      "title": "Al Hoceima Viewpoints: Sunset Over the Bay | AtlasTaxiTransfers",
      "description": "Al Hoceima viewpoints above the port: the best views over the bay, the town and the Rif at sunset, with simple tips. Book a private taxi in Al Hoceima on WhatsApp.",
      "h1": "Al Hoceima viewpoints and the sunset over the bay",
      "intro": "The Al Hoceima viewpoints are terraces and lookouts perched on the hills above the port, where the whole bay opens up below you. At the end of the day, locals and visitors gather there to watch the sun go down over the water, the coves and the mountains of the Rif.",
      "sections": [
        {
          "heading": "A town built for the view",
          "paragraphs": [
            "Al Hoceima climbs up steep hills right above the sea, so many of its streets end in a balcony over the water. From the high points of the centre you look down on the fishing port, the white houses that tumble towards the shore and the long curve of the bay running east. On clear days the coastline and the folds of the Rif mountains stretch far into the distance, which makes the town one of the most photogenic places on the Moroccan Mediterranean."
          ]
        },
        {
          "heading": "The terraces above the port",
          "paragraphs": [
            "The most popular lookouts sit on the edge of the centre, above the port and Quemado beach. Some are simple public terraces with benches and railings, others are cafés where you can order a mint tea and stay as long as you like. Below, you can watch the fishing boats come and go and the beach slowly empty as the light changes. Walking between the different terraces is a pleasant way to discover the town and its quiet residential streets."
          ]
        },
        {
          "heading": "Sunset in Al Hoceima",
          "paragraphs": [
            "The Al Hoceima sunset is the best moment of the day for the viewpoints. The sea turns silver and gold, the hills glow, and the town lights come on one by one around the bay. In summer the terraces are lively, with families out for an evening walk and ice creams in hand; out of season they are calm and almost private. Arrive a little before the sun drops to find a good spot, and bring a light layer, as the breeze from the sea can be cool."
          ]
        },
        {
          "heading": "Photography and practical tips",
          "paragraphs": [
            "Early morning is the other great time, with soft light, calm water and very few people. For photos, a wide view of the port works well at sunset, while the colours of the bay are richest just after. Streets in the centre are steep, so comfortable shoes help. Be discreet when photographing people, and ask before taking portraits. If you want a view with a drink, the cafés are welcoming, but the public terraces are free to enjoy."
          ]
        },
        {
          "heading": "What to see in Al Hoceima nearby",
          "paragraphs": [
            "The viewpoints are an easy addition to a beach day at Sfiha or Cala Bonita, a seafood dinner by the port or a day in Al Hoceima National Park to the west. Getting there is easiest by private taxi from Al Hoceima or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is the best view in Al Hoceima?",
          "a": "The terraces on the edge of the town centre, above the port and Quemado beach, give the widest view over the bay. Several lookouts are close to each other, so you can walk from one to the next."
        },
        {
          "q": "When is the best time for the Al Hoceima sunset?",
          "a": "Go a little before the sun sets and stay until the town lights come on. Summer evenings are lively, while spring and autumn are quieter and often clearer."
        },
        {
          "q": "What to see in Al Hoceima in one day?",
          "a": "A beach in the morning, a walk through the centre, then the viewpoints above the port at sunset and dinner near the harbour make a full and easy day."
        }
      ]
    },
    "fr": {
      "name": "Les belvédères d'Al Hoceima",
      "title": "Belvédère d'Al Hoceima : coucher de soleil sur la baie | AtlasTaxiTransfers",
      "description": "Belvédère d'Al Hoceima au-dessus du port : la plus belle vue sur la baie, la ville et le Rif au coucher du soleil, avec nos conseils. Taxi privé à réserver sur WhatsApp.",
      "h1": "Les belvédères d'Al Hoceima et le coucher de soleil sur la baie",
      "intro": "Chaque belvédère d'Al Hoceima est une terrasse perchée sur les collines au-dessus du port, d'où toute la baie s'ouvre sous vos yeux. En fin de journée, habitants et visiteurs s'y retrouvent pour regarder le soleil descendre sur la mer, les criques et les montagnes du Rif.",
      "sections": [
        {
          "heading": "Une ville faite pour la vue",
          "paragraphs": [
            "Al Hoceima grimpe sur des collines abruptes au-dessus de la mer : beaucoup de ses rues se terminent par un balcon sur l'eau. Depuis les hauteurs du centre, on domine le port de pêche, les maisons blanches qui dégringolent vers le rivage et la longue courbe de la baie vers l'est. Par temps clair, la côte et les plis des montagnes du Rif se déroulent au loin, ce qui fait de la ville l'une des plus photogéniques de la Méditerranée marocaine."
          ]
        },
        {
          "heading": "Les terrasses au-dessus du port",
          "paragraphs": [
            "Les points de vue les plus fréquentés se trouvent en bordure du centre, au-dessus du port et de la plage Quemado. Certains sont de simples terrasses publiques avec bancs et garde-corps, d'autres des cafés où l'on commande un thé à la menthe sans être pressé. En contrebas, on voit les barques de pêche entrer et sortir et la plage se vider à mesure que la lumière change. Passer d'une terrasse à l'autre est une jolie façon de découvrir la ville et ses ruelles tranquilles."
          ]
        },
        {
          "heading": "Le coucher de soleil à Al Hoceima",
          "paragraphs": [
            "Le coucher de soleil à Al Hoceima est le meilleur moment pour les belvédères. La mer devient argent puis or, les collines s'embrasent et les lumières de la ville s'allument une à une autour de la baie. En été, les terrasses sont animées, avec des familles en promenade, une glace à la main ; hors saison, elles sont calmes, presque intimes. Arrivez un peu avant que le soleil ne descende pour trouver une bonne place, et prenez une petite laine : la brise marine peut être fraîche."
          ]
        },
        {
          "heading": "Photos et conseils pratiques",
          "paragraphs": [
            "Le petit matin est l'autre bon moment, avec une lumière douce, une mer d'huile et très peu de monde. Pour les photos, la vue large sur le port fonctionne bien au coucher du soleil, et les couleurs de la baie sont les plus riches juste après. Les rues du centre sont en pente : de bonnes chaussures aident. Restez discret en photographiant les gens et demandez avant de faire un portrait. Les cafés sont accueillants, mais les terrasses publiques restent libres d'accès."
          ]
        },
        {
          "heading": "Que voir à Al Hoceima aux alentours",
          "paragraphs": [
            "Les belvédères complètent très bien une journée de plage à Sfiha ou à Cala Bonita, un dîner de poisson près du port ou une sortie dans le parc national d'Al Hoceima, à l'ouest. Le plus simple pour y aller reste le taxi privé depuis Al Hoceima ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où trouver la plus belle vue à Al Hoceima ?",
          "a": "Les terrasses en bordure du centre, au-dessus du port et de la plage Quemado, offrent la vue la plus large sur la baie. Plusieurs belvédères sont proches les uns des autres : on passe facilement de l'un à l'autre à pied."
        },
        {
          "q": "Quand voir le coucher de soleil à Al Hoceima ?",
          "a": "Montez un peu avant que le soleil ne se couche et restez jusqu'à ce que les lumières de la ville s'allument. Les soirées d'été sont animées ; le printemps et l'automne sont plus calmes et souvent plus dégagés."
        },
        {
          "q": "Que voir à Al Hoceima en une journée ?",
          "a": "Une plage le matin, une balade dans le centre, puis les belvédères au-dessus du port au coucher du soleil et un dîner près du port : une journée complète et facile."
        }
      ]
    }
  },
  "beni-snassen": {
    "en": {
      "name": "Beni Snassen mountains",
      "title": "Beni Snassen Mountains: Zegzel Gorge and Camel Cave | AtlasTaxiTransfers",
      "description": "Beni Snassen mountains near Oujda and Berkane: the Zegzel gorge, the Camel Cave and Tafoughalt for a cool day inland. Book a private taxi by WhatsApp.",
      "h1": "The Beni Snassen mountains, Zegzel gorge and the Camel Cave",
      "intro": "The Beni Snassen mountains rise between Oujda, Berkane and the Mediterranean coast of Saidia, a green and rocky massif that few foreign visitors know. Their highlights are the Zegzel gorge, the Camel Cave and the village of Tafoughalt, perfect for a cooler day away from the beach.",
      "sections": [
        {
          "heading": "A mountain range in the Oriental",
          "paragraphs": [
            "The Beni Snassen form the last mountain wall before the plain of the Moulouya and the sea, in the north-east of Morocco. The name comes from the Berber tribes who have lived in these hills for centuries, and the region is still marked by their villages, terraces and orchards. The massif is greener than many visitors expect, with oak and juniper on the slopes, springs in the valleys and wide views over the plains of Berkane, known for its citrus fruit."
          ]
        },
        {
          "heading": "The Zegzel gorge",
          "paragraphs": [
            "The Zegzel gorge is the heart of a visit to the Beni Snassen. A road winds down a narrow valley between limestone walls, following a stream lined with fig trees, poplars and small gardens. Springs gush from the rock in several places, and the shade and running water keep the gorge fresh when the plains are hot. There are spots to stop, picnic and dip your feet in the water, and simple roadside stalls sometimes sell local fruit in season. The drive itself, with its bends and rock walls, is one of the most scenic in the Oriental, so take it slowly and enjoy the views."
          ]
        },
        {
          "heading": "The Camel Cave, Grotte du Chameau",
          "paragraphs": [
            "The Grotte du Chameau, or Camel Cave, is the best-known cave of the massif, near the Zegzel gorge and Tafoughalt. It takes its name from a rock formation inside that looks like a camel. The cave has chambers with stalactites and stalagmites, and the area around it is pleasant for a short walk. Access conditions inside the cave can change, so check locally whether it is open before planning your day around it."
          ]
        },
        {
          "heading": "Tafoughalt, the mountain village",
          "paragraphs": [
            "Tafoughalt is a village perched high in the Beni Snassen, on the road between Berkane and the gorge. Its cooler air makes it a summer retreat for families from Oujda and Berkane, and its restaurants are known for grilled meat eaten on terraces with a view. It is a good place for lunch, a walk in the surrounding forest and a look over the plains towards the sea. Wear good shoes, bring water and a layer, as the weather in the mountains can be fresher than on the coast."
          ]
        },
        {
          "heading": "Combining the mountains with Saidia and Oujda",
          "paragraphs": [
            "A day in the Beni Snassen fits easily between the beach at Saidia, the Moulouya river mouth and the medina of Oujda. Spring is the greenest season, while summer is ideal to escape the heat of the plains. Getting there is easiest by private taxi from Oujda, Saidia or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where are the Beni Snassen mountains?",
          "a": "They lie in north-eastern Morocco, between Oujda, Berkane and the coast of Saidia, in the region known as the Oriental."
        },
        {
          "q": "What is the Grotte du Chameau?",
          "a": "It is a cave in the Beni Snassen near the Zegzel gorge, named after a rock formation inside that looks like a camel. Check locally whether it can be visited before you go."
        },
        {
          "q": "What to do in Tafoughalt?",
          "a": "Enjoy the cooler air, have grilled meat on a terrace, walk in the forest around the village and combine it with the Zegzel gorge and the Camel Cave. It makes a relaxed half-day or a full day out with lunch."
        }
      ]
    },
    "fr": {
      "name": "Monts Beni Snassen",
      "title": "Monts Beni Snassen : gorges de Zegzel et grotte du Chameau | AtlasTaxiTransfers",
      "description": "Monts Beni Snassen près d'Oujda et Berkane : gorges de Zegzel, grotte du Chameau et Tafoughalt pour une journée au frais. Réservez un taxi privé sur WhatsApp.",
      "h1": "Les monts Beni Snassen, les gorges de Zegzel et la grotte du Chameau",
      "intro": "Les monts Beni Snassen se dressent entre Oujda, Berkane et la côte de Saïdia, un massif vert et rocheux encore peu connu des voyageurs étrangers. On y vient pour les gorges de Zegzel, la grotte du Chameau et le village de Tafoughalt, idéals pour une journée au frais loin de la plage.",
      "sections": [
        {
          "heading": "Un massif au cœur de l'Oriental",
          "paragraphs": [
            "Les Beni Snassen forment la dernière barrière montagneuse avant la plaine de la Moulouya et la mer, dans le nord-est du Maroc. Leur nom vient des tribus berbères qui habitent ces montagnes depuis des siècles, et le paysage garde la marque de leurs villages, de leurs terrasses et de leurs vergers. Le massif est plus vert qu'on ne l'imagine, avec chênes et genévriers sur les pentes, sources dans les vallées et larges vues sur la plaine de Berkane, réputée pour ses agrumes."
          ]
        },
        {
          "heading": "Les gorges de Zegzel",
          "paragraphs": [
            "Les gorges de Zegzel sont le cœur d'une visite des Beni Snassen. Une route sinueuse descend une vallée étroite entre des parois calcaires, le long d'un ruisseau bordé de figuiers, de peupliers et de petits jardins. Des sources jaillissent de la roche à plusieurs endroits, et l'ombre et l'eau vive gardent la fraîcheur quand la plaine étouffe. On peut s'arrêter pique-niquer ou se tremper les pieds, et quelques étals vendent parfois des fruits de saison au bord de la route. La route elle-même, entre virages et parois rocheuses, est l'une des plus belles de l'Oriental : prenez le temps d'en profiter."
          ]
        },
        {
          "heading": "La grotte du Chameau",
          "paragraphs": [
            "La grotte du Chameau est la plus célèbre du massif, près des gorges de Zegzel et de Tafoughalt. Elle doit son nom à une concrétion qui rappelle la silhouette d'un chameau. On y découvre des salles ornées de stalactites et de stalagmites, et les alentours se prêtent à une courte balade. Les conditions d'accès à l'intérieur peuvent changer : renseignez-vous sur place avant d'organiser votre journée autour de la visite."
          ]
        },
        {
          "heading": "Tafoughalt, que faire dans le village",
          "paragraphs": [
            "Tafoughalt est un village perché dans les Beni Snassen, sur la route entre Berkane et les gorges. Son air plus frais en fait un lieu de villégiature d'été pour les familles d'Oujda et de Berkane, et ses restaurants sont connus pour leurs grillades servies en terrasse avec vue. C'est l'étape idéale pour déjeuner, marcher dans la forêt voisine et contempler la plaine jusqu'à la mer. Prévoyez de bonnes chaussures, de l'eau et une petite laine : il fait souvent plus frais en montagne que sur la côte."
          ]
        },
        {
          "heading": "Combiner les Beni Snassen avec Saïdia et Oujda",
          "paragraphs": [
            "Une journée dans les Beni Snassen s'intercale facilement entre la plage de Saïdia, l'embouchure de la Moulouya et la médina d'Oujda. Le printemps est la saison la plus verte, l'été le meilleur moment pour fuir la chaleur des plaines. Le plus simple pour y aller reste le taxi privé depuis Oujda, Saïdia ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouvent les monts Beni Snassen ?",
          "a": "Dans le nord-est du Maroc, entre Oujda, Berkane et la côte de Saïdia, dans la région de l'Oriental."
        },
        {
          "q": "Qu'est-ce que la grotte du Chameau ?",
          "a": "C'est une grotte des Beni Snassen proche des gorges de Zegzel, nommée d'après une concrétion en forme de chameau. Vérifiez sur place si la visite est possible avant d'y aller."
        },
        {
          "q": "Que faire à Tafoughalt ?",
          "a": "Profiter de la fraîcheur, déjeuner de grillades en terrasse, marcher dans la forêt autour du village, puis enchaîner avec les gorges de Zegzel et la grotte du Chameau. Comptez une demi-journée détendue, ou une journée complète avec le déjeuner."
        }
      ]
    }
  },
  "oujda-medina": {
    "en": {
      "name": "Oujda medina",
      "title": "Oujda Medina: Bab Sidi Abdelwahab, Souks and Old Town | AtlasTaxiTransfers",
      "description": "Oujda medina, the old town of the Oriental: Bab Sidi Abdelwahab, covered souks and daily life, with tips for your visit. Book a private taxi in Oujda on WhatsApp.",
      "h1": "Oujda medina, the old heart of the Oriental",
      "intro": "The Oujda medina is the walled old town of the largest city in eastern Morocco, a lively maze of gates, covered souks and small squares. It sees far fewer tourists than Fes or Marrakech, which is exactly its charm: here you walk through the everyday life of the Oriental.",
      "sections": [
        {
          "heading": "A border city with a long history",
          "paragraphs": [
            "Oujda has more than a thousand years of history and has long been a crossroads between Morocco, the rest of North Africa and the Mediterranean. Dynasties fought over it and traders passed through it, and that mix shows in its food, its music and its accent. The old medina keeps the layout of that past, with its ramparts, gates and narrow lanes leading to mosques, hammams and markets, while the modern city spreads around it."
          ]
        },
        {
          "heading": "Bab Sidi Abdelwahab, the main gate",
          "paragraphs": [
            "Bab Sidi Abdelwahab is the best-known gate of the Oujda medina and the natural starting point for a visit. Its square is always busy, with vendors, cafés and people meeting up, especially in the late afternoon. From here, lanes lead into the souks and to the other gates of the old town. Take a moment to watch the comings and goings before diving in: it is one of the best places to feel the pulse of the city."
          ]
        },
        {
          "heading": "Covered souks and local crafts",
          "paragraphs": [
            "Inside the walls, covered markets and narrow streets are grouped by trade, as in other Moroccan medinas. You will find spices, olives, dates, fabrics, traditional clothes, jewellery and household goods, sold to local families more than to visitors. The atmosphere is relaxed and you can usually browse without pressure. It is a good place to taste the cooking of the region, from grilled meat to sweets, and to sit with a mint tea in a small café. Bargaining is normal for crafts and clothes, always with a smile, while food is usually sold at a fixed price."
          ]
        },
        {
          "heading": "Tips for visiting the Oujda medina",
          "paragraphs": [
            "Late morning and late afternoon are the liveliest moments; the souks are quieter during the heat of the day and on religious holidays. Dress modestly, with shoulders and knees covered, and keep an eye on your belongings in crowded lanes. Mosques are generally closed to non-Muslims, so admire them from outside. Ask before taking photos of people or stalls. Opening hours of shops vary, so there is no need to plan to the minute: wander, get a little lost and ask locals for the way."
          ]
        },
        {
          "heading": "What to see in Oujda and around",
          "paragraphs": [
            "Oujda is also known for its music, and evenings in the city are often lively in summer. The medina pairs well with a walk in the modern city and its parks, a day in the Beni Snassen mountains and the beach at Saidia. Getting there is easiest by private taxi from Oujda, Saidia or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What to see in Oujda?",
          "a": "The old medina with Bab Sidi Abdelwahab and its covered souks is the main sight. Many visitors add the Beni Snassen mountains and the beach at Saidia nearby."
        },
        {
          "q": "Where is Bab Sidi Abdelwahab?",
          "a": "It is the main gate of the Oujda medina, on the edge of the old town, with a busy square in front of it. It is the easiest place to start a walk through the souks."
        },
        {
          "q": "Is Oujda worth visiting?",
          "a": "Yes, if you enjoy authentic towns with few tourists. The medina gives a real picture of daily life in the Oriental, and the coast and mountains are close by."
        }
      ]
    },
    "fr": {
      "name": "La médina d'Oujda",
      "title": "Médina d'Oujda : Bab Sidi Abdelwahab et ses souks | AtlasTaxiTransfers",
      "description": "Médina d'Oujda, la vieille ville de l'Oriental : Bab Sidi Abdelwahab, souks couverts et vie de quartier, avec nos conseils de visite. Taxi privé sur WhatsApp.",
      "h1": "La médina d'Oujda, le vieux cœur de l'Oriental",
      "intro": "La médina d'Oujda est la vieille ville fortifiée de la plus grande cité de l'est du Maroc : un dédale de portes, de souks couverts et de petites places. Elle reçoit bien moins de touristes que Fès ou Marrakech, et c'est tout son charme : on y plonge dans la vie quotidienne de l'Oriental.",
      "sections": [
        {
          "heading": "Une ville frontière à l'histoire millénaire",
          "paragraphs": [
            "Oujda compte plus de mille ans d'histoire et a longtemps été un carrefour entre le Maroc, le reste du Maghreb et la Méditerranée. Des dynasties se la sont disputée, des marchands y ont fait étape, et ce brassage se ressent dans sa cuisine, sa musique et son accent. L'ancienne médina garde le tracé de ce passé, avec ses remparts, ses portes et ses ruelles qui mènent aux mosquées, aux hammams et aux marchés, tandis que la ville moderne s'étend tout autour."
          ]
        },
        {
          "heading": "Bab Sidi Abdelwahab, la porte principale",
          "paragraphs": [
            "Bab Sidi Abdelwahab est la porte la plus connue de la médina d'Oujda et le point de départ naturel d'une visite. Sa place est toujours animée, avec vendeurs, cafés et gens qui se donnent rendez-vous, surtout en fin d'après-midi. De là, les ruelles s'enfoncent vers les souks et les autres portes de la vieille ville. Prenez le temps d'observer le va-et-vient avant d'entrer : c'est l'un des meilleurs endroits pour sentir le pouls de la ville."
          ]
        },
        {
          "heading": "Souks couverts et artisanat local",
          "paragraphs": [
            "À l'intérieur des murs, marchés couverts et ruelles étroites sont regroupés par métier, comme dans les autres médinas marocaines. On y trouve épices, olives, dattes, tissus, vêtements traditionnels, bijoux et articles ménagers, vendus aux familles du quartier plus qu'aux visiteurs. L'ambiance est détendue et l'on flâne en général sans être sollicité. C'est l'occasion de goûter la cuisine de la région, des grillades aux pâtisseries, et de s'asseoir pour un thé à la menthe dans un petit café. Le marchandage est d'usage pour l'artisanat et les vêtements, toujours avec le sourire, alors que l'alimentation se vend en général à prix fixe."
          ]
        },
        {
          "heading": "Visiter la médina d'Oujda : nos conseils",
          "paragraphs": [
            "La fin de matinée et la fin d'après-midi sont les moments les plus vivants ; les souks sont plus calmes aux heures chaudes et les jours de fête religieuse. Adoptez une tenue couvrant épaules et genoux et surveillez vos affaires dans la foule. Les mosquées sont en général fermées aux non-musulmans : admirez-les de l'extérieur. Demandez avant de photographier les gens ou les étals. Les horaires des boutiques varient : inutile de tout planifier, flânez, perdez-vous un peu et demandez votre chemin."
          ]
        },
        {
          "heading": "Que voir à Oujda et dans ses environs",
          "paragraphs": [
            "Oujda est aussi une ville de musique, et ses soirées sont souvent animées en été. La médina se combine bien avec une promenade dans la ville moderne et ses parcs, une journée dans les monts Beni Snassen et la plage de Saïdia. Le plus simple pour y aller reste le taxi privé depuis Oujda, Saïdia ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Que voir à Oujda ?",
          "a": "L'ancienne médina, avec Bab Sidi Abdelwahab et ses souks couverts, est la visite principale. Beaucoup de voyageurs y ajoutent les monts Beni Snassen et la plage de Saïdia, tout proches."
        },
        {
          "q": "Où se trouve Bab Sidi Abdelwahab ?",
          "a": "C'est la porte principale de la médina d'Oujda, en bordure de la vieille ville, devant une place très animée. C'est le point de départ le plus simple pour visiter les souks."
        },
        {
          "q": "Pourquoi visiter Oujda ?",
          "a": "Pour découvrir une ville authentique, peu touristique, où la médina montre la vraie vie de l'Oriental, avec la mer et la montagne à proximité."
        }
      ]
    }
  },
  "dragon-island-dakhla": {
    "en": {
      "name": "Dragon Island",
      "title": "Dragon Island Dakhla: Boat Trip on the Lagoon | AtlasTaxiTransfers",
      "description": "Dragon Island in Dakhla: a small island in the lagoon, reached on a classic boat trip with turquoise water and sandbanks. Book a private taxi in Dakhla by WhatsApp.",
      "h1": "Dragon Island, Dakhla's classic boat trip",
      "intro": "Dragon Island in Dakhla is a small island in the middle of the great lagoon, and visiting it is one of the classic outings of the region. The boat ride across shallow turquoise water, the sandbanks and the silence of the desert horizon matter as much as the island itself.",
      "sections": [
        {
          "heading": "An island in the Dakhla lagoon",
          "paragraphs": [
            "Dakhla sits on a long, narrow peninsula with the Atlantic on one side and a huge, sheltered lagoon on the other. The lagoon is shallow and dotted with sandbanks, small islands and channels that change with the tides. Dragon Island is one of these islands, a patch of land surrounded by water of every shade from pale green to deep blue. Around it, the flat desert shore and the wide sky give a feeling of space that is hard to find anywhere else in Morocco."
          ]
        },
        {
          "heading": "The boat trip to Dragon Island",
          "paragraphs": [
            "Most visitors reach Dragon Island on a boat trip organised from the shores of the lagoon. The crossing is part of the experience: you glide over clear, shallow water, watch kitesurfers on the horizon and look out for the many birds that feed on the sandbanks. On the island you can walk along the shore, take photos and relax on the sand before heading back. Many trips combine Dragon Island with the White Dune and other spots of the lagoon, so ask what is included before you go."
          ]
        },
        {
          "heading": "Tides, wind and the best time to visit",
          "paragraphs": [
            "The lagoon lives to the rhythm of the tides, and boat trips are planned around them, so the time of departure changes from one day to the next. Wind is another factor: Dakhla is famous for steady wind, which delights kitesurfers but can make the crossing choppy. Calm mornings are often the most pleasant on the water. The climate is mild all year, so there is no bad season, but autumn and spring are especially comfortable. Check conditions with the boat operator the day before."
          ]
        },
        {
          "heading": "What to bring for the island",
          "paragraphs": [
            "There is little or no shade on the island or on the boats, and the sun reflects strongly off the water and sand. Bring a hat, sunglasses, sun cream and water, and a windproof layer, as the breeze on the lagoon can feel cool even on sunny days. Wear clothes that can get a little wet and sandals you can walk in on sand and shallow water. Keep your phone in a waterproof pouch and take your rubbish back with you to protect this fragile environment."
          ]
        },
        {
          "heading": "What to do in Dakhla after the island",
          "paragraphs": [
            "Back on land, you can taste fresh oysters near the farms of the lagoon, watch the kitesurfers from the shore or take a walk on the White Dune. The town of Dakhla has seafood restaurants and a pleasant seafront for the evening. Getting there is easiest by private taxi from Dakhla or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is Dragon Island in Dakhla?",
          "a": "It is a small island inside the Dakhla lagoon, on the sheltered side of the peninsula. It is reached by boat from the shore of the lagoon."
        },
        {
          "q": "How do you get to Dragon Island?",
          "a": "By boat. Trips leave from the shores of the lagoon and are timed with the tides, often combined with the White Dune. Book with a local boat operator and check the time of departure the day before."
        },
        {
          "q": "What else to do in Dakhla?",
          "a": "Kitesurfing on the lagoon, a walk on the White Dune, fresh oysters near the farms and seafood dinners in town are the classic activities."
        }
      ]
    },
    "fr": {
      "name": "L'île du Dragon",
      "title": "Île du Dragon à Dakhla : excursion en bateau | AtlasTaxiTransfers",
      "description": "Île du Dragon à Dakhla : un îlot au cœur de la lagune, rejoint en bateau entre eaux turquoise et bancs de sable. Réservez votre taxi privé à Dakhla sur WhatsApp.",
      "h1": "L'île du Dragon, l'excursion en bateau incontournable de Dakhla",
      "intro": "L'île du Dragon, à Dakhla, est un petit îlot posé au milieu de la grande lagune, et sa visite est l'une des sorties classiques de la région. La traversée sur une eau turquoise et peu profonde, les bancs de sable et le silence de l'horizon désertique comptent autant que l'île elle-même.",
      "sections": [
        {
          "heading": "Un îlot au cœur de la lagune de Dakhla",
          "paragraphs": [
            "Dakhla occupe une longue presqu'île étroite, avec l'Atlantique d'un côté et une immense lagune abritée de l'autre. Cette lagune est peu profonde, parsemée de bancs de sable, d'îlots et de chenaux qui se dessinent au gré des marées. L'île du Dragon est l'un de ces îlots, entouré d'eau de toutes les nuances, du vert pâle au bleu profond. Autour, le rivage plat du désert et le ciel immense donnent une impression d'espace rare au Maroc."
          ]
        },
        {
          "heading": "L'excursion en bateau vers l'île du Dragon",
          "paragraphs": [
            "La plupart des visiteurs rejoignent l'île du Dragon lors d'une excursion en bateau au départ des rives de la lagune. La traversée fait partie du plaisir : on glisse sur une eau claire et peu profonde, on aperçoit les kitesurfeurs au loin et l'on guette les nombreux oiseaux qui se nourrissent sur les bancs de sable. Sur l'île, on se promène le long du rivage, on fait des photos et l'on profite de la plage avant de rentrer. Beaucoup d'excursions associent l'île du Dragon à la Dune blanche : demandez ce qui est prévu avant de partir."
          ]
        },
        {
          "heading": "Marées, vent et meilleure période",
          "paragraphs": [
            "La lagune vit au rythme des marées, et les sorties en bateau s'organisent en fonction d'elles : l'heure de départ change donc d'un jour à l'autre. Le vent compte aussi : Dakhla est célèbre pour son vent régulier, qui fait le bonheur des kitesurfeurs mais peut agiter la traversée. Les matinées calmes sont souvent les plus agréables sur l'eau. Le climat est doux toute l'année, sans mauvaise saison, mais l'automne et le printemps sont particulièrement confortables. Vérifiez les conditions la veille avec le loueur de bateau."
          ]
        },
        {
          "heading": "Que prévoir pour l'île",
          "paragraphs": [
            "Il n'y a presque pas d'ombre sur l'île ni sur les bateaux, et le soleil se reflète fort sur l'eau et le sable. Emportez chapeau, lunettes de soleil, crème solaire et eau, ainsi qu'un coupe-vent : la brise sur la lagune peut être fraîche même par beau temps. Choisissez des vêtements qui peuvent être un peu mouillés et des sandales pour marcher sur le sable et dans l'eau peu profonde. Gardez votre téléphone dans une pochette étanche et rapportez vos déchets pour protéger ce milieu fragile."
          ]
        },
        {
          "heading": "Que faire à Dakhla après l'île",
          "paragraphs": [
            "De retour sur la terre ferme, goûtez des huîtres fraîches près des parcs de la lagune, regardez les kitesurfeurs depuis la rive ou marchez sur la Dune blanche. La ville de Dakhla a ses restaurants de poisson et un front de mer agréable le soir. Le plus simple pour y aller reste le taxi privé depuis Dakhla ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouve l'île du Dragon à Dakhla ?",
          "a": "C'est un petit îlot à l'intérieur de la lagune de Dakhla, du côté abrité de la presqu'île. On le rejoint en bateau depuis la rive."
        },
        {
          "q": "Comment visiter l'île du Dragon ?",
          "a": "En bateau, lors d'une excursion au départ de la lagune, programmée selon les marées et souvent combinée avec la Dune blanche. Réservez auprès d'un loueur local et confirmez l'heure de départ la veille."
        },
        {
          "q": "Que faire à Dakhla en plus de l'île du Dragon ?",
          "a": "Le kitesurf sur la lagune, la Dune blanche, les huîtres fraîches près des parcs et les dîners de poisson en ville sont les grands classiques."
        }
      ]
    }
  },
  "dakhla-oyster-farms": {
    "en": {
      "name": "Dakhla oyster farms",
      "title": "Dakhla Oysters: Visit an Oyster Farm on the Lagoon | AtlasTaxiTransfers",
      "description": "Dakhla oysters, tasted fresh at the oyster farms of the lagoon, with tips on how to enjoy them and where else to eat seafood. Book a private taxi in Dakhla by WhatsApp.",
      "h1": "Dakhla oysters, fresh from the farms of the lagoon",
      "intro": "Dakhla oysters are famous across Morocco, and the best place to taste them is right where they are grown, at the oyster farms on the edge of the lagoon. A plate of oysters by the water, with the desert on the horizon, is one of the simple pleasures of a stay in Dakhla.",
      "sections": [
        {
          "heading": "Why Dakhla oysters are so good",
          "paragraphs": [
            "The Dakhla lagoon is a vast, sheltered bay where clean ocean water flows in and out with the tides. This rich, constantly renewed water is ideal for shellfish, and oyster farming has become one of the local specialities alongside fishing. Dakhla oysters are known for their fresh, sea-salty taste and firm flesh. Much of the harvest is sent to the big cities of Morocco, but nothing beats eating them a few steps from the water where they grew, with the salty breeze of the lagoon and the pale desert shore all around you."
          ]
        },
        {
          "heading": "Visiting a Dakhla oyster farm",
          "paragraphs": [
            "Several oyster farms line the shores of the lagoon outside the town. Some welcome visitors with a simple table or terrace by the water, where oysters are opened in front of you. When the tide is low, you can often see the rows of farming structures in the shallow water and the workers tending them. The staff are usually happy to explain how the oysters are raised and harvested. It is an informal, friendly experience rather than a formal tour, so ask on arrival what is possible that day."
          ]
        },
        {
          "heading": "How to enjoy the oysters",
          "paragraphs": [
            "Most people eat Dakhla oysters raw, simply with a squeeze of lemon, sometimes with a little vinegar and shallot. If you prefer them cooked, some places also serve them grilled or gratinated. Other seafood from the lagoon and the ocean often completes the meal: fish, prawns, octopus or clams, depending on the catch. Pair the tasting with a mint tea or a fresh juice and take your time: the view over the lagoon is part of the meal."
          ]
        },
        {
          "heading": "Tips for a safe and pleasant tasting",
          "paragraphs": [
            "Choose places that are busy and where oysters are opened to order, a good sign of freshness. Raw shellfish are not recommended for pregnant women or people with a weak immune system. Prices and opening hours change, so check them on site before you sit down. Midday and early afternoon are pleasant times, before the wind picks up on the lagoon. Bring a light jacket and sun protection, as the shore is open to the sun and the breeze."
          ]
        },
        {
          "heading": "Combining oysters with the rest of the lagoon",
          "paragraphs": [
            "A tasting fits naturally into a day on the lagoon, after a boat trip to Dragon Island or a walk on the White Dune, or while watching the kitesurfers. In the evening, the seafood restaurants of Dakhla town continue the feast. Getting there is easiest by private taxi from Dakhla or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where can I eat oysters in Dakhla?",
          "a": "At the oyster farms along the lagoon, where they are opened fresh by the water, and in the seafood restaurants of Dakhla town."
        },
        {
          "q": "Can you visit an oyster farm in Dakhla?",
          "a": "Yes, several farms on the lagoon welcome visitors for a tasting, and staff often explain how the oysters are raised. Ask on arrival what is possible that day."
        },
        {
          "q": "Are Dakhla oysters safe to eat raw?",
          "a": "Fresh oysters opened to order at busy places are the safest choice. Raw shellfish are not advised for pregnant women or people with a weak immune system."
        }
      ]
    },
    "fr": {
      "name": "Les parcs à huîtres de Dakhla",
      "title": "Huîtres de Dakhla : visite d'un parc à huîtres | AtlasTaxiTransfers",
      "description": "Huîtres de Dakhla dégustées fraîches dans les parcs à huîtres de la lagune, avec nos conseils et les bonnes tables de poisson. Taxi privé à réserver sur WhatsApp.",
      "h1": "Les huîtres de Dakhla, tout droit sorties de la lagune",
      "intro": "Les huîtres de Dakhla sont réputées dans tout le Maroc, et le meilleur endroit pour les goûter est là où elles grandissent : dans les parcs à huîtres au bord de la lagune. Une assiette d'huîtres face à l'eau, le désert à l'horizon, c'est l'un des petits bonheurs d'un séjour à Dakhla.",
      "sections": [
        {
          "heading": "Pourquoi les huîtres de Dakhla sont si bonnes",
          "paragraphs": [
            "La lagune de Dakhla est une vaste baie abritée où l'eau de l'océan entre et sort au rythme des marées. Cette eau riche et sans cesse renouvelée convient parfaitement aux coquillages, et l'ostréiculture est devenue l'une des spécialités locales, à côté de la pêche. Les huîtres de Dakhla sont appréciées pour leur goût iodé et leur chair ferme. Une grande partie de la récolte part vers les grandes villes du pays, mais rien ne vaut une dégustation à quelques pas de l'eau."
          ]
        },
        {
          "heading": "Visiter un parc à huîtres à Dakhla",
          "paragraphs": [
            "Plusieurs fermes ostréicoles bordent la lagune en dehors de la ville. Certaines accueillent les visiteurs autour d'une table simple ou d'une terrasse au bord de l'eau, où les huîtres sont ouvertes devant vous. À marée basse, on aperçoit souvent les rangées de structures d'élevage dans l'eau peu profonde et les ouvriers qui s'en occupent. Le personnel explique volontiers comment les huîtres sont élevées et récoltées. C'est une expérience simple et conviviale plutôt qu'une visite guidée : demandez sur place ce qui est possible ce jour-là."
          ]
        },
        {
          "heading": "Comment déguster les huîtres",
          "paragraphs": [
            "La plupart des gens mangent les huîtres de Dakhla crues, avec un filet de citron, parfois avec un peu de vinaigre à l'échalote. Si vous les préférez cuites, certaines adresses les servent grillées ou gratinées. D'autres produits de la lagune et de l'océan complètent souvent le repas : poisson, crevettes, poulpe ou palourdes, selon la pêche du jour. Accompagnez la dégustation d'un thé à la menthe ou d'un jus frais et prenez votre temps : la vue sur la lagune fait partie du repas."
          ]
        },
        {
          "heading": "Nos conseils pour une dégustation réussie",
          "paragraphs": [
            "Choisissez des adresses fréquentées où les huîtres sont ouvertes à la demande, gage de fraîcheur. Les coquillages crus sont déconseillés aux femmes enceintes et aux personnes fragiles. Les prix et les horaires changent : vérifiez-les sur place avant de vous installer. Le milieu de journée et le début d'après-midi sont agréables, avant que le vent ne se lève sur la lagune. Prévoyez une veste légère et une protection solaire, car le rivage est exposé au soleil et à la brise."
          ]
        },
        {
          "heading": "Que faire à Dakhla autour des huîtres",
          "paragraphs": [
            "Une dégustation s'intègre naturellement dans une journée sur la lagune, après une sortie en bateau vers l'île du Dragon ou une balade sur la Dune blanche, ou en regardant les kitesurfeurs. Le soir, les restaurants de fruits de mer de la ville prennent le relais. Le plus simple pour y aller reste le taxi privé depuis Dakhla ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où manger des huîtres à Dakhla ?",
          "a": "Dans les parcs à huîtres au bord de la lagune, où elles sont ouvertes au bord de l'eau, et dans les restaurants de poisson et de fruits de mer de la ville."
        },
        {
          "q": "Peut-on visiter une ferme d'huîtres à Dakhla ?",
          "a": "Oui, plusieurs parcs de la lagune accueillent les visiteurs pour une dégustation, et le personnel explique souvent l'élevage. Demandez sur place ce qui est possible ce jour-là."
        },
        {
          "q": "Peut-on manger les huîtres de Dakhla crues sans risque ?",
          "a": "Des huîtres fraîches, ouvertes à la demande dans une adresse fréquentée, sont le choix le plus sûr. Les coquillages crus restent déconseillés aux femmes enceintes et aux personnes fragiles."
        }
      ]
    }
  },
  "merzouga-desert-camp": {
    "en": {
      "name": "A night in a Merzouga desert camp",
      "title": "Merzouga Desert Camp: A Night in the Erg Chebbi Dunes | AtlasTaxiTransfers",
      "description": "Merzouga desert camp guide: what a night in the Erg Chebbi dunes is like, how to choose a camp and what to wear. Book a private taxi to Merzouga by WhatsApp.",
      "h1": "A night in a Merzouga desert camp, among the dunes of Erg Chebbi",
      "intro": "Spending a night in a Merzouga desert camp is, for many travellers, the highlight of a trip to Morocco. Hidden among the dunes of Erg Chebbi, the camps offer a simple dinner, music by the fire and a sky crowded with stars, far from roads and city lights.",
      "sections": [
        {
          "heading": "What a night in the Merzouga desert is like",
          "paragraphs": [
            "The adventure usually starts in the village, at the edge of the dunes, in the late afternoon. Camps take guests in from there, by camel, on foot or by all-terrain vehicle, and the ride across the sand as the light turns golden is a moment in itself. Many people climb a dune to watch the sunset before settling in. After dark comes dinner, often a tagine with bread and salads, then drums and songs around the fire. The night is quiet and the sky is full of stars; the next morning, an early start rewards you with sunrise over the dunes."
          ]
        },
        {
          "heading": "How to choose your desert camp",
          "paragraphs": [
            "Merzouga camps range from simple Berber tents with shared washrooms to luxury camp tents with real beds and private bathrooms. Think first about comfort: do you want a basic, authentic experience or hotel-style facilities in the dunes? Then look at the location, as some camps sit deep in the erg, far from any light, while others are closer to the village and easier to reach. Ask how you get there, whether by camel, on foot or by vehicle, which matters for children and people with limited mobility. Finally, read recent reviews from other travellers and check exactly what is included: dinner, breakfast, the transfer to the camp and any activities."
          ]
        },
        {
          "heading": "What to wear and what to bring",
          "paragraphs": [
            "The desert is hot by day but can be cold at night, especially in winter, so bring a warm layer even in mild seasons. A scarf or chèche protects your face from sun and sand, and closed shoes or sandals that hold your feet are best on the dunes. Pack a small bag with what you need for the night, a headlamp, sun cream, sunglasses, water and wet wipes, and leave your large luggage in the village if the camp offers it. Keep cameras and phones in a bag when the wind lifts the sand."
          ]
        },
        {
          "heading": "Best time for a night in the dunes",
          "paragraphs": [
            "Spring and autumn bring warm days and pleasant nights, the most comfortable seasons for a desert camp. Winter days are bright but nights can be very cold, while summer is extremely hot during the day and better suited to travellers used to high heat. Nights around the new moon show the most stars, while a full moon lights up the dunes in silver. Whatever the season, weather can change quickly in the desert, with occasional wind or sandstorms."
          ]
        },
        {
          "heading": "Combining the camp with the rest of the region",
          "paragraphs": [
            "A night in the dunes pairs well with the village of Khamlia and its Gnaoua music, the markets of Rissani and the palm groves of the Tafilalet. Many travellers arrive through the Ziz valley or from Ouarzazate and the Dades. Getting there is easiest by private taxi from Fes, Marrakech or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is one night in the Merzouga desert enough?",
          "a": "One night is enough to enjoy the sunset, dinner by the fire, the stars and the sunrise. A second night lets you relax, explore the dunes by day and visit villages such as Khamlia."
        },
        {
          "q": "What to wear in the Merzouga desert?",
          "a": "Light, covering clothes by day, a warm layer for the night, a scarf against sun and sand, and closed shoes or sturdy sandals. Bring a headlamp too."
        },
        {
          "q": "When is the best time to visit Merzouga?",
          "a": "Spring and autumn are the most comfortable. Winter nights are cold and summer days are very hot, but the dunes can be visited all year."
        },
        {
          "q": "How do you get to a desert camp in Merzouga?",
          "a": "Camps take guests in from the village at the edge of the dunes, by camel, on foot or by all-terrain vehicle depending on the camp. Ask your camp how and where they meet you."
        }
      ]
    },
    "fr": {
      "name": "Une nuit en bivouac à Merzouga",
      "title": "Bivouac à Merzouga : une nuit dans les dunes de l'Erg Chebbi | AtlasTaxiTransfers",
      "description": "Bivouac à Merzouga : comment se passe une nuit dans les dunes de l'Erg Chebbi, comment choisir son camp et que porter. Taxi privé pour Merzouga sur WhatsApp.",
      "h1": "Une nuit en bivouac à Merzouga, au cœur des dunes de l'Erg Chebbi",
      "intro": "Passer une nuit en bivouac à Merzouga est, pour beaucoup de voyageurs, le grand moment d'un séjour au Maroc. Cachés entre les dunes de l'Erg Chebbi, les campements proposent un dîner simple, de la musique autour du feu et un ciel constellé d'étoiles, loin des routes et des lumières de la ville.",
      "sections": [
        {
          "heading": "Comment se passe une nuit dans le désert à Merzouga",
          "paragraphs": [
            "L'aventure commence en général au village, au pied des dunes, en fin d'après-midi. Les campements viennent chercher leurs hôtes à cet endroit, à dos de dromadaire, à pied ou en tout-terrain, et la traversée du sable dans la lumière dorée est déjà un moment fort. Beaucoup grimpent sur une dune pour admirer le coucher du soleil avant de s'installer. Une fois la nuit tombée vient le dîner, souvent un tajine avec pain et salades, puis les tambours et les chants autour du feu. La nuit est silencieuse, le ciel saturé d'étoiles ; au réveil, se lever tôt permet d'assister au lever du soleil sur les dunes."
          ]
        },
        {
          "heading": "Bien choisir son bivouac",
          "paragraphs": [
            "À Merzouga, les bivouacs vont de la simple tente berbère avec sanitaires partagés au bivouac de luxe, avec vrais lits et salle de bains privée. Réfléchissez d'abord au confort : préférez-vous une expérience simple et authentique ou un niveau proche de l'hôtel au milieu des dunes ? Regardez ensuite l'emplacement : certains camps sont enfoncés dans l'erg, loin de toute lumière, d'autres plus proches du village et plus faciles d'accès. Demandez comment on y accède, à dos de dromadaire, à pied ou en véhicule, un point important avec des enfants ou des personnes à mobilité réduite. Enfin, lisez les avis récents et vérifiez ce qui est compris : dîner, petit-déjeuner, transfert jusqu'au camp et activités."
          ]
        },
        {
          "heading": "Que porter pour une nuit en bivouac",
          "paragraphs": [
            "Le désert est chaud le jour mais peut être froid la nuit, surtout en hiver : emportez une couche chaude, même en demi-saison. Un chèche protège le visage du soleil et du sable, et des chaussures fermées ou des sandales bien tenues conviennent le mieux dans les dunes. Préparez un petit sac pour la nuit avec lampe frontale, crème solaire, lunettes, eau et lingettes, et laissez les grosses valises au village si le camp le propose. Rangez appareils photo et téléphones quand le vent soulève le sable."
          ]
        },
        {
          "heading": "Meilleure période pour Merzouga",
          "paragraphs": [
            "Le printemps et l'automne offrent des journées chaudes et des nuits agréables : ce sont les saisons les plus confortables pour un bivouac. En hiver, les journées sont lumineuses mais les nuits peuvent être très froides, et l'été, la chaleur du jour est écrasante, plutôt réservée aux voyageurs habitués. Les nuits proches de la nouvelle lune montrent le plus d'étoiles, alors que la pleine lune éclaire les dunes d'une lumière argentée. En toute saison, le temps peut changer vite, avec du vent ou parfois une tempête de sable."
          ]
        },
        {
          "heading": "Combiner le bivouac avec la région",
          "paragraphs": [
            "Une nuit dans les dunes se combine bien avec le village de Khamlia et sa musique gnaoua, les marchés de Rissani et les palmeraies du Tafilalet. Beaucoup de voyageurs arrivent par la vallée du Ziz ou depuis Ouarzazate et le Dadès. Le plus simple pour y aller reste le taxi privé depuis Fès, Marrakech ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Une nuit dans le désert de Merzouga, est-ce suffisant ?",
          "a": "Une nuit suffit pour profiter du coucher du soleil, du dîner autour du feu, des étoiles et du lever du soleil. Une seconde nuit permet de souffler, d'explorer les dunes de jour et de visiter des villages comme Khamlia."
        },
        {
          "q": "Quels vêtements pour une nuit en bivouac ?",
          "a": "Des vêtements légers et couvrants pour la journée, une couche chaude pour la nuit, un chèche contre le soleil et le sable, et des chaussures fermées ou des sandales solides. N'oubliez pas la lampe frontale."
        },
        {
          "q": "Quelle est la meilleure période pour Merzouga ?",
          "a": "Le printemps et l'automne sont les plus agréables. Les nuits d'hiver sont froides et les journées d'été très chaudes, mais on peut venir toute l'année."
        },
        {
          "q": "Comment rejoindre un bivouac à Merzouga ?",
          "a": "Les campements accueillent leurs hôtes au village, au pied des dunes, puis les emmènent à dos de dromadaire, à pied ou en tout-terrain selon le camp. Demandez au vôtre où et comment il vous retrouve."
        }
      ]
    }
  },
  "khamlia-village": {
    "en": {
      "name": "Khamlia",
      "title": "Khamlia Village: Gnawa Music Near Merzouga | AtlasTaxiTransfers",
      "description": "Khamlia village near Merzouga, home of Gnawa music in the desert: its history, the music sessions and tips for a respectful visit. Book a private taxi by WhatsApp.",
      "h1": "Khamlia, the village of Gnawa music near Merzouga",
      "intro": "Khamlia is a small village on the edge of the Erg Chebbi dunes near Merzouga, known across Morocco for its Gnawa music. Visitors come to listen to its musicians, share a glass of tea and discover a culture with deep roots in Africa.",
      "sections": [
        {
          "heading": "A village at the foot of the dunes",
          "paragraphs": [
            "Khamlia lies south of Merzouga, between the golden dunes of Erg Chebbi and the dark stony plains of the desert. Its earthen houses, palm trees and small gardens form a quiet oasis where life follows the slow rhythm of the Sahara. The setting alone is worth the stop: from the edge of the village, the dunes rise like a wall of sand, glowing orange at the end of the day."
          ]
        },
        {
          "heading": "Gnawa culture and its African roots",
          "paragraphs": [
            "Many families of Khamlia belong to the Gnawa community, whose ancestors came to Morocco from sub-Saharan Africa long ago. Over centuries, the Gnawa kept a spiritual and musical tradition that blends African rhythms with Islamic and Berber influences. Gnawa music is now celebrated all over the country and has been recognised by UNESCO as part of the intangible cultural heritage of humanity. In Khamlia, it is not a show created for tourists but a living part of village life, passed down from parents to children and played at family and religious gatherings as well as for visitors."
          ]
        },
        {
          "heading": "Listening to Gnawa music in Khamlia",
          "paragraphs": [
            "Visitors are welcomed in houses where groups of musicians play in a shaded courtyard or a simple room. The music is hypnotic: large drums keep the beat, iron castanets called qraqeb click in a fast, repetitive rhythm, and voices answer each other in call and response. Sometimes the musicians dance and invite guests to join. Mint tea is usually served, and you can stay for a few songs or longer. A contribution for the musicians, or buying one of their recordings, is a welcome way to thank them."
          ]
        },
        {
          "heading": "Tips for a respectful visit",
          "paragraphs": [
            "Khamlia is a real village, not a museum, so dress modestly and ask before photographing people, especially women and children. Late morning and afternoon are good times for a visit, and the light is beautiful on the dunes towards sunset. In summer, avoid the heat of midday. The village is small, so a visit can be short, but take time to walk through the lanes and greet the people you meet. Supporting local initiatives in the village is a good way to give something back."
          ]
        },
        {
          "heading": "Combining Khamlia with the desert",
          "paragraphs": [
            "Khamlia fits easily into a stay in Merzouga, before or after a night in a desert camp in the dunes, or on the way to the markets of Rissani. Many visitors also explore the plains around Erg Chebbi, with their seasonal lakes and nomad tents, or simply walk out from the village to watch the sunset from the first dunes. Getting there is easiest by private taxi from Merzouga, Fes or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is Khamlia known for?",
          "a": "Khamlia is known for its Gnawa music. Many of its families belong to the Gnawa community, and visitors can listen to musicians play in village houses."
        },
        {
          "q": "Where is Khamlia village?",
          "a": "Khamlia lies south of Merzouga, on the edge of the Erg Chebbi dunes, in the south-east of Morocco."
        },
        {
          "q": "What is Gnawa music?",
          "a": "It is a spiritual music brought by people of sub-Saharan origin and developed in Morocco, with big drums, iron castanets called qraqeb and chanted songs. UNESCO lists it as intangible cultural heritage."
        }
      ]
    },
    "fr": {
      "name": "Khamlia",
      "title": "Khamlia : le village de la musique gnaoua près de Merzouga | AtlasTaxiTransfers",
      "description": "Khamlia, village de la musique gnaoua près de Merzouga : son histoire, les séances de musique et nos conseils pour une visite respectueuse. Taxi privé sur WhatsApp.",
      "h1": "Khamlia, le village gnaoua au pied des dunes de Merzouga",
      "intro": "Khamlia est un petit village au bord des dunes de l'Erg Chebbi, près de Merzouga, connu dans tout le Maroc pour sa musique gnaoua. On y vient écouter ses musiciens, partager un verre de thé et découvrir une culture profondément enracinée en Afrique.",
      "sections": [
        {
          "heading": "Un village au pied des dunes",
          "paragraphs": [
            "Khamlia se trouve au sud de Merzouga, entre les dunes dorées de l'Erg Chebbi et les plaines caillouteuses et sombres du désert. Ses maisons en terre, ses palmiers et ses petits jardins forment une oasis tranquille où la vie suit le rythme lent du Sahara. Le cadre vaut à lui seul le détour : depuis le bord du village, les dunes se dressent comme un mur de sable, orangées en fin de journée."
          ]
        },
        {
          "heading": "Les Gnaoua et leurs racines africaines",
          "paragraphs": [
            "Beaucoup de familles de Khamlia appartiennent à la communauté gnaoua, dont les ancêtres sont venus d'Afrique subsaharienne il y a longtemps. Au fil des siècles, les Gnaoua ont conservé une tradition spirituelle et musicale qui mêle rythmes africains et influences islamiques et berbères. La musique gnaoua est aujourd'hui célébrée dans tout le pays et a été reconnue par l'UNESCO comme patrimoine culturel immatériel de l'humanité. À Khamlia, ce n'est pas un spectacle conçu pour les touristes mais une part vivante du quotidien."
          ]
        },
        {
          "heading": "Écouter la musique gnaoua à Khamlia",
          "paragraphs": [
            "Les visiteurs sont reçus dans des maisons où des groupes de musiciens jouent dans une cour ombragée ou une pièce simple. La musique est envoûtante : les grands tambours marquent le rythme, les castagnettes de fer appelées qraqeb claquent sans relâche, et les voix se répondent en questions-réponses. Parfois, les musiciens dansent et invitent le public à les rejoindre. Le thé à la menthe est généralement offert, et l'on reste quelques morceaux ou bien plus longtemps. Une contribution pour les musiciens, ou l'achat d'un de leurs enregistrements, est une belle façon de les remercier."
          ]
        },
        {
          "heading": "Nos conseils pour une visite respectueuse",
          "paragraphs": [
            "Khamlia est un vrai village, pas un musée : adoptez une tenue correcte et demandez avant de photographier les gens, surtout les femmes et les enfants. La fin de matinée et l'après-midi conviennent bien à la visite, et la lumière sur les dunes est superbe vers le coucher du soleil. En été, évitez la chaleur de la mi-journée. Le village est petit et la visite peut être courte, mais prenez le temps de parcourir les ruelles et de saluer les habitants. Soutenir les initiatives locales est une bonne manière de rendre un peu de ce que l'on reçoit."
          ]
        },
        {
          "heading": "Que faire à Merzouga autour de Khamlia",
          "paragraphs": [
            "Khamlia s'intègre facilement à un séjour à Merzouga, avant ou après une nuit en bivouac dans les dunes, ou sur la route des marchés de Rissani. Beaucoup de visiteurs explorent aussi les plaines autour de l'Erg Chebbi, avec leurs lacs saisonniers et leurs tentes nomades. Le plus simple pour y aller reste le taxi privé depuis Merzouga, Fès ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Pourquoi Khamlia est-il célèbre ?",
          "a": "Pour sa musique gnaoua. Beaucoup de familles du village appartiennent à la communauté gnaoua, et les visiteurs peuvent écouter les musiciens jouer chez eux."
        },
        {
          "q": "Où se trouve le village de Khamlia ?",
          "a": "Au sud de Merzouga, au bord des dunes de l'Erg Chebbi, dans le sud-est du Maroc."
        },
        {
          "q": "Qu'est-ce que la musique gnaoua ?",
          "a": "Une musique spirituelle apportée par des populations d'origine subsaharienne et développée au Maroc, avec de grands tambours, des castagnettes de fer appelées qraqeb et des chants. L'UNESCO l'a inscrite au patrimoine culturel immatériel."
        }
      ]
    }
  },
  "ziz-valley-midelt": {
    "en": {
      "name": "Ziz valley and Midelt",
      "title": "Ziz Valley and Midelt: Palm Gorge on the Road to Merzouga | AtlasTaxiTransfers",
      "description": "Ziz valley and Midelt on the road from Fes to Merzouga: the Ziz gorge, endless palm groves and the apple town of Midelt. Book a private taxi by WhatsApp.",
      "h1": "The Ziz valley and Midelt, from the Atlas to the desert",
      "intro": "The Ziz valley is one of the most spectacular landscapes on the road from Fes to Merzouga: a river canyon carpeted with palm trees, cutting through the mountains towards the Sahara. Further north, the town of Midelt sits on a high plateau between the Middle and High Atlas, the perfect stop before the descent into the desert.",
      "sections": [
        {
          "heading": "Midelt, the apple town of the Atlas",
          "paragraphs": [
            "Midelt stands on a wide, high plateau, with the long ridge of Jbel Ayachi rising to the south, often white with snow in winter. The town is known across Morocco for its apples, grown in orchards all around, and the fruit is everywhere in autumn. Midelt is also a centre for minerals and fossils, and its shops display crystals and stones collected in the mountains. It is a calm, practical town for a break, a meal or a night on the long road south."
          ]
        },
        {
          "heading": "Through the mountains to the Ziz gorge",
          "paragraphs": [
            "South of Midelt, the road climbs over the High Atlas and then follows the Ziz river as it cuts its way through the rock. The Ziz gorge is a dramatic stretch, with steep walls of red and ochre stone, small earthen villages clinging to the slopes and green fields along the riverbed. The scenery changes quickly, from bare mountain slopes to the first palms, a sign that the desert is getting closer."
          ]
        },
        {
          "heading": "The palm groves of the Ziz valley",
          "paragraphs": [
            "Beyond the gorge, the valley opens up and a ribbon of date palms follows the river for a long way, with fortified villages, or ksour, built along its edges. The famous Ziz valley viewpoint, on the road above the canyon, looks down on this sea of green framed by bare desert cliffs, one of the classic photo stops of southern Morocco. The valley continues past Errachidia towards the Tafilalet oasis, Rissani and finally the dunes of Merzouga."
          ]
        },
        {
          "heading": "Tips for the journey",
          "paragraphs": [
            "This road is usually done as part of the trip between Fes and Merzouga, so plan for a full travel day with stops. Spring and autumn are the most pleasant seasons; in winter, snow can fall around Midelt and on the passes, so bring warm clothes and check the weather before setting off. In summer, the valley floor gets very hot in the afternoon. Morning and late afternoon light is best for photos of the palm groves. Bring water, snacks and sun protection, and be respectful when photographing villages and people."
          ]
        },
        {
          "heading": "What to combine with the Ziz valley",
          "paragraphs": [
            "Coming from Fes, many travellers stop first in Ifrane and the cedar forests of Azrou, with their Barbary macaques, before reaching Midelt. At the end of the road wait the markets of Rissani, the village of Khamlia and a night in the dunes of Erg Chebbi. Getting there is easiest by private taxi from Fes or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is the Ziz valley?",
          "a": "In south-eastern Morocco, between the High Atlas and the Tafilalet. The river flows south through gorges and palm groves past Errachidia towards Rissani and Merzouga."
        },
        {
          "q": "What to see in Midelt?",
          "a": "The view of Jbel Ayachi, the apple orchards around town, the mineral and fossil shops, and the plateau landscapes between the Middle and High Atlas."
        },
        {
          "q": "Is it worth stopping in the Ziz valley on the way to Merzouga?",
          "a": "Yes. The gorge and the viewpoint over the palm groves are among the most beautiful sights of the road, and a short stop breaks up a long travel day."
        }
      ]
    },
    "fr": {
      "name": "Vallée du Ziz et Midelt",
      "title": "Vallée du Ziz et Midelt : gorges et palmeraies vers Merzouga | AtlasTaxiTransfers",
      "description": "Vallée du Ziz et Midelt sur la route de Fès à Merzouga : gorges du Ziz, palmeraies à perte de vue et ville des pommes. Réservez votre taxi privé sur WhatsApp.",
      "h1": "La vallée du Ziz et Midelt, de l'Atlas au désert",
      "intro": "La vallée du Ziz est l'un des paysages les plus impressionnants de la route entre Fès et Merzouga : un canyon tapissé de palmiers qui traverse les montagnes en direction du Sahara. Plus au nord, Midelt s'étend sur un haut plateau entre Moyen et Haut Atlas, l'étape idéale avant la descente vers le désert.",
      "sections": [
        {
          "heading": "Midelt, la ville des pommes",
          "paragraphs": [
            "Midelt occupe un vaste plateau d'altitude, dominé au sud par la longue crête du Jbel Ayachi, souvent enneigée en hiver. La ville est connue dans tout le Maroc pour ses pommes, cultivées dans les vergers alentour, omniprésentes à l'automne. Midelt est aussi un haut lieu des minéraux et des fossiles : ses boutiques exposent cristaux et pierres venus des montagnes voisines. C'est une ville calme et pratique pour une pause, un repas ou une nuit sur la longue route du sud."
          ]
        },
        {
          "heading": "À travers les montagnes jusqu'aux gorges du Ziz",
          "paragraphs": [
            "Au sud de Midelt, la route franchit le Haut Atlas puis suit le Ziz qui se fraie un chemin dans la roche. Les gorges du Ziz forment un passage spectaculaire, entre parois rouges et ocre, petits villages de terre accrochés aux pentes et champs verts au fond de la vallée. Le paysage change vite, des versants montagneux nus aux premiers palmiers, signe que le désert approche."
          ]
        },
        {
          "heading": "Les palmeraies de la vallée du Ziz",
          "paragraphs": [
            "Après les gorges, la vallée s'élargit et un ruban de palmiers-dattiers suit la rivière sur une longue distance, bordé de villages fortifiés, les ksour. Le célèbre point de vue sur la vallée du Ziz, sur la route au-dessus du canyon, plonge sur cette mer verte encadrée de falaises désertiques : l'un des arrêts photo classiques du sud marocain. La vallée continue au-delà d'Errachidia vers l'oasis du Tafilalet, Rissani et enfin les dunes de Merzouga."
          ]
        },
        {
          "heading": "Nos conseils pour la route",
          "paragraphs": [
            "Cette route se fait le plus souvent lors du trajet entre Fès et Merzouga : prévoyez une journée complète de voyage avec des arrêts. Le printemps et l'automne sont les saisons les plus agréables ; en hiver, la neige peut tomber autour de Midelt et sur les cols, alors emportez des vêtements chauds et consultez la météo avant de partir. En été, le fond de la vallée devient très chaud l'après-midi. La lumière du matin et de fin d'après-midi est la plus belle pour photographier les palmeraies. Prenez de l'eau, de quoi grignoter et une protection solaire, et respectez les habitants lorsque vous photographiez les villages."
          ]
        },
        {
          "heading": "Que combiner avec la vallée du Ziz",
          "paragraphs": [
            "Au départ de Fès, beaucoup de voyageurs s'arrêtent d'abord à Ifrane et dans la forêt de cèdres d'Azrou, avec ses singes magots, avant Midelt. Au bout de la route attendent les marchés de Rissani, le village de Khamlia et une nuit dans les dunes de l'Erg Chebbi. Le plus simple pour y aller reste le taxi privé depuis Fès ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouve la vallée du Ziz ?",
          "a": "Dans le sud-est du Maroc, entre le Haut Atlas et le Tafilalet. La rivière descend vers le sud à travers gorges et palmeraies, passe par Errachidia et rejoint la région de Rissani et Merzouga."
        },
        {
          "q": "Que voir à Midelt ?",
          "a": "La vue sur le Jbel Ayachi, les vergers de pommiers, les boutiques de minéraux et de fossiles, et les paysages de plateau entre Moyen et Haut Atlas."
        },
        {
          "q": "Faut-il s'arrêter dans la vallée du Ziz en allant à Merzouga ?",
          "a": "Oui. Les gorges et le point de vue sur les palmeraies comptent parmi les plus beaux paysages de la route, et une pause coupe agréablement une longue journée de trajet."
        }
      ]
    }
  },
  "taourirt-kasbah": {
    "en": {
      "name": "Taourirt Kasbah",
      "title": "Taourirt Kasbah, Ouarzazate: History and Visit Guide | AtlasTaxiTransfers",
      "description": "Taourirt Kasbah in Ouarzazate: the history of the Glaoui fortress, its painted rooms and courtyards, and tips for your visit. Book a private taxi by WhatsApp.",
      "h1": "Taourirt Kasbah, the earthen fortress of Ouarzazate",
      "intro": "Taourirt Kasbah is the great earthen fortress in the heart of Ouarzazate, and the city's most famous monument. Behind its tall towers and crenellated walls hide courtyards, narrow passages and painted rooms that tell the story of the powerful lords of the south.",
      "sections": [
        {
          "heading": "Taourirt Kasbah history",
          "paragraphs": [
            "In the nineteenth and early twentieth centuries, the Glaoui family controlled the caravan routes across the High Atlas and became one of the most powerful clans in Morocco. Taourirt was one of their strongholds, a residence and a fortress where family members, servants, craftsmen and guards lived together. Its position at the crossroads of routes towards the Draa valley, the Dades and Marrakech made it a key point for trade and control of the region. Today it is a reminder of that feudal past and of the art of building with earth."
          ]
        },
        {
          "heading": "Painted rooms and courtyards",
          "paragraphs": [
            "The restored part of the kasbah opens onto a maze of staircases, small courtyards and reception rooms. The highlights are the ceilings of painted cedar wood, the carved plaster, the coloured tiles and the delicate window grilles, which show the refinement of the residence behind its austere walls. Upstairs, small windows frame views of the town, the river and the mountains. Much of the rest of the kasbah, beyond the visitor area, is still home to local families, which gives the place a lived-in feel."
          ]
        },
        {
          "heading": "The architecture of earth",
          "paragraphs": [
            "Like the ksour of the region, Taourirt is built of rammed earth and mud brick, mixed with straw and laid on stone foundations. The walls are thick to keep rooms cool in summer and warm in winter, and the towers are decorated with geometric patterns carved into the earth. This architecture is fragile: rain and time wear it down, which is why restoration work is regularly needed. Seen from outside, especially in the warm light of late afternoon, the kasbah glows in shades of red and ochre."
          ]
        },
        {
          "heading": "Tips for visiting Taourirt Kasbah",
          "paragraphs": [
            "Plan on a short visit inside, then take time to walk around the walls and the neighbourhood. Morning or late afternoon is best, to avoid the midday heat and enjoy softer light for photos. Staircases are steep and some passages are low and dark, so wear good shoes and watch your head. Prices and opening hours change, so check them at the entrance or with official sources before you go. A local guide can bring the rooms and their history to life."
          ]
        },
        {
          "heading": "What to do in Ouarzazate around the kasbah",
          "paragraphs": [
            "A small cinema museum stands nearby, a nod to the many films shot in the region, and the film studios on the edge of town are easy to add. Most visitors also see the ksar of Aït Benhaddou, the oasis of Fint or the road to the Draa valley and Zagora. Getting there is easiest by private taxi from Marrakech or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Who built Taourirt Kasbah?",
          "a": "It was a stronghold of the Glaoui family, the powerful lords of the south who controlled the routes across the High Atlas in the nineteenth and early twentieth centuries."
        },
        {
          "q": "Is Taourirt Kasbah worth visiting?",
          "a": "Yes, it is the most interesting monument in Ouarzazate, with painted ceilings, carved plaster and views over the town. A visit fits easily into a day in the city."
        },
        {
          "q": "What are the prices and opening hours of Taourirt Kasbah?",
          "a": "They change from time to time, so check them at the entrance or with official sources before your visit."
        }
      ]
    },
    "fr": {
      "name": "Kasbah de Taourirt",
      "title": "Kasbah Taourirt à Ouarzazate : histoire et visite | AtlasTaxiTransfers",
      "description": "Kasbah Taourirt à Ouarzazate : l'histoire de la forteresse des Glaoui, ses salons peints, ses cours et nos conseils de visite. Taxi privé à réserver sur WhatsApp.",
      "h1": "La kasbah Taourirt, forteresse de terre au cœur de Ouarzazate",
      "intro": "La kasbah Taourirt, à Ouarzazate, est la grande forteresse de terre du centre-ville et le monument le plus célèbre de la cité. Derrière ses hautes tours et ses murs crénelés se cachent des cours, des passages étroits et des salons peints qui racontent l'histoire des puissants seigneurs du Sud.",
      "sections": [
        {
          "heading": "La kasbah Taourirt et son histoire",
          "paragraphs": [
            "Au XIXe et au début du XXe siècle, la famille Glaoui contrôlait les routes caravanières à travers le Haut Atlas et devint l'un des clans les plus puissants du Maroc. Taourirt était l'une de ses places fortes, à la fois résidence et forteresse, où vivaient membres de la famille, serviteurs, artisans et gardes. Sa position au carrefour des routes vers la vallée du Drâa, le Dadès et Marrakech en faisait un point clé pour le commerce et le contrôle de la région. Elle témoigne aujourd'hui de ce passé féodal et de l'art de bâtir en terre."
          ]
        },
        {
          "heading": "Salons peints et cours intérieures",
          "paragraphs": [
            "La partie restaurée de la kasbah s'ouvre sur un dédale d'escaliers, de petites cours et de salons de réception. Les plus beaux éléments sont les plafonds en bois de cèdre peint, les stucs sculptés, les zelliges colorés et les fines grilles de fenêtres, qui révèlent le raffinement de la demeure derrière ses murs austères. À l'étage, de petites ouvertures encadrent la ville, l'oued et les montagnes. Au-delà de l'espace de visite, une grande partie de la kasbah est encore habitée par des familles, ce qui lui donne une vraie vie."
          ]
        },
        {
          "heading": "Une architecture de terre",
          "paragraphs": [
            "Comme les ksour de la région, Taourirt est bâtie en pisé et en briques de terre crue mêlées de paille, posées sur des fondations de pierre. Les murs épais gardent la fraîcheur en été et la chaleur en hiver, et les tours sont ornées de motifs géométriques creusés dans la terre. Cette architecture est fragile : la pluie et le temps l'usent, d'où des travaux de restauration réguliers. Vue de l'extérieur, surtout dans la lumière chaude de fin d'après-midi, la kasbah se pare de rouge et d'ocre."
          ]
        },
        {
          "heading": "Visiter la kasbah Taourirt : nos conseils",
          "paragraphs": [
            "Comptez une visite intérieure assez courte, puis prenez le temps de faire le tour des remparts et du quartier. Le matin ou la fin d'après-midi sont préférables, pour éviter la chaleur et profiter d'une lumière plus douce. Les escaliers sont raides et certains passages bas et sombres : de bonnes chaussures s'imposent, et attention à la tête. Les prix et les horaires changent : vérifiez-les à l'entrée ou auprès des sources officielles avant d'y aller. Un guide local rendra les salles et leur histoire bien plus vivantes."
          ]
        },
        {
          "heading": "Que faire à Ouarzazate autour de la kasbah",
          "paragraphs": [
            "Un petit musée du cinéma se trouve tout près, clin d'œil aux nombreux films tournés dans la région, et les studios de cinéma à l'entrée de la ville s'ajoutent facilement. La plupart des visiteurs découvrent aussi le ksar d'Aït Benhaddou, l'oasis de Fint ou la route de la vallée du Drâa et de Zagora. Le plus simple pour y aller reste le taxi privé depuis Marrakech ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qui a construit la kasbah de Taourirt ?",
          "a": "C'était une place forte de la famille Glaoui, les puissants seigneurs du Sud qui contrôlaient les routes du Haut Atlas au XIXe et au début du XXe siècle."
        },
        {
          "q": "La kasbah Taourirt vaut-elle la visite ?",
          "a": "Oui, c'est le monument le plus intéressant de Ouarzazate, avec ses plafonds peints, ses stucs et ses vues sur la ville. La visite s'intègre facilement à une journée en ville."
        },
        {
          "q": "Quels sont les prix et les horaires de la kasbah Taourirt ?",
          "a": "Ils changent de temps en temps : vérifiez-les à l'entrée ou auprès des sources officielles avant votre visite."
        }
      ]
    }
  },
  "ouarzazate-film-studios": {
    "en": {
      "name": "The film studios of Ouarzazate",
      "title": "Ouarzazate Film Studios: Atlas Studios and Film Sets | AtlasTaxiTransfers",
      "description": "Ouarzazate film studios: visit Atlas Studios, CLA Studios and the cinema museum, with the films shot around the city and visit tips. Book a private taxi by WhatsApp.",
      "h1": "The film studios of Ouarzazate, Morocco's desert Hollywood",
      "intro": "The Ouarzazate film studios have turned this desert city into one of the great filming locations of the world. Here you can walk through the sets of ancient cities, temples and palaces built for international productions, and discover why so many directors come to the edge of the Sahara.",
      "sections": [
        {
          "heading": "Why so many films are shot in Ouarzazate",
          "paragraphs": [
            "Ouarzazate has everything a film crew looks for: reliable sunshine, a clear light, vast desert landscapes, mountains on the horizon and earthen kasbahs that can pass for almost any ancient world. Local crews and extras have built up experience over decades. Major productions such as Gladiator and Kingdom of Heaven were filmed in and around the city, and many other films, series and adverts have followed. Locals sometimes call it the Hollywood of Morocco, or Ouallywood."
          ]
        },
        {
          "heading": "Atlas Studios",
          "paragraphs": [
            "Atlas Studios, on the edge of the city, are the best-known film studios in Ouarzazate. A guided tour takes you through outdoor sets of temples, palace walls, ancient streets and desert fortresses, with props, statues and painted facades that look solid from the front but reveal their wood and plaster frames from behind. Guides explain which productions used each set and share stories from the shoots. It is a fun visit for film lovers, families and anyone curious to see how illusions are made. Children especially enjoy the giant statues and the feeling of stepping into an adventure film."
          ]
        },
        {
          "heading": "CLA Studios and the cinema museum",
          "paragraphs": [
            "CLA Studios are another large studio complex near the city, with their own outdoor sets used by international productions; visits are possible depending on filming schedules. In the centre, close to Taourirt Kasbah, the cinema museum displays old cameras, costumes, props and pieces of sets that tell the story of filming in the region. It is a good option on a hot afternoon or as a complement to the studio tours, and it helps you understand how important cinema has become for the local economy and for many families in the region."
          ]
        },
        {
          "heading": "Tips for visiting the film studios",
          "paragraphs": [
            "Tours are mostly outdoors with little shade, so morning or late afternoon is more pleasant, especially in summer. Bring a hat, water and sun protection. Sets are sometimes closed or changed when a production is filming, so access to some areas can vary. Prices and opening hours change, so check them at the entrance or with official sources before you go. Allow time for photos: the sets make a striking backdrop, especially in warm late light."
          ]
        },
        {
          "heading": "Filming locations around Ouarzazate",
          "paragraphs": [
            "The studios are only part of the story. The ksar of Aït Benhaddou, a UNESCO World Heritage site, has appeared in many films, and the desert landscapes and palm groves of the Draa valley and the Dades are also popular with crews. Taourirt Kasbah is an easy addition in town. Getting there is easiest by private taxi from Marrakech or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Which films were shot in Ouarzazate?",
          "a": "Among the best known are Gladiator and Kingdom of Heaven, filmed in and around Ouarzazate. Guides at the studios tell you which productions used each set."
        },
        {
          "q": "Can you visit Atlas Studios in Ouarzazate?",
          "a": "Yes, Atlas Studios offer guided tours of their outdoor sets. Some areas can be closed during filming, and prices and opening hours should be checked before you go."
        },
        {
          "q": "Is the cinema museum in Ouarzazate worth a visit?",
          "a": "It is a good complement to the studios, with cameras, costumes and props, and it is close to Taourirt Kasbah in the city centre."
        }
      ]
    },
    "fr": {
      "name": "Les studios de cinéma de Ouarzazate",
      "title": "Studios de cinéma de Ouarzazate : Atlas Studios et décors | AtlasTaxiTransfers",
      "description": "Studio de cinéma à Ouarzazate : visitez Atlas Studios, CLA Studios et le musée du cinéma, avec les films tournés ici et nos conseils. Taxi privé sur WhatsApp.",
      "h1": "Les studios de cinéma de Ouarzazate, le Hollywood du désert",
      "intro": "Les studios de cinéma de Ouarzazate ont fait de cette ville du désert l'un des grands lieux de tournage du monde. On s'y promène parmi les décors de cités antiques, de temples et de palais construits pour des productions internationales, et l'on comprend pourquoi tant de réalisateurs viennent aux portes du Sahara.",
      "sections": [
        {
          "heading": "Pourquoi tant de tournages à Ouarzazate",
          "paragraphs": [
            "Ouarzazate réunit tout ce que cherche une équipe de tournage : un soleil fiable, une lumière limpide, de vastes paysages désertiques, des montagnes à l'horizon et des kasbahs de terre capables d'évoquer presque n'importe quel monde ancien. Les techniciens et figurants locaux ont acquis une solide expérience au fil des décennies. De grandes productions comme Gladiator et Kingdom of Heaven ont été tournées dans la ville et ses environs, et bien d'autres films, séries et publicités ont suivi. On surnomme parfois la ville le Hollywood du Maroc, ou Ouallywood."
          ]
        },
        {
          "heading": "Atlas Studios",
          "paragraphs": [
            "Atlas Studios, à l'entrée de la ville, sont les studios les plus connus de Ouarzazate. La visite guidée fait traverser des décors extérieurs de temples, de murailles de palais, de rues antiques et de forteresses du désert, avec accessoires, statues et façades peintes qui paraissent massives de face mais révèlent leur structure de bois et de plâtre par derrière. Les guides expliquent quelles productions ont utilisé chaque décor et racontent des anecdotes de tournage. Une visite amusante pour les cinéphiles, les familles et tous les curieux."
          ]
        },
        {
          "heading": "CLA Studios et le musée du cinéma",
          "paragraphs": [
            "Les CLA Studios forment un autre grand complexe proche de la ville, avec leurs propres décors extérieurs utilisés par des productions internationales ; la visite dépend du calendrier des tournages. En centre-ville, près de la kasbah Taourirt, le musée du cinéma présente caméras anciennes, costumes, accessoires et éléments de décors qui racontent l'histoire des tournages dans la région. Une bonne option par un après-midi chaud, ou en complément des studios."
          ]
        },
        {
          "heading": "Visiter les studios : nos conseils",
          "paragraphs": [
            "Les visites se déroulent surtout en plein air, avec peu d'ombre : le matin ou la fin d'après-midi sont plus agréables, surtout en été. Emportez chapeau, eau et protection solaire. Certains décors sont parfois fermés ou modifiés pendant un tournage, et l'accès à certaines zones peut donc varier. Les prix et les horaires changent : vérifiez-les à l'entrée ou auprès des sources officielles avant d'y aller. Gardez du temps pour les photos : les décors font un arrière-plan saisissant, surtout dans la lumière chaude du soir."
          ]
        },
        {
          "heading": "Les lieux de tournage autour de Ouarzazate",
          "paragraphs": [
            "Les studios ne sont qu'une partie de l'histoire. Le ksar d'Aït Benhaddou, inscrit au patrimoine mondial de l'UNESCO, apparaît dans de nombreux films, et les paysages désertiques et palmeraies de la vallée du Drâa et du Dadès attirent aussi les équipes. La kasbah Taourirt s'ajoute facilement en ville. Le plus simple pour y aller reste le taxi privé depuis Marrakech ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quels films ont été tournés à Ouarzazate ?",
          "a": "Parmi les plus connus, Gladiator et Kingdom of Heaven, tournés à Ouarzazate et dans ses environs. Sur place, les guides indiquent quelles productions ont utilisé chaque décor."
        },
        {
          "q": "Peut-on visiter Atlas Studios à Ouarzazate ?",
          "a": "Oui, Atlas Studios proposent des visites guidées de leurs décors extérieurs. Certaines zones peuvent être fermées pendant un tournage ; vérifiez les prix et les horaires avant d'y aller."
        },
        {
          "q": "Le musée du cinéma de Ouarzazate vaut-il la visite ?",
          "a": "C'est un bon complément aux studios, avec caméras, costumes et accessoires, et il se trouve près de la kasbah Taourirt, en centre-ville."
        }
      ]
    }
  },
  "draa-valley-zagora": {
    "en": {
      "name": "Draa valley to Zagora",
      "title": "Draa Valley to Zagora: Palm Groves, Kasbahs and Agdz | AtlasTaxiTransfers",
      "description": "Draa valley from Ouarzazate to Zagora: endless palm groves, earthen ksour, Agdz and Tamegroute on the road to the desert. Book a private taxi by WhatsApp.",
      "h1": "The Draa valley to Zagora, a ribbon of palms to the desert",
      "intro": "The Draa valley is one of the great oases of Morocco, a long green ribbon of date palms and earthen villages following the river south from Ouarzazate to Zagora. The road through it is a journey in itself, from the mountains of the Anti-Atlas to the doors of the Sahara.",
      "sections": [
        {
          "heading": "A river oasis in the desert",
          "paragraphs": [
            "The Draa river flows down from the Atlas and crosses the desert, bringing life to a narrow strip of land on its banks. For centuries, people have grown dates, cereals, vegetables and henna in the shade of the palms, using an ancient system of channels to share the water. Along the edges of the oasis, where the green meets the stony desert, stand fortified villages called ksour and the kasbahs of local families, built of earth in the same colours as the hills."
          ]
        },
        {
          "heading": "From Ouarzazate to Agdz",
          "paragraphs": [
            "Leaving Ouarzazate, the road climbs into the bare, rugged mountains of the Anti-Atlas, with wide views over layered rock in shades of brown, purple and grey. It then drops towards Agdz, the first town of the Draa valley, where the palm groves begin in earnest. Agdz is a pleasant stop, with old kasbahs on the edge of the oasis, a weekly market and walks among the palms. From here, the road follows the river closely, and the views of the green valley below the mountains are constant."
          ]
        },
        {
          "heading": "Zagora and Tamegroute",
          "paragraphs": [
            "Zagora is the main town of the lower Draa and the traditional gateway to the desert, once a stage on the caravan routes towards Timbuktu. The town itself is modest, but its palm grove is vast and a mountain overlooks it, offering views at sunset. South of Zagora, the village of Tamegroute is famous for its green-glazed pottery, still made in traditional kilns, and for an old religious library holding precious manuscripts. Further on, small dunes give a first taste of the Sahara, and the landscape becomes ever more open, flat and silent as the valley reaches the desert."
          ]
        },
        {
          "heading": "Tips for travelling the Draa valley",
          "paragraphs": [
            "The drive is long and winding, so plan for a full day with stops rather than rushing. Spring and autumn are the most comfortable seasons; summer is very hot in Zagora, while winter days are bright and nights cool. Date harvest season in autumn is a beautiful time to see the palm groves at work. Bring water, sun protection and light covering clothes, and ask permission before photographing people in the villages. Morning light is particularly lovely on the palms and kasbahs, and a slow walk through one of the palm groves, with a local guide if possible, shows how the oasis really works."
          ]
        },
        {
          "heading": "Combining the Draa valley with the region",
          "paragraphs": [
            "The valley fits well into a loop with Ouarzazate, Taourirt Kasbah, the film studios and the ksar of Aït Benhaddou, and some travellers continue to a night in the desert beyond Zagora. Getting there is easiest by private taxi from Ouarzazate, Marrakech or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is the Draa valley?",
          "a": "In southern Morocco, south-east of Ouarzazate. The valley follows the Draa river through Agdz to Zagora and beyond, towards the Sahara."
        },
        {
          "q": "What to see in Zagora?",
          "a": "The huge palm grove, the views from the mountain above town at sunset, and nearby Tamegroute with its green pottery and old library of manuscripts."
        },
        {
          "q": "Is the Draa valley worth visiting?",
          "a": "Yes. It is one of the most beautiful oasis landscapes in Morocco, with palm groves, earthen villages and mountain scenery along the whole route."
        }
      ]
    },
    "fr": {
      "name": "Vallée du Drâa jusqu'à Zagora",
      "title": "Vallée du Drâa jusqu'à Zagora : palmeraies, ksour et Agdz | AtlasTaxiTransfers",
      "description": "Vallée du Drâa de Ouarzazate à Zagora : palmeraies à perte de vue, ksour de terre, Agdz et Tamegroute sur la route du désert. Réservez un taxi privé sur WhatsApp.",
      "h1": "La vallée du Drâa jusqu'à Zagora, un ruban de palmiers vers le désert",
      "intro": "La vallée du Drâa est l'une des grandes oasis du Maroc : un long ruban vert de palmiers-dattiers et de villages de terre qui suit le fleuve vers le sud, de Ouarzazate à Zagora. La route qui la traverse est un voyage à part entière, des montagnes de l'Anti-Atlas aux portes du Sahara.",
      "sections": [
        {
          "heading": "Une oasis fluviale en plein désert",
          "paragraphs": [
            "Le Drâa descend de l'Atlas et traverse le désert en faisant vivre une étroite bande de terre sur ses rives. Depuis des siècles, on y cultive dattes, céréales, légumes et henné à l'ombre des palmiers, grâce à un ancien réseau de canaux qui partage l'eau. En lisière de l'oasis, là où le vert rencontre le désert de pierres, se dressent les villages fortifiés appelés ksour et les kasbahs des familles locales, bâtis en terre de la couleur des collines."
          ]
        },
        {
          "heading": "De Ouarzazate à Agdz",
          "paragraphs": [
            "En quittant Ouarzazate, la route grimpe dans les montagnes nues et découpées de l'Anti-Atlas, avec de larges vues sur des roches feuilletées brunes, violettes et grises. Elle redescend ensuite vers Agdz, première ville de la vallée du Drâa, où les palmeraies commencent vraiment. Agdz est une étape agréable, avec ses vieilles kasbahs en bordure d'oasis, son souk hebdomadaire et ses balades sous les palmiers. De là, la route longe le fleuve et la vue sur la vallée verte au pied des montagnes ne cesse plus."
          ]
        },
        {
          "heading": "Que voir à Zagora et Tamegroute",
          "paragraphs": [
            "Zagora est la principale ville du bas Drâa et la porte traditionnelle du désert, autrefois étape sur les routes caravanières vers Tombouctou. La ville est modeste, mais sa palmeraie est immense et une montagne la domine, offrant de belles vues au coucher du soleil. Au sud, le village de Tamegroute est célèbre pour sa poterie vernissée verte, toujours cuite dans des fours traditionnels, et pour une ancienne bibliothèque religieuse riche de précieux manuscrits. Plus loin, de petites dunes donnent un avant-goût du Sahara."
          ]
        },
        {
          "heading": "La vallée du Drâa en voiture : nos conseils",
          "paragraphs": [
            "La route est longue et sinueuse : prévoyez une journée complète avec des arrêts plutôt que de vous presser. Le printemps et l'automne sont les saisons les plus agréables ; l'été est très chaud à Zagora, et l'hiver offre des journées lumineuses et des nuits fraîches. La récolte des dattes, à l'automne, est un beau moment pour voir les palmeraies en activité. Prenez de l'eau, une protection solaire et des vêtements légers et couvrants, et demandez la permission avant de photographier les habitants. La lumière du matin est superbe sur les palmiers et les kasbahs."
          ]
        },
        {
          "heading": "Combiner la vallée du Drâa avec la région",
          "paragraphs": [
            "La vallée s'intègre bien dans une boucle avec Ouarzazate, la kasbah Taourirt, les studios de cinéma et le ksar d'Aït Benhaddou, et certains voyageurs prolongent par une nuit dans le désert au-delà de Zagora. Le plus simple pour y aller reste le taxi privé depuis Ouarzazate, Marrakech ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouve la vallée du Drâa ?",
          "a": "Dans le sud du Maroc, au sud-est de Ouarzazate. Elle suit le fleuve Drâa par Agdz jusqu'à Zagora et au-delà, vers le Sahara."
        },
        {
          "q": "Que voir à Zagora ?",
          "a": "L'immense palmeraie, la vue depuis la montagne qui domine la ville au coucher du soleil, et tout près Tamegroute, avec sa poterie verte et sa bibliothèque de manuscrits anciens."
        },
        {
          "q": "La vallée du Drâa vaut-elle le détour ?",
          "a": "Oui, c'est l'un des plus beaux paysages d'oasis du Maroc, avec palmeraies, villages de terre et montagnes tout au long de la route."
        }
      ]
    }
  },
  "imi-n-ifri": {
    "en": {
      "name": "Imi n'Ifri natural bridge",
      "title": "Imi n'Ifri Natural Bridge near Demnate | AtlasTaxiTransfers",
      "description": "Imi n'Ifri natural bridge near Demnate: a giant rock arch over a gorge, with the path down, the best season and what to combine. Book a private taxi by WhatsApp.",
      "h1": "Imi n'Ifri, the natural bridge of Demnate",
      "intro": "Imi n'Ifri is a natural bridge of rock spanning a gorge near the town of Demnate, on the edge of the High Atlas. Few travellers know it, yet this huge arch, with a stream flowing beneath and rock formations hanging from its vault, is one of the most surprising natural wonders in Morocco.",
      "sections": [
        {
          "heading": "A rock arch shaped by water",
          "paragraphs": [
            "The name Imi n'Ifri means the mouth of the cave in Tamazight, the Berber language of the region, and the place really does look like a giant open cave. Over a very long time, water rich in limestone has deposited layers of rock that built a bridge across the gorge, while the stream below carved its way through. The result is a massive arch you can walk under, its ceiling covered with formations that look like frozen drips and curtains of stone. Standing beneath it, you quickly understand why this geological curiosity impresses everyone who makes the detour."
          ]
        },
        {
          "heading": "What to see at the natural bridge",
          "paragraphs": [
            "From the road above, a path and steps lead down into the gorge. At the bottom, you stand beneath the vault and can see the light pour through from both sides, with the stream running over the rocks at your feet. Birds nest in the cliffs and their calls echo under the arch. Take time to walk a little way along the gorge for different angles on the bridge, and look up at the strange shapes of the rock above you."
          ]
        },
        {
          "heading": "Demnate and its surroundings",
          "paragraphs": [
            "Demnate is a small market town at the foot of the High Atlas, surrounded by olive groves and orchards, with the mountains rising behind. It has a quiet, authentic atmosphere and few tourists. From here, roads climb into the mountains towards Berber villages and remote valleys, and the landscapes become more and more dramatic. Imi n'Ifri lies just outside the town, so the visit fits easily into a day exploring the area."
          ]
        },
        {
          "heading": "Tips for visiting Imi n'Ifri",
          "paragraphs": [
            "The path down into the gorge is steep and can be slippery, especially after rain, so wear good shoes with grip and watch your step. Spring is the greenest season, with more water in the stream, while summer is hot but the gorge stays cooler. Avoid the bottom of the gorge during heavy rain or storms, when the water can rise quickly. Bring water and a light layer. Local guides sometimes offer to show the way: agree on what they offer before you start."
          ]
        },
        {
          "heading": "Combining Imi n'Ifri with the Ouzoud region",
          "paragraphs": [
            "Imi n'Ifri pairs well with the waterfalls of Ouzoud, the turquoise lake of Bin el Ouidane and, for those with more time, the green Aït Bouguemez valley. It also makes a good detour on a trip between Marrakech and Azilal. Getting there is easiest by private taxi from Marrakech or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is Imi n'Ifri natural bridge?",
          "a": "Just outside the town of Demnate, at the foot of the High Atlas, east of Marrakech, in the region of Azilal."
        },
        {
          "q": "What does Imi n'Ifri mean?",
          "a": "In Tamazight, the Berber language, Imi n'Ifri means the mouth of the cave, a fitting name for this huge open arch over the gorge."
        },
        {
          "q": "Is the walk down to Imi n'Ifri difficult?",
          "a": "It is short but steep, with steps and uneven ground that can be slippery. Good shoes are enough for most visitors, but take care after rain."
        }
      ]
    },
    "fr": {
      "name": "Pont naturel d'Imi n'Ifri",
      "title": "Pont naturel d'Imi n'Ifri près de Demnate | AtlasTaxiTransfers",
      "description": "Pont naturel d'Imi n'Ifri près de Demnate : une arche de roche géante au-dessus d'une gorge, la descente, la bonne saison et que combiner. Taxi privé sur WhatsApp.",
      "h1": "Imi n'Ifri, le pont naturel de Demnate",
      "intro": "Le pont naturel d'Imi n'Ifri enjambe une gorge près de la petite ville de Demnate, au pied du Haut Atlas. Peu de voyageurs le connaissent, et pourtant cette arche immense, avec un ruisseau qui coule dessous et des concrétions suspendues à sa voûte, est l'une des curiosités naturelles les plus étonnantes du Maroc.",
      "sections": [
        {
          "heading": "Une arche de roche sculptée par l'eau",
          "paragraphs": [
            "Imi n'Ifri signifie « la bouche de la grotte » en tamazight, la langue berbère de la région, et le site ressemble vraiment à une caverne géante ouverte. Au fil d'un temps très long, une eau chargée de calcaire a déposé des couches de roche qui ont formé un pont au-dessus de la gorge, tandis que le ruisseau creusait son passage en dessous. Le résultat est une arche massive sous laquelle on se promène, sa voûte couverte de concrétions qui ressemblent à des gouttes figées et à des rideaux de pierre."
          ]
        },
        {
          "heading": "Que voir au pont d'Imi n'Ifri",
          "paragraphs": [
            "Depuis la route, un sentier et des marches descendent dans la gorge. En bas, on se tient sous la voûte et l'on voit la lumière entrer des deux côtés, le ruisseau courant sur les rochers à vos pieds. Des oiseaux nichent dans les falaises et leurs cris résonnent sous l'arche. Prenez le temps de remonter un peu la gorge pour découvrir le pont sous d'autres angles, et levez les yeux vers les formes étranges de la roche."
          ]
        },
        {
          "heading": "Demnate et ses environs",
          "paragraphs": [
            "Demnate est une petite ville de marché au pied du Haut Atlas, entourée d'oliveraies et de vergers, avec les montagnes en toile de fond. L'ambiance y est calme et authentique, loin du tourisme de masse. De là, des routes grimpent vers des villages berbères et des vallées isolées, dans des paysages de plus en plus spectaculaires. Imi n'Ifri se trouve juste à la sortie de la ville : la visite s'intègre facilement dans une journée de découverte de la région."
          ]
        },
        {
          "heading": "Nos conseils pour la visite",
          "paragraphs": [
            "Le sentier qui descend dans la gorge est raide et peut être glissant, surtout après la pluie : mettez de bonnes chaussures et regardez où vous posez les pieds. Le printemps est la saison la plus verte, avec plus d'eau dans le ruisseau ; l'été est chaud, mais la gorge reste plus fraîche. Évitez le fond de la gorge pendant les fortes pluies ou les orages, quand l'eau peut monter vite. Emportez de l'eau et une petite laine. Des guides locaux proposent parfois de vous accompagner : mettez-vous d'accord sur le service avant de partir."
          ]
        },
        {
          "heading": "Combiner Imi n'Ifri avec la région d'Ouzoud",
          "paragraphs": [
            "Imi n'Ifri se combine bien avec les cascades d'Ouzoud, le lac turquoise de Bin el Ouidane et, si vous avez plus de temps, la verte vallée des Aït Bouguemez. C'est aussi un joli détour sur la route entre Marrakech et Azilal. Le plus simple pour y aller reste le taxi privé depuis Marrakech ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouve le pont naturel d'Imi n'Ifri ?",
          "a": "Juste à la sortie de Demnate, au pied du Haut Atlas, à l'est de Marrakech, dans la région d'Azilal."
        },
        {
          "q": "Que signifie Imi n'Ifri ?",
          "a": "En tamazight, la langue berbère, Imi n'Ifri signifie « la bouche de la grotte », un nom qui va bien à cette immense arche ouverte au-dessus de la gorge."
        },
        {
          "q": "La descente vers Imi n'Ifri est-elle difficile ?",
          "a": "Elle est courte mais raide, avec des marches et un terrain inégal qui peut glisser. De bonnes chaussures suffisent pour la plupart des visiteurs, mais restez prudent après la pluie."
        }
      ]
    }
  },
  "bin-el-ouidane-lake": {
    "en": {
      "name": "Bin el Ouidane lake",
      "title": "Bin el Ouidane Lake: Turquoise Water in the Atlas | AtlasTaxiTransfers",
      "description": "Bin el Ouidane lake near Azilal: turquoise water among red mountains, boat trips, kayaking and views over the dam, with visit tips. Book a private taxi by WhatsApp.",
      "h1": "Bin el Ouidane lake, a turquoise mirror in the mountains",
      "intro": "Bin el Ouidane lake is a large reservoir of turquoise water set among the red and green mountains of the Azilal region. Created by a dam across a mountain river, it has become one of the most beautiful lake landscapes in Morocco and a favourite place to relax on the water.",
      "sections": [
        {
          "heading": "A lake born from a dam",
          "paragraphs": [
            "The Bin el Ouidane dam holds back the waters of the Oued el Abid, which flows down from the Atlas. Behind its high wall, the river has filled a whole network of valleys, creating a long lake with arms that wind between the hills. The dam provides water and electricity for the region and irrigates the plains below. Its name, which means between the rivers, reflects its setting where valleys meet. The colour of the water, from emerald to bright turquoise, contrasts beautifully with the red earth of the shores."
          ]
        },
        {
          "heading": "Bin el Ouidane activities",
          "paragraphs": [
            "The lake is a place to slow down. Boat trips take you across the water and along the quiet bays, and kayaks or paddle boards let you explore at your own pace. Fishing is popular, especially for carp. Walkers follow tracks along the shore and up the hills for wide views over the lake and the dam. Several lodges and guesthouses on the shores offer terraces where you can simply sit with a tea and watch the light change on the water, from the cool blue of morning to the warm tones of sunset."
          ]
        },
        {
          "heading": "Swimming and safety",
          "paragraphs": [
            "Many visitors want to swim in Lake Bin el Ouidane, especially in summer. The water is deep close to the shore, there are no lifeguards in most places and the temperature can be cool, so only swim where locals say it is safe, never alone, and keep children under close watch. Wearing a life jacket on boats and kayaks is strongly advised. The water level changes with rainfall: after dry years the lake can shrink and leave wide banks of earth, while after wet winters it is at its fullest."
          ]
        },
        {
          "heading": "Best time to visit the lake",
          "paragraphs": [
            "Spring is the loveliest season, with green hills, wild flowers and a full lake. Summer is hot and lively, ideal for water activities, and autumn brings calm days and soft light. Winter can be cold in the mountains, but the views remain beautiful. Late afternoon is the most photogenic moment of the day. The road around the lake is winding, so take your time and enjoy the viewpoints."
          ]
        },
        {
          "heading": "Combining Bin el Ouidane with the region",
          "paragraphs": [
            "The lake is close to the Ouzoud waterfalls and the town of Azilal, and makes a natural stop on the way to the Aït Bouguemez valley. The natural bridge of Imi n'Ifri near Demnate is another nearby curiosity. Getting there is easiest by private taxi from Marrakech or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is Bin el Ouidane?",
          "a": "In the Azilal region of the Atlas, north-east of Marrakech, not far from the Ouzoud waterfalls."
        },
        {
          "q": "Can you swim in Lake Bin el Ouidane?",
          "a": "Some people do in summer, but the water is deep and there are usually no lifeguards. Only swim where locals say it is safe, never alone, and watch children closely."
        },
        {
          "q": "What to do at Bin el Ouidane?",
          "a": "Boat trips, kayaking or paddle boarding, fishing, walks along the shore with views over the dam, and simply relaxing on a terrace by the water."
        }
      ]
    },
    "fr": {
      "name": "Lac de Bin el Ouidane",
      "title": "Lac Bin el Ouidane : eaux turquoise au cœur de l'Atlas | AtlasTaxiTransfers",
      "description": "Lac Bin el Ouidane près d'Azilal : eaux turquoise entre montagnes rouges, sorties en bateau, kayak et vue sur le barrage, avec nos conseils. Taxi privé sur WhatsApp.",
      "h1": "Le lac de Bin el Ouidane, un miroir turquoise dans la montagne",
      "intro": "Le lac Bin el Ouidane est une grande retenue d'eau turquoise nichée entre les montagnes rouges et vertes de la région d'Azilal. Né d'un barrage sur une rivière de montagne, il est devenu l'un des plus beaux paysages lacustres du Maroc et un lieu idéal pour se détendre au bord de l'eau.",
      "sections": [
        {
          "heading": "Un lac né d'un barrage",
          "paragraphs": [
            "Le barrage de Bin el Ouidane retient les eaux de l'oued El Abid, qui descend de l'Atlas. Derrière son haut mur, la rivière a rempli tout un réseau de vallées, formant un long lac aux bras sinueux entre les collines. Le barrage fournit eau et électricité à la région et irrigue les plaines en contrebas. Son nom, qui signifie « entre les rivières », évoque ce lieu où se rejoignent les vallées. La couleur de l'eau, de l'émeraude au turquoise vif, tranche magnifiquement avec la terre rouge des rives."
          ]
        },
        {
          "heading": "Bin el Ouidane : activités sur le lac",
          "paragraphs": [
            "Le lac invite à ralentir. Des sorties en bateau traversent l'eau et longent les baies tranquilles, et le kayak ou le paddle permettent d'explorer à son rythme. La pêche est très pratiquée, surtout celle de la carpe. Les marcheurs suivent les pistes le long du rivage et sur les collines pour de larges vues sur le lac et le barrage. Plusieurs gîtes et maisons d'hôtes au bord de l'eau ont des terrasses où l'on s'assoit simplement avec un thé pour regarder la lumière changer, du bleu frais du matin aux tons chauds du couchant."
          ]
        },
        {
          "heading": "Baignade dans le lac et sécurité",
          "paragraphs": [
            "Beaucoup de visiteurs veulent se baigner dans le lac Bin el Ouidane, surtout en été. L'eau devient profonde très près du bord, il n'y a pas de surveillance dans la plupart des endroits et l'eau peut être fraîche : ne nagez que là où les habitants disent que c'est sûr, jamais seul, et surveillez de près les enfants. Le gilet de sauvetage est vivement conseillé en bateau et en kayak. Le niveau de l'eau dépend des pluies : après des années sèches, le lac se rétracte et laisse de larges berges de terre ; après un hiver pluvieux, il est à son maximum."
          ]
        },
        {
          "heading": "Quand visiter le lac",
          "paragraphs": [
            "Le printemps est la plus belle saison, avec des collines vertes, des fleurs sauvages et un lac bien rempli. L'été est chaud et animé, parfait pour les activités nautiques, et l'automne apporte des journées calmes et une lumière douce. L'hiver peut être froid en montagne, mais les vues restent superbes. La fin d'après-midi est le moment le plus photogénique. La route autour du lac est sinueuse : prenez votre temps et profitez des points de vue."
          ]
        },
        {
          "heading": "Que faire autour de Bin el Ouidane",
          "paragraphs": [
            "Le lac est proche des cascades d'Ouzoud et de la ville d'Azilal, et constitue une étape naturelle vers la vallée des Aït Bouguemez. Le pont naturel d'Imi n'Ifri, près de Demnate, est une autre curiosité de la région. Le plus simple pour y aller reste le taxi privé depuis Marrakech ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouve le lac Bin el Ouidane ?",
          "a": "Dans la région d'Azilal, dans l'Atlas, au nord-est de Marrakech, non loin des cascades d'Ouzoud."
        },
        {
          "q": "Peut-on se baigner dans le lac Bin el Ouidane ?",
          "a": "Certains le font en été, mais l'eau est profonde et il n'y a en général pas de surveillance. Baignez-vous seulement là où les habitants disent que c'est sûr, jamais seul, et surveillez les enfants."
        },
        {
          "q": "Que faire à Bin el Ouidane ?",
          "a": "Des sorties en bateau, du kayak ou du paddle, de la pêche, des balades le long des rives avec vue sur le barrage, ou simplement se détendre sur une terrasse au bord de l'eau."
        }
      ]
    }
  },
  "ifrane-lion-town": {
    "en": {
      "name": "Ifrane and its lion",
      "title": "Ifrane Lion and the Switzerland of Morocco | AtlasTaxiTransfers",
      "description": "Ifrane lion statue and the alpine-style town known as the Switzerland of Morocco: parks, chalets, snow in winter and what to do. Book a private taxi by WhatsApp.",
      "h1": "Ifrane and its stone lion, the Switzerland of Morocco",
      "intro": "The Ifrane lion, a great stone statue lying in a park in the town centre, is the most photographed sight of the Middle Atlas. Around it, Ifrane surprises every visitor with its clean streets, sloping roofs and green parks, which have earned it the nickname of the Switzerland of Morocco.",
      "sections": [
        {
          "heading": "A mountain town like no other in Morocco",
          "paragraphs": [
            "Ifrane was laid out in the early twentieth century, during the French protectorate, as a mountain resort where people could escape the summer heat of the plains. Its planners gave it wide avenues, gardens and houses with steep red or grey roofs, built to shed the winter snow, which look more Alpine than Moroccan. The town is high in the Middle Atlas, surrounded by cedar and oak forests, and its air is fresh even in summer. It is also home to a well-known university, which gives the town a lively student feel."
          ]
        },
        {
          "heading": "The Ifrane lion statue",
          "paragraphs": [
            "The stone lion lies calmly in a small park near the centre, carved from a large block of rock. It honours the Atlas lion, the majestic lion that once roamed the mountains of North Africa and became a symbol of Morocco, but has long since disappeared from the wild. Families, couples and groups of friends line up to take pictures in front of it or sitting beside it, especially during the holidays. Come early in the morning for a quieter photo."
          ]
        },
        {
          "heading": "What to do in Ifrane",
          "paragraphs": [
            "Stroll through the parks and along the tree-lined avenues, sit at a café terrace in the centre and admire the chalet-style houses. Short walks lead into the surrounding forests, where you may meet Barbary macaques. In winter, snow often covers the town and the hills, and Moroccan families come to play in it, sledge and enjoy the mountain atmosphere. In summer, Ifrane is a cool refuge with long, green days. Autumn brings golden colours to the trees."
          ]
        },
        {
          "heading": "Tips for visiting Ifrane",
          "paragraphs": [
            "Ifrane is cold in winter, so bring warm clothes, gloves and waterproof shoes, and check the weather before travelling, as snow can affect the mountain roads. In summer, a light jacket is useful in the evening. The town is easy to explore on foot and is very calm, with few crowds except at holiday times. It is often visited on a day trip from Fes or Meknes, but staying a night lets you enjoy the quiet mountain evening and morning."
          ]
        },
        {
          "heading": "Combining Ifrane with the Middle Atlas",
          "paragraphs": [
            "Ifrane pairs naturally with the cedar forest near Azrou and its monkeys, the lake of Dayet Aoua and, in winter, the snowy slopes of Michlifen. It is also a pleasant stop on the road from Fes to Merzouga. Getting there is easiest by private taxi from Fes or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Why is Ifrane called the Switzerland of Morocco?",
          "a": "Because of its Alpine-style houses with steep roofs, its parks, its clean streets, its cool climate and the snow that often covers it in winter."
        },
        {
          "q": "What is the Ifrane lion?",
          "a": "It is a stone statue of a lion in a park in the town centre, a tribute to the Atlas lion, symbol of Morocco. It is the most photographed spot in Ifrane."
        },
        {
          "q": "Is Ifrane worth visiting?",
          "a": "Yes, for a change of scenery: cool mountain air, forests, snow in winter and a town that feels unique in Morocco. It works well as a day trip from Fes."
        },
        {
          "q": "When does it snow in Ifrane?",
          "a": "Snow usually falls in winter, but not every year in the same amount. Check the forecast before you go if you are hoping to see it."
        }
      ]
    },
    "fr": {
      "name": "Ifrane et son lion",
      "title": "Lion d'Ifrane et la petite Suisse du Maroc | AtlasTaxiTransfers",
      "description": "Lion d'Ifrane et la ville au style alpin surnommée la petite Suisse du Maroc : parcs, chalets, neige en hiver et que faire sur place. Taxi privé sur WhatsApp.",
      "h1": "Ifrane et son lion de pierre, la petite Suisse du Maroc",
      "intro": "Le lion d'Ifrane, une grande statue de pierre couchée dans un parc du centre-ville, est le lieu le plus photographié du Moyen Atlas. Autour de lui, Ifrane surprend chaque visiteur avec ses rues propres, ses toits pentus et ses parcs verdoyants, qui lui valent le surnom de petite Suisse du Maroc.",
      "sections": [
        {
          "heading": "Une ville de montagne unique au Maroc",
          "paragraphs": [
            "Ifrane a été tracée au début du XXe siècle, sous le protectorat français, comme station de montagne pour échapper à la chaleur estivale des plaines. Ses urbanistes l'ont dotée de larges avenues, de jardins et de maisons aux toits rouges ou gris très pentus, conçus pour la neige, qui évoquent davantage les Alpes que le Maroc. La ville est perchée dans le Moyen Atlas, entourée de forêts de cèdres et de chênes, et l'air y reste frais même en été. Elle accueille aussi une université réputée, qui lui donne une ambiance étudiante."
          ]
        },
        {
          "heading": "Le lion d'Ifrane et son histoire",
          "paragraphs": [
            "Le lion de pierre est couché paisiblement dans un petit parc près du centre, taillé dans un gros bloc de roche. Il rend hommage au lion de l'Atlas, ce fauve majestueux qui peuplait autrefois les montagnes d'Afrique du Nord et est devenu un symbole du Maroc, mais qui a disparu depuis longtemps à l'état sauvage. Familles, couples et groupes d'amis font la queue pour se faire photographier devant lui ou à ses côtés, surtout pendant les vacances. Venez tôt le matin pour une photo plus tranquille."
          ]
        },
        {
          "heading": "Que faire à Ifrane",
          "paragraphs": [
            "Flânez dans les parcs et le long des avenues arborées, installez-vous à une terrasse de café du centre et admirez les maisons aux allures de chalets. De courtes balades mènent dans les forêts voisines, où l'on croise parfois des singes magots. En hiver, la neige recouvre souvent la ville et les collines, et les familles marocaines viennent jouer, faire de la luge et profiter de l'ambiance montagnarde. En été, Ifrane est un refuge frais aux longues journées vertes. L'automne dore les arbres."
          ]
        },
        {
          "heading": "Visiter Ifrane : nos conseils",
          "paragraphs": [
            "Ifrane est froide en hiver : prévoyez vêtements chauds, gants et chaussures imperméables, et consultez la météo avant de partir, car la neige peut perturber les routes de montagne. En été, une veste légère est utile le soir. La ville se découvre facilement à pied et reste très calme, sauf pendant les vacances. On la visite souvent en excursion à la journée depuis Fès ou Meknès, mais y passer une nuit permet de profiter du calme du soir et du matin en montagne."
          ]
        },
        {
          "heading": "Combiner Ifrane avec le Moyen Atlas",
          "paragraphs": [
            "Ifrane se combine naturellement avec la forêt de cèdres d'Azrou et ses singes, le lac Dayet Aoua et, en hiver, les pentes enneigées de Michlifen. C'est aussi une étape agréable sur la route de Fès à Merzouga. Le plus simple pour y aller reste le taxi privé depuis Fès ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Pourquoi Ifrane est-elle appelée la petite Suisse du Maroc ?",
          "a": "Pour ses maisons de style alpin aux toits pentus, ses parcs, ses rues propres, son climat frais et la neige qui la recouvre souvent en hiver."
        },
        {
          "q": "Quelle est l'histoire du lion d'Ifrane ?",
          "a": "C'est une statue de lion en pierre installée dans un parc du centre, en hommage au lion de l'Atlas, symbole du Maroc. C'est le lieu le plus photographié de la ville."
        },
        {
          "q": "Que faire à Ifrane en hiver ?",
          "a": "Profiter de la neige quand elle est là, faire de la luge, se promener dans la ville et la forêt bien couvert, puis se réchauffer en terrasse ou au coin du feu. Michlifen est tout proche."
        },
        {
          "q": "Quand neige-t-il à Ifrane ?",
          "a": "La neige tombe généralement en hiver, mais pas chaque année avec la même abondance. Consultez la météo avant de partir si vous espérez la voir."
        }
      ]
    }
  },
  "michlifen-ifrane": {
    "en": {
      "name": "Michlifen",
      "title": "Michlifen: Ski and Snow near Ifrane | AtlasTaxiTransfers",
      "description": "Michlifen near Ifrane: snow in winter for sledging and skiing when the weather allows, plus forest walks the rest of the year. Book a private taxi by WhatsApp.",
      "h1": "Michlifen, the snowy slopes above Ifrane",
      "intro": "Michlifen is a mountain bowl among the cedar forests above Ifrane, and one of the few places in Morocco where you can ski. When snow falls in winter, its slopes fill with families who come to sledge, ski and play in the snow, a rare and joyful sight in a country better known for sun and desert.",
      "sections": [
        {
          "heading": "A snowy bowl in the Middle Atlas",
          "paragraphs": [
            "Michlifen lies just outside Ifrane, high in the Middle Atlas, where the hills open into a wide, rounded hollow ringed by cedar trees. Its gentle slopes, the altitude and the cold winters of the region make it a natural spot for winter sports. Outside the snow season, the site is a quiet, open landscape of grass and forest, very different from the busy white slopes of winter. Walkers and picnickers enjoy it in spring and summer, when the meadows turn green and the cedar forest offers shade and cool air."
          ]
        },
        {
          "heading": "Skiing and sledging at Michlifen",
          "paragraphs": [
            "Michlifen is a small, simple ski area rather than a big resort. The slopes are mostly gentle, which makes them suitable for beginners and for children taking their first steps on skis. Sledging is the favourite activity of most visitors, and the snowy fields around are perfect for snowball fights and snowmen. Equipment and sledges are often available for hire on site when there is snow, but availability varies, so experienced skiers may prefer to bring their own gear."
          ]
        },
        {
          "heading": "Michlifen snow and the season",
          "paragraphs": [
            "Snow at Michlifen depends entirely on the weather. In good years, the slopes are white for several weeks in the heart of winter; in dry years, there may be little or no snow at all. Before going, check the recent snow news and the forecast for Ifrane, and keep your plans flexible. When it snows, mountain roads can be slippery or briefly closed, so leave early, allow extra time and stay flexible."
          ]
        },
        {
          "heading": "Tips for a snow day",
          "paragraphs": [
            "Dress in warm layers with a waterproof jacket, gloves, a hat and waterproof boots, and bring spare socks for the children. Sun cream and sunglasses are essential, as the sun at altitude is strong on the snow. The slopes are busiest during the school holidays and on sunny days after fresh snow, so come early in the morning for more space. Hot drinks and simple food are usually sold near the slopes, but it is wise to bring water and snacks."
          ]
        },
        {
          "heading": "Combining Michlifen with Ifrane and Azrou",
          "paragraphs": [
            "A snow day at Michlifen pairs easily with a walk through Ifrane and a photo by its stone lion, the cedar forest near Azrou with its Barbary macaques and the lake of Dayet Aoua. The rest of the year, the area is lovely for forest walks in cool air. Getting there is easiest by private taxi from Fes or the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can you ski in Michlifen?",
          "a": "Yes, when there is enough snow. Michlifen is a small ski area with gentle slopes, best for beginners, families and sledging."
        },
        {
          "q": "When is there snow in Michlifen?",
          "a": "Usually in the heart of winter, but the amount varies a lot from year to year. Check the forecast and recent snow news for Ifrane before you go."
        },
        {
          "q": "Where is Michlifen?",
          "a": "Just outside Ifrane, in the cedar forests of the Middle Atlas, an easy trip from Fes."
        },
        {
          "q": "Is there a ski resort in Ifrane?",
          "a": "Michlifen, just outside the town, is the ski area of Ifrane. It is small and simple, with gentle slopes, and it only opens for skiing when the winter brings enough snow."
        }
      ]
    },
    "fr": {
      "name": "Michlifen",
      "title": "Michlifen : ski et neige près d'Ifrane | AtlasTaxiTransfers",
      "description": "Michlifen près d'Ifrane : de la neige en hiver pour la luge et le ski quand la météo le permet, et des balades en forêt le reste de l'année. Taxi privé sur WhatsApp.",
      "h1": "Michlifen, les pentes enneigées au-dessus d'Ifrane",
      "intro": "Michlifen est une cuvette de montagne au milieu des forêts de cèdres, au-dessus d'Ifrane, et l'un des rares endroits du Maroc où l'on peut skier. Quand la neige tombe en hiver, ses pentes se remplissent de familles venues faire de la luge, du ski et des batailles de boules de neige, un spectacle rare et joyeux dans un pays connu pour son soleil et ses déserts.",
      "sections": [
        {
          "heading": "Une cuvette enneigée dans le Moyen Atlas",
          "paragraphs": [
            "Michlifen se trouve juste à la sortie d'Ifrane, en altitude dans le Moyen Atlas, là où les collines s'ouvrent sur une large cuvette arrondie bordée de cèdres. Ses pentes douces, l'altitude et les hivers froids de la région en font un lieu naturel pour les sports d'hiver. Hors saison de neige, le site redevient un paysage tranquille de prairies et de forêts, bien loin de l'animation des pentes blanches de l'hiver."
          ]
        },
        {
          "heading": "Ski et luge à Michlifen",
          "paragraphs": [
            "Michlifen est un petit domaine skiable simple plutôt qu'une grande station. Les pentes sont surtout douces, idéales pour les débutants et pour les enfants qui découvrent le ski. La luge est l'activité préférée de la plupart des visiteurs, et les champs enneigés alentour se prêtent parfaitement aux bonshommes de neige. Du matériel et des luges sont souvent proposés en location sur place quand il y a de la neige, mais l'offre varie : les skieurs confirmés préféreront apporter leur équipement."
          ]
        },
        {
          "heading": "Michlifen neige : la saison",
          "paragraphs": [
            "La neige à Michlifen dépend entièrement de la météo. Les bonnes années, les pentes restent blanches plusieurs semaines au cœur de l'hiver ; les années sèches, il peut y avoir très peu de neige, voire pas du tout. Avant de partir, consultez les nouvelles récentes et la météo d'Ifrane, et gardez un programme souple. Quand il neige, les routes de montagne peuvent être glissantes ou brièvement fermées : partez tôt, prévoyez de la marge et restez flexible."
          ]
        },
        {
          "heading": "Nos conseils pour une journée à la neige",
          "paragraphs": [
            "Habillez-vous en couches chaudes avec veste imperméable, gants, bonnet et bottes étanches, et prévoyez des chaussettes de rechange pour les enfants. Crème solaire et lunettes de soleil sont indispensables : en altitude, le soleil est fort sur la neige. Les pentes sont les plus fréquentées pendant les vacances scolaires et les jours de soleil après une chute de neige : venez tôt le matin pour avoir de la place. Boissons chaudes et petite restauration sont en général vendues près des pistes, mais emportez de l'eau et de quoi grignoter."
          ]
        },
        {
          "heading": "Combiner Michlifen avec Ifrane et Azrou",
          "paragraphs": [
            "Une journée à la neige à Michlifen se combine facilement avec une promenade dans Ifrane et une photo devant son lion de pierre, la forêt de cèdres d'Azrou et ses singes magots, et le lac Dayet Aoua. Le reste de l'année, la région est idéale pour des balades en forêt au frais. Le plus simple pour y aller reste le taxi privé depuis Fès ou l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Peut-on skier à Michlifen ?",
          "a": "Oui, quand la neige est suffisante. Michlifen est un petit domaine aux pentes douces, idéal pour les débutants, les familles et la luge."
        },
        {
          "q": "Quand y a-t-il de la neige à Michlifen ?",
          "a": "En général au cœur de l'hiver, mais la quantité varie beaucoup d'une année à l'autre. Consultez la météo et les nouvelles récentes d'Ifrane avant de partir."
        },
        {
          "q": "Où se trouve la station de ski de Michlifen ?",
          "a": "Juste à la sortie d'Ifrane, dans les forêts de cèdres du Moyen Atlas, à une courte excursion de Fès."
        },
        {
          "q": "Peut-on faire du ski à Ifrane ?",
          "a": "Oui, à Michlifen, juste à la sortie de la ville. Le domaine est petit et simple, avec des pentes douces, et le ski n'y est possible que lorsque l'hiver apporte assez de neige."
        }
      ]
    }
  },
};
