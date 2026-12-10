import type { Locale } from "@/types";
import type { AttractionCopy } from "@/content/attraction-copy";

/**
 * Keyword-based articles for the places added on 2026-12-10 (46 places, including the four pages that
 * used to cover two places each: Ourika/Imlil, Draa/Zagora, Todgha/Dades, Rissani/Erfoud).
 * Keywords: Google autocomplete EN/FR (docs/place-keywords.md). Same rules as attraction-copy.ts:
 * own words, no prices, opening hours, tickets, distances or driving times.
 */
export const EXTRA_ATTRACTION_SLUGS: Record<string, Record<Locale, string>> = {
  "ourika-valley": { en: "ourika-valley-marrakech", fr: "vallee-de-l-ourika-marrakech" },
  "imlil-toubkal": { en: "imlil-toubkal-from-marrakech", fr: "imlil-toubkal-depuis-marrakech" },
  "ben-youssef-madrasa": { en: "ben-youssef-madrasa-marrakech", fr: "medersa-ben-youssef-marrakech" },
  "saadian-tombs": { en: "saadian-tombs-marrakech", fr: "tombeaux-saadiens-marrakech" },
  "el-badi-palace": { en: "el-badi-palace-marrakech", fr: "palais-el-badi-marrakech" },
  "lalla-takerkoust": { en: "lalla-takerkoust-lake", fr: "lac-lalla-takerkoust" },
  "ouirgane": { en: "ouirgane-morocco", fr: "ouirgane-maroc" },
  "sidi-kaouki": { en: "sidi-kaouki-beach", fr: "plage-sidi-kaouki" },
  "oualidia": { en: "oualidia-lagoon", fr: "lagune-oualidia" },
  "mohammedia": { en: "mohammedia-beach", fr: "plage-mohammedia" },
  "fes-royal-palace": { en: "royal-palace-fes-gates", fr: "palais-royal-fes-dar-el-makhzen" },
  "fes-mellah": { en: "mellah-fes-jewish-quarter", fr: "mellah-de-fes-quartier-juif" },
  "nejjarine-museum": { en: "nejjarine-museum-fes", fr: "musee-nejjarine-fes" },
  "jnan-sbil": { en: "jnan-sbil-gardens-fes", fr: "jardin-jnan-sbil-fes" },
  "sefrou-bhalil": { en: "sefrou-bhalil-day-trip-fes", fr: "sefrou-et-bhalil-depuis-fes" },
  "moulay-yacoub": { en: "moulay-yacoub-hot-springs", fr: "moulay-yacoub-thermes" },
  "mohammed-v-mausoleum": { en: "mausoleum-of-mohammed-v-rabat", fr: "mausolee-mohammed-v-rabat" },
  "sale": { en: "sale-morocco-medina", fr: "sale-maroc-medina" },
  "mehdia-beach": { en: "mehdia-beach-kenitra", fr: "plage-mehdia-kenitra" },
  "moulay-bousselham": { en: "moulay-bousselham-lagoon", fr: "lagune-moulay-bousselham" },
  "achakar-beach": { en: "achakar-beach-tangier", fr: "plage-achakar-tanger" },
  "ksar-sghir": { en: "ksar-sghir-tangier", fr: "ksar-sghir-plage-tanger" },
  "cabo-negro": { en: "cabo-negro-beach-tetouan", fr: "cabo-negro-plage-tetouan" },
  "asilah-medina": { en: "asilah-medina-murals", fr: "medina-asilah-fresques" },
  "asilah-beaches": { en: "asilah-beach-paradise-beach", fr: "plage-asilah-paradise-beach" },
  "larache": { en: "larache-morocco-medina-atlantic", fr: "visiter-larache-maroc" },
  "lixus": { en: "lixus-roman-ruins-larache", fr: "site-archeologique-lixus-larache" },
  "imouzzer-waterfalls": { en: "imouzzer-waterfalls-agadir", fr: "cascade-imouzzer-agadir" },
  "aourir": { en: "aourir-banana-village-agadir", fr: "aourir-village-de-la-banane-agadir" },
  "tafraout-rocks": { en: "tafraout-granite-rocks-napoleons-hat", fr: "rochers-de-tafraout-chapeau-de-napoleon" },
  "ammeln-valley": { en: "ameln-valley-tafraout-hike", fr: "vallee-des-ammeln-tafraout" },
  "painted-rocks": { en: "painted-rocks-tafraout", fr: "rochers-peints-tafraout" },
  "ait-mansour-gorge": { en: "ait-mansour-gorge-tafraout", fr: "gorges-ait-mansour-tafraout" },
  "legzira-beach": { en: "legzira-beach-arch-morocco", fr: "plage-de-legzira-arche" },
  "mirleft": { en: "mirleft-morocco-beaches-surf", fr: "mirleft-maroc-plages-surf" },
  "sidi-ifni": { en: "sidi-ifni-morocco-art-deco-town", fr: "sidi-ifni-maroc-ville-art-deco" },
  "tiznit": { en: "tiznit-silver-souk-medina", fr: "tiznit-souk-bijoux-argent" },
  "guelmim": { en: "guelmim-camel-market-morocco", fr: "guelmim-souk-aux-dromadaires" },
  "draa-valley": { en: "draa-valley-morocco-agdz", fr: "vallee-du-draa-agdz" },
  "zagora": { en: "zagora-desert-morocco", fr: "desert-de-zagora-tamegroute" },
  "todgha-gorge": { en: "todra-gorge-tinghir", fr: "gorges-du-todra-tinghir" },
  "dades-valley": { en: "dades-valley-gorge-morocco", fr: "gorges-du-dades-vallee" },
  "skoura": { en: "skoura-oasis-kasbah-amridil", fr: "palmeraie-de-skoura-kasbah-amridil" },
  "kelaat-mgouna": { en: "kelaat-mgouna-valley-of-roses", fr: "kelaat-mgouna-vallee-des-roses" },
  "rissani": { en: "rissani-market-sijilmasa", fr: "rissani-souk-sijilmassa" },
  "erfoud": { en: "erfoud-fossils-morocco", fr: "erfoud-fossiles-maroc" },
};

export const EXTRA_ATTRACTION_COPY: Record<string, Record<Locale, AttractionCopy>> = {
  "ourika-valley": {
    "en": {
      "name": "Ourika Valley",
      "title": "Ourika Valley from Marrakech: Setti Fatma Waterfalls Guide | AtlasTaxiTransfers",
      "description": "Ourika Valley day trip from Marrakech: Berber villages, riverside cafés and the Setti Fatma waterfalls hike, with our tips. Book a private taxi on WhatsApp.",
      "h1": "Ourika Valley: a green escape from Marrakech to the Setti Fatma waterfalls",
      "intro": "The Ourika Valley is the closest green escape from Marrakech into the High Atlas: a river valley of Berber villages, orchards and riverside cafés that ends at the village of Setti Fatma and its waterfalls. It is the classic first taste of the mountains, as good for a long lunch by the water as for a scramble up to the falls.",
      "sections": [
        {
          "heading": "A green valley at the foot of the High Atlas",
          "paragraphs": [
            "Leaving the flat, dry plain around Marrakech, the road soon reaches the foothills and follows the Ourika river upstream. The scenery changes quickly: red earth slopes, poplars and walnut trees along the water, small fields on terraces and Amazigh (Berber) villages built of stone and earth that seem to cling to the hillsides.",
            "Along the way you will see craft stalls, pottery and small cooperatives, including women's argan oil cooperatives where you can watch how the oil is made. Some visitors also stop in a village house to see how a traditional Berber home is organised, with mint tea served on the terrace."
          ]
        },
        {
          "heading": "Setti Fatma and the Ourika Valley waterfalls",
          "paragraphs": [
            "The road ends at Setti Fatma, a lively mountain village where the valley narrows. From here a path climbs up a rocky side valley to the Ourika Valley waterfalls, a series of cascades of different sizes tumbling between boulders, with small cafés tucked into the rocks on the way.",
            "Local guides wait in the village and offer to lead you up. You do not strictly need one for the first falls, but a guide is helpful if you want to go higher, as the path is not always obvious and some passages are steep."
          ]
        },
        {
          "heading": "Ourika Valley hike: how hard is it?",
          "paragraphs": [
            "The walk to the first waterfall is short and suits most people with good shoes. Beyond it, the Setti Fatma hike becomes a real scramble: you climb over large rocks, cross the stream on stepping stones and use your hands in places. Wet rocks can be slippery, so go slowly and skip the upper section if you are not comfortable.",
            "If you would rather not hike at all, the Ourika Valley is still worth the trip. You can simply enjoy the drive, stop at a viewpoint, visit a cooperative and have lunch at one of the restaurants by the river, where tables and cushions are sometimes set right next to the water."
          ]
        },
        {
          "heading": "Ourika waterfalls vs Ouzoud waterfalls",
          "paragraphs": [
            "Travellers often hesitate between the two. The Ourika waterfalls are closer to Marrakech and are part of a mountain valley day, with villages, river cafés and a rocky walk. The Ouzoud waterfalls are a single, much larger and more spectacular fall in the Middle Atlas, further from the city.",
            "Choose Ourika for a relaxed, varied day in the Atlas with time to spare, and Ouzoud if a big waterfall is the main thing you want to see."
          ]
        },
        {
          "heading": "Best time to visit and practical tips",
          "paragraphs": [
            "Spring is the most beautiful season, with green fields, blossoming orchards and plenty of water in the falls. In summer the valley is a cool escape from the heat of the city, so it gets busy with families from Marrakech. Autumn is mild, while winter brings cold air and snow on the surrounding peaks.",
            "Bring a warm layer, as the mountains are cooler than Marrakech, and wear shoes with a good grip. Mountain rivers can rise very quickly after a storm, so stay away from the riverbed when the sky turns dark. Dress modestly in the villages and ask before taking photos of people.",
            "The valley road starts from Marrakech, and the easiest way to go is by private taxi from your hotel or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is the Ourika Valley waterfalls hike difficult?",
          "a": "The first waterfall is easy to reach with good shoes. Going higher means climbing over boulders on steep, sometimes slippery ground, so take your time or go with a local guide."
        },
        {
          "q": "Can you visit the Ourika Valley without hiking?",
          "a": "Yes. Many visitors just enjoy the drive, the villages, a cooperative and a lunch by the river, and only walk a few steps near Setti Fatma."
        },
        {
          "q": "Ourika waterfalls or Ouzoud: which one should I choose?",
          "a": "Ourika is closer to Marrakech and offers a mountain valley with several smaller cascades. Ouzoud is one large waterfall further away. Pick according to the time you have and what you want to see."
        },
        {
          "q": "What is the weather like in the Ourika Valley?",
          "a": "It is always cooler than in Marrakech. Spring and autumn are pleasant, summer is warm but fresher than the city, and winter can be cold with snow on the peaks. Avoid the riverbanks during storms."
        }
      ]
    },
    "fr": {
      "name": "Vallée de l'Ourika",
      "title": "Vallée de l'Ourika depuis Marrakech : cascades de Setti Fatma | AtlasTaxiTransfers",
      "description": "Vallée de l'Ourika depuis Marrakech : villages berbères, cafés au bord de l'eau et randonnée des cascades de Setti Fatma. Réservez votre taxi privé sur WhatsApp.",
      "h1": "La vallée de l'Ourika, de Marrakech aux cascades de Setti Fatma",
      "intro": "La vallée de l'Ourika est l'échappée verte la plus proche de Marrakech vers le Haut Atlas : une vallée de rivière, de villages berbères et de vergers qui se termine au village de Setti Fatma et à ses cascades. C'est le premier contact idéal avec la montagne, que l'on vienne pour un long déjeuner au bord de l'eau ou pour grimper jusqu'aux chutes.",
      "sections": [
        {
          "heading": "Visiter la vallée de l'Ourika, au pied du Haut Atlas",
          "paragraphs": [
            "En quittant la plaine sèche de Marrakech, la route atteint vite les contreforts et remonte le cours de l'oued Ourika. Le décor change en quelques virages : pentes de terre rouge, peupliers et noyers le long de l'eau, petites cultures en terrasses et villages amazighs (berbères) de pierre et de pisé accrochés aux versants.",
            "En chemin, on croise des étals d'artisanat, de la poterie et de petites coopératives, dont des coopératives féminines d'huile d'argan où l'on découvre la fabrication de l'huile. Certains visiteurs entrent aussi dans une maison de village pour voir l'organisation d'un foyer berbère traditionnel, autour d'un thé à la menthe sur la terrasse."
          ]
        },
        {
          "heading": "Setti Fatma et les cascades de l'Ourika",
          "paragraphs": [
            "La route s'arrête à Setti Fatma, village de montagne animé où la vallée se resserre. De là, un sentier remonte un vallon rocheux jusqu'aux cascades de l'Ourika, une succession de chutes de tailles différentes qui dévalent entre les blocs de pierre, avec de petits cafés nichés dans les rochers.",
            "Des guides locaux attendent au village et proposent de vous accompagner. Pour la première cascade, ce n'est pas indispensable ; pour aller plus haut, un guide est utile, car le sentier n'est pas toujours évident et certains passages sont raides."
          ]
        },
        {
          "heading": "Randonnée dans la vallée de l'Ourika : est-ce difficile ?",
          "paragraphs": [
            "La marche jusqu'à la première cascade est courte et accessible à la plupart des gens bien chaussés. Au-delà, la randonnée de Setti Fatma devient une vraie escalade : on passe par-dessus de gros rochers, on traverse le torrent sur des pierres et on s'aide parfois des mains. Les rochers mouillés glissent : avancez doucement et renoncez à la partie haute si vous n'êtes pas à l'aise.",
            "Si vous ne souhaitez pas marcher, l'excursion dans la vallée de l'Ourika vaut quand même le détour. Profitez de la route, d'un point de vue, d'une coopérative et d'un déjeuner dans l'un des restaurants au bord de la rivière, où tables et coussins sont parfois installés tout près de l'eau."
          ]
        },
        {
          "heading": "Cascade de l'Ourika ou Ouzoud ?",
          "paragraphs": [
            "C'est la grande question des voyageurs. Les cascades de l'Ourika sont plus proches de Marrakech et s'inscrivent dans une journée de vallée : villages, cafés au bord de l'eau et balade dans les rochers. Les cascades d'Ouzoud forment une seule chute, bien plus haute et spectaculaire, dans le Moyen Atlas, plus loin de la ville.",
            "Choisissez l'Ourika pour une journée détendue et variée dans l'Atlas, et Ouzoud si voir une grande cascade est votre priorité."
          ]
        },
        {
          "heading": "Quand partir, météo et conseils pratiques",
          "paragraphs": [
            "Le printemps est la plus belle saison : champs verts, vergers en fleurs et cascades bien remplies. En été, la vallée offre de la fraîcheur loin de la chaleur de la ville et attire beaucoup de familles de Marrakech. L'automne est doux, l'hiver froid, avec de la neige sur les sommets alentour.",
            "Emportez une petite laine, car la montagne est plus fraîche que Marrakech, et des chaussures qui accrochent. Les rivières de montagne peuvent monter très vite après un orage : éloignez-vous du lit de l'oued quand le ciel se couvre. Portez une tenue correcte dans les villages et demandez avant de photographier les habitants.",
            "La route de la vallée part de Marrakech ; le plus simple est d'y aller en taxi privé depuis votre hôtel ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "La randonnée des cascades de l'Ourika est-elle difficile ?",
          "a": "La première cascade est facile d'accès avec de bonnes chaussures. Monter plus haut demande d'escalader des rochers sur un terrain raide et parfois glissant : prenez votre temps ou partez avec un guide local."
        },
        {
          "q": "Peut-on visiter la vallée de l'Ourika sans randonnée ?",
          "a": "Oui. Beaucoup de visiteurs profitent simplement de la route, des villages, d'une coopérative et d'un déjeuner au bord de la rivière, en marchant à peine autour de Setti Fatma."
        },
        {
          "q": "Cascade de l'Ourika ou Ouzoud : laquelle choisir ?",
          "a": "L'Ourika est plus proche de Marrakech et propose une vallée de montagne avec plusieurs petites cascades. Ouzoud est une seule grande chute, plus éloignée. Choisissez selon votre temps et vos envies."
        },
        {
          "q": "Quelle météo dans la vallée de l'Ourika ?",
          "a": "Il y fait toujours plus frais qu'à Marrakech. Le printemps et l'automne sont agréables, l'été chaud mais plus doux qu'en ville, l'hiver froid avec de la neige sur les sommets. Évitez les berges en cas d'orage."
        }
      ]
    }
  },
  "imlil-toubkal": {
    "en": {
      "name": "Imlil and Mount Toubkal",
      "title": "Imlil and Toubkal from Marrakech: Village and Hiking Guide | AtlasTaxiTransfers",
      "description": "Imlil and Toubkal from Marrakech: a High Atlas village, easy walks to Aroumd and the climb of North Africa's highest peak, with tips. Book a taxi on WhatsApp.",
      "h1": "Imlil and Mount Toubkal, the hiking heart of the High Atlas",
      "intro": "Imlil is the mountain village where most walks to Mount Toubkal, the highest peak in North Africa, begin. Set among walnut trees, orchards and terraced fields under high summits, it is just as rewarding for a gentle day walk from Marrakech as for a full Toubkal hike.",
      "sections": [
        {
          "heading": "Imlil village and its valley",
          "paragraphs": [
            "Imlil sits at the head of a High Atlas valley, at the end of the road that climbs from Asni. The village is a mix of stone houses, small shops selling hiking gear and souvenirs, guesthouses and cafés where mules are loaded for the trails. Around it, the Imlil valley is a patchwork of walnut groves, apple orchards and irrigated terraces.",
            "The area was shaken by the 2023 earthquake, and you may still see rebuilding work in some villages. Staying in a local guesthouse, hiring a local guide or having lunch in the village is a simple way to support the valley."
          ]
        },
        {
          "heading": "Easy walks around Imlil",
          "paragraphs": [
            "You do not need to be a mountaineer to enjoy Imlil. The classic short walk crosses the valley to Aroumd, a village perched on a rocky spur with wide views of the peaks, and comes back through the fields. Other paths lead to small hamlets, viewpoints and a modest waterfall, with mint tea in a guesthouse along the way.",
            "These walks follow mule tracks that are fairly clear in good weather. For anything beyond the nearby villages, a local mountain guide makes the day easier and safer, and gives you a better insight into Amazigh (Berber) mountain life."
          ]
        },
        {
          "heading": "The Toubkal hike from Imlil",
          "paragraphs": [
            "Jebel Toubkal is the highest summit of North Africa and the centrepiece of Toubkal National Park. The standard route starts in Imlil, passes Aroumd and the small shrine of Sidi Chamharouch, then climbs to the mountain refuges below the peak. Most hikers sleep at a refuge and set off for the summit very early the next morning.",
            "The climb is not technical in summer, but it is long and steep, at high altitude, with loose stony ground near the top. In winter the mountain is covered in snow and ice and becomes a serious alpine ascent that needs crampons, an ice axe and experience."
          ]
        },
        {
          "heading": "Toubkal hike difficulty and guides",
          "paragraphs": [
            "Many people ask whether you can climb Toubkal without a guide. Hiring a licensed local mountain guide is strongly recommended, and local rules about guides can change, so check them in Imlil before you set off. A guide knows the weather, the route in fog or snow, and the signs of altitude sickness.",
            "Good fitness, proper boots, warm layers and time to acclimatise make a big difference. Weather can change fast at altitude, so be ready to turn back."
          ]
        },
        {
          "heading": "Best time to visit Imlil and getting there",
          "paragraphs": [
            "Late spring and early autumn are the most comfortable seasons for hiking, with mild days and clear views. Summer is a welcome escape from the heat of Marrakech, though the sun is strong. Winter is beautiful, with snow on the peaks, but cold in the village and demanding on the mountain.",
            "Imlil is reached by a mountain road from Marrakech, and the easiest way to go is by private taxi from your hotel or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can you climb Toubkal without a guide?",
          "a": "A licensed local mountain guide is strongly recommended, and local rules may require one, so check in Imlil before leaving. Short walks around the village can be done on your own in good weather."
        },
        {
          "q": "How difficult is the Toubkal hike?",
          "a": "In summer it is a non-technical but long and steep hike at high altitude. In winter, snow and ice turn it into a real alpine climb that needs proper equipment and experience."
        },
        {
          "q": "Is Imlil worth visiting without climbing Toubkal?",
          "a": "Yes. Easy walks to Aroumd and nearby hamlets, mountain views and lunch in a guesthouse make a great day trip from Marrakech."
        },
        {
          "q": "What is the weather like in Imlil?",
          "a": "Much cooler than Marrakech all year. Summers are pleasant, spring and autumn are mild, and winters are cold, with snow on the peaks and sometimes in the village."
        }
      ]
    },
    "fr": {
      "name": "Imlil et le mont Toubkal",
      "title": "Imlil et le Toubkal depuis Marrakech : village et randonnées | AtlasTaxiTransfers",
      "description": "Imlil et le Toubkal depuis Marrakech : village du Haut Atlas, balades faciles vers Aroumd et ascension du plus haut sommet d'Afrique du Nord. Taxi sur WhatsApp.",
      "h1": "Imlil et le mont Toubkal, le cœur de la randonnée dans le Haut Atlas",
      "intro": "Imlil est le village de montagne d'où partent la plupart des randonnées vers le Toubkal, plus haut sommet d'Afrique du Nord. Niché entre noyers, vergers et cultures en terrasses sous de hauts sommets, il se prête aussi bien à une balade tranquille à la journée depuis Marrakech qu'à une vraie ascension.",
      "sections": [
        {
          "heading": "Imlil, un village de montagne au Maroc",
          "paragraphs": [
            "Imlil se trouve au fond d'une vallée du Haut Atlas, au bout de la route qui monte depuis Asni. Le village mêle maisons de pierre, petites boutiques de matériel de randonnée et de souvenirs, gîtes et cafés où l'on charge les mules avant les sentiers. Tout autour, la vallée est un patchwork de noyeraies, de vergers de pommiers et de terrasses irriguées.",
            "La région a été touchée par le séisme de 2023 et certains villages sont encore en reconstruction. Dormir dans un gîte local, prendre un guide du village ou y déjeuner est une façon simple de soutenir la vallée."
          ]
        },
        {
          "heading": "Randonnée facile à Imlil",
          "paragraphs": [
            "Pas besoin d'être alpiniste pour profiter d'Imlil. La balade classique traverse la vallée jusqu'à Aroumd, village perché sur un éperon rocheux avec une large vue sur les sommets, puis revient par les champs. D'autres sentiers mènent à des hameaux, des points de vue et une petite cascade, avec un thé à la menthe dans un gîte en chemin.",
            "Ces balades suivent des chemins muletiers assez clairs par beau temps. Au-delà des villages voisins, un guide de montagne local rend la journée plus simple et plus sûre, et vous fait mieux comprendre la vie des montagnards amazighs (berbères)."
          ]
        },
        {
          "heading": "L'ascension du Toubkal depuis Imlil",
          "paragraphs": [
            "Le jbel Toubkal est le plus haut sommet d'Afrique du Nord et le joyau du parc national du Toubkal. L'itinéraire classique part d'Imlil, passe par Aroumd et le petit sanctuaire de Sidi Chamharouch, puis monte jusqu'aux refuges situés sous le sommet. La plupart des randonneurs y dorment avant de partir vers le sommet très tôt le lendemain.",
            "En été, l'ascension n'est pas technique, mais elle est longue et raide, en haute altitude, avec des pierriers instables près du sommet. En hiver, neige et glace en font une vraie course alpine qui exige crampons, piolet et expérience."
          ]
        },
        {
          "heading": "Difficulté de l'ascension du Toubkal et guides",
          "paragraphs": [
            "On nous demande souvent si l'ascension du Toubkal se fait sans guide. Un guide de montagne local agréé est vivement recommandé, et les règles locales sur l'encadrement peuvent évoluer : renseignez-vous à Imlil avant de partir. Un guide connaît la météo, l'itinéraire dans le brouillard ou la neige et les signes du mal des montagnes.",
            "Une bonne condition physique, de vraies chaussures de marche, des vêtements chauds et un temps d'acclimatation font toute la différence. Le temps change vite en altitude : soyez prêt à faire demi-tour."
          ]
        },
        {
          "heading": "Quand partir et comment aller à Imlil depuis Marrakech",
          "paragraphs": [
            "La fin du printemps et le début de l'automne sont les saisons les plus agréables pour marcher, avec des journées douces et une vue dégagée. L'été offre une pause loin de la chaleur de Marrakech, malgré un soleil fort. L'hiver est superbe sous la neige, mais froid au village et exigeant en montagne.",
            "Imlil se rejoint par une route de montagne depuis Marrakech ; le plus simple est d'y aller en taxi privé depuis votre hôtel ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Peut-on faire l'ascension du Toubkal sans guide ?",
          "a": "Un guide de montagne local agréé est vivement recommandé, et la réglementation locale peut l'imposer : renseignez-vous à Imlil avant de partir. Les petites balades autour du village se font seul par beau temps."
        },
        {
          "q": "L'ascension du Toubkal est-elle difficile ?",
          "a": "En été, c'est une randonnée non technique mais longue et raide, en haute altitude. En hiver, la neige et la glace en font une vraie course alpine qui demande matériel et expérience."
        },
        {
          "q": "Imlil vaut-il le détour sans monter au Toubkal ?",
          "a": "Oui. Les balades faciles vers Aroumd et les hameaux voisins, les vues sur les sommets et un déjeuner dans un gîte font une très belle excursion depuis Marrakech."
        },
        {
          "q": "Quelle météo à Imlil ?",
          "a": "Bien plus fraîche qu'à Marrakech toute l'année. L'été est agréable, le printemps et l'automne doux, l'hiver froid, avec de la neige sur les sommets et parfois au village."
        }
      ]
    }
  },
  "ben-youssef-madrasa": {
    "en": {
      "name": "Ben Youssef Madrasa",
      "title": "Ben Youssef Madrasa Marrakech: History and Visiting Tips | AtlasTaxiTransfers",
      "description": "Ben Youssef Madrasa in Marrakech: the history of this Koranic school, its cedar and zellige courtyard and tips for your visit. Book a private taxi on WhatsApp.",
      "h1": "Ben Youssef Madrasa, the most beautiful courtyard in the Marrakech medina",
      "intro": "The Ben Youssef Madrasa is a former Koranic school in the heart of the Marrakech medina, famous for its courtyard of carved cedar, stucco and zellige around a marble pool. Often described as the largest madrasa in Morocco, it is one of the finest examples of Moroccan decorative art you can visit, and a favourite spot for photographers.",
      "sections": [
        {
          "heading": "Ben Youssef Madrasa history",
          "paragraphs": [
            "A madrasa is a college where students learned the Koran, Islamic law and the sciences of their time. The school takes its name from the neighbouring Ben Youssef Mosque. It dates back to the Marinid period, and was rebuilt and enlarged in the 16th century under the Saadian dynasty, which gave it most of the decoration you see today.",
            "For centuries students from Marrakech and the surrounding regions lived and studied here. The madrasa stopped working as a school in the 20th century, was restored and now welcomes visitors as a monument, after a more recent restoration that brought back the freshness of its carvings."
          ]
        },
        {
          "heading": "What to see inside the madrasa",
          "paragraphs": [
            "A dark, narrow corridor opens onto the great courtyard, a sudden burst of light. In the middle lies a long rectangular pool that reflects the walls. Around it, every surface is decorated: geometric zellige tilework at the bottom, finely chiselled white stucco in the middle, and carved cedar wood under the eaves, with Arabic calligraphy running through the patterns.",
            "At the far end, the prayer hall has a richly carved mihrab and a ceiling of delicate stucco. Upstairs, small student rooms are arranged around little inner courtyards, with wooden balconies and windows looking down on the main patio. Seeing how simple the cells are, next to the splendour of the courtyard, is part of the charm."
          ]
        },
        {
          "heading": "Tickets, opening hours and dress code",
          "paragraphs": [
            "Ticket prices and opening hours change from time to time, so check them on site or on the official channels before you go. Arrive early or late in the day if you want calmer photos, as the courtyard fills up quickly with groups.",
            "The madrasa is no longer a place of worship, and visitors of all faiths can enter. There is no strict dress code, but modest clothing that covers shoulders and knees is respectful in the medina. The visit is fairly short, so it combines easily with other sights nearby."
          ]
        },
        {
          "heading": "Ben Youssef Madrasa or Bahia Palace?",
          "paragraphs": [
            "Both are among the most beautiful monuments in Marrakech, but they are quite different. The Ben Youssef Madrasa is a single, harmonious courtyard of religious architecture, perfect for one striking image. The Bahia Palace is a large 19th-century residence with many rooms, painted ceilings and gardens. If you love decoration, see both on the same trip."
          ]
        },
        {
          "heading": "Nearby: museums and souks of the northern medina",
          "paragraphs": [
            "The madrasa sits in a historic part of the medina. Right next door are the Marrakech Museum, in a former palace with a vast covered courtyard, and the Almoravid Koubba, a small domed pavilion that is one of the oldest buildings in the city. Le Jardin Secret, a restored riad garden, is a short walk away, and the souks start all around.",
            "Cars cannot reach the heart of the medina, so the easiest way is to come by private taxi from your hotel or the airport to the nearest medina gate, then continue on foot."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is the Ben Youssef Madrasa worth visiting?",
          "a": "Yes. Its courtyard is one of the most beautiful examples of Moroccan craftsmanship, and the visit is easy to fit into a walk through the souks."
        },
        {
          "q": "How much are Ben Youssef Madrasa tickets?",
          "a": "Prices and opening hours change, so check them on site or with the official channels before your visit. Tickets are bought at the entrance."
        },
        {
          "q": "Is there a dress code at the Ben Youssef Madrasa?",
          "a": "There is no strict dress code, as it is no longer a place of worship, but modest clothing covering shoulders and knees is appreciated in the medina."
        },
        {
          "q": "Can non-Muslims visit the Ben Youssef Madrasa?",
          "a": "Yes. Unlike most active mosques in Morocco, the madrasa is a historic monument open to all visitors."
        }
      ]
    },
    "fr": {
      "name": "Médersa Ben Youssef",
      "title": "Médersa Ben Youssef à Marrakech : histoire et conseils | AtlasTaxiTransfers",
      "description": "Médersa Ben Youssef à Marrakech : l'histoire de l'ancienne école coranique, sa cour de cèdre, stuc et zelliges, et nos conseils. Taxi privé à réserver sur WhatsApp.",
      "h1": "La médersa Ben Youssef, la plus belle cour de la médina de Marrakech",
      "intro": "La médersa Ben Youssef est une ancienne école coranique au cœur de la médina de Marrakech, célèbre pour sa cour de cèdre sculpté, de stuc et de zelliges autour d'un bassin de marbre. Souvent présentée comme la plus grande médersa du Maroc, c'est l'un des plus beaux exemples d'art décoratif marocain ouverts à la visite, et un lieu adoré des photographes.",
      "sections": [
        {
          "heading": "L'histoire de la médersa Ben Youssef",
          "paragraphs": [
            "Une médersa est un collège où les étudiants apprenaient le Coran, le droit musulman et les sciences de leur temps. Celle-ci tient son nom de la mosquée Ben Youssef voisine. Elle remonte à l'époque mérinide et a été reconstruite et agrandie au XVIe siècle sous la dynastie saadienne, à qui l'on doit l'essentiel du décor actuel.",
            "Pendant des siècles, des étudiants venus de Marrakech et des régions voisines y ont vécu et étudié. La médersa a cessé de fonctionner comme école au XXe siècle, puis a été restaurée et ouverte au public ; une restauration plus récente a redonné tout leur éclat aux sculptures."
          ]
        },
        {
          "heading": "Que voir dans la médersa",
          "paragraphs": [
            "Un couloir étroit et sombre débouche sur la grande cour, véritable éclat de lumière. Au centre, un long bassin rectangulaire reflète les façades. Autour, chaque surface est décorée : zelliges géométriques en bas, stuc blanc finement ciselé au milieu, cèdre sculpté sous les auvents, avec des calligraphies arabes qui courent dans les motifs.",
            "Au fond, la salle de prière abrite un mihrab richement sculpté sous un plafond de stuc délicat. À l'étage, les petites chambres des étudiants s'organisent autour de courettes, avec balcons de bois et fenêtres donnant sur le patio. Le contraste entre la simplicité des cellules et la splendeur de la cour fait tout le charme du lieu."
          ]
        },
        {
          "heading": "Prix, horaires et tenue pour la visite",
          "paragraphs": [
            "Les tarifs et les horaires de la médersa Ben Youssef changent de temps en temps : vérifiez-les sur place ou auprès des canaux officiels avant d'y aller. Venez tôt ou en fin de journée pour des photos plus calmes, car la cour se remplit vite de groupes.",
            "La médersa n'est plus un lieu de culte et les visiteurs de toutes confessions peuvent y entrer. Pas de tenue imposée, mais des vêtements couvrant épaules et genoux sont appréciés dans la médina. Côté temps de visite, comptez une visite plutôt courte, facile à combiner avec les sites voisins."
          ]
        },
        {
          "heading": "Médersa Ben Youssef ou palais de la Bahia ?",
          "paragraphs": [
            "Les deux comptent parmi les plus beaux monuments de Marrakech, mais ils sont très différents. La médersa offre une seule cour harmonieuse, d'architecture religieuse, parfaite pour une image marquante. Le palais de la Bahia est une grande demeure du XIXe siècle aux nombreuses salles, plafonds peints et jardins. Si vous aimez le décor marocain, visitez les deux."
          ]
        },
        {
          "heading": "Autour de la médersa : musées et souks",
          "paragraphs": [
            "La médersa se trouve dans un quartier historique de la médina. Juste à côté se trouvent le musée de Marrakech, installé dans un ancien palais à la grande cour couverte, et la Koubba almoravide, petit pavillon à coupole parmi les plus anciens édifices de la ville. Le Jardin Secret, jardin de riad restauré, est tout proche, et les souks commencent tout autour.",
            "Les voitures n'entrent pas au cœur de la médina : le plus simple est de venir en taxi privé depuis votre hôtel ou l'aéroport jusqu'à la porte la plus proche, puis de continuer à pied."
          ]
        }
      ],
      "faq": [
        {
          "q": "La médersa Ben Youssef vaut-elle la visite ?",
          "a": "Oui. Sa cour est l'un des plus beaux exemples du savoir-faire marocain, et la visite s'intègre facilement à une balade dans les souks."
        },
        {
          "q": "Quel est le prix d'entrée de la médersa Ben Youssef ?",
          "a": "Les tarifs et les horaires évoluent : vérifiez-les sur place ou auprès des canaux officiels avant votre visite. Les billets s'achètent à l'entrée."
        },
        {
          "q": "Quelle tenue pour visiter la médersa Ben Youssef ?",
          "a": "Aucune tenue n'est imposée, car ce n'est plus un lieu de culte, mais des vêtements couvrant épaules et genoux sont appréciés dans la médina."
        },
        {
          "q": "Les non-musulmans peuvent-ils visiter la médersa ?",
          "a": "Oui. Contrairement à la plupart des mosquées en activité au Maroc, la médersa est un monument historique ouvert à tous."
        }
      ]
    }
  },
  "saadian-tombs": {
    "en": {
      "name": "Saadian Tombs",
      "title": "Saadian Tombs Marrakech: History, Visit and Tips | AtlasTaxiTransfers",
      "description": "Saadian Tombs in Marrakech: the story of the royal Saadian burial halls, what to see, the best moment to avoid queues and tips. Book a private taxi on WhatsApp.",
      "h1": "The Saadian Tombs of Marrakech, a royal necropolis hidden for centuries",
      "intro": "The Saadian Tombs in Marrakech are the richly decorated burial halls of the Saadian dynasty, tucked behind a high wall next to the Kasbah Mosque. Hidden from view for a long time and rediscovered only in the 20th century, they hold some of the finest marble, carved cedar and stucco work in the city.",
      "sections": [
        {
          "heading": "Saadian Tombs history",
          "paragraphs": [
            "The Saadians ruled Morocco in the 16th and early 17th centuries and made Marrakech their capital. Their most famous sultan, Ahmad al-Mansur, enlarged the royal necropolis beside the Kasbah Mosque and built the splendid mausoleum where he himself was buried, alongside members of his family.",
            "When the next dynasty, the Alaouites, came to power, the tombs were not destroyed but shut off behind walls. Over time they were almost forgotten, until they were rediscovered in the early 20th century, during the French protectorate, then restored and opened to visitors."
          ]
        },
        {
          "heading": "What to see at the Saadian Tombs",
          "paragraphs": [
            "A narrow passage leads into a quiet garden planted with flowers and trees, scattered with small tombs covered in zellige. Around it stand the two main mausoleums. The most famous room is the Hall of the Twelve Columns, where Ahmad al-Mansur rests: slender columns of white marble, a carved cedar ceiling with stalactite-like muqarnas, gilded details and walls of stucco lace.",
            "The other mausoleum is simpler but still beautiful, with more family tombs. Visitors usually look into the main chambers from the doorways rather than walking inside, which helps protect them. Take a moment to look up: the ceilings are the true masterpiece."
          ]
        },
        {
          "heading": "Tickets, opening hours and queues",
          "paragraphs": [
            "The Saadian Tombs are small and very popular, so there is often a queue in front of the Hall of the Twelve Columns. Come early in the day or later in the afternoon for a calmer visit and better photos.",
            "Ticket prices and opening hours can change, so check them on site or with the official channels before you go. The visit itself is fairly short, which makes it easy to combine with other monuments of the Kasbah district."
          ]
        },
        {
          "heading": "Dress code and respectful visit",
          "paragraphs": [
            "This is a burial place, so keep your voice low and dress modestly, with shoulders and knees covered. There is no formal dress code, but respectful clothing is always appreciated in the medina. Photos are generally allowed, without flash, but be patient with other visitors at the doorways."
          ]
        },
        {
          "heading": "Are the Saadian Tombs worth visiting? Nearby sights",
          "paragraphs": [
            "Yes, if you enjoy Moroccan decoration and history: few places in Marrakech show such refined craftsmanship in such a small space. The tombs are best enjoyed as part of a walk through the Kasbah district. The ruins of El Badi Palace, also built by Ahmad al-Mansur, are a short walk away, as are the old Jewish quarter, the Mellah, and the Bahia Palace.",
            "The easiest way to start the visit is by private taxi from your hotel or the airport to the Kasbah area, then on foot through the lanes."
          ]
        }
      ],
      "faq": [
        {
          "q": "Are the Saadian Tombs worth visiting?",
          "a": "Yes. The Hall of the Twelve Columns is one of the most beautiful rooms in Marrakech. The visit is short and combines well with El Badi Palace nearby."
        },
        {
          "q": "What are the opening hours and ticket prices of the Saadian Tombs?",
          "a": "They change from time to time, so check them on site or with the official channels before your visit."
        },
        {
          "q": "When is the best time to visit the Saadian Tombs?",
          "a": "Early in the day or in the late afternoon, when queues in front of the main chamber are usually shorter."
        },
        {
          "q": "Who is buried in the Saadian Tombs?",
          "a": "Sultans and members of the Saadian dynasty, including Ahmad al-Mansur, as well as people of their court buried in the garden."
        }
      ]
    },
    "fr": {
      "name": "Tombeaux saadiens",
      "title": "Tombeaux saadiens Marrakech : histoire, visite et conseils | AtlasTaxiTransfers",
      "description": "Tombeaux saadiens à Marrakech : l'histoire de la nécropole royale, que voir, le bon moment pour éviter la file et nos conseils. Réservez un taxi privé sur WhatsApp.",
      "h1": "Les tombeaux saadiens de Marrakech, une nécropole royale longtemps cachée",
      "intro": "Les tombeaux saadiens de Marrakech sont les salles funéraires richement décorées de la dynastie saadienne, cachées derrière un haut mur près de la mosquée de la Kasbah. Longtemps oubliés et redécouverts seulement au XXe siècle, ils abritent certains des plus beaux marbres, cèdres sculptés et stucs de la ville.",
      "sections": [
        {
          "heading": "L'histoire des tombeaux saadiens",
          "paragraphs": [
            "Les Saadiens ont régné sur le Maroc au XVIe et au début du XVIIe siècle, avec Marrakech pour capitale. Leur sultan le plus célèbre, Ahmed al-Mansour, a agrandi la nécropole royale voisine de la mosquée de la Kasbah et fait construire le somptueux mausolée où il repose, entouré de membres de sa famille.",
            "Lorsque la dynastie suivante, les Alaouites, prend le pouvoir, les tombeaux ne sont pas détruits mais isolés derrière des murs. Peu à peu oubliés, ils sont redécouverts au début du XXe siècle, sous le protectorat français, puis restaurés et ouverts au public."
          ]
        },
        {
          "heading": "Que voir aux tombeaux saadiens",
          "paragraphs": [
            "Un étroit passage mène à un jardin paisible, planté de fleurs et d'arbres et parsemé de petites tombes couvertes de zelliges. Autour se dressent les deux mausolées principaux. La pièce la plus célèbre est la salle des Douze Colonnes, où repose Ahmed al-Mansour : fines colonnes de marbre blanc, plafond de cèdre sculpté en muqarnas comme des stalactites, détails dorés et murs de stuc ciselé comme de la dentelle.",
            "L'autre mausolée, plus sobre, reste très beau et abrite d'autres tombes familiales. On observe en général les salles depuis le seuil plutôt qu'en y entrant, ce qui les protège. Levez les yeux : les plafonds sont le vrai chef-d'œuvre."
          ]
        },
        {
          "heading": "Prix, horaires et temps de visite",
          "paragraphs": [
            "Petits et très fréquentés, les tombeaux saadiens ont souvent une file d'attente devant la salle des Douze Colonnes. Venez en début de journée ou en fin d'après-midi pour une visite plus calme et de meilleures photos.",
            "Les tarifs et les horaires peuvent changer : vérifiez-les sur place ou auprès des canaux officiels avant d'y aller. La visite en elle-même est assez courte, ce qui permet de l'associer facilement aux autres monuments du quartier de la Kasbah."
          ]
        },
        {
          "heading": "Tenue et visite respectueuse",
          "paragraphs": [
            "C'est un lieu de sépulture : parlez à voix basse et portez une tenue correcte, épaules et genoux couverts. Il n'y a pas de règle stricte, mais une tenue respectueuse est toujours appréciée dans la médina. Les photos sont en général permises, sans flash ; soyez patient avec les autres visiteurs devant les portes."
          ]
        },
        {
          "heading": "Les tombeaux saadiens valent-ils la visite ? À voir autour",
          "paragraphs": [
            "Oui, si vous aimez le décor et l'histoire du Maroc : peu de lieux à Marrakech montrent un tel raffinement dans un si petit espace. Le mieux est de les inclure dans une balade dans le quartier de la Kasbah. Les ruines du palais El Badi, lui aussi construit par Ahmed al-Mansour, sont toutes proches, tout comme l'ancien quartier juif, le Mellah, et le palais de la Bahia.",
            "Pour commencer la visite, le plus simple est de venir en taxi privé depuis votre hôtel ou l'aéroport jusqu'au quartier de la Kasbah, puis de continuer à pied dans les ruelles."
          ]
        }
      ],
      "faq": [
        {
          "q": "Les tombeaux saadiens valent-ils la visite ?",
          "a": "Oui. La salle des Douze Colonnes est l'une des plus belles pièces de Marrakech. La visite est courte et se combine bien avec le palais El Badi voisin."
        },
        {
          "q": "Quels sont les horaires et le prix des tombeaux saadiens ?",
          "a": "Ils changent de temps à autre : vérifiez-les sur place ou auprès des canaux officiels avant votre visite."
        },
        {
          "q": "Quel est le meilleur moment pour visiter les tombeaux saadiens ?",
          "a": "Tôt dans la journée ou en fin d'après-midi, quand la file devant la salle principale est en général plus courte."
        },
        {
          "q": "Qui repose dans les tombeaux saadiens ?",
          "a": "Des sultans et des membres de la dynastie saadienne, dont Ahmed al-Mansour, ainsi que des proches de la cour inhumés dans le jardin."
        }
      ]
    }
  },
  "el-badi-palace": {
    "en": {
      "name": "El Badi Palace",
      "title": "El Badi Palace Marrakech: History, Ruins and Visiting Tips | AtlasTaxiTransfers",
      "description": "El Badi Palace in Marrakech: the story of the Saadian 'incomparable' palace, its sunken gardens, storks and terrace views, with tips. Book a taxi on WhatsApp.",
      "h1": "El Badi Palace, the magnificent Saadian ruins of Marrakech",
      "intro": "El Badi Palace is the vast ruin of a 16th-century Saadian palace in the Kasbah district of Marrakech, with sunken orange gardens, huge pools, storks nesting on the walls and wide views from the terraces. Little of its luxury survives, but its scale still tells the story of one of Morocco's most powerful sultans.",
      "sections": [
        {
          "heading": "El Badi Palace history",
          "paragraphs": [
            "The palace was built by the Saadian sultan Ahmad al-Mansur after his victory at the Battle of the Three Kings, in the late 16th century. Its name is usually translated as 'the incomparable', and it was meant to dazzle: marble, onyx, gilded ceilings and precious materials decorated the reception halls around the central courtyard.",
            "After the fall of the Saadians, the Alaouite sultan Moulay Ismail had the palace stripped of its finest materials, which were taken to his new capital, Meknes. What remains today are the massive earthen walls, the courtyards and the foundations, a striking picture of past grandeur."
          ]
        },
        {
          "heading": "What to see at El Badi Palace",
          "paragraphs": [
            "The heart of the site is an immense courtyard with a long central pool and sunken gardens planted with orange trees, laid out lower than the walkways. Around it, the ruined pavilions and thick walls give an idea of the size of the original palace.",
            "Look up at the top of the walls: storks build their large nests there and are one of the symbols of the place. Climb to the terraces for a view over the ruins, the rooftops of the medina and, on clear days, the High Atlas. Inside, a pavilion displays the carved wooden minbar of the Koutoubia Mosque, a masterpiece of medieval woodwork, and you can also explore underground passages beneath the palace."
          ]
        },
        {
          "heading": "Tickets, opening hours and restoration work",
          "paragraphs": [
            "Ticket prices and opening hours change from time to time, and parts of the palace are sometimes closed for restoration, so check on site or with the official channels before your visit. The palace also hosts occasional cultural events, when access can be different.",
            "The site is largely open to the sky, with little shade. Bring water, a hat and sunscreen in the warm season, and come early or in the late afternoon for softer light on the walls."
          ]
        },
        {
          "heading": "El Badi Palace vs Bahia Palace",
          "paragraphs": [
            "The names sound alike but the experiences are very different. El Badi is a grand ruin from the 16th century, impressive for its scale, atmosphere and views. The Bahia Palace is a 19th-century residence that is still intact, with painted ceilings, tiled courtyards and gardens. Many visitors see both, along with the Saadian Tombs, in a single walk through the Kasbah and Mellah districts."
          ]
        },
        {
          "heading": "Is El Badi Palace worth visiting?",
          "paragraphs": [
            "Yes, especially if you like history, photography and quiet spaces away from the busy souks. It is less decorated than other monuments, but its size, the storks and the terrace views make it memorable.",
            "The palace is near the Place des Ferblantiers. The easiest way is to come by private taxi from your hotel or the airport to the Kasbah area, then walk the last lanes."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is El Badi Palace worth visiting?",
          "a": "Yes, for its huge courtyard, sunken gardens, storks and terrace views. Go with the idea of visiting a grand ruin rather than a decorated palace."
        },
        {
          "q": "What are El Badi Palace opening hours and ticket prices?",
          "a": "They change from time to time, and some areas can be closed for restoration. Check on site or with the official channels before you go."
        },
        {
          "q": "El Badi Palace or Bahia Palace: which one to visit?",
          "a": "El Badi is a vast 16th-century ruin with views; Bahia is an intact 19th-century palace with rich decoration. They are close, so you can easily see both."
        },
        {
          "q": "Why are there storks at El Badi Palace?",
          "a": "Storks like to nest on high, quiet walls, and the tall ruined ramparts of the palace are ideal for them. Their nests are one of the highlights of the visit."
        }
      ]
    },
    "fr": {
      "name": "Palais El Badi",
      "title": "Palais El Badi à Marrakech : histoire, ruines et visite | AtlasTaxiTransfers",
      "description": "Palais El Badi à Marrakech : l'histoire du palais saadien « incomparable », ses jardins en contrebas, ses cigognes et ses terrasses. Taxi privé à réserver sur WhatsApp.",
      "h1": "Le palais El Badi, les ruines grandioses des Saadiens à Marrakech",
      "intro": "Le palais El Badi est l'immense ruine d'un palais saadien du XVIe siècle, dans le quartier de la Kasbah à Marrakech, avec ses jardins d'orangers en contrebas, ses grands bassins, ses cigognes perchées sur les murs et ses terrasses panoramiques. Il ne reste presque rien de son luxe, mais son échelle raconte encore la puissance d'un grand sultan.",
      "sections": [
        {
          "heading": "L'histoire du palais El Badi",
          "paragraphs": [
            "Le palais a été bâti par le sultan saadien Ahmed al-Mansour après sa victoire à la bataille des Trois Rois, à la fin du XVIe siècle. Son nom se traduit souvent par « l'incomparable », et il devait éblouir : marbre, onyx, plafonds dorés et matériaux précieux ornaient les salles de réception autour de la cour centrale.",
            "Après la chute des Saadiens, le sultan alaouite Moulay Ismaïl fit dépouiller le palais de ses plus beaux matériaux, emportés vers sa nouvelle capitale, Meknès. Restent aujourd'hui de puissants murs de pisé, des cours et des fondations : une image saisissante de la grandeur passée."
          ]
        },
        {
          "heading": "Que voir au palais El Badi",
          "paragraphs": [
            "Le cœur du site est une immense cour avec un long bassin central et des jardins d'orangers aménagés en contrebas des allées. Autour, les pavillons en ruine et les murs épais donnent la mesure du palais d'origine.",
            "Levez les yeux vers le haut des murs : les cigognes y construisent leurs grands nids et sont devenues l'un des symboles du lieu. Montez sur les terrasses pour la vue sur les ruines, les toits de la médina et, par temps clair, le Haut Atlas. Un pavillon abrite le minbar de bois sculpté de la mosquée Koutoubia, chef-d'œuvre de la menuiserie médiévale, et l'on peut aussi parcourir des galeries souterraines sous le palais."
          ]
        },
        {
          "heading": "Prix, horaires, billets et travaux",
          "paragraphs": [
            "Les tarifs et les horaires changent de temps en temps, et certaines parties du palais sont parfois fermées pour restauration : renseignez-vous sur place ou auprès des canaux officiels avant votre visite. Le palais accueille aussi ponctuellement des événements culturels, avec un accès parfois différent.",
            "Le site est en grande partie à ciel ouvert et offre peu d'ombre. Prévoyez de l'eau, un chapeau et de la crème solaire aux beaux jours, et venez tôt ou en fin d'après-midi pour une lumière plus douce sur les murs."
          ]
        },
        {
          "heading": "Palais El Badi ou palais de la Bahia ?",
          "paragraphs": [
            "Les noms se ressemblent, mais les visites sont très différentes. El Badi est une ruine grandiose du XVIe siècle, marquante par ses dimensions, son atmosphère et ses vues. La Bahia est une demeure du XIXe siècle restée intacte, avec plafonds peints, cours carrelées et jardins. Beaucoup de visiteurs voient les deux, avec les tombeaux saadiens, au cours d'une même balade dans la Kasbah et le Mellah."
          ]
        },
        {
          "heading": "Le palais El Badi vaut-il la visite ?",
          "paragraphs": [
            "Oui, surtout si vous aimez l'histoire, la photo et les lieux calmes loin de l'agitation des souks. Il est moins décoré que d'autres monuments, mais ses dimensions, ses cigognes et ses terrasses le rendent inoubliable.",
            "Le palais se trouve près de la place des Ferblantiers. Le plus simple est de venir en taxi privé depuis votre hôtel ou l'aéroport jusqu'au quartier de la Kasbah, puis de finir à pied."
          ]
        }
      ],
      "faq": [
        {
          "q": "Le palais El Badi vaut-il la visite ?",
          "a": "Oui, pour sa cour immense, ses jardins en contrebas, ses cigognes et ses terrasses. Venez visiter une ruine grandiose plutôt qu'un palais décoré."
        },
        {
          "q": "Quels sont les horaires et le prix du palais El Badi ?",
          "a": "Ils changent de temps en temps et certaines zones peuvent être fermées pour travaux. Vérifiez sur place ou auprès des canaux officiels avant d'y aller."
        },
        {
          "q": "Palais El Badi ou palais de la Bahia : lequel visiter ?",
          "a": "El Badi est une vaste ruine du XVIe siècle avec de belles vues ; la Bahia, un palais du XIXe siècle intact et richement décoré. Ils sont proches : vous pouvez voir les deux."
        },
        {
          "q": "Pourquoi y a-t-il des cigognes au palais El Badi ?",
          "a": "Les cigognes aiment nicher sur des murs hauts et tranquilles, et les remparts en ruine du palais leur conviennent parfaitement. Leurs nids sont l'un des moments forts de la visite."
        }
      ]
    }
  },
  "lalla-takerkoust": {
    "en": {
      "name": "Lalla Takerkoust lake",
      "title": "Lalla Takerkoust Lake near Marrakech: Activities and Tips | AtlasTaxiTransfers",
      "description": "Lalla Takerkoust lake near Marrakech: lunch by the water, kayak, jet ski and quad rides with High Atlas views, plus safety tips. Book a private taxi on WhatsApp.",
      "h1": "Lalla Takerkoust, the lake at the foot of the Atlas near Marrakech",
      "intro": "Lalla Takerkoust is a large reservoir lake at the foot of the High Atlas, the nearest big stretch of water to Marrakech. People come for a quiet lunch by the water, a kayak or jet ski session, a quad ride in the surrounding hills, or simply to watch the light change over the mountains.",
      "sections": [
        {
          "heading": "A lake born from a dam",
          "paragraphs": [
            "The lake was created by a dam built across a river that comes down from the Atlas, to store water for irrigation and the region. The Lalla Takerkoust dam is still visible at one end, and the village of the same name lies close by.",
            "The setting is the real attraction: calm blue water surrounded by bare ochre hills, with the High Atlas peaks behind, often snow-capped in winter. The water level changes from year to year depending on rainfall, so the shoreline can look quite different from one visit to the next."
          ]
        },
        {
          "heading": "Things to do at Lalla Takerkoust lake",
          "paragraphs": [
            "Several lakeside venues rent kayaks, paddleboards and pedalos, and jet ski rides are popular with groups of friends. On land, quad and buggy rides head into the stony hills around the lake, and some places offer horse or camel rides along the shore.",
            "If you prefer to do nothing at all, this is also a good place for it: a long lunch on a terrace facing the water, a walk along the shore or a nap in the shade. Sunset is especially beautiful, when the hills turn pink and the mountains fade into blue."
          ]
        },
        {
          "heading": "Lalla Takerkoust restaurants and lakeside stays",
          "paragraphs": [
            "Restaurants and small lodges line parts of the shore, from simple terraces serving tagines and grilled food to more stylish venues with pools, loungers and tents. Some offer day access to their pool with lunch, a pleasant option in hot weather.",
            "A night by the lake is a quiet alternative to the city, with starry skies and cool evenings. Ask your accommodation about the activities they organise, as offers vary from one venue to another."
          ]
        },
        {
          "heading": "Swimming and safety tips",
          "paragraphs": [
            "Many visitors wonder about swimming in the lake. The water can become deep very quickly, it is cold in places and there are usually no lifeguards, so swimming in the open lake is risky. Follow local signs and advice, and choose a lakeside pool if you want to swim.",
            "Wear a life jacket for water sports, bring sun protection, as there is little natural shade, and a warm layer for the evening. Spring and autumn are the most pleasant seasons; summer is hot but the water area feels fresher than Marrakech."
          ]
        },
        {
          "heading": "Combining the lake with Agafay and getting there",
          "paragraphs": [
            "The lake is often combined with the Agafay stony desert, which lies between Marrakech and the lake, for a day of open landscapes, camel rides and sunset views. It also makes a nice stop on the way into the Atlas foothills.",
            "The easiest way to reach Lalla Takerkoust is by private taxi from your hotel in Marrakech or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can you swim in Lalla Takerkoust lake?",
          "a": "Swimming in the open lake is risky: the water gets deep quickly, can be cold and is usually not supervised. Follow local advice and prefer a lakeside pool."
        },
        {
          "q": "What can you do at Lalla Takerkoust?",
          "a": "Lunch by the water, kayak, paddleboard, jet ski, quad or buggy rides in the hills, horse or camel rides, or simply relax and watch the sunset over the Atlas."
        },
        {
          "q": "Is there a restaurant at Lalla Takerkoust lake?",
          "a": "Yes, several. Lakeside venues range from simple terraces to stylish places with pools and loungers, many with views of the mountains."
        },
        {
          "q": "Can you combine Lalla Takerkoust with the Agafay desert?",
          "a": "Yes. Agafay lies between Marrakech and the lake, so the two fit nicely into the same day."
        }
      ]
    },
    "fr": {
      "name": "Lac Lalla Takerkoust",
      "title": "Lac Lalla Takerkoust près de Marrakech : activités et conseils | AtlasTaxiTransfers",
      "description": "Lac Lalla Takerkoust près de Marrakech : déjeuner au bord de l'eau, kayak, jet-ski, quad et vue sur l'Atlas, avec nos conseils. Réservez un taxi privé sur WhatsApp.",
      "h1": "Le lac Lalla Takerkoust, une étendue d'eau au pied de l'Atlas",
      "intro": "Le lac Lalla Takerkoust est un grand lac de barrage au pied du Haut Atlas, la plus proche grande étendue d'eau de Marrakech. On y vient pour un déjeuner au calme face à l'eau, une sortie en kayak ou en jet-ski, une balade en quad dans les collines, ou simplement pour regarder la lumière changer sur les montagnes.",
      "sections": [
        {
          "heading": "Le barrage de Lalla Takerkoust",
          "paragraphs": [
            "Le lac est né d'un barrage construit sur une rivière descendue de l'Atlas, pour stocker l'eau destinée à l'irrigation et à la région. Le barrage de Lalla Takerkoust est toujours visible à une extrémité, et le village du même nom se trouve tout près.",
            "Le décor fait tout le charme du lieu : une eau calme et bleue entourée de collines ocre et nues, avec les sommets du Haut Atlas en arrière-plan, souvent enneigés en hiver. Le niveau de l'eau varie d'une année à l'autre selon les pluies : les rives peuvent changer beaucoup d'une visite à l'autre."
          ]
        },
        {
          "heading": "Activités au lac Lalla Takerkoust",
          "paragraphs": [
            "Plusieurs adresses au bord de l'eau louent kayaks, paddles et pédalos, et le jet-ski est très prisé des groupes d'amis. Côté terre, les sorties en quad et en buggy partent dans les collines caillouteuses autour du lac, et certains lieux proposent des balades à cheval ou à dos de dromadaire le long des rives.",
            "Si vous préférez ne rien faire, l'endroit s'y prête aussi : long déjeuner en terrasse face à l'eau, promenade sur la rive ou sieste à l'ombre. Le coucher du soleil y est superbe, quand les collines rosissent et que les montagnes se fondent dans le bleu."
          ]
        },
        {
          "heading": "Restaurants et hébergements au bord du lac",
          "paragraphs": [
            "Restaurants et petits lodges bordent une partie du rivage, des terrasses simples servant tajines et grillades aux adresses plus soignées avec piscine, transats et tentes. Certaines proposent l'accès à la piscine avec le déjeuner, une bonne idée quand il fait chaud.",
            "Une nuit au bord du lac offre une alternative calme à la ville, avec un ciel étoilé et des soirées fraîches. Renseignez-vous auprès de votre hébergement sur les activités proposées, qui varient d'une adresse à l'autre."
          ]
        },
        {
          "heading": "Baignade au lac Lalla Takerkoust : prudence",
          "paragraphs": [
            "Beaucoup se demandent si l'on peut se baigner dans le lac. L'eau devient profonde très vite, elle est froide par endroits et il n'y a en général pas de surveillance : la baignade en plein lac est risquée. Respectez les panneaux et les conseils locaux, et préférez une piscine au bord du lac pour nager.",
            "Portez un gilet de sauvetage pour les activités nautiques, prévoyez une bonne protection solaire, car l'ombre naturelle est rare, et une petite laine pour le soir. Le printemps et l'automne sont les saisons les plus agréables ; l'été est chaud, mais l'air est plus frais qu'à Marrakech au bord de l'eau."
          ]
        },
        {
          "heading": "Combiner avec l'Agafay et comment y aller",
          "paragraphs": [
            "Le lac se combine souvent avec le désert de pierres d'Agafay, situé entre Marrakech et le lac, pour une journée de grands espaces, de balades à dos de dromadaire et de couchers de soleil. C'est aussi une belle étape en route vers les contreforts de l'Atlas.",
            "Le plus simple pour rejoindre Lalla Takerkoust est le taxi privé depuis votre hôtel à Marrakech ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Peut-on se baigner dans le lac Lalla Takerkoust ?",
          "a": "La baignade en plein lac est risquée : l'eau devient vite profonde, peut être froide et n'est généralement pas surveillée. Suivez les conseils locaux et préférez une piscine au bord du lac."
        },
        {
          "q": "Que faire au lac Lalla Takerkoust ?",
          "a": "Déjeuner au bord de l'eau, kayak, paddle, jet-ski, quad ou buggy dans les collines, balade à cheval ou à dos de dromadaire, ou simplement se détendre face au coucher de soleil sur l'Atlas."
        },
        {
          "q": "Y a-t-il des restaurants au lac Lalla Takerkoust ?",
          "a": "Oui, plusieurs. Des terrasses simples aux adresses plus chics avec piscine et transats, beaucoup offrent une vue sur les montagnes."
        },
        {
          "q": "Peut-on combiner Lalla Takerkoust et le désert d'Agafay ?",
          "a": "Oui. L'Agafay se trouve entre Marrakech et le lac : les deux s'enchaînent facilement dans la même journée."
        }
      ]
    }
  },
  "ouirgane": {
    "en": {
      "name": "Ouirgane",
      "title": "Ouirgane Morocco: High Atlas Valley Escape from Marrakech | AtlasTaxiTransfers",
      "description": "Ouirgane, Morocco: a green High Atlas valley with river walks, a mountain lake and calm country lodges, plus tips for your stay. Book a private taxi on WhatsApp.",
      "h1": "Ouirgane, a peaceful green valley in the High Atlas",
      "intro": "Ouirgane is a small village in a green valley of the High Atlas, known for its river walks, red earth hills and calm country lodges. Less busy than the Ourika Valley or Imlil, it is the place to slow down for a day or a few nights, between orchards, olive trees and mountain views.",
      "sections": [
        {
          "heading": "The Ouirgane valley",
          "paragraphs": [
            "The road from Marrakech crosses the plain, climbs into the foothills and passes through Asni, where the road to Imlil branches off, before descending into the Ouirgane valley. Here the landscape is softer than in the high mountains: red and ochre slopes, pine and juniper woods, olive groves and small irrigated fields along the river.",
            "The valley lies on the road towards the Tizi n'Test pass, one of the great mountain crossings of the Atlas. Further along the same valley stands the historic mosque of Tinmel, linked to the beginnings of the Almohad dynasty."
          ]
        },
        {
          "heading": "Things to do in Ouirgane",
          "paragraphs": [
            "Ouirgane is above all a place for walking. Easy paths follow the river and lead to nearby Amazigh (Berber) villages and viewpoints over the valley, while longer hikes climb into the surrounding hills. A local guide can show you the best routes and introduce you to village life.",
            "Below the village, a dam has created a lake whose blue water contrasts with the red hills, a lovely sight on a sunny day. Many visitors also come simply to rest: reading by a pool, a long lunch in a garden, tea on a terrace facing the mountains."
          ]
        },
        {
          "heading": "Ecolodges and country stays",
          "paragraphs": [
            "Ouirgane is known for its peaceful places to stay, from simple guesthouses to ecolodges and country hotels set in gardens. Many serve home-style Moroccan cooking with local produce and can organise walks or other outings.",
            "Staying a night or two is the best way to enjoy the quiet, the starry sky and the cool mountain mornings, far from the bustle of Marrakech."
          ]
        },
        {
          "heading": "After the 2023 earthquake",
          "paragraphs": [
            "The Ouirgane area was among those hit by the 2023 earthquake in the High Atlas, and rebuilding is still visible in some villages. Tourism is an important source of income for the valley, so staying in local lodges, eating in village restaurants and hiring local guides directly supports the families who live here."
          ]
        },
        {
          "heading": "Ouirgane weather, best time and getting there",
          "paragraphs": [
            "Spring is the most beautiful season, with green fields and blossoms, and autumn is mild and golden. Summer is warm but fresher than in Marrakech, while winter nights are cold and the peaks around are often white with snow.",
            "Bring comfortable walking shoes and a warm layer for the evenings. Ouirgane is reached by mountain road from Marrakech, and the easiest way is by private taxi from your hotel or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is there to do in Ouirgane?",
          "a": "River walks, hikes to nearby Berber villages, views over the lake and the valley, and relaxing in a country lodge with a garden or pool."
        },
        {
          "q": "Is Ouirgane good for hiking?",
          "a": "Yes. There are easy walks along the river and longer routes into the hills. For longer hikes, a local guide is recommended."
        },
        {
          "q": "Is there a lake in Ouirgane?",
          "a": "Yes, a reservoir lake created by a dam below the village, with blue water set against red hills."
        },
        {
          "q": "What is the weather like in Ouirgane?",
          "a": "Cooler than Marrakech all year: mild in spring and autumn, warm in summer and cold at night in winter, with snow on the surrounding peaks."
        }
      ]
    },
    "fr": {
      "name": "Ouirgane",
      "title": "Ouirgane, Maroc : une vallée du Haut Atlas près de Marrakech | AtlasTaxiTransfers",
      "description": "Ouirgane, Maroc : une vallée verte du Haut Atlas, ses balades le long de la rivière, son lac et ses maisons d'hôtes au calme. Réservez un taxi privé sur WhatsApp.",
      "h1": "Ouirgane, une vallée paisible et verdoyante du Haut Atlas",
      "intro": "Ouirgane est un petit village niché dans une vallée verte du Haut Atlas, connu pour ses balades au bord de la rivière, ses collines de terre rouge et ses maisons d'hôtes au calme. Moins fréquenté que l'Ourika ou Imlil, c'est l'endroit idéal pour ralentir le temps d'une journée ou de quelques nuits, entre vergers, oliviers et vues sur les montagnes.",
      "sections": [
        {
          "heading": "La vallée d'Ouirgane",
          "paragraphs": [
            "Depuis Marrakech, la route traverse la plaine, grimpe dans les contreforts et passe par Asni, où part la route d'Imlil, avant de redescendre dans la vallée d'Ouirgane. Le paysage y est plus doux qu'en haute montagne : pentes rouges et ocre, bois de pins et de genévriers, oliveraies et petits champs irrigués le long de la rivière.",
            "La vallée se trouve sur la route du col du Tizi n'Test, l'un des grands passages de l'Atlas. Plus loin dans la même vallée se dresse la mosquée historique de Tinmel, liée aux débuts de la dynastie almohade."
          ]
        },
        {
          "heading": "Que faire à Ouirgane : randonnées et lac",
          "paragraphs": [
            "Ouirgane est avant tout un lieu de marche. Des sentiers faciles suivent la rivière et mènent aux villages amazighs (berbères) voisins et à des points de vue sur la vallée, tandis que des randonnées plus longues montent dans les collines. Un guide local vous montrera les plus beaux itinéraires et vous fera découvrir la vie du village.",
            "En contrebas du village, un barrage a formé un lac dont l'eau bleue contraste avec les collines rouges, magnifique par temps ensoleillé. Beaucoup de visiteurs viennent aussi pour se reposer : lecture au bord d'une piscine, long déjeuner dans un jardin, thé en terrasse face aux montagnes."
          ]
        },
        {
          "heading": "Hôtels, écolodges et maisons d'hôtes",
          "paragraphs": [
            "Ouirgane est réputé pour ses hébergements paisibles, de la maison d'hôtes simple à l'écolodge ou à l'hôtel de campagne entouré de jardins. Beaucoup servent une cuisine marocaine familiale à base de produits locaux et organisent balades et sorties.",
            "Rester une nuit ou deux est la meilleure façon de profiter du calme, du ciel étoilé et des matinées fraîches de montagne, loin de l'agitation de Marrakech."
          ]
        },
        {
          "heading": "Après le séisme de 2023",
          "paragraphs": [
            "La région d'Ouirgane fait partie des zones touchées par le séisme de 2023 dans le Haut Atlas, et la reconstruction est encore visible dans certains villages. Le tourisme est une ressource importante pour la vallée : dormir dans les gîtes locaux, manger dans les restaurants du village et faire appel aux guides locaux soutient directement les familles qui y vivent."
          ]
        },
        {
          "heading": "Météo, meilleure saison et comment y aller",
          "paragraphs": [
            "Le printemps est la plus belle saison, avec ses champs verts et ses arbres en fleurs, et l'automne est doux et doré. L'été est chaud mais plus frais qu'à Marrakech, tandis que les nuits d'hiver sont froides et les sommets alentour souvent enneigés.",
            "Prévoyez de bonnes chaussures de marche et une petite laine pour le soir. Ouirgane se rejoint par une route de montagne depuis Marrakech : le plus simple est le taxi privé depuis votre hôtel ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Que faire à Ouirgane ?",
          "a": "Des balades au bord de la rivière, des randonnées vers les villages berbères voisins, la vue sur le lac et la vallée, et du repos dans une maison d'hôtes avec jardin ou piscine."
        },
        {
          "q": "Ouirgane est-il un bon point de départ pour la randonnée ?",
          "a": "Oui. Il y a des balades faciles le long de la rivière et des itinéraires plus longs dans les collines. Pour les grandes randonnées, un guide local est conseillé."
        },
        {
          "q": "Y a-t-il un lac à Ouirgane ?",
          "a": "Oui, un lac de barrage en contrebas du village, à l'eau bleue au milieu des collines rouges."
        },
        {
          "q": "Quel temps fait-il à Ouirgane ?",
          "a": "Plus frais qu'à Marrakech toute l'année : doux au printemps et en automne, chaud en été et froid la nuit en hiver, avec de la neige sur les sommets."
        }
      ]
    }
  },
  "sidi-kaouki": {
    "en": {
      "name": "Sidi Kaouki",
      "title": "Sidi Kaouki Beach near Essaouira: Surf, Kite and Horse Rides | AtlasTaxiTransfers",
      "description": "Sidi Kaouki beach near Essaouira: a wild Atlantic village for surfing, kitesurfing and horse rides on the sand, with our tips. Book a private taxi on WhatsApp.",
      "h1": "Sidi Kaouki, the wild surf beach south of Essaouira",
      "intro": "Sidi Kaouki is a small, windswept beach village on the Atlantic coast south of Essaouira, loved by surfers, kitesurfers and anyone looking for a wide, wild beach. With its white shrine on the rocks, its dunes and its laid-back cafés, it feels far from the busy medina while staying close to it.",
      "sections": [
        {
          "heading": "Sidi Kaouki beach and its shrine",
          "paragraphs": [
            "The village takes its name from a local holy man, Sidi Kaouki, whose white domed shrine stands on the rocks at the edge of the beach and has become the symbol of the place. Around it, a long sandy beach stretches out, backed by low dunes and countryside dotted with argan trees.",
            "Sidi Kaouki has stayed small and simple: a few guesthouses, surf schools, cafés and restaurants, with fishermen, horses and dromedaries on the sand. It is the kind of place where people come for a day and end up staying longer."
          ]
        },
        {
          "heading": "Sidi Kaouki surf and kitesurfing",
          "paragraphs": [
            "The beach faces the open Atlantic and catches both swell and wind, which makes it one of the classic surf spots of the Essaouira region. Several surf schools and a surf station offer lessons and board rental for beginners and improvers, while more experienced surfers look for the peaks along the beach.",
            "The wind that blows along this coast, especially in the warm season, also attracts kitesurfers and windsurfers. Conditions change a lot with the season and the day, so ask a local school about the best spot and moment for your level."
          ]
        },
        {
          "heading": "Horse riding and other things to do",
          "paragraphs": [
            "Riding a horse or a dromedary along the beach is one of the most popular things to do in Sidi Kaouki, especially in the soft light of late afternoon. Local riding stables offer outings along the sand and into the dunes.",
            "You can also simply walk along the beach towards the rocks, watch the surfers from a café terrace, enjoy grilled fish for lunch, or explore the argan countryside behind the village."
          ]
        },
        {
          "heading": "Safety, weather and practical tips",
          "paragraphs": [
            "The ocean here is powerful: currents and waves can be strong, and the beach is often not supervised. Swim only in calm conditions and close to the shore, or stay with a surf school. The wind can be strong and the air cool even on sunny days, so bring a windproof layer and sun protection.",
            "Facilities are limited, which is part of the charm. Bring what you need for the day, respect the village and the shrine, and take your rubbish with you."
          ]
        },
        {
          "heading": "Combining Sidi Kaouki with Essaouira and getting there",
          "paragraphs": [
            "Sidi Kaouki pairs perfectly with Essaouira, whose fortified medina is a UNESCO World Heritage site, with its port, ramparts and art galleries. Many visitors stay in Essaouira and spend a beach day in Sidi Kaouki, or the other way round.",
            "The easiest way to get there is by private taxi from Essaouira or from Marrakech, door to door."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Sidi Kaouki good for beginner surfers?",
          "a": "Yes, with a surf school. Local instructors know which part of the beach suits beginners on the day and provide boards and wetsuits."
        },
        {
          "q": "Can you swim at Sidi Kaouki beach?",
          "a": "Only in calm conditions and close to the shore. The Atlantic can have strong waves and currents, and the beach is often not supervised."
        },
        {
          "q": "What is there to do around Sidi Kaouki?",
          "a": "Surfing, kitesurfing, horse or dromedary rides on the beach, walks in the argan countryside, and a visit to the medina of Essaouira."
        },
        {
          "q": "Is Sidi Kaouki windy?",
          "a": "Often, especially in the warm season. That is great for kitesurfers, so bring a windproof layer if you come to relax on the beach."
        }
      ]
    },
    "fr": {
      "name": "Sidi Kaouki",
      "title": "Plage de Sidi Kaouki près d'Essaouira : surf, kite et cheval | AtlasTaxiTransfers",
      "description": "Sidi Kaouki, plage sauvage près d'Essaouira : surf, kitesurf et balades à cheval sur le sable, avec nos conseils pratiques. Réservez un taxi privé sur WhatsApp.",
      "h1": "Sidi Kaouki, la plage de surf sauvage au sud d'Essaouira",
      "intro": "Sidi Kaouki est un petit village de plage battu par le vent, sur la côte atlantique au sud d'Essaouira, adoré des surfeurs, des kitesurfeurs et de tous ceux qui cherchent une grande plage sauvage. Avec son marabout blanc sur les rochers, ses dunes et ses cafés décontractés, il semble loin de la médina animée tout en restant proche.",
      "sections": [
        {
          "heading": "La plage de Sidi Kaouki et son marabout",
          "paragraphs": [
            "Le village doit son nom à un saint local, Sidi Kaouki, dont le marabout blanc à coupole se dresse sur les rochers au bord de la plage et est devenu l'emblème du lieu. Autour s'étire une longue plage de sable, adossée à des dunes basses et à une campagne parsemée d'arganiers.",
            "Sidi Kaouki est resté petit et simple : quelques maisons d'hôtes, des écoles de surf, des cafés et des restaurants, avec pêcheurs, chevaux et dromadaires sur le sable. Le genre d'endroit où l'on vient pour une journée et où l'on finit par rester."
          ]
        },
        {
          "heading": "Surf et kitesurf à Sidi Kaouki",
          "paragraphs": [
            "Face à l'Atlantique, la plage reçoit à la fois la houle et le vent, ce qui en fait l'un des spots de surf classiques de la région d'Essaouira. Plusieurs écoles de surf et une surf station proposent cours et location de planches pour débutants et confirmés, tandis que les surfeurs aguerris cherchent les pics le long de la plage.",
            "Le vent qui souffle sur cette côte, surtout à la belle saison, attire aussi kitesurfeurs et véliplanchistes. Les conditions varient beaucoup selon la saison et le jour : demandez conseil à une école locale sur le meilleur spot et le meilleur moment pour votre niveau."
          ]
        },
        {
          "heading": "Que faire à Sidi Kaouki : cheval, balades et pause",
          "paragraphs": [
            "Une balade à cheval ou à dos de dromadaire sur la plage est l'une des activités phares de Sidi Kaouki, surtout dans la lumière douce de la fin d'après-midi. Des centres équestres locaux proposent des sorties sur le sable et dans les dunes.",
            "On peut aussi simplement marcher vers les rochers, regarder les surfeurs depuis une terrasse, déjeuner de poisson grillé ou explorer la campagne d'arganiers derrière le village."
          ]
        },
        {
          "heading": "Sécurité, météo et conseils pratiques",
          "paragraphs": [
            "L'océan est puissant ici : courants et vagues peuvent être forts, et la plage n'est souvent pas surveillée. Ne vous baignez que par mer calme et près du bord, ou restez avec une école de surf. Le vent peut être fort et l'air frais même par beau temps : prévoyez un coupe-vent et une protection solaire.",
            "Les services sont limités, et c'est ce qui fait le charme du lieu. Emportez ce qu'il vous faut pour la journée, respectez le village et le marabout, et repartez avec vos déchets."
          ]
        },
        {
          "heading": "Que faire autour de Sidi Kaouki et comment y aller",
          "paragraphs": [
            "Sidi Kaouki se marie parfaitement avec Essaouira, dont la médina fortifiée est inscrite au patrimoine mondial de l'UNESCO, avec son port, ses remparts et ses galeries d'art. Beaucoup logent à Essaouira et passent une journée de plage à Sidi Kaouki, ou l'inverse.",
            "Le plus simple pour s'y rendre est le taxi privé depuis Essaouira ou depuis Marrakech, de porte à porte."
          ]
        }
      ],
      "faq": [
        {
          "q": "Sidi Kaouki convient-il aux surfeurs débutants ?",
          "a": "Oui, avec une école de surf. Les moniteurs locaux savent quelle partie de la plage convient aux débutants selon le jour et fournissent planches et combinaisons."
        },
        {
          "q": "Peut-on se baigner à la plage de Sidi Kaouki ?",
          "a": "Seulement par mer calme et près du bord. L'Atlantique peut avoir de fortes vagues et des courants, et la plage n'est souvent pas surveillée."
        },
        {
          "q": "Que faire autour de Sidi Kaouki ?",
          "a": "Surf, kitesurf, balades à cheval ou à dos de dromadaire sur la plage, promenades dans la campagne d'arganiers et visite de la médina d'Essaouira."
        },
        {
          "q": "Y a-t-il beaucoup de vent à Sidi Kaouki ?",
          "a": "Souvent, surtout à la belle saison. C'est idéal pour le kitesurf : prévoyez un coupe-vent si vous venez pour vous détendre sur la plage."
        }
      ]
    }
  },
  "oualidia": {
    "en": {
      "name": "Oualidia lagoon",
      "title": "Oualidia Lagoon, Morocco: Oysters, Beach and Things to Do | AtlasTaxiTransfers",
      "description": "Oualidia lagoon in Morocco: calm water behind the dunes, famous oysters, seafood, boat trips and gentle swimming, with our tips. Book a private taxi on WhatsApp.",
      "h1": "Oualidia, the calm lagoon of oysters on Morocco's Atlantic coast",
      "intro": "Oualidia is a small seaside town on Morocco's Atlantic coast, built around a calm lagoon sheltered from the ocean by dunes and rocks. Famous for its oysters, its seafood and its gentle swimming, it is a favourite getaway for families from Casablanca and Marrakech, and a peaceful stop on the coast road between El Jadida and Safi.",
      "sections": [
        {
          "heading": "The Oualidia lagoon",
          "paragraphs": [
            "The lagoon stretches parallel to the coast, separated from the Atlantic by a line of dunes and rocky outcrops, with openings where the ocean flows in and out. The result is a long sheet of calm, clear water with the waves breaking just beyond it, an unusual sight on this wild coast.",
            "The lagoon changes with the tides: at high tide it fills up and turns turquoise, at low tide sandbanks appear and you can walk across parts of it. Herons, waders and other birds feed on the mudflats, making it a pleasant spot for birdwatching."
          ]
        },
        {
          "heading": "Oualidia oysters and seafood",
          "paragraphs": [
            "Oualidia is known across Morocco for its oysters, farmed in the lagoon. You can see the oyster beds from the shore, and some farms sell them fresh or serve them on site. Restaurants along the lagoon and in town also serve fish, prawns, spider crab and other seafood, often caught the same day.",
            "Eating fresh oysters with a view of the lagoon is the classic Oualidia experience. As always with shellfish, choose places that look busy and well kept."
          ]
        },
        {
          "heading": "Oualidia beach and things to do",
          "paragraphs": [
            "The lagoon beach is ideal for families: shallow, calm water for swimming and paddling, sand for children, and kayaks and paddleboards for rent. Local fishermen also offer boat trips across the lagoon, a quiet way to see the oyster beds, the birds and the rocky passes.",
            "On the ocean side, the waves are bigger and attract surfers, with surf schools for beginners. Further along the coast, quiet beaches, cliffs and fields of vegetables give a taste of rural coastal Morocco."
          ]
        },
        {
          "heading": "Best time to visit and tips",
          "paragraphs": [
            "Oualidia is lively in summer, when Moroccan families come for the beach, and much quieter the rest of the year, which many travellers prefer. Spring and autumn offer mild weather and calm days on the lagoon. The ocean breeze keeps the air fresh, so bring a light jacket for the evenings.",
            "Check the tides if you want to swim or take a boat trip, and stay inside the lagoon rather than near the passes, where currents can be strong."
          ]
        },
        {
          "heading": "Getting there and nearby towns",
          "paragraphs": [
            "Oualidia combines well with El Jadida, whose Portuguese City is a UNESCO World Heritage site, and with the pottery town of Safi further south. The easiest way to get there is by private taxi from Casablanca, El Jadida or Safi, or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Oualidia worth visiting?",
          "a": "Yes, for its calm lagoon, fresh oysters and relaxed atmosphere. It is ideal for a quiet seaside stop or a short break away from the big cities."
        },
        {
          "q": "Can you swim in the Oualidia lagoon?",
          "a": "Yes, the lagoon is calm and shallow in many places, which makes it popular with families. Stay away from the passes to the ocean, where currents are stronger."
        },
        {
          "q": "Where can you eat oysters in Oualidia?",
          "a": "At the oyster farms on the lagoon and in many restaurants in town. Fresh oysters with a lagoon view are the local speciality."
        },
        {
          "q": "What is there to do in Oualidia?",
          "a": "Swimming and kayaking in the lagoon, boat trips with fishermen, birdwatching, surfing on the ocean side and long seafood lunches."
        }
      ]
    },
    "fr": {
      "name": "Lagune d'Oualidia",
      "title": "Oualidia : lagune, plage et huîtres, que faire sur place | AtlasTaxiTransfers",
      "description": "Oualidia, lagune calme derrière les dunes : huîtres réputées, fruits de mer, balades en barque et baignade tranquille, avec nos conseils. Taxi privé sur WhatsApp.",
      "h1": "Oualidia, la lagune aux huîtres de la côte atlantique marocaine",
      "intro": "Oualidia est une petite station balnéaire de la côte atlantique marocaine, blottie autour d'une lagune calme protégée de l'océan par des dunes et des rochers. Réputée pour ses huîtres, ses fruits de mer et sa baignade tranquille, c'est une escapade prisée des familles de Casablanca et de Marrakech, et une halte paisible sur la route côtière entre El Jadida et Safi.",
      "sections": [
        {
          "heading": "La lagune d'Oualidia",
          "paragraphs": [
            "La lagune s'étire parallèlement à la côte, séparée de l'Atlantique par un cordon de dunes et d'affleurements rocheux, percé de passes par où l'océan entre et ressort. Résultat : une longue nappe d'eau calme et claire, avec les vagues qui se brisent juste derrière, un spectacle rare sur cette côte sauvage.",
            "La lagune vit au rythme des marées : à marée haute, elle se remplit et prend des teintes turquoise ; à marée basse, des bancs de sable apparaissent et l'on peut en traverser certaines parties à pied. Hérons, échassiers et autres oiseaux se nourrissent sur les vasières : un joli coin pour l'observation."
          ]
        },
        {
          "heading": "Les huîtres d'Oualidia et les fruits de mer",
          "paragraphs": [
            "Oualidia est connue dans tout le Maroc pour ses huîtres, élevées dans la lagune. On aperçoit les parcs à huîtres depuis la rive, et certaines exploitations les vendent fraîches ou les servent sur place. Les restaurants au bord de la lagune et en ville proposent aussi poissons, crevettes, araignées de mer et autres fruits de mer, souvent pêchés le jour même.",
            "Déguster des huîtres face à la lagune est l'expérience incontournable d'Oualidia. Comme toujours avec les coquillages, choisissez des adresses fréquentées et bien tenues."
          ]
        },
        {
          "heading": "Oualidia plage : que faire sur place",
          "paragraphs": [
            "La plage de la lagune est idéale en famille : eau calme et peu profonde pour se baigner et barboter, sable pour les enfants, kayaks et paddles à louer. Les pêcheurs proposent aussi des tours en barque sur la lagune, une façon tranquille de voir les parcs à huîtres, les oiseaux et les passes rocheuses.",
            "Côté océan, les vagues sont plus fortes et attirent les surfeurs, avec des écoles pour débutants. Plus loin sur la côte, plages tranquilles, falaises et champs de légumes donnent un aperçu du Maroc côtier et rural."
          ]
        },
        {
          "heading": "Quand partir et nos conseils",
          "paragraphs": [
            "Oualidia s'anime l'été, quand les familles marocaines viennent profiter de la plage, et redevient très calme le reste de l'année, ce que beaucoup de voyageurs préfèrent. Le printemps et l'automne offrent un temps doux et des journées paisibles sur la lagune. La brise marine garde l'air frais : prévoyez une veste légère pour le soir.",
            "Consultez les horaires des marées avant de vous baigner ou de partir en barque, et restez à l'intérieur de la lagune plutôt que près des passes, où les courants peuvent être forts."
          ]
        },
        {
          "heading": "Que visiter autour d'Oualidia et comment y aller",
          "paragraphs": [
            "Oualidia se combine bien avec El Jadida, dont la Cité portugaise est inscrite au patrimoine mondial de l'UNESCO, et avec Safi, la ville de la poterie, plus au sud. Le plus simple pour y aller est le taxi privé depuis Casablanca, El Jadida ou Safi, ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Oualidia vaut-elle le détour ?",
          "a": "Oui, pour sa lagune calme, ses huîtres fraîches et son ambiance détendue. C'est idéal pour une pause en bord de mer, loin des grandes villes."
        },
        {
          "q": "Peut-on se baigner dans la lagune d'Oualidia ?",
          "a": "Oui, la lagune est calme et peu profonde à de nombreux endroits, d'où son succès auprès des familles. Évitez les passes vers l'océan, où les courants sont plus forts."
        },
        {
          "q": "Où manger des huîtres à Oualidia ?",
          "a": "Dans les parcs ostréicoles au bord de la lagune et dans de nombreux restaurants en ville. Les huîtres fraîches face à la lagune sont la spécialité locale."
        },
        {
          "q": "Que faire à Oualidia ?",
          "a": "Baignade et kayak dans la lagune, tour en barque avec les pêcheurs, observation des oiseaux, surf côté océan et longs déjeuners de fruits de mer."
        }
      ]
    }
  },
  "mohammedia": {
    "en": {
      "name": "Mohammedia",
      "title": "Mohammedia, Morocco: Beaches, Corniche and Things to Do | AtlasTaxiTransfers",
      "description": "Mohammedia, the seaside town next to Casablanca: long sandy beaches, a calm corniche, the old Kasbah and fish restaurants. Book a private taxi on WhatsApp.",
      "h1": "Mohammedia, Casablanca's relaxed seaside neighbour",
      "intro": "Mohammedia is a seaside town on the Atlantic coast just north of Casablanca, known for its long sandy beaches, its calm corniche and its fish restaurants. Quieter and greener than the big city, it is where many Casablanca families go for a day at the beach, a walk by the sea or a seafood lunch.",
      "sections": [
        {
          "heading": "From Fedala to Mohammedia",
          "paragraphs": [
            "The town was long called Fedala. It took the name Mohammedia in honour of King Mohammed V, after independence. Its old core is a walled Kasbah, around which a modern town grew up with a port and, on its edge, an industrial area and an oil refinery.",
            "Fedala also has a place in Second World War history: in 1942, American troops landed on its beaches during the Allied landings in North Africa. Today, the town is better known for its seaside life than for its industry."
          ]
        },
        {
          "heading": "Mohammedia beaches",
          "paragraphs": [
            "The main attraction is the coastline. Several sandy beaches follow one another along the town, among them the popular Sablettes beach near the centre and quieter stretches further along, such as the area known as Mannesmann. In summer they fill with families, beach umbrellas and games; out of season they are wide and peaceful.",
            "Beach clubs and cafés line parts of the shore, with sun loungers, pools or simple terraces. The Atlantic can be rough, so swim only where it is allowed and watch the flags in the supervised season."
          ]
        },
        {
          "heading": "The corniche and the Kasbah",
          "paragraphs": [
            "The corniche is the place for an evening walk, with sea views, cafés, ice cream and a relaxed local atmosphere. It is a good alternative to the busier seafront of Casablanca.",
            "The old Kasbah of Fedala, with its walls and gates, is the historic heart of the town. The area around it is known for its fish restaurants, where you can enjoy grilled fish and seafood straight from the coast. Mohammedia also has a long-established golf course near the sea."
          ]
        },
        {
          "heading": "Things to do in Mohammedia with family",
          "paragraphs": [
            "With its beaches, parks, promenade and seaside restaurants, Mohammedia is an easy family day out: sandcastles in the morning, a fish lunch, a walk on the corniche and an ice cream at sunset. It also works well as a calm base if you prefer to stay by the sea rather than in the centre of Casablanca.",
            "Spring and autumn are pleasant for walking, while summer is the liveliest time for the beaches. The sea breeze keeps the air fresh, so take a light layer for the evening."
          ]
        },
        {
          "heading": "Getting to Mohammedia from Casablanca",
          "paragraphs": [
            "Mohammedia lies on the coast between Casablanca and Rabat. The easiest way to go is by private taxi from Casablanca, from your hotel or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Mohammedia worth visiting?",
          "a": "Yes, if you want a calm seaside day near Casablanca: sandy beaches, a pleasant corniche and good fish restaurants, without the bustle of the big city."
        },
        {
          "q": "What are the best beaches in Mohammedia?",
          "a": "Sablettes beach near the centre is the most popular, and there are quieter stretches further along the coast. Swim only in permitted areas, as the Atlantic can be rough."
        },
        {
          "q": "What was Mohammedia called before?",
          "a": "Fedala. The town was renamed Mohammedia in honour of King Mohammed V after Morocco's independence."
        },
        {
          "q": "What is there to do in Mohammedia with children?",
          "a": "Beach time, walks on the corniche, ice cream by the sea and a relaxed fish lunch near the Kasbah make an easy family day."
        }
      ]
    },
    "fr": {
      "name": "Mohammedia",
      "title": "Mohammedia : plages, corniche et que faire près de Casablanca | AtlasTaxiTransfers",
      "description": "Mohammedia, la ville balnéaire voisine de Casablanca : grandes plages de sable, corniche tranquille, vieille Kasbah et poisson frais. Taxi privé sur WhatsApp.",
      "h1": "Mohammedia, la voisine balnéaire et tranquille de Casablanca",
      "intro": "Mohammedia est une ville balnéaire de la côte atlantique, juste au nord de Casablanca, connue pour ses longues plages de sable, sa corniche paisible et ses restaurants de poisson. Plus calme et plus verte que la grande ville, c'est là que de nombreuses familles casablancaises viennent passer une journée à la plage, se promener face à la mer ou déjeuner de fruits de mer.",
      "sections": [
        {
          "heading": "De Fédala à Mohammedia",
          "paragraphs": [
            "La ville s'est longtemps appelée Fédala. Elle a pris le nom de Mohammedia en hommage au roi Mohammed V, après l'indépendance. Son noyau ancien est une Kasbah fortifiée, autour de laquelle s'est développée une ville moderne avec un port et, en périphérie, une zone industrielle et une raffinerie.",
            "Fédala a aussi sa place dans l'histoire de la Seconde Guerre mondiale : en 1942, les troupes américaines ont débarqué sur ses plages lors du débarquement allié en Afrique du Nord. Aujourd'hui, la ville est surtout connue pour sa vie balnéaire."
          ]
        },
        {
          "heading": "Les plages de Mohammedia",
          "paragraphs": [
            "Le littoral est le grand atout de la ville. Plusieurs plages de sable se succèdent le long de Mohammedia, dont la très fréquentée plage des Sablettes près du centre et des secteurs plus tranquilles plus loin, comme le coin connu sous le nom de Mannesmann. L'été, elles se remplissent de familles, de parasols et de jeux ; hors saison, elles sont vastes et paisibles.",
            "Clubs de plage et cafés bordent une partie du rivage, avec transats, piscines ou simples terrasses. L'Atlantique peut être agité : baignez-vous uniquement dans les zones autorisées et respectez les drapeaux pendant la saison surveillée."
          ]
        },
        {
          "heading": "La corniche de Mohammedia et la Kasbah",
          "paragraphs": [
            "La corniche est le lieu de la promenade du soir, avec vue sur la mer, cafés, glaciers et ambiance locale décontractée. Une belle alternative au front de mer plus animé de Casablanca.",
            "La vieille Kasbah de Fédala, avec ses remparts et ses portes, est le cœur historique de la ville. Le quartier est réputé pour ses restaurants de poisson, où l'on déguste grillades et fruits de mer tout juste arrivés de la côte. Mohammedia possède aussi un golf ancien en bord de mer."
          ]
        },
        {
          "heading": "Que faire à Mohammedia en famille",
          "paragraphs": [
            "Entre plages, parcs, promenade et restaurants au bord de l'eau, Mohammedia est une sortie familiale facile : châteaux de sable le matin, poisson grillé à midi, balade sur la corniche et glace au coucher du soleil. C'est aussi une base calme si vous préférez loger au bord de la mer plutôt qu'au centre de Casablanca.",
            "Le printemps et l'automne sont agréables pour se promener, l'été est la saison la plus animée sur les plages. La brise marine garde l'air frais : prévoyez une petite laine pour le soir."
          ]
        },
        {
          "heading": "Aller à Mohammedia depuis Casablanca",
          "paragraphs": [
            "Mohammedia se trouve sur la côte entre Casablanca et Rabat. Le plus simple est d'y aller en taxi privé depuis Casablanca, depuis votre hôtel ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Mohammedia vaut-elle le détour ?",
          "a": "Oui, pour une journée tranquille au bord de la mer près de Casablanca : plages de sable, corniche agréable et bons restaurants de poisson, loin de l'agitation de la grande ville."
        },
        {
          "q": "Quelles sont les plus belles plages de Mohammedia ?",
          "a": "La plage des Sablettes, près du centre, est la plus fréquentée, et des secteurs plus calmes s'étendent plus loin sur la côte. Baignez-vous uniquement dans les zones autorisées."
        },
        {
          "q": "Quel était l'ancien nom de Mohammedia ?",
          "a": "Fédala. La ville a été rebaptisée Mohammedia en hommage au roi Mohammed V, après l'indépendance du Maroc."
        },
        {
          "q": "Que faire à Mohammedia avec des enfants ?",
          "a": "Plage, balade sur la corniche, glace face à la mer et déjeuner de poisson près de la Kasbah : une journée en famille facile et détendue."
        }
      ]
    }
  },
  "fes-royal-palace": {
    "en": {
      "name": "Royal Palace gates",
      "title": "Royal Palace Fes: the Golden Gates of Dar el Makhzen | AtlasTaxiTransfers",
      "description": "Royal Palace Fes: the golden brass gates of Dar el Makhzen in Fes el-Jdid, what you can see, photo tips and nearby sights. Book a private taxi on WhatsApp.",
      "h1": "Royal Palace Fes: the golden gates of Dar el Makhzen",
      "intro": "The Royal Palace in Fes, known as Dar el Makhzen, hides behind some of the most photographed doors in Morocco. Its golden brass gates, set in walls of zellige and carved cedar, face a wide square in Fes el-Jdid. The palace itself is a royal residence, so the visit is all about this spectacular façade.",
      "sections": [
        {
          "heading": "Royal Palace Fez: a working royal residence",
          "paragraphs": [
            "Dar el Makhzen is one of the residences of the King of Morocco. Behind its walls lie private gardens, courtyards and official buildings that are not open to the public. That is why searches for the interior of the Royal Palace of Fes lead nowhere: visitors admire the palace from the outside, from the square in front of the main entrance.",
            "The palace stands in Fes el-Jdid, the new Fes founded by the Marinid sultans in the 13th century next to the older medina of Fes el-Bali. Fes el-Jdid grew around the royal court, and the palace grounds still occupy a large part of this district."
          ]
        },
        {
          "heading": "The Royal Palace gates and doors",
          "paragraphs": [
            "The main façade is a row of monumental gates. The large central doors are covered in polished brass with geometric patterns and knockers, framed by bands of colourful zellige tilework and topped by carved cedar wood and green tiles. Smaller doors on each side repeat the same design, which gives the whole façade its rhythm and symmetry.",
            "The brass shines differently through the day, and the doors look almost golden in the low sun. The craftsmanship brings together several of the great traditional arts of Fes, which is why the gates are often shown as a symbol of the city."
          ]
        },
        {
          "heading": "Royal Palace Fes visit: tips and photos",
          "paragraphs": [
            "There is no ticket for the gates: you simply walk onto the square and look. Since the palace cannot be entered, there are no opening hours or prices to check for the interior. Respect the guards posted at the entrances, stay behind any barriers, and do not try to photograph security staff up close.",
            "For the best photos of the Royal Palace gates, come early in the morning or in the late afternoon, when the square is calmer and the light is soft. A wide-angle lens or phone setting helps to fit the full façade. Bring water in summer, as the square has little shade."
          ]
        },
        {
          "heading": "What to see around the palace",
          "paragraphs": [
            "The Mellah, the old Jewish quarter, begins right next to the palace, with its wooden balconies and its jewellers' street. A walk north through Fes el-Jdid leads to the Jnan Sbil gardens and then to Bab Bou Jeloud, the main gate into the medina of Fes el-Bali. The Marinid Tombs viewpoint, above the medina, completes a good half-day loop."
          ]
        },
        {
          "heading": "Getting to the Royal Palace of Fes",
          "paragraphs": [
            "The square in front of the gates is easiest to reach by private taxi from your riad or hotel in Fes, or from the airport, with a driver who can drop you at the palace and pick you up at the other end of your walk."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can you visit inside the Royal Palace in Fes?",
          "a": "No. Dar el Makhzen is a royal residence and is not open to the public. Visitors come to see and photograph the famous gates from the square outside."
        },
        {
          "q": "Do you need tickets for the Royal Palace in Fes?",
          "a": "No ticket is needed to see the gates, as they face a public square. Just respect the guards and any barriers in place."
        },
        {
          "q": "Where is the Royal Palace of Fes?",
          "a": "It is in Fes el-Jdid, the district between the old medina of Fes el-Bali and the newer town, right next to the Mellah."
        },
        {
          "q": "When is the best time to photograph the Royal Palace gates?",
          "a": "Early morning and late afternoon offer softer light, warmer tones on the brass and fewer people on the square."
        }
      ]
    },
    "fr": {
      "name": "Portes du Palais royal",
      "title": "Palais royal de Fès : les portes dorées de Dar el Makhzen | AtlasTaxiTransfers",
      "description": "Palais royal de Fès : les portes en laiton doré de Dar el Makhzen à Fès el-Jdid, ce que l'on peut voir, photos et visites autour. Réservez un taxi sur WhatsApp.",
      "h1": "Palais royal de Fès : les portes dorées de Dar el Makhzen",
      "intro": "Le palais royal de Fès, appelé Dar el Makhzen, se cache derrière l'une des façades les plus photographiées du Maroc. Ses portes de laiton doré, serties dans des murs de zelliges et de cèdre sculpté, donnent sur une vaste place de Fès el-Jdid. Le palais est une résidence royale : la visite se concentre donc sur cette façade spectaculaire.",
      "sections": [
        {
          "heading": "Palais royal de Fès : une résidence royale en activité",
          "paragraphs": [
            "Dar el Makhzen est l'une des résidences du roi du Maroc. Derrière ses murs s'étendent jardins, cours et bâtiments officiels, fermés au public. Voilà pourquoi on ne visite pas l'intérieur du palais royal de Fès : on l'admire depuis la place, devant l'entrée principale.",
            "Le palais se trouve à Fès el-Jdid, la « nouvelle Fès » fondée par les sultans mérinides au XIIIe siècle à côté de la vieille médina de Fès el-Bali. Ce quartier s'est développé autour de la cour royale, et le domaine du palais en occupe encore une grande partie."
          ]
        },
        {
          "heading": "Les portes du palais royal de Fès",
          "paragraphs": [
            "La façade principale aligne plusieurs portes monumentales. Les grands battants centraux sont recouverts de laiton poli, gravé de motifs géométriques et orné de heurtoirs, encadrés de bandes de zelliges colorés et surmontés de cèdre sculpté et de tuiles vertes. Les portes plus petites, de chaque côté, reprennent le même décor et donnent à l'ensemble son rythme et sa symétrie.",
            "Le laiton change d'éclat au fil de la journée et paraît presque doré sous le soleil rasant. Zellige, bois sculpté, métal ciselé : les portes réunissent plusieurs grands savoir-faire de Fès, d'où leur place sur tant de cartes postales de la ville."
          ]
        },
        {
          "heading": "Visiter le palais royal de Fès : conseils et photos",
          "paragraphs": [
            "Aucun billet n'est nécessaire pour voir les portes : on accède librement à la place. Comme le palais ne se visite pas, il n'y a ni tarif ni horaire à vérifier pour l'intérieur. Respectez les gardes postés aux entrées, restez derrière les barrières éventuelles et évitez de photographier le personnel de sécurité de près.",
            "Pour les plus belles photos, venez tôt le matin ou en fin d'après-midi : la place est plus calme et la lumière plus douce. Un objectif grand angle, ou le mode grand angle du téléphone, permet de cadrer toute la façade. En été, prévoyez de l'eau, car la place offre peu d'ombre."
          ]
        },
        {
          "heading": "Que voir autour du palais royal ?",
          "paragraphs": [
            "Le Mellah, l'ancien quartier juif, commence juste à côté du palais, avec ses balcons en bois et sa rue des bijoutiers. En remontant Fès el-Jdid vers le nord, on rejoint le jardin Jnan Sbil puis Bab Boujloud, la grande porte de la médina de Fès el-Bali. Le belvédère des tombeaux mérinides, au-dessus de la médina, complète une belle demi-journée.",
            "En chemin, le souk de Fès el-Jdid, plus calme que ceux de la vieille médina, vend vêtements, tissus et articles du quotidien aux habitants du quartier."
          ]
        },
        {
          "heading": "Comment aller au palais royal de Fès ?",
          "paragraphs": [
            "Le plus simple est de prendre un taxi privé depuis votre riad ou votre hôtel à Fès, ou depuis l'aéroport, avec un chauffeur qui vous dépose devant le palais et vous reprend à la fin de votre balade."
          ]
        }
      ],
      "faq": [
        {
          "q": "Peut-on visiter l'intérieur du palais royal de Fès ?",
          "a": "Non. Dar el Makhzen est une résidence royale fermée au public. On vient admirer et photographier ses célèbres portes depuis la place."
        },
        {
          "q": "Faut-il payer pour voir le palais royal de Fès ?",
          "a": "Non, les portes donnent sur une place publique et se voient librement. Respectez simplement les gardes et les barrières en place."
        },
        {
          "q": "Où se trouve le palais royal de Fès ?",
          "a": "À Fès el-Jdid, entre la vieille médina de Fès el-Bali et la ville nouvelle, juste à côté du Mellah."
        },
        {
          "q": "Quel est le meilleur moment pour photographier les portes ?",
          "a": "Tôt le matin ou en fin d'après-midi : la lumière est plus douce, le laiton plus chaleureux et la place moins fréquentée."
        }
      ]
    }
  },
  "fes-mellah": {
    "en": {
      "name": "The Mellah",
      "title": "Mellah Fes: Visiting the Old Jewish Quarter of Fez | AtlasTaxiTransfers",
      "description": "Mellah Fes: the old Jewish quarter of Fez beside the Royal Palace, its balconies, synagogue and cemetery, with visit tips. Book a private taxi on WhatsApp.",
      "h1": "The Mellah of Fes, the old Jewish quarter of Fez",
      "intro": "The Mellah of Fes is the old Jewish quarter of the city, set in Fes el-Jdid right beside the Royal Palace. Its main street of open balconies, its restored synagogue and its vast white cemetery tell the story of a community that shaped Fez for centuries. It is a short, moving and very photogenic walk.",
      "sections": [
        {
          "heading": "Mellah Fes history",
          "paragraphs": [
            "Jewish families lived in Fes from the early days of the city. In the Marinid period they were moved from the old medina to a new quarter next to the royal palace in Fes el-Jdid, under the protection of the sultan. This quarter, the Mellah, became a model for the Jewish districts later created in other Moroccan cities, which took the same name.",
            "For centuries the Mellah was a busy place of traders, jewellers, tailors and rabbis. During the twentieth century most of the Jewish families left for Casablanca, Israel, France or Canada, and the quarter is now mainly lived in by Muslim families, while the synagogues and cemetery are cared for as heritage."
          ]
        },
        {
          "heading": "What to see in the Fes Jewish quarter",
          "paragraphs": [
            "The main street of the Mellah surprises visitors used to the medina: here the houses open onto the street with wooden or wrought-iron balconies and large windows, a style rarely seen elsewhere in old Fes. The ground floors are full of small jewellers and fabric shops, which makes the street lively.",
            "Inside the lanes, the Ibn Danan synagogue is the best-known place of worship of the quarter, a simple and moving building that was carefully restored. A little further, the Jewish cemetery spreads its rows of whitewashed tombs down the slope, an unforgettable sight in the sun. Other small synagogues and a modest museum space can sometimes be visited too."
          ]
        },
        {
          "heading": "Fes Jewish quarter tour: tips",
          "paragraphs": [
            "A local guide brings the Mellah to life, explaining the families, the trades and the symbols you see on the tombs and the doors. Dress modestly, as you would in the medina, and cover your head if asked when entering a synagogue. Access to the synagogues and the cemetery depends on a keeper, and entrance conditions, prices and opening hours change, so check on site before going.",
            "Mornings are pleasant, with the street waking up and soft light on the cemetery. Comfortable shoes help on the uneven lanes and slopes."
          ]
        },
        {
          "heading": "Combine the Mellah with Fes el-Jdid",
          "paragraphs": [
            "The Mellah is next door to the golden gates of the Royal Palace, so you can see both in one walk. Continue through the souk of Fes el-Jdid towards the Jnan Sbil gardens and Bab Bou Jeloud, or head up to the Marinid Tombs for a view over the whole medina."
          ]
        },
        {
          "heading": "Getting to the Mellah",
          "paragraphs": [
            "The Mellah is easiest to reach by private taxi from your riad or hotel in Fes, or from the airport, with a drop-off near the Royal Palace square."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is the Mellah in Fes?",
          "a": "It is the historic Jewish quarter of Fes, created next to the royal palace in Fes el-Jdid. It gave its name to the Jewish quarters of other Moroccan cities."
        },
        {
          "q": "Is there a synagogue in the Mellah of Fes?",
          "a": "Yes. The best known is the restored Ibn Danan synagogue, and the quarter also has a large Jewish cemetery with white tombs."
        },
        {
          "q": "Is a guided tour of the Fes Jewish quarter worth it?",
          "a": "Yes, a guide helps you find the synagogue and cemetery keepers and explains the history of the families and trades of the Mellah."
        },
        {
          "q": "Where is the Mellah of Fes?",
          "a": "In Fes el-Jdid, right beside the Royal Palace and its famous gates, a short distance from the old medina of Fes el-Bali."
        }
      ]
    },
    "fr": {
      "name": "Le Mellah",
      "title": "Mellah de Fès : visiter l'ancien quartier juif | AtlasTaxiTransfers",
      "description": "Mellah de Fès : l'ancien quartier juif à côté du palais royal, ses balcons, sa synagogue et son cimetière, avec nos conseils de visite. Taxi privé sur WhatsApp.",
      "h1": "Le Mellah de Fès, l'ancien quartier juif",
      "intro": "Le Mellah de Fès est l'ancien quartier juif de la ville, à Fès el-Jdid, juste à côté du palais royal. Sa rue principale aux balcons ouverts, sa synagogue restaurée et son grand cimetière blanc racontent l'histoire d'une communauté qui a marqué Fès pendant des siècles. Une balade courte, émouvante et très photogénique.",
      "sections": [
        {
          "heading": "Histoire du Mellah de Fès",
          "paragraphs": [
            "Des familles juives vivent à Fès depuis les premiers temps de la ville. À l'époque mérinide, elles sont installées hors de la vieille médina, dans un nouveau quartier près du palais royal de Fès el-Jdid, sous la protection du sultan. Ce quartier, le Mellah, a servi de modèle aux quartiers juifs créés ensuite dans d'autres villes marocaines, qui ont repris son nom.",
            "Pendant des siècles, le Mellah a été un quartier animé de commerçants, de bijoutiers, de tailleurs et de rabbins. Au XXe siècle, la plupart des familles juives sont parties vers Casablanca, Israël, la France ou le Canada. Le quartier est aujourd'hui surtout habité par des familles musulmanes, tandis que synagogues et cimetière sont entretenus comme patrimoine."
          ]
        },
        {
          "heading": "Que voir dans le quartier juif de Fès ?",
          "paragraphs": [
            "La rue principale du Mellah étonne quand on vient de la médina : ici, les maisons s'ouvrent sur la rue par des balcons en bois ou en fer forgé et de grandes fenêtres, un style rare dans le vieux Fès. Les rez-de-chaussée abritent une foule de petites bijouteries et de boutiques de tissus.",
            "Dans les ruelles, la synagogue Ibn Danan est le lieu de culte le plus connu du quartier, un édifice simple et émouvant, soigneusement restauré. Un peu plus loin, le cimetière juif déroule ses rangées de tombes blanchies à la chaux sur la pente, une vision saisissante en plein soleil. D'autres petites synagogues et un modeste espace muséal se visitent parfois."
          ]
        },
        {
          "heading": "Visite du quartier juif de Fès : nos conseils",
          "paragraphs": [
            "Un guide local donne vie au Mellah : il explique les familles, les métiers et les symboles gravés sur les tombes et les portes. Habillez-vous sobrement, comme dans la médina, et couvrez-vous la tête si on vous le demande en entrant dans une synagogue. L'accès aux synagogues et au cimetière dépend d'un gardien ; les conditions d'entrée, les tarifs et les horaires évoluent, renseignez-vous sur place.",
            "Le matin est agréable : la rue s'éveille et la lumière reste douce sur le cimetière. De bonnes chaussures sont utiles dans les ruelles irrégulières et en pente."
          ]
        },
        {
          "heading": "Le Mellah et Fès el-Jdid",
          "paragraphs": [
            "Le Mellah jouxte les portes dorées du palais royal : on découvre les deux lors d'une même balade. Continuez par le souk de Fès el-Jdid vers le jardin Jnan Sbil et Bab Boujloud, ou montez aux tombeaux mérinides pour une vue sur toute la médina."
          ]
        },
        {
          "heading": "Comment aller au Mellah de Fès ?",
          "paragraphs": [
            "Le plus simple est de venir en taxi privé depuis votre riad ou votre hôtel à Fès, ou depuis l'aéroport, avec une dépose près de la place du palais royal."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce que le Mellah de Fès ?",
          "a": "C'est le quartier juif historique de Fès, créé près du palais royal à Fès el-Jdid. Il a donné son nom aux quartiers juifs d'autres villes du Maroc."
        },
        {
          "q": "Y a-t-il une synagogue dans le Mellah de Fès ?",
          "a": "Oui, la plus connue est la synagogue Ibn Danan, restaurée. Le quartier possède aussi un grand cimetière juif aux tombes blanches."
        },
        {
          "q": "Faut-il un guide pour visiter le quartier juif de Fès ?",
          "a": "Ce n'est pas obligatoire, mais un guide aide à trouver les gardiens de la synagogue et du cimetière et raconte l'histoire des familles du Mellah."
        },
        {
          "q": "Où se trouve le Mellah de Fès ?",
          "a": "À Fès el-Jdid, juste à côté du palais royal et de ses célèbres portes, non loin de la vieille médina de Fès el-Bali."
        }
      ]
    }
  },
  "nejjarine-museum": {
    "en": {
      "name": "Nejjarine museum",
      "title": "Nejjarine Museum Fes: Wooden Arts in an Old Fondouk | AtlasTaxiTransfers",
      "description": "Nejjarine Museum in Fes: wooden arts and crafts in a restored fondouk, the Nejjarine fountain and a rooftop with medina views. Book a private taxi on WhatsApp.",
      "h1": "Nejjarine Museum, Fes: wooden arts in a restored fondouk",
      "intro": "The Nejjarine Museum of Wooden Arts and Crafts fills a beautifully restored fondouk in the heart of the Fes medina. Behind its carved gate, three floors of galleries around a courtyard show the cedar woodwork that decorates the houses, mosques and palaces of Fez. It is a calm, cool stop between the busy souks.",
      "sections": [
        {
          "heading": "Fondouk el Nejjarine: an old caravanserai",
          "paragraphs": [
            "A fondouk was an inn for merchants: animals and goods on the ground floor, rooms for the traders above, all around a central courtyard. The Fondouk el Nejjarine was built in the 18th century in the carpenters' quarter, Nejjarine meaning the carpenters, and it served travellers and traders for generations before falling into decline.",
            "Its careful restoration turned it into a museum while keeping the original architecture: the tall courtyard, the galleries with their wooden balustrades, the carved cedar and the painted ceilings. The building itself is one of the finest pieces on display."
          ]
        },
        {
          "heading": "What to see in the Nejjarine Museum",
          "paragraphs": [
            "The collections are devoted to wood: carved and painted doors, window grilles, ceiling panels, chests, musical instruments, tools of the carpenters and objects used in daily life and in ceremonies. Much of the work is in cedar from the Middle Atlas, valued for its colour and its scent, which you can still smell in the galleries.",
            "Take time on the upper floors to look down into the courtyard and to read the explanations of the techniques, from carving to painting. Do not miss the rooftop terrace with its café, which offers a lovely view over the green roofs and minarets of the medina."
          ]
        },
        {
          "heading": "Nejjarine square and fountain",
          "paragraphs": [
            "Just outside, the small Nejjarine square is one of the prettiest corners of Fes. The Nejjarine fountain, covered in zellige tiles under a carved wooden canopy, is a favourite photo spot. In the lanes around, the carpenters still work in tiny workshops, and the smell of fresh sawdust fills the air."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "The museum makes a good pause during a medina walk, especially in the heat of the day. Entrance prices and opening hours change, so check on site or on the official site before going. Photography rules inside may vary, so ask at the entrance.",
            "The medina lanes around are narrow and easy to get lost in: a guide or a good offline map helps you find the square."
          ]
        },
        {
          "heading": "Nearby sights and getting there",
          "paragraphs": [
            "The museum lies close to the Al Quaraouiyine mosque, the Attarine madrasa and the main souks, so it fits into any day in the old medina. The nearest gates of the medina are easiest to reach by private taxi from your hotel in Fes or from the airport, then the museum is a walk through the lanes.",
            "Many visitors pair the museum with a walk through the souk of the carpenters and the nearby Seffarine square, where coppersmiths hammer trays and pots. Together they give a good picture of the crafts that still keep the old medina alive."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is the Nejjarine Museum in Fes?",
          "a": "It is the Museum of Wooden Arts and Crafts, set in a restored 18th-century fondouk, an old merchants' inn, in the Nejjarine quarter of the medina."
        },
        {
          "q": "Is there an entrance fee for the Nejjarine Museum?",
          "a": "Yes, there is an entrance fee. Prices and opening hours change, so check on site or on the official site before your visit."
        },
        {
          "q": "What is the Nejjarine fountain?",
          "a": "It is a zellige-covered public fountain under a carved wooden canopy on Nejjarine square, right in front of the museum."
        },
        {
          "q": "Is the Nejjarine Museum worth visiting?",
          "a": "Yes, for its beautiful building, its cedar woodwork collections and its rooftop terrace with views over the medina."
        }
      ]
    },
    "fr": {
      "name": "Musée Nejjarine",
      "title": "Musée Nejjarine Fès : arts du bois dans un fondouk | AtlasTaxiTransfers",
      "description": "Musée Nejjarine à Fès : les arts et métiers du bois dans un fondouk restauré, la fontaine Nejjarine et une terrasse sur la médina. Taxi privé sur WhatsApp.",
      "h1": "Musée Nejjarine à Fès : les arts du bois dans un ancien fondouk",
      "intro": "Le musée Nejjarine des arts et métiers du bois occupe un fondouk magnifiquement restauré au cœur de la médina de Fès. Derrière sa porte sculptée, trois niveaux de galeries autour d'un patio présentent le travail du cèdre qui orne les maisons, les mosquées et les palais de la ville. Une halte calme et fraîche entre deux souks.",
      "sections": [
        {
          "heading": "Le fondouk Nejjarine, un ancien caravansérail",
          "paragraphs": [
            "Un fondouk était un relais de marchands : les bêtes et les marchandises au rez-de-chaussée, les chambres des négociants à l'étage, autour d'une cour centrale. Le fondouk Nejjarine a été construit au XVIIIe siècle dans le quartier des menuisiers (nejjarine signifie « les menuisiers ») et a accueilli voyageurs et commerçants pendant des générations avant de tomber en déclin.",
            "Sa restauration soignée en a fait un musée tout en conservant l'architecture d'origine : la haute cour, les galeries à balustrades de bois, le cèdre sculpté et les plafonds peints. Le bâtiment est en lui-même la plus belle pièce de la visite."
          ]
        },
        {
          "heading": "Que voir au musée Nejjarine ?",
          "paragraphs": [
            "Les collections sont consacrées au bois : portes sculptées et peintes, moucharabiehs, panneaux de plafond, coffres, instruments de musique, outils des menuisiers et objets de la vie quotidienne ou des cérémonies. Une grande partie est en cèdre du Moyen Atlas, apprécié pour sa couleur et son parfum, que l'on sent encore dans les salles.",
            "Prenez le temps, aux étages, de regarder le patio d'en haut et de lire les explications sur les techniques, de la sculpture à la peinture. Ne manquez pas la terrasse et son café : la vue sur les toits verts et les minarets de la médina est superbe."
          ]
        },
        {
          "heading": "La place et la fontaine Nejjarine",
          "paragraphs": [
            "Juste devant, la petite place Nejjarine est l'un des plus jolis coins de Fès. La fontaine Nejjarine, couverte de zelliges sous un auvent de bois sculpté, est un sujet photo incontournable. Dans les ruelles voisines, les menuisiers travaillent toujours dans de minuscules ateliers, et l'odeur de la sciure flotte dans l'air."
          ]
        },
        {
          "heading": "Visiter le musée Nejjarine : nos conseils",
          "paragraphs": [
            "Le musée est une pause idéale pendant une balade dans la médina, surtout aux heures chaudes. Les tarifs et les horaires évoluent : vérifiez sur place ou sur le site officiel avant d'y aller. Les règles pour les photos peuvent changer, demandez à l'entrée.",
            "Les ruelles alentour sont étroites et on s'y perd facilement : un guide ou une carte hors ligne aide à trouver la place."
          ]
        },
        {
          "heading": "Autour du musée et comment y aller",
          "paragraphs": [
            "Le musée est proche de la mosquée Al Quaraouiyine, de la médersa Attarine et des grands souks : il s'intègre facilement à une journée dans la vieille médina. Le plus simple est de rejoindre les portes de la médina en taxi privé depuis votre hôtel à Fès ou depuis l'aéroport, puis de finir à pied par les ruelles.",
            "Beaucoup de visiteurs associent le musée à une flânerie dans le souk des menuisiers et sur la place Seffarine toute proche, où les dinandiers martèlent plateaux et marmites : une belle façon de découvrir les métiers qui font encore vivre la vieille médina."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce que le musée Nejjarine ?",
          "a": "C'est le musée des arts et métiers du bois de Fès, installé dans un fondouk du XVIIIe siècle restauré, un ancien relais de marchands du quartier Nejjarine."
        },
        {
          "q": "Quel est le prix d'entrée du musée Nejjarine ?",
          "a": "L'entrée est payante, mais les tarifs et les horaires évoluent : vérifiez-les sur place ou sur le site officiel avant votre visite."
        },
        {
          "q": "Qu'est-ce que la fontaine Nejjarine ?",
          "a": "C'est une fontaine publique couverte de zelliges, sous un auvent de bois sculpté, sur la place Nejjarine, juste devant le musée."
        },
        {
          "q": "Le musée Nejjarine vaut-il la visite ?",
          "a": "Oui, pour son bâtiment superbe, ses collections de bois de cèdre et sa terrasse avec vue sur la médina."
        }
      ]
    }
  },
  "jnan-sbil": {
    "en": {
      "name": "Jnan Sbil gardens",
      "title": "Jnan Sbil Gardens Fes: a Green Break near Bou Jeloud | AtlasTaxiTransfers",
      "description": "Jnan Sbil Gardens in Fes: a shaded park between Fes el-Bali and Fes el-Jdid, with pools, palms and bamboo, a short walk from Bou Jeloud. Book a taxi on WhatsApp.",
      "h1": "Jnan Sbil Gardens, the green heart of Fes",
      "intro": "The Jnan Sbil Gardens are the great public park of Fes, set between the old medina of Fes el-Bali and the royal district of Fes el-Jdid. Shaded paths, pools, palm trees and bamboo make it the perfect place to rest after the noise of the souks. Locals come here to stroll, sit and chat, which gives the garden a friendly, everyday feel.",
      "sections": [
        {
          "heading": "Jnan Sbil Gardens history",
          "paragraphs": [
            "Jnan Sbil, also called the Bou Jeloud gardens, was once a royal garden linked to the palace quarter, before being opened to the people of Fes. Its pools and channels are fed by water from the Fes river, the same water that has long supplied the fountains and workshops of the medina.",
            "The garden was restored in recent years, with its alleys, fountains and plantings brought back to life, and it is now one of the best-kept green spaces in the city."
          ]
        },
        {
          "heading": "What to see in Jnan Sbil Gardens Fes",
          "paragraphs": [
            "The heart of the garden is a large pool with a fountain, surrounded by tall palm trees and benches. Around it, paths lead through avenues of trees, flower beds, a thick bamboo grove and quiet corners with small fountains. Ducks and other birds live around the water, and the shade is welcome in the warm season.",
            "Look out for the old water wheel near the walls, a reminder of the river's importance to the city. The garden is mostly flat, which makes it easy for children and older travellers.",
            "Benches line the main alleys, and in the warm season the shade of the old trees keeps the air noticeably cooler than in the surrounding streets. You will often see students revising, couples chatting and grandparents watching children play, a gentle picture of everyday life in Fes."
          ]
        },
        {
          "heading": "Visiting tips",
          "paragraphs": [
            "Come in the morning for calm and birdsong, or in the late afternoon when families arrive and the light turns golden. It is a respectful local park, so keep a modest dress code and a calm attitude. Entrance conditions and opening hours can change, so check on site before going.",
            "Bring a bottle of water and take a break on a bench: Jnan Sbil is not a sight to tick off quickly but a place to slow down between visits."
          ]
        },
        {
          "heading": "Jnan Sbil, Bou Jeloud and Fes el-Jdid",
          "paragraphs": [
            "The garden lies a short walk from Bab Bou Jeloud, the blue gate of the medina, so it combines naturally with a day in Fes el-Bali. On the other side, the main street of Fes el-Jdid leads to the Mellah and to the golden gates of the Royal Palace. Walking from Bou Jeloud through the garden to the palace is one of the nicest loops in the city."
          ]
        },
        {
          "heading": "Getting to Jnan Sbil",
          "paragraphs": [
            "Jnan Sbil is easiest to reach by private taxi from your riad or hotel in Fes, or from the airport, with a drop-off near Bab Bou Jeloud or at the garden gates."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where are the Jnan Sbil Gardens in Fes?",
          "a": "Between the old medina of Fes el-Bali and Fes el-Jdid, a short walk from Bab Bou Jeloud, the blue gate."
        },
        {
          "q": "Do you need tickets for the Jnan Sbil Gardens?",
          "a": "It is a public park. Entrance conditions and opening hours can change, so check on site before your visit."
        },
        {
          "q": "Is Jnan Sbil worth visiting?",
          "a": "Yes, it is the most pleasant green space in Fes, ideal for a quiet break with shade, pools, palms and bamboo between two visits of the medina."
        },
        {
          "q": "What can you combine with Jnan Sbil Gardens?",
          "a": "Bab Bou Jeloud and the medina on one side, the Mellah and the Royal Palace gates of Fes el-Jdid on the other."
        }
      ]
    },
    "fr": {
      "name": "Jardin Jnan Sbil",
      "title": "Jardin Jnan Sbil Fès : pause verte près de Boujloud | AtlasTaxiTransfers",
      "description": "Jardin Jnan Sbil à Fès : un parc ombragé entre Fès el-Bali et Fès el-Jdid, avec bassins, palmiers et bambous, près de Bab Boujloud. Réservez un taxi sur WhatsApp.",
      "h1": "Le jardin Jnan Sbil, poumon vert de Fès",
      "intro": "Le jardin Jnan Sbil est le grand parc public de Fès, entre la vieille médina de Fès el-Bali et le quartier royal de Fès el-Jdid. Allées ombragées, bassins, palmiers et bambous en font l'endroit idéal pour souffler après l'agitation des souks. Les Fassis viennent s'y promener et bavarder, ce qui lui donne une ambiance simple et conviviale.",
      "sections": [
        {
          "heading": "Histoire du jardin Jnan Sbil",
          "paragraphs": [
            "Jnan Sbil, qu'on appelle aussi jardin de Boujloud, était autrefois un jardin royal lié au quartier du palais, avant d'être ouvert aux habitants de Fès. Ses bassins et ses canaux sont alimentés par l'eau de l'oued Fès, la même qui alimente depuis longtemps les fontaines et les ateliers de la médina.",
            "Le jardin a été restauré ces dernières années : allées, fontaines et plantations ont retrouvé leur éclat, et c'est aujourd'hui l'un des espaces verts les mieux entretenus de la ville."
          ]
        },
        {
          "heading": "Que voir au jardin Jnan Sbil ?",
          "paragraphs": [
            "Le cœur du jardin est un grand bassin avec jet d'eau, entouré de hauts palmiers et de bancs. Autour, les allées traversent des avenues d'arbres, des massifs fleuris, une épaisse bambouseraie et des coins tranquilles ponctués de petites fontaines. Canards et oiseaux vivent près de l'eau, et l'ombre est précieuse aux beaux jours.",
            "Repérez la vieille noria près des remparts, souvenir de l'importance de la rivière pour la ville. Le jardin est presque plat, donc facile pour les enfants comme pour les voyageurs âgés.",
            "Des bancs bordent les grandes allées et, aux beaux jours, l'ombre des vieux arbres garde l'air bien plus frais que dans les rues voisines. On y croise des étudiants qui révisent, des couples qui bavardent et des grands-parents qui surveillent les enfants : une jolie scène de la vie quotidienne à Fès."
          ]
        },
        {
          "heading": "Nos conseils de visite",
          "paragraphs": [
            "Venez le matin pour le calme et le chant des oiseaux, ou en fin d'après-midi, quand les familles arrivent et que la lumière se dore. C'est un parc local : tenue correcte et attitude respectueuse sont de mise. Les conditions d'accès et les horaires peuvent changer, vérifiez sur place avant d'y aller.",
            "Prenez une bouteille d'eau et asseyez-vous sur un banc : Jnan Sbil n'est pas un site à cocher en vitesse, mais un lieu pour ralentir entre deux visites.",
            "Le jardin plaît aussi aux photographes : reflets des palmiers dans le grand bassin, lumière filtrée par les bambous, silhouettes des remparts en arrière-plan. Restez discret si vous photographiez des familles."
          ]
        },
        {
          "heading": "Jnan Sbil, Boujloud et Fès el-Jdid",
          "paragraphs": [
            "Le jardin est à deux pas de Bab Boujloud, la porte bleue de la médina : il se combine naturellement avec une journée à Fès el-Bali. De l'autre côté, la grande rue de Fès el-Jdid mène au Mellah et aux portes dorées du palais royal. Relier Boujloud au palais en passant par le jardin est l'une des plus jolies balades de Fès."
          ]
        },
        {
          "heading": "Comment aller au jardin Jnan Sbil ?",
          "paragraphs": [
            "Le plus simple est de prendre un taxi privé depuis votre riad ou votre hôtel à Fès, ou depuis l'aéroport, avec une dépose près de Bab Boujloud ou à l'entrée du jardin."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouve le jardin Jnan Sbil à Fès ?",
          "a": "Entre la vieille médina de Fès el-Bali et Fès el-Jdid, à quelques pas de Bab Boujloud, la porte bleue."
        },
        {
          "q": "L'entrée du jardin Jnan Sbil est-elle payante ?",
          "a": "C'est un parc public. Les conditions d'accès et les horaires peuvent changer : renseignez-vous sur place avant votre visite."
        },
        {
          "q": "Le jardin Jnan Sbil vaut-il le détour ?",
          "a": "Oui, c'est l'espace vert le plus agréable de Fès, parfait pour une pause à l'ombre entre bassins, palmiers et bambous."
        },
        {
          "q": "Que visiter près du jardin Jnan Sbil ?",
          "a": "Bab Boujloud et la médina d'un côté, le Mellah et les portes du palais royal de Fès el-Jdid de l'autre."
        }
      ]
    }
  },
  "sefrou-bhalil": {
    "en": {
      "name": "Sefrou and Bhalil",
      "title": "Sefrou and Bhalil: Medina, Waterfall and Cave Houses | AtlasTaxiTransfers",
      "description": "Sefrou and Bhalil from Fes: an old medina and waterfall, then a hill village of cave houses in the Middle Atlas foothills. Book a private taxi on WhatsApp.",
      "h1": "Sefrou and Bhalil: an easy escape from Fes",
      "intro": "Sefrou and Bhalil are two small towns in the foothills of the Middle Atlas, an easy escape from Fes. Sefrou has a well-kept old medina, a river and a waterfall in a green setting, while Bhalil is famous for its cave houses dug into the hillside. Together they show a quieter, more rural side of the region.",
      "sections": [
        {
          "heading": "Sefrou, Morocco: an old medina by the river",
          "paragraphs": [
            "Sefrou is one of the old towns of the Fes region, built along a river that runs right through its walled medina. Its lanes, small bridges, gates and markets feel authentic and relaxed, with very few tourists compared to Fes. The town long had an important Jewish community, and its old mellah is part of the medina.",
            "Sefrou is also known for its cherries. The orchards around the town give their name to a traditional cherry festival, a popular local celebration; ask about it when you plan your trip.",
            "Take time to sit in a café near one of the gates and watch the town go by: farmers bringing produce from the surrounding countryside, artisans in their workshops and children on their way to school. Sefrou is best enjoyed slowly, without a fixed programme."
          ]
        },
        {
          "heading": "Sefrou waterfalls",
          "paragraphs": [
            "A short walk above the town, the river drops into a small waterfall surrounded by trees, a favourite picnic spot for local families. The flow varies a lot with the season: it is at its best after rain and in spring, and can be thin at the end of a dry summer. The path is easy but can be slippery near the water."
          ]
        },
        {
          "heading": "Bhalil cave houses",
          "paragraphs": [
            "Bhalil is a hill village with colourful houses climbing the slope. Its originality lies in its cave dwellings: rooms dug into the soft rock, with built façades in front, many of them still lived in. Some families welcome visitors into their troglodyte homes for a look and a mint tea, a simple and warm moment of local life.",
            "The lanes are steep with steps, so wear good shoes. Be respectful when taking photos of houses and people, and always ask first.",
            "From the upper lanes of Bhalil, the view opens over olive groves and the plain towards Fes, a peaceful landscape that changes colour with the seasons."
          ]
        },
        {
          "heading": "Tips for a Sefrou and Bhalil day trip",
          "paragraphs": [
            "Spring is the greenest season, with blossom and fresh countryside, while autumn is mild and pleasant. Winters can be cold and wet in the foothills, so bring a warm layer. A local guide helps to find the cave houses open to visitors in Bhalil and the best corners of the Sefrou medina.",
            "Both towns combine well in a single outing, and you can extend the trip towards Ifrane and the cedar forests of the Middle Atlas."
          ]
        },
        {
          "heading": "Getting to Sefrou and Bhalil",
          "paragraphs": [
            "Sefrou and Bhalil are easiest to reach by private taxi from Fes or from the airport, with a driver who can take you from one town to the other."
          ]
        }
      ],
      "faq": [
        {
          "q": "What are the Bhalil cave houses?",
          "a": "They are homes partly dug into the rock of the hillside, with built façades in front. Many are still lived in, and some families welcome visitors."
        },
        {
          "q": "What is there to do in Sefrou?",
          "a": "Walk through the old medina by the river, explore the former mellah and the markets, and visit the small waterfall just above town."
        },
        {
          "q": "Is Sefrou worth visiting from Fes?",
          "a": "Yes, for a quiet, authentic small-town atmosphere, especially when combined with Bhalil and its cave houses."
        },
        {
          "q": "What is the Sefrou cherry festival?",
          "a": "A traditional local celebration of the cherry harvest in the orchards around Sefrou. Dates change, so check them before planning your visit."
        }
      ]
    },
    "fr": {
      "name": "Sefrou et Bhalil",
      "title": "Sefrou et Bhalil : médina, cascade et troglodytes | AtlasTaxiTransfers",
      "description": "Sefrou et Bhalil depuis Fès : une vieille médina et sa cascade, puis un village aux maisons troglodytes au pied du Moyen Atlas. Réservez un taxi sur WhatsApp.",
      "h1": "Sefrou et Bhalil, une échappée au pied du Moyen Atlas",
      "intro": "Sefrou et Bhalil sont deux petites villes nichées au pied du Moyen Atlas, parfaites pour une échappée depuis Fès. Sefrou séduit par sa vieille médina traversée par une rivière et sa cascade dans un écrin de verdure ; Bhalil, par ses maisons troglodytes creusées dans la colline. Ensemble, elles dévoilent un visage plus calme et plus rural de la région.",
      "sections": [
        {
          "heading": "Sefrou, une médina au fil de l'eau",
          "paragraphs": [
            "Sefrou est l'une des vieilles villes de la région de Fès, bâtie le long d'une rivière qui traverse sa médina fortifiée. Ruelles, petits ponts, portes et marchés y gardent une atmosphère authentique et paisible, loin de la foule de Fès. La ville a longtemps abrité une importante communauté juive, et son ancien mellah fait partie de la médina.",
            "Sefrou est aussi la ville des cerises : ses vergers ont donné naissance à un festival des cerises traditionnel, une fête locale très populaire. Renseignez-vous sur sa date en préparant votre voyage.",
            "Prenez le temps de vous asseoir dans un café près d'une porte et de regarder la ville vivre : paysans venus vendre leurs produits, artisans dans leurs échoppes, enfants sur le chemin de l'école. Sefrou se savoure lentement, sans programme figé."
          ]
        },
        {
          "heading": "La cascade de Sefrou",
          "paragraphs": [
            "Un peu au-dessus de la ville, la rivière tombe en une petite cascade entourée d'arbres, lieu de pique-nique apprécié des familles. Le débit varie beaucoup selon la saison : la cascade est plus belle après les pluies et au printemps, et peut être maigre à la fin d'un été sec. Le sentier est facile mais parfois glissant près de l'eau."
          ]
        },
        {
          "heading": "Bhalil et ses maisons troglodytes",
          "paragraphs": [
            "Bhalil est un village perché aux maisons colorées qui escaladent la pente. Sa particularité : des habitations troglodytes, des pièces creusées dans la roche tendre devant lesquelles on a bâti des façades, souvent encore habitées. Certaines familles ouvrent leur maison aux visiteurs le temps d'un coup d'œil et d'un thé à la menthe, un moment simple et chaleureux.",
            "Les ruelles sont raides et pleines de marches : prévoyez de bonnes chaussures. Soyez discret avec l'appareil photo et demandez toujours avant de photographier une maison ou une personne.",
            "Depuis les ruelles hautes de Bhalil, la vue s'ouvre sur les oliveraies et la plaine en direction de Fès, un paysage paisible qui change de couleur au fil des saisons."
          ]
        },
        {
          "heading": "Visiter Sefrou et Bhalil : nos conseils",
          "paragraphs": [
            "Le printemps est la saison la plus verte, avec les arbres en fleurs, et l'automne reste doux et agréable. L'hiver peut être froid et humide au pied des montagnes : emportez une petite laine. Un guide local aide à trouver les maisons troglodytes qui se visitent à Bhalil et les plus beaux recoins de la médina de Sefrou.",
            "Les deux villes se visitent facilement ensemble, et l'on peut prolonger vers Ifrane et les forêts de cèdres du Moyen Atlas."
          ]
        },
        {
          "heading": "Comment aller à Sefrou et Bhalil depuis Fès ?",
          "paragraphs": [
            "Le plus simple est de prendre un taxi privé depuis Fès ou depuis l'aéroport, avec un chauffeur qui vous conduit d'une ville à l'autre."
          ]
        }
      ],
      "faq": [
        {
          "q": "Que sont les maisons troglodytes de Bhalil ?",
          "a": "Ce sont des habitations en partie creusées dans la roche de la colline, avec une façade construite devant. Beaucoup sont encore habitées, et certaines familles accueillent les visiteurs."
        },
        {
          "q": "Que visiter à Sefrou ?",
          "a": "La vieille médina au bord de la rivière, l'ancien mellah, les marchés et la petite cascade juste au-dessus de la ville."
        },
        {
          "q": "Sefrou vaut-elle le détour depuis Fès ?",
          "a": "Oui, pour son ambiance de petite ville authentique et tranquille, surtout combinée avec Bhalil et ses maisons troglodytes."
        },
        {
          "q": "Qu'est-ce que le festival des cerises de Sefrou ?",
          "a": "Une fête traditionnelle qui célèbre la récolte des cerises des vergers de Sefrou. Sa date change chaque année : vérifiez-la avant de prévoir votre visite."
        }
      ]
    }
  },
  "moulay-yacoub": {
    "en": {
      "name": "Moulay Yacoub hot springs",
      "title": "Moulay Yacoub Hot Springs: Thermal Baths near Fes | AtlasTaxiTransfers",
      "description": "Moulay Yacoub hot springs near Fes: a hillside spa village with sulphur baths, a traditional hammam and a modern spa. Tips to visit. Book a taxi on WhatsApp.",
      "h1": "Moulay Yacoub hot springs, the spa village of Fes",
      "intro": "The Moulay Yacoub hot springs are the best-known thermal baths in the Fes region. In a village clinging to a hillside, naturally hot, sulphur-rich water flows into traditional public baths and a modern spa. Moroccans have come here for generations to relax and to treat aching joints and skin problems.",
      "sections": [
        {
          "heading": "Moulay Yacoub: a village built around a spring",
          "paragraphs": [
            "The village grew around its spring and takes its name from a local saint. White houses, hotels and small shops line the steep lanes that lead down to the baths. On the way you will notice the smell of sulphur, the sign of the mineral water that has made the town's reputation.",
            "The water comes out of the ground already very hot and is used in the baths without heating. It is traditionally recommended for rheumatism, joint pain, respiratory problems and some skin conditions."
          ]
        },
        {
          "heading": "Moulay Yacoub thermal baths and hammam",
          "paragraphs": [
            "There are two main ways to enjoy the water. The traditional baths, a lively public hammam with separate areas for men and women, offer a very local experience: hot pools, washing areas and a busy, friendly atmosphere. Bring your own towel, flip-flops and a change of clothes.",
            "The modern thermal spa, a little apart from the old village, offers a calmer, more comfortable setting with indoor pools, treatments, massages and medical care programmes. It suits travellers who prefer privacy and a more international standard.",
            "Whichever option you choose, plan a quiet rest after bathing. The heat and the minerals are relaxing but tiring, and many visitors like to sit on a terrace with a mint tea before heading back to Fes."
          ]
        },
        {
          "heading": "Moulay Yacoub spa tips",
          "paragraphs": [
            "The water is very hot and rich in minerals, so start with short soaks, drink water and get out if you feel dizzy. People with heart problems, high blood pressure, pregnancy or other health conditions should ask a doctor before bathing. Remove silver jewellery, which the sulphur may darken.",
            "Prices, treatments and opening hours change, so check them with the baths or the spa before going. The village is pleasant all year, and a hot soak is especially welcome in the cooler months."
          ]
        },
        {
          "heading": "Combining Moulay Yacoub with Fes",
          "paragraphs": [
            "Moulay Yacoub makes a relaxing half-day after the intense visits of the Fes medina. You can spend the morning in the souks, then unwind in the baths, or stop on the way to or from Meknes and Volubilis. The hills around the village offer wide views over the countryside.",
            "Families often come for a full day, combining the baths with a simple lunch in one of the small restaurants of the village. Some travellers following a longer cure stay in the hotels around the spa, where they can bathe several times without travelling back and forth."
          ]
        },
        {
          "heading": "Getting to Moulay Yacoub",
          "paragraphs": [
            "Moulay Yacoub is easiest to reach by private taxi from Fes or from the airport, with a drop-off close to the baths or the spa."
          ]
        }
      ],
      "faq": [
        {
          "q": "What are the Moulay Yacoub hot springs known for?",
          "a": "For their naturally hot, sulphur-rich water, traditionally used for rheumatism, joint pain and some skin problems."
        },
        {
          "q": "Is there a hammam at Moulay Yacoub?",
          "a": "Yes, the traditional public baths work like a large hammam with separate areas for men and women. There is also a modern spa."
        },
        {
          "q": "How much do the Moulay Yacoub baths cost?",
          "a": "Prices differ between the public baths and the modern spa and they change, so check them on site or with the spa before your visit."
        },
        {
          "q": "Is Moulay Yacoub good for a day trip from Fes?",
          "a": "Yes, it is an easy, relaxing trip from Fes, ideal after a few days of sightseeing in the medina."
        }
      ]
    },
    "fr": {
      "name": "Thermes de Moulay Yacoub",
      "title": "Moulay Yacoub : thermes et sources chaudes près de Fès | AtlasTaxiTransfers",
      "description": "Moulay Yacoub, les thermes près de Fès : un village thermal à flanc de colline, bains sulfureux, hammam traditionnel et spa moderne. Réservez un taxi sur WhatsApp.",
      "h1": "Moulay Yacoub, les thermes et sources chaudes de Fès",
      "intro": "Moulay Yacoub et ses thermes forment la station thermale la plus connue de la région de Fès. Dans un village accroché à la colline, une eau naturellement chaude et soufrée alimente des bains traditionnels et un spa moderne. Depuis des générations, les Marocains y viennent se détendre et soigner leurs articulations ou leur peau.",
      "sections": [
        {
          "heading": "Moulay Yacoub, un village né d'une source",
          "paragraphs": [
            "Le village s'est développé autour de sa source et porte le nom d'un saint local. Maisons blanches, hôtels et petites boutiques bordent les ruelles en pente qui descendent vers les bains. En chemin, l'odeur de soufre trahit l'eau minérale qui a fait la réputation du lieu.",
            "L'eau jaillit déjà très chaude et alimente les bains sans être chauffée. On la recommande traditionnellement pour les rhumatismes, les douleurs articulaires, certains troubles respiratoires et des problèmes de peau."
          ]
        },
        {
          "heading": "Les thermes et le hammam de Moulay Yacoub",
          "paragraphs": [
            "Deux façons de profiter de l'eau. Les bains traditionnels, un grand hammam public avec des espaces séparés pour les hommes et les femmes, offrent une expérience très locale : bassins chauds, espaces de lavage et ambiance animée et conviviale. Apportez serviette, sandales et vêtements de rechange.",
            "Le spa thermal moderne, un peu à l'écart du vieux village, propose un cadre plus calme et confortable : piscines couvertes, soins, massages et programmes de cure thermale encadrés. Il convient aux voyageurs qui préfèrent l'intimité et un standard plus international.",
            "Quelle que soit l'option choisie, prévoyez un moment de repos après le bain. La chaleur et les minéraux détendent mais fatiguent, et beaucoup de visiteurs aiment s'asseoir en terrasse devant un thé à la menthe avant de rentrer à Fès."
          ]
        },
        {
          "heading": "Cure thermale à Moulay Yacoub : nos conseils",
          "paragraphs": [
            "L'eau est très chaude et riche en minéraux : commencez par de courts bains, buvez de l'eau et sortez si vous sentez un malaise. En cas de problème cardiaque, d'hypertension, de grossesse ou d'autre souci de santé, demandez l'avis d'un médecin avant de vous baigner. Retirez vos bijoux en argent, que le soufre peut noircir.",
            "Tarifs, soins et horaires évoluent : vérifiez-les auprès des bains ou du spa avant d'y aller. Le village est agréable toute l'année, et un bain chaud est particulièrement apprécié à la saison fraîche."
          ]
        },
        {
          "heading": "Moulay Yacoub et Fès",
          "paragraphs": [
            "Moulay Yacoub offre une demi-journée de détente après les visites intenses de la médina de Fès. On peut passer la matinée dans les souks puis se relaxer aux bains, ou s'y arrêter en allant vers Meknès et Volubilis. Les collines autour du village offrent de larges vues sur la campagne.",
            "Les familles viennent souvent pour la journée et associent les bains à un déjeuner simple dans l'un des petits restaurants du village. Ceux qui suivent une cure plus longue logent dans les hôtels autour du spa, ce qui permet de se baigner plusieurs fois sans multiplier les trajets."
          ]
        },
        {
          "heading": "Comment aller à Moulay Yacoub ?",
          "paragraphs": [
            "Le plus simple est de prendre un taxi privé depuis Fès ou depuis l'aéroport, avec une dépose près des bains ou du spa."
          ]
        }
      ],
      "faq": [
        {
          "q": "Pourquoi les thermes de Moulay Yacoub sont-ils connus ?",
          "a": "Pour leur eau naturellement chaude et soufrée, traditionnellement utilisée contre les rhumatismes, les douleurs articulaires et certains problèmes de peau."
        },
        {
          "q": "Y a-t-il un hammam à Moulay Yacoub ?",
          "a": "Oui, les bains traditionnels fonctionnent comme un grand hammam public, avec des espaces séparés pour les hommes et les femmes. Il existe aussi un spa moderne."
        },
        {
          "q": "Quel est le prix du hammam de Moulay Yacoub ?",
          "a": "Les tarifs diffèrent entre les bains publics et le spa moderne, et ils changent : vérifiez-les sur place ou auprès du spa avant votre visite."
        },
        {
          "q": "Peut-on faire Moulay Yacoub dans la journée depuis Fès ?",
          "a": "Oui, c'est une sortie facile et reposante depuis Fès, idéale après quelques jours de visites dans la médina."
        }
      ]
    }
  },
  "mohammed-v-mausoleum": {
    "en": {
      "name": "Mohammed V Mausoleum",
      "title": "Mausoleum of Mohammed V Rabat: History and Visit | AtlasTaxiTransfers",
      "description": "Mausoleum of Mohammed V in Rabat: the royal tombs in white marble facing the Hassan Tower, the royal guards, dress code and visit tips. Book a taxi on WhatsApp.",
      "h1": "The Mausoleum of Mohammed V, Rabat's royal tomb",
      "intro": "The Mausoleum of Mohammed V in Rabat is the resting place of the king who led Morocco to independence, and of his two sons. Its white marble walls and green tiled roof face the Hassan Tower across a wide esplanade above the Bou Regreg river. Guarded by the royal guard in ceremonial uniform, it is one of the most symbolic places in the country.",
      "sections": [
        {
          "heading": "Mausoleum of Mohammed V history",
          "paragraphs": [
            "Mohammed V was sultan, then king of Morocco, and a central figure of the struggle for independence, obtained in 1956. After his death in 1961, a mausoleum was built in his honour on the Hassan esplanade, facing the unfinished Almohad minaret, a place full of meaning in the history of Rabat.",
            "The mausoleum also holds the tombs of his sons, King Hassan II and Prince Moulay Abdallah. For Moroccans it is a place of memory and respect, visited by families, schools and official delegations.",
            "His return from exile shortly before independence was greeted with immense popular joy, and his memory is still deeply respected across the country. Many Moroccans make a point of visiting the mausoleum when they come to the capital."
          ]
        },
        {
          "heading": "Inside the Mohammed V Mausoleum",
          "paragraphs": [
            "The building combines traditional Moroccan arts with a monumental scale: white marble outside, a pyramid-shaped roof of green tiles, and inside a richly decorated hall with carved plaster, zellige tilework, carved wood and a gilded ceiling. Visitors look down onto the royal tomb from a gallery that runs around the hall.",
            "Below, a reader often recites the Quran next to the tomb, which adds to the calm and solemn atmosphere. Speak quietly and move slowly around the gallery."
          ]
        },
        {
          "heading": "The royal guards and the esplanade",
          "paragraphs": [
            "At the entrances stand the royal guards, some on horseback, in their red and white ceremonial uniforms. They are among the most photographed sights of Rabat; photos are generally accepted from a respectful distance, but do not touch the guards or the horses.",
            "On the esplanade, the stumps of the columns of the great unfinished mosque lead your eye to the Hassan Tower. The view over the Bou Regreg towards Salé is lovely at the end of the day."
          ]
        },
        {
          "heading": "Mausoleum of Mohammed V dress code and tips",
          "paragraphs": [
            "Dress respectfully: cover shoulders and knees, and avoid beachwear. Keep a quiet attitude inside and follow the instructions of the guards. Entry conditions and opening hours can change, so check on site before going.",
            "Morning and late afternoon offer softer light and fewer groups. The esplanade is open and sunny, so a hat and water are useful in summer."
          ]
        },
        {
          "heading": "Nearby places and getting there",
          "paragraphs": [
            "The mausoleum shares its esplanade with the Hassan Tower and is a short drive from the Chellah, the Kasbah of the Udayas and the medina of Rabat. It is easiest by private taxi from your hotel in Rabat or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Who is buried in the Mausoleum of Mohammed V?",
          "a": "King Mohammed V, who led Morocco to independence, and his two sons, King Hassan II and Prince Moulay Abdallah."
        },
        {
          "q": "Can you go inside the Mausoleum of Mohammed V?",
          "a": "Yes, visitors can enter and look down onto the royal tomb from a gallery, in a calm and respectful way. Entry conditions can change, so check on site."
        },
        {
          "q": "What is the dress code for the Mausoleum of Mohammed V?",
          "a": "Modest clothing covering shoulders and knees, and a quiet attitude inside. Follow the guards' instructions."
        },
        {
          "q": "Is the Mausoleum of Mohammed V next to the Hassan Tower?",
          "a": "Yes, they face each other on the same esplanade above the Bou Regreg, so you visit both together."
        }
      ]
    },
    "fr": {
      "name": "Mausolée Mohammed V",
      "title": "Mausolée Mohammed V à Rabat : histoire et visite | AtlasTaxiTransfers",
      "description": "Mausolée Mohammed V à Rabat : les tombeaux royaux de marbre blanc face à la tour Hassan, la garde royale, la tenue et nos conseils. Réservez un taxi sur WhatsApp.",
      "h1": "Le mausolée Mohammed V, tombeau royal de Rabat",
      "intro": "Le mausolée Mohammed V, à Rabat, abrite le tombeau du roi qui a conduit le Maroc à l'indépendance, ainsi que ceux de ses deux fils. Ses murs de marbre blanc et son toit de tuiles vertes font face à la tour Hassan, sur une vaste esplanade dominant le Bou Regreg. Gardé par la garde royale en tenue d'apparat, c'est l'un des lieux les plus symboliques du pays.",
      "sections": [
        {
          "heading": "Histoire du mausolée Mohammed V",
          "paragraphs": [
            "Mohammed V fut sultan puis roi du Maroc, et une figure centrale de la lutte pour l'indépendance, obtenue en 1956. Après sa mort en 1961, un mausolée fut élevé en son honneur sur l'esplanade Hassan, face au minaret almohade inachevé, un lieu chargé de sens dans l'histoire de Rabat.",
            "Le mausolée abrite aussi les tombeaux de ses fils, le roi Hassan II et le prince Moulay Abdallah. Pour les Marocains, c'est un lieu de mémoire et de recueillement, visité par les familles, les écoles et les délégations officielles.",
            "Son retour d'exil, peu avant l'indépendance, fut accueilli par une immense ferveur populaire, et sa mémoire reste profondément respectée dans tout le pays. Beaucoup de Marocains tiennent à visiter le mausolée lorsqu'ils viennent dans la capitale."
          ]
        },
        {
          "heading": "L'intérieur du mausolée Mohammed V",
          "paragraphs": [
            "L'édifice marie les arts traditionnels marocains à une échelle monumentale : marbre blanc à l'extérieur, toit pyramidal de tuiles vertes et, à l'intérieur, une salle richement décorée de plâtre sculpté, de zelliges, de bois ciselé et d'un plafond doré. Les visiteurs regardent le tombeau royal depuis une galerie qui fait le tour de la salle.",
            "En contrebas, un lecteur récite souvent le Coran près du tombeau, ce qui renforce l'atmosphère calme et solennelle. Parlez à voix basse et avancez lentement dans la galerie."
          ]
        },
        {
          "heading": "La garde royale et l'esplanade",
          "paragraphs": [
            "Aux entrées se tiennent les gardes royaux, certains à cheval, en uniforme d'apparat rouge et blanc. Ils comptent parmi les images les plus photographiées de Rabat : les photos sont en général acceptées à distance respectueuse, mais ne touchez ni les gardes ni les chevaux.",
            "Sur l'esplanade, les tronçons de colonnes de la grande mosquée inachevée guident le regard vers la tour Hassan. La vue sur le Bou Regreg et Salé est superbe en fin de journée."
          ]
        },
        {
          "heading": "Visite du mausolée Mohammed V : tenue et conseils",
          "paragraphs": [
            "Adoptez une tenue correcte, épaules et genoux couverts, sans tenue de plage. Gardez une attitude discrète à l'intérieur et suivez les consignes des gardes. Les conditions d'accès et les horaires peuvent changer : vérifiez sur place avant d'y aller.",
            "Le matin et la fin d'après-midi offrent une lumière plus douce et moins de groupes. L'esplanade est très ensoleillée : chapeau et eau sont utiles en été."
          ]
        },
        {
          "heading": "Autour du mausolée et comment y aller",
          "paragraphs": [
            "Le mausolée partage son esplanade avec la tour Hassan, non loin du Chellah, de la kasbah des Oudayas et de la médina de Rabat. Le plus simple est d'y aller en taxi privé depuis votre hôtel à Rabat ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qui est enterré dans le mausolée Mohammed V ?",
          "a": "Le roi Mohammed V, artisan de l'indépendance du Maroc, et ses deux fils, le roi Hassan II et le prince Moulay Abdallah."
        },
        {
          "q": "Peut-on visiter l'intérieur du mausolée Mohammed V ?",
          "a": "Oui, on entre et on regarde le tombeau royal depuis une galerie, dans le calme et le respect. Les conditions d'accès peuvent changer : vérifiez sur place."
        },
        {
          "q": "Quelle tenue pour visiter le mausolée Mohammed V ?",
          "a": "Une tenue sobre couvrant épaules et genoux, et une attitude discrète à l'intérieur. Suivez les consignes des gardes."
        },
        {
          "q": "Le mausolée Mohammed V est-il à côté de la tour Hassan ?",
          "a": "Oui, ils se font face sur la même esplanade au-dessus du Bou Regreg : on visite les deux ensemble."
        }
      ]
    }
  },
  "sale": {
    "en": {
      "name": "Salé",
      "title": "Salé Morocco: Medina, Great Mosque and Marina | AtlasTaxiTransfers",
      "description": "Salé, Morocco: Rabat's twin city across the Bou Regreg, its walled medina, Great Mosque area, Bab Mrisa gate and marina. Book a private taxi on WhatsApp.",
      "h1": "Salé, Morocco: Rabat's old twin city",
      "intro": "Salé, Morocco, faces Rabat across the mouth of the Bou Regreg river, but it has kept a very different personality. Its walled medina is more traditional and far less touristy than the one of the capital, with busy souks, old monuments and a strong local identity. A visit to Salé shows another side of the Rabat region.",
      "sections": [
        {
          "heading": "Salé history: corsairs and scholars",
          "paragraphs": [
            "Salé is one of the old cities of the Atlantic coast and long had a reputation as a city of learning and religion. In the 17th century it became famous as a base of the corsairs of the Bou Regreg, the Sallee Rovers, whose ships raided merchant vessels far into the Atlantic. The memory of this adventurous past is still part of the city's identity.",
            "Over the centuries Salé and Rabat grew side by side, each on its own bank of the river. Today they form a single urban area linked by bridges and the tramway, while Salé keeps the atmosphere of a separate old town."
          ]
        },
        {
          "heading": "The Salé medina and its monuments",
          "paragraphs": [
            "The medina of Salé is enclosed by long walls with several gates. The most impressive is Bab Mrisa, a huge arched gate on the side of the old port, one of the landmarks of the city. Inside, lanes lead to the souks of craftsmen, spice sellers and food stalls, where daily life goes on much as before.",
            "In the upper part of the medina stands the Great Mosque of Salé, one of the largest mosques in Morocco, which only Muslims may enter. Right next to it, the Marinid madrasa, a former Quranic school with carved wood, plaster and zellige around a small courtyard, can usually be visited. Further on, the medina opens onto the sea, with its old cemetery and the shrine of Sidi Abdallah ben Hassoun, the patron saint of Salé, honoured each year by a famous candle procession."
          ]
        },
        {
          "heading": "Things to do in Salé, Morocco",
          "paragraphs": [
            "Beyond the medina, the marina of Bouregreg on the Salé bank is a pleasant place to walk, with restaurants and boats facing the Kasbah of the Udayas across the river. Small rowing boats still ferry people across the Bou Regreg, a fun way to see both cities from the water.",
            "Salé is also home to the Rabat-Salé airport, so it is often the first place travellers see when they arrive in the capital region."
          ]
        },
        {
          "heading": "Tips for visiting Salé",
          "paragraphs": [
            "The medina is very local: dress modestly, keep valuables close and ask before photographing people. A local guide helps you find the madrasa and the hidden corners of the old town. Entrance prices and opening hours of the monuments change, so check on site before going.",
            "Mornings are the liveliest time in the souks. Combine Salé with the Kasbah of the Udayas, the Hassan Tower and the medina of Rabat across the river."
          ]
        },
        {
          "heading": "Getting to Salé",
          "paragraphs": [
            "Salé is easiest by private taxi from your hotel in Rabat or from the airport, with a drop-off at the gate of the medina or at the marina."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is there to do in Salé, Morocco?",
          "a": "Walk through the walled medina and its souks, see Bab Mrisa and the area of the Great Mosque, visit the Marinid madrasa and stroll along the marina facing Rabat."
        },
        {
          "q": "Is Salé the same city as Rabat?",
          "a": "No. Salé is a separate city on the other bank of the Bou Regreg, but the two form one urban area linked by bridges and the tramway."
        },
        {
          "q": "Can tourists enter the Great Mosque of Salé?",
          "a": "No, as in most Moroccan mosques, only Muslims may enter. The nearby Marinid madrasa can usually be visited."
        },
        {
          "q": "Is Salé worth visiting from Rabat?",
          "a": "Yes, for its authentic, little-visited medina, its history of corsairs and the views of Rabat from the river bank."
        }
      ]
    },
    "fr": {
      "name": "Salé",
      "title": "Salé, Maroc : médina, grande mosquée et marina | AtlasTaxiTransfers",
      "description": "Salé au Maroc : la ville jumelle de Rabat sur l'autre rive du Bou Regreg, sa médina fortifiée, la grande mosquée, Bab Mrisa et la marina. Taxi privé sur WhatsApp.",
      "h1": "Salé, la vieille ville jumelle de Rabat",
      "intro": "Salé fait face à Rabat, de l'autre côté de l'embouchure du Bou Regreg, mais la ville a gardé une personnalité bien à elle. Sa médina fortifiée, plus traditionnelle et bien moins touristique que celle de la capitale, abrite des souks animés, de vieux monuments et une forte identité locale. Visiter Salé, c'est découvrir une autre facette de la région de Rabat.",
      "sections": [
        {
          "heading": "Histoire de Salé : corsaires et savants",
          "paragraphs": [
            "Salé est l'une des vieilles cités de la côte atlantique, longtemps réputée pour ses savants et sa vie religieuse. Au XVIIe siècle, elle devient célèbre comme base des corsaires du Bou Regreg, les « corsaires de Salé », dont les navires attaquaient les vaisseaux marchands loin dans l'Atlantique. Ce passé aventureux fait toujours partie de l'identité de la ville.",
            "Au fil des siècles, Salé et Rabat ont grandi côte à côte, chacune sur sa rive. Elles forment aujourd'hui une même agglomération reliée par des ponts et le tramway, mais Salé garde l'atmosphère d'une vieille ville à part."
          ]
        },
        {
          "heading": "La médina de Salé et ses monuments",
          "paragraphs": [
            "La médina de Salé est enserrée de longues murailles percées de plusieurs portes. La plus impressionnante est Bab Mrisa, une immense porte en arc du côté de l'ancien port, l'un des emblèmes de la ville. À l'intérieur, les ruelles mènent aux souks des artisans, des épiciers et des marchands de nourriture, où la vie suit son cours comme autrefois.",
            "Dans la partie haute de la médina s'élève la grande mosquée de Salé, l'une des plus vastes du Maroc, réservée aux musulmans. Juste à côté, la médersa mérinide, ancienne école coranique ornée de bois sculpté, de plâtre ciselé et de zelliges autour d'un petit patio, se visite en général. Plus loin, la médina s'ouvre sur l'océan, avec son vieux cimetière et le sanctuaire de Sidi Abdallah ben Hassoun, saint patron de Salé, honoré chaque année par une célèbre procession des cierges."
          ]
        },
        {
          "heading": "Que voir à Salé ?",
          "paragraphs": [
            "Hors de la médina, la marina du Bouregreg, côté Salé, invite à la promenade, avec ses restaurants et ses bateaux face à la kasbah des Oudayas. De petites barques font encore traverser le Bou Regreg : une jolie façon de voir les deux villes depuis l'eau.",
            "Salé accueille aussi l'aéroport de Rabat-Salé : c'est souvent le premier endroit que découvrent les voyageurs en arrivant dans la région de la capitale."
          ]
        },
        {
          "heading": "Visiter Salé : nos conseils",
          "paragraphs": [
            "La médina est très locale : tenue sobre, objets de valeur bien rangés, et demandez avant de photographier quelqu'un. Un guide local aide à trouver la médersa et les recoins cachés de la vieille ville. Les tarifs et les horaires des monuments évoluent : vérifiez sur place avant d'y aller.",
            "Le matin est le moment le plus animé dans les souks. Combinez Salé avec la kasbah des Oudayas, la tour Hassan et la médina de Rabat, sur l'autre rive."
          ]
        },
        {
          "heading": "Comment aller à Salé ?",
          "paragraphs": [
            "Le plus simple est de prendre un taxi privé depuis votre hôtel à Rabat ou depuis l'aéroport, avec une dépose à une porte de la médina ou à la marina."
          ]
        }
      ],
      "faq": [
        {
          "q": "Que voir à Salé au Maroc ?",
          "a": "La médina fortifiée et ses souks, Bab Mrisa, le quartier de la grande mosquée, la médersa mérinide et la marina face à Rabat."
        },
        {
          "q": "Salé et Rabat sont-elles la même ville ?",
          "a": "Non, Salé est une ville distincte sur l'autre rive du Bou Regreg, mais les deux forment une même agglomération reliée par des ponts et le tramway."
        },
        {
          "q": "Peut-on visiter la grande mosquée de Salé ?",
          "a": "Non, comme la plupart des mosquées du Maroc, elle est réservée aux musulmans. La médersa mérinide voisine se visite en général."
        },
        {
          "q": "Salé vaut-elle la visite depuis Rabat ?",
          "a": "Oui, pour sa médina authentique et peu fréquentée, son histoire de corsaires et la vue sur Rabat depuis la rive."
        }
      ]
    }
  },
  "mehdia-beach": {
    "en": {
      "name": "Mehdia beach",
      "title": "Mehdia Beach Kenitra: Surf, Kasbah and Sebou River | AtlasTaxiTransfers",
      "description": "Mehdia beach near Kenitra: a long Atlantic beach at the mouth of the Sebou, surf schools, the old kasbah and Sidi Boughaba lake. Book a taxi on WhatsApp.",
      "h1": "Mehdia beach, Kenitra's surf beach at the mouth of the Sebou",
      "intro": "Mehdia beach is the seaside of Kenitra, a long stretch of Atlantic sand where the Sebou river meets the ocean. Below an old kasbah on the hill, families come to swim and walk, while surfers ride the waves at the river mouth. It is an easy, very local escape from Rabat.",
      "sections": [
        {
          "heading": "Mehdia beach, Morocco",
          "paragraphs": [
            "The beach runs along the coast next to the small resort of Mehdia, with a promenade, cafés and fish restaurants. In summer it fills with Moroccan families on holiday, umbrellas and beach games; the rest of the year it is calm and wide open, ideal for long walks along the shore.",
            "The Atlantic here is powerful, with waves and currents that change with the tide. Swim only in supervised areas when lifeguards are present, and follow the flags.",
            "Along the seafront, small cafés serve mint tea and grilled sardines, and in the evening the promenade becomes a meeting place for local families. Outside the busy summer season, you may share the sand only with fishermen, surfers and a few walkers."
          ]
        },
        {
          "heading": "Mehdia surf: a spot for all levels",
          "paragraphs": [
            "Mehdia is one of the best-known surf spots between Rabat and Larache. The beach breaks and the jetty at the mouth of the Sebou create waves that suit beginners on the inside and more experienced surfers on bigger days. Several surf schools and clubs rent boards and wetsuits and give lessons.",
            "The waves depend on the swell and the wind, so check a surf forecast or ask a local school before you go. The water is cool most of the year, and a wetsuit is useful outside the summer months.",
            "Beginners should start with a lesson, as instructors know where the waves are gentle and where the currents near the jetty can be dangerous. Experienced surfers will find the spot more interesting in the cooler months, when the Atlantic swells are stronger."
          ]
        },
        {
          "heading": "Kasbah Mehdia and the Sebou",
          "paragraphs": [
            "On the hill above the river mouth stand the walls of Kasbah Mehdia, an old fortress that once guarded the entrance to the Sebou. Its gate and ramparts, partly in ruins, offer good views over the river, the port and the coastline, especially at sunset.",
            "The Sebou is one of the great rivers of Morocco, and you can watch fishing boats coming in and out of the estuary from the promenade."
          ]
        },
        {
          "heading": "Sidi Boughaba lake and nearby places",
          "paragraphs": [
            "Just inland, the lake of Sidi Boughaba is a protected wetland surrounded by woods, popular with birdwatchers for its water birds in the cooler months. It makes a quiet nature walk after the beach. Mehdia also combines with a day in Rabat or Salé, or with a trip further north to the lagoon of Moulay Bousselham."
          ]
        },
        {
          "heading": "Getting to Mehdia beach",
          "paragraphs": [
            "Mehdia beach is easiest by private taxi from Rabat, from Casablanca or from the airport, with a drop-off on the seafront."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Mehdia beach good for surfing?",
          "a": "Yes, it is a popular surf spot with waves for beginners and experienced surfers, and several surf schools rent equipment and give lessons."
        },
        {
          "q": "Where is Mehdia beach?",
          "a": "It is the beach of Kenitra, on the Atlantic coast north of Rabat, at the mouth of the Sebou river."
        },
        {
          "q": "Is it safe to swim at Mehdia beach?",
          "a": "Swim only in supervised areas when lifeguards are present and follow the flags, as waves and currents can be strong."
        },
        {
          "q": "What is Kasbah Mehdia?",
          "a": "An old fortress on the hill above the Sebou estuary, now partly in ruins, with views over the river and the coast."
        }
      ]
    },
    "fr": {
      "name": "Plage de Mehdia",
      "title": "Plage Mehdia Kénitra : surf, kasbah et embouchure du Sebou | AtlasTaxiTransfers",
      "description": "Plage Mehdia à Kénitra : une longue plage atlantique à l'embouchure du Sebou, écoles de surf, vieille kasbah et lac de Sidi Boughaba. Taxi privé sur WhatsApp.",
      "h1": "La plage de Mehdia, spot de surf de Kénitra",
      "intro": "La plage de Mehdia est le bord de mer de Kénitra, une longue bande de sable atlantique là où le Sebou rejoint l'océan. Sous une vieille kasbah perchée sur la colline, les familles viennent se baigner et se promener, tandis que les surfeurs glissent sur les vagues de l'embouchure. Une échappée simple et très locale depuis Rabat.",
      "sections": [
        {
          "heading": "La plage de Mehdia, côté Kénitra",
          "paragraphs": [
            "La plage longe la petite station de Mehdia, avec sa promenade, ses cafés et ses restaurants de poisson. L'été, elle se remplit de familles marocaines en vacances, de parasols et de jeux de plage ; le reste de l'année, elle est calme et immense, parfaite pour de longues balades au bord de l'eau.",
            "L'Atlantique est puissant ici, avec des vagues et des courants qui varient selon la marée. Baignez-vous uniquement dans les zones surveillées, en présence des maîtres-nageurs, et respectez les drapeaux.",
            "Le long du front de mer, de petits cafés servent thé à la menthe et sardines grillées, et le soir la promenade devient le rendez-vous des familles du coin. Hors de la saison d'été, on ne partage le sable qu'avec quelques pêcheurs, surfeurs et promeneurs."
          ]
        },
        {
          "heading": "Surf à Mehdia : un spot pour tous les niveaux",
          "paragraphs": [
            "Mehdia est l'un des spots de surf les plus connus entre Rabat et Larache. Les vagues de plage et la jetée à l'embouchure du Sebou offrent des conditions adaptées aux débutants près du bord et aux surfeurs confirmés les jours de houle. Plusieurs écoles et clubs de surf louent planches et combinaisons et donnent des cours.",
            "Les vagues dépendent de la houle et du vent : consultez les prévisions ou demandez à une école avant d'y aller. L'eau est fraîche la plus grande partie de l'année, une combinaison est utile en dehors de l'été.",
            "Les débutants ont intérêt à commencer par un cours : les moniteurs savent où les vagues sont douces et où les courants près de la jetée peuvent être dangereux. Les surfeurs confirmés trouveront le spot plus intéressant à la saison fraîche, quand la houle atlantique se renforce."
          ]
        },
        {
          "heading": "La kasbah de Mehdia et le Sebou",
          "paragraphs": [
            "Sur la colline qui domine l'embouchure se dressent les murailles de la kasbah de Mehdia, une ancienne forteresse qui gardait l'entrée du Sebou. Sa porte et ses remparts, en partie en ruine, offrent de belles vues sur le fleuve, le port et la côte, surtout au coucher du soleil.",
            "Le Sebou est l'un des grands fleuves du Maroc : depuis la promenade, on regarde les bateaux de pêche entrer et sortir de l'estuaire."
          ]
        },
        {
          "heading": "Le lac de Sidi Boughaba et les environs",
          "paragraphs": [
            "Juste à l'intérieur des terres, le lac de Sidi Boughaba est une zone humide protégée entourée de bois, appréciée des ornithologues pour ses oiseaux d'eau à la saison fraîche. Une balade nature tranquille après la plage. Mehdia se combine aussi avec une journée à Rabat ou à Salé, ou avec une escapade plus au nord vers la lagune de Moulay Bousselham."
          ]
        },
        {
          "heading": "Comment aller à la plage de Mehdia ?",
          "paragraphs": [
            "Le plus simple est de prendre un taxi privé depuis Rabat, depuis Casablanca ou depuis l'aéroport, avec une dépose en front de mer."
          ]
        }
      ],
      "faq": [
        {
          "q": "Peut-on surfer à la plage de Mehdia ?",
          "a": "Oui, c'est un spot de surf réputé, avec des vagues pour débutants et confirmés, et plusieurs écoles qui louent du matériel et donnent des cours."
        },
        {
          "q": "Où se trouve la plage de Mehdia ?",
          "a": "C'est la plage de Kénitra, sur la côte atlantique au nord de Rabat, à l'embouchure du Sebou."
        },
        {
          "q": "La baignade est-elle sûre à Mehdia ?",
          "a": "Baignez-vous seulement dans les zones surveillées, en présence des maîtres-nageurs, et suivez les drapeaux : vagues et courants peuvent être forts."
        },
        {
          "q": "Qu'est-ce que la kasbah de Mehdia ?",
          "a": "Une ancienne forteresse sur la colline qui domine l'estuaire du Sebou, en partie en ruine, avec vue sur le fleuve et la côte."
        }
      ]
    }
  },
  "moulay-bousselham": {
    "en": {
      "name": "Moulay Bousselham lagoon",
      "title": "Moulay Bousselham Lagoon: Merja Zerga Birds and Boats | AtlasTaxiTransfers",
      "description": "Moulay Bousselham lagoon: the Merja Zerga wetland on the Atlantic, flamingos and water birds, boat trips with fishermen and fresh fish. Book a taxi on WhatsApp.",
      "h1": "Moulay Bousselham lagoon and the birds of Merja Zerga",
      "intro": "The Moulay Bousselham lagoon, known as Merja Zerga, is one of the most important wetlands in Morocco. Behind a fishing village on the Atlantic, a wide blue lagoon shelters flamingos, herons and thousands of migrating birds. Boat trips with local fishermen, a wild beach and simple fish restaurants make it a perfect nature escape.",
      "sections": [
        {
          "heading": "Merja Zerga, a protected wetland",
          "paragraphs": [
            "Merja Zerga, the blue lagoon, is a large coastal lagoon connected to the ocean by a narrow channel near the village. Its mudflats, reed beds and shallow waters are an internationally recognised wetland and a protected area, valued for the huge numbers of birds that feed and rest here.",
            "The tide flows in and out of the lagoon every day, changing the landscape: sandbanks appear, fishermen's boats settle on the mud, then the water returns. This rhythm shapes life in the village.",
            "Fishermen still work the lagoon in small boats, setting nets and gathering shellfish on the mudflats at low tide. Their presence is part of the charm of Merja Zerga, where nature and traditional activities live side by side."
          ]
        },
        {
          "heading": "Moulay Bousselham birds",
          "paragraphs": [
            "The lagoon is famous among birdwatchers. Greater flamingos are the stars, often seen in pink groups in the shallow water, along with herons, egrets, spoonbills, gulls, terns and many waders. The cooler months are the richest period, when migrating birds from Europe spend the winter here.",
            "Bring binoculars and, if you can, a camera with a zoom. Keep your distance from the birds and avoid disturbing them, especially the groups resting on the sandbanks."
          ]
        },
        {
          "heading": "Boat trips on the Moulay Bousselham lagoon",
          "paragraphs": [
            "The best way to discover Merja Zerga is a trip in a small wooden boat with a local fisherman or guide, who knows where the birds gather depending on the tide. Boat outings are calm and slow, ideal for photography. Prices and the length of the outing are agreed on site, so confirm them with the boatman before leaving."
          ]
        },
        {
          "heading": "The village, the beach and the fish",
          "paragraphs": [
            "The village takes its name from a saint, Moulay Bousselham, whose white shrine stands near the shore. Below the cliffs, a long, wild Atlantic beach stretches to the horizon; the waves and currents are strong, so be careful when swimming.",
            "Moulay Bousselham is also known for its simple fish restaurants, where the catch of the day is grilled or fried. The village is quiet most of the year and livelier in summer, when Moroccan families come for the beach.",
            "Outside the busy summer weeks, the village keeps a slow, timeless pace. Visitors who stay overnight enjoy the sunset over the ocean and the early morning, when the light on the lagoon is soft and the birds are most active."
          ]
        },
        {
          "heading": "Getting to Moulay Bousselham",
          "paragraphs": [
            "Moulay Bousselham lies on the coast between Rabat and Tangier, and is easiest by private taxi from Rabat, from Tangier or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is Merja Zerga?",
          "a": "It is the coastal lagoon of Moulay Bousselham, a protected wetland of international importance, famous for its flamingos and migrating birds."
        },
        {
          "q": "Can you see flamingos at Moulay Bousselham?",
          "a": "Yes, greater flamingos are often seen in the lagoon, especially in the cooler months, together with herons, spoonbills and many waders."
        },
        {
          "q": "Are there boat trips on the Moulay Bousselham lagoon?",
          "a": "Yes, local fishermen and guides take visitors out in small boats to see the birds. Agree on the price and length of the trip on site."
        },
        {
          "q": "Is Moulay Bousselham beach good for swimming?",
          "a": "It is a beautiful wild beach, but the Atlantic waves and currents can be strong, so swim with care and only in calm conditions."
        }
      ]
    },
    "fr": {
      "name": "Lagune de Moulay Bousselham",
      "title": "Lagune de Moulay Bousselham : Merja Zerga et oiseaux | AtlasTaxiTransfers",
      "description": "Lagune de Moulay Bousselham : la zone humide de Merja Zerga, flamants roses et oiseaux d'eau, balades en barque et poisson frais. Taxi privé sur WhatsApp.",
      "h1": "La lagune de Moulay Bousselham et les oiseaux de Merja Zerga",
      "intro": "La lagune de Moulay Bousselham, appelée Merja Zerga, est l'une des zones humides les plus importantes du Maroc. Derrière un village de pêcheurs au bord de l'Atlantique, une vaste lagune bleue abrite flamants roses, hérons et des milliers d'oiseaux migrateurs. Balades en barque avec les pêcheurs, plage sauvage et petits restaurants de poisson : une parenthèse nature idéale.",
      "sections": [
        {
          "heading": "Merja Zerga, une zone humide protégée",
          "paragraphs": [
            "Merja Zerga, « la lagune bleue », est une grande lagune côtière reliée à l'océan par un étroit chenal près du village. Ses vasières, ses roselières et ses eaux peu profondes forment une zone humide reconnue au niveau international et un espace protégé, précieux pour les innombrables oiseaux qui viennent s'y nourrir et s'y reposer.",
            "La marée entre et sort chaque jour de la lagune et transforme le paysage : des bancs de sable apparaissent, les barques des pêcheurs se posent sur la vase, puis l'eau revient. Ce rythme règle la vie du village.",
            "Les pêcheurs travaillent encore la lagune en petites barques : ils posent leurs filets et ramassent des coquillages sur les vasières à marée basse. Leur présence fait partie du charme de Merja Zerga, où nature et activités traditionnelles cohabitent."
          ]
        },
        {
          "heading": "Les oiseaux de Moulay Bousselham",
          "paragraphs": [
            "La lagune est célèbre chez les ornithologues. Les flamants roses en sont les vedettes, souvent réunis en groupes dans l'eau peu profonde, avec hérons, aigrettes, spatules, goélands, sternes et de nombreux limicoles. La saison fraîche est la plus riche, quand les oiseaux migrateurs venus d'Europe y passent l'hiver.",
            "Emportez des jumelles et, si possible, un appareil avec zoom. Gardez vos distances et évitez de déranger les oiseaux, surtout les groupes posés sur les bancs de sable."
          ]
        },
        {
          "heading": "Balade en barque sur la lagune",
          "paragraphs": [
            "La meilleure façon de découvrir Merja Zerga est une sortie en petite barque de bois avec un pêcheur ou un guide local, qui sait où se rassemblent les oiseaux selon la marée. Ces balades sont calmes et lentes, parfaites pour la photo. Le tarif et la durée se négocient sur place : mettez-vous d'accord avec le batelier avant de partir."
          ]
        },
        {
          "heading": "Le village, la plage et le poisson",
          "paragraphs": [
            "Le village tient son nom d'un saint, Moulay Bousselham, dont le sanctuaire blanc se dresse près du rivage. Au pied des falaises, une longue plage atlantique sauvage file vers l'horizon ; vagues et courants sont forts, prudence lors de la baignade.",
            "Moulay Bousselham est aussi réputé pour ses restaurants de poisson tout simples, où la pêche du jour est grillée ou frite. Le village est paisible la plus grande partie de l'année et s'anime l'été, quand les familles marocaines viennent profiter de la plage.",
            "En dehors de l'été, le village garde un rythme lent et hors du temps. Ceux qui y dorment profitent du coucher de soleil sur l'océan et du petit matin, quand la lumière est douce sur la lagune et que les oiseaux sont les plus actifs."
          ]
        },
        {
          "heading": "Comment aller à Moulay Bousselham ?",
          "paragraphs": [
            "Moulay Bousselham se trouve sur la côte entre Rabat et Tanger : le plus simple est d'y aller en taxi privé depuis Rabat, depuis Tanger ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce que Merja Zerga ?",
          "a": "C'est la lagune côtière de Moulay Bousselham, une zone humide protégée d'importance internationale, célèbre pour ses flamants roses et ses oiseaux migrateurs."
        },
        {
          "q": "Peut-on voir des flamants roses à Moulay Bousselham ?",
          "a": "Oui, les flamants roses sont souvent présents dans la lagune, surtout à la saison fraîche, avec hérons, spatules et nombreux limicoles."
        },
        {
          "q": "Peut-on faire une balade en barque sur la lagune ?",
          "a": "Oui, des pêcheurs et des guides locaux emmènent les visiteurs en barque observer les oiseaux. Convenez du tarif et de la durée sur place."
        },
        {
          "q": "Peut-on se baigner à la plage de Moulay Bousselham ?",
          "a": "C'est une belle plage sauvage, mais les vagues et les courants de l'Atlantique peuvent être forts : baignez-vous avec prudence et par mer calme."
        }
      ]
    }
  },
  "achakar-beach": {
    "en": {
      "name": "Achakar beach",
      "title": "Achakar Beach Tangier: Atlantic Sand Below Hercules Caves | AtlasTaxiTransfers",
      "description": "Achakar beach in Tangier: a wide Atlantic beach below the Caves of Hercules, with camel rides, quad trails and big sunsets. Book your private taxi on WhatsApp.",
      "h1": "Achakar beach, Tangier's wild Atlantic shore",
      "intro": "Achakar beach in Tangier is the great sweep of Atlantic sand on the city's coast, just south of Cap Spartel and right below the Caves of Hercules. Where the city beaches look onto the calm strait, Achakar faces the open ocean: long rollers, a wide horizon and evenings when the whole sky turns orange. It is the place Tangerines head to when they want space, wind and a sunset.",
      "sections": [
        {
          "heading": "Achakar beach, Morocco: where the Atlantic begins",
          "paragraphs": [
            "Past Cap Spartel, where the Strait of Gibraltar opens onto the Atlantic, the coast road runs south above a long beach of pale sand. This is Achakar. The water is livelier than on the Mediterranean side, the beach is broad even at high tide, and green hills of pine and eucalyptus come down almost to the dunes.",
            "Outside the summer holidays it is often almost empty, with only a few walkers, fishermen and riders on the sand. In high summer it becomes a lively family beach, with umbrellas, snack stalls and football games until dusk."
          ]
        },
        {
          "heading": "Camel rides, quads and surf at Achakar",
          "paragraphs": [
            "Achakar is one of the few places near Tangier where you can take a camel ride along the sea. Handlers usually wait with their animals near the beach access, and a short ride on the sand makes a fun moment for children and a classic photo with the ocean behind.",
            "On the hills behind the beach, quad and buggy operators run guided rides on sandy tracks through the trees. When the swell is right, local surfers and bodyboarders paddle out too; the waves here are for people who already know the ocean, not for a first lesson without an instructor."
          ]
        },
        {
          "heading": "Swimming and safety on the Atlantic",
          "paragraphs": [
            "The Atlantic at Achakar can be strong, with currents and a steep shore break on windy days. Swim only when the sea is calm, stay close to other bathers and follow any flags or advice from lifeguards during the season. Children should always be watched near the water.",
            "Bring water, sun cream and a hat: there is little natural shade on the sand. A light jacket is useful in the evening, as the wind from the ocean cools things down quickly after sunset."
          ]
        },
        {
          "heading": "Combine Achakar with Cap Spartel and the Caves of Hercules",
          "paragraphs": [
            "Achakar fits naturally into a half-day along the Tangier coast. Stop first at the Cap Spartel lighthouse, where the Mediterranean meets the Atlantic, then visit the Caves of Hercules, whose famous sea opening looks out over this very stretch of coast. Finish on the sand of Achakar for the sunset, perhaps with grilled fish or a mint tea in one of the cafés along the road.",
            "The forest of Rmilat and the green residential area towards the cape make the drive itself pleasant, with viewpoints over the ocean on the way."
          ]
        },
        {
          "heading": "Achakar beach directions from Tangier",
          "paragraphs": [
            "Buses and shared taxis do not serve the beach well, and the coast road has few places to wait for a ride back. The easiest way to reach Achakar beach is by private taxi from Tangier or from Tangier airport, with the car and driver for your group only and the price confirmed before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "Can you swim at Achakar beach?",
          "a": "Yes, on calm days, but it is the open Atlantic: currents and waves can be strong. Swim close to other people, follow lifeguard advice in summer and avoid the water when the sea is rough."
        },
        {
          "q": "Are there camel rides at Achakar beach?",
          "a": "Camel handlers often wait near the beach access and offer short rides on the sand. Agree on the ride and the price with them directly before you get on."
        },
        {
          "q": "Is Achakar beach near the Caves of Hercules?",
          "a": "Yes. The caves are right above the beach, and Cap Spartel is a little further north, so the three are usually visited together."
        },
        {
          "q": "How do I get to Achakar beach from Tangier?",
          "a": "The simplest way is a private taxi from your hotel in Tangier or from the airport, which also lets you stop at Cap Spartel and the Caves of Hercules on the way."
        }
      ]
    },
    "fr": {
      "name": "Plage d'Achakar",
      "title": "Plage Achakar Tanger : l'Atlantique sous les grottes d'Hercule | AtlasTaxiTransfers",
      "description": "Plage d'Achakar à Tanger : une grande plage atlantique sous les grottes d'Hercule, balades à dos de chameau, quad et couchers de soleil. Réservez un taxi sur WhatsApp.",
      "h1": "La plage d'Achakar, le littoral sauvage de Tanger",
      "intro": "La plage d'Achakar, à Tanger, est cette longue bande de sable atlantique qui s'étire au sud du cap Spartel, juste sous les grottes d'Hercule. Ici, plus de détroit tranquille : c'est l'océan, avec ses rouleaux, son horizon immense et des soirées où le ciel s'embrase. Les Tangérois y viennent pour l'espace, le vent et le coucher du soleil.",
      "sections": [
        {
          "heading": "Achakar, là où commence l'Atlantique",
          "paragraphs": [
            "Après le cap Spartel, là où le détroit de Gibraltar s'ouvre sur l'Atlantique, la route côtière longe une grande plage de sable clair : c'est Achakar. La mer y est plus vive que côté Méditerranée, la plage reste large même à marée haute, et les collines couvertes de pins et d'eucalyptus descendent presque jusqu'aux dunes.",
            "Hors vacances d'été, on n'y croise souvent que quelques promeneurs, des pêcheurs et des cavaliers. En plein été, elle devient une plage familiale animée, avec parasols, petits stands et parties de foot jusqu'à la tombée de la nuit."
          ]
        },
        {
          "heading": "Chameaux, quad et surf à Achakar",
          "paragraphs": [
            "Achakar est l'un des rares endroits près de Tanger où l'on peut faire une balade à dos de chameau au bord de la mer. Les chameliers attendent en général près des accès à la plage ; un petit tour sur le sable plaît beaucoup aux enfants et donne une photo classique avec l'océan en fond.",
            "Sur les collines derrière la plage, des loueurs proposent des sorties accompagnées en quad ou en buggy sur des pistes sablonneuses entre les arbres. Quand la houle est bonne, surfeurs et bodyboardeurs du coin se mettent à l'eau ; ces vagues s'adressent plutôt à ceux qui connaissent déjà l'océan, pas à un premier essai sans moniteur."
          ]
        },
        {
          "heading": "Se baigner à Achakar : prudence",
          "paragraphs": [
            "L'Atlantique peut être puissant à Achakar, avec des courants et un shore-break marqué les jours de vent. Baignez-vous seulement par mer calme, restez près des autres baigneurs et respectez les drapeaux et les consignes des maîtres-nageurs en saison. Les enfants doivent toujours être surveillés.",
            "Prévoyez de l'eau, de la crème solaire et un chapeau : il y a très peu d'ombre sur le sable. Une petite veste sera utile le soir, car le vent du large rafraîchit vite l'air après le coucher du soleil."
          ]
        },
        {
          "heading": "Cap Spartel, grottes d'Hercule et Achakar dans la même sortie",
          "paragraphs": [
            "Achakar s'intègre parfaitement dans une demi-journée sur la côte de Tanger. Commencez par le phare du cap Spartel, à la rencontre de la Méditerranée et de l'Atlantique, puis visitez les grottes d'Hercule, dont la célèbre ouverture sur la mer regarde justement cette portion de côte. Terminez sur le sable d'Achakar pour le coucher du soleil, avec un poisson grillé ou un thé à la menthe dans un des cafés de la route.",
            "La forêt de Rmilat et les quartiers verdoyants vers le cap rendent la route agréable, avec plusieurs points de vue sur l'océan."
          ]
        },
        {
          "heading": "Itinéraire : aller à la plage d'Achakar depuis Tanger",
          "paragraphs": [
            "Bus et taxis collectifs desservent mal la plage, et il est difficile de trouver un véhicule pour le retour sur la route côtière. Le plus simple pour rejoindre la plage d'Achakar est un taxi privé depuis Tanger ou depuis l'aéroport, avec voiture et chauffeur pour votre seul groupe et prix confirmé avant le trajet."
          ]
        }
      ],
      "faq": [
        {
          "q": "Peut-on se baigner à la plage d'Achakar ?",
          "a": "Oui, par mer calme, mais c'est l'Atlantique : courants et vagues peuvent être forts. Restez près des autres baigneurs, suivez les consignes des maîtres-nageurs en été et évitez l'eau quand la mer est agitée."
        },
        {
          "q": "Peut-on faire du chameau à la plage d'Achakar ?",
          "a": "Des chameliers attendent souvent près des accès et proposent de courtes balades sur le sable. Mettez-vous d'accord avec eux sur la balade et le tarif avant de monter."
        },
        {
          "q": "La plage d'Achakar est-elle près des grottes d'Hercule ?",
          "a": "Oui, les grottes dominent directement la plage, et le cap Spartel est un peu plus au nord : on visite généralement les trois ensemble."
        },
        {
          "q": "Comment aller à la plage d'Achakar depuis Tanger ?",
          "a": "Le plus simple est un taxi privé depuis votre hôtel à Tanger ou depuis l'aéroport, ce qui permet aussi de s'arrêter au cap Spartel et aux grottes d'Hercule."
        }
      ]
    }
  },
  "ksar-sghir": {
    "en": {
      "name": "Ksar Sghir",
      "title": "Ksar Sghir, Tangier: Beaches and Fortress Ruins on the Strait | AtlasTaxiTransfers",
      "description": "Ksar Sghir (Ksar es Seghir) near Tangier: quiet beaches on the Strait, a river mouth and the ruins of a Portuguese-era fortress. Book a private taxi on WhatsApp.",
      "h1": "Ksar Sghir, a small port on the Strait of Gibraltar",
      "intro": "Ksar Sghir, also written Ksar es Seghir, is a small fishing town on the Strait of Gibraltar east of Tangier, where a river meets the sea in front of the Spanish coast. It combines simple beaches, fish cafés and a surprising piece of history: the ruins of a walled port held by the Portuguese. It makes an easy and quiet escape from the city along one of the most scenic coast roads in the north.",
      "sections": [
        {
          "heading": "Ksar es Seghir history: the port of the crossing",
          "paragraphs": [
            "For centuries Ksar Sghir was a crossing point between Morocco and Andalusia. In the Middle Ages, armies, merchants and travellers set sail from this narrow part of the strait, and the town grew into a fortified port with walls, gates, a mosque and baths.",
            "In the fifteenth century the Portuguese seized it, as they did several other ports on this coast, and turned it into one of their strongholds. They later abandoned it, and the site slowly disappeared under sand and vegetation until archaeologists brought its plan back to light."
          ]
        },
        {
          "heading": "The fortress ruins of Ksar Sghir",
          "paragraphs": [
            "Today the remains of the medieval town lie by the river mouth, next to the beach: a circle of walls, traces of gates and towers, and the foundations of buildings from both the Moroccan and the Portuguese periods. It is not a polished monument with a museum, but a quiet ruin where you can walk around the walls and imagine the ships leaving for Spain.",
            "Access to the inside of the site can change; ask locally whether it is open when you visit, and in any case you can see the walls from the outside and from the beach."
          ]
        },
        {
          "heading": "Ksar Sghir beach and the Strait coast",
          "paragraphs": [
            "The beach of Ksar Sghir is a stretch of sand on the strait, usually calmer than the Atlantic beaches west of Tangier. On clear days the mountains of Spain look very close across the water, and the ferries and cargo ships of the strait pass on the horizon all day.",
            "Further east the coast road continues past more coves and beaches, such as Dalia beach, towards Belyounech and Fnideq. In summer these beaches are popular with Moroccan families; out of season they are almost deserted."
          ]
        },
        {
          "heading": "Tips for visiting Ksar Sghir",
          "paragraphs": [
            "Come in the morning for the clearest views over the strait, or in the late afternoon for softer light on the ruins. Bring water and a hat for the walk around the walls, as there is little shade. The small cafés and restaurants of the town serve fish straight from the local boats; ask the price before ordering, as menus are not always written.",
            "Ksar Sghir is also close to the big Tanger Med port, so the road is in very good condition, with viewpoints over the sea along the way."
          ]
        },
        {
          "heading": "Getting to Ksar Sghir from Tangier",
          "paragraphs": [
            "The easiest way to visit Ksar Sghir is by private taxi from Tangier or Tangier airport, which also lets you combine it with the beaches of the strait, then continue towards Tetouan if you wish. Tell us your plan on WhatsApp and we confirm the vehicle and the price before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is Ksar Sghir known for?",
          "a": "Its position on the Strait of Gibraltar facing Spain, its beaches and the ruins of a medieval fortified port that was later held by the Portuguese."
        },
        {
          "q": "Is Ksar Sghir the same as Ksar es Seghir?",
          "a": "Yes. Both spellings, and a few others, are used for the same small town east of Tangier."
        },
        {
          "q": "Can you see Spain from Ksar Sghir?",
          "a": "On clear days the Spanish coast and its mountains are easy to see across the strait, which is very narrow here."
        },
        {
          "q": "How do I get from Tangier to Ksar Sghir?",
          "a": "By the coast road east of Tangier. A private taxi from your hotel or from the airport is the most comfortable option and lets you stop at viewpoints and beaches."
        }
      ]
    },
    "fr": {
      "name": "Ksar Sghir",
      "title": "Ksar Sghir près de Tanger : plage, détroit et forteresse | AtlasTaxiTransfers",
      "description": "Ksar Sghir, à l'est de Tanger : plages tranquilles sur le détroit, embouchure de l'oued et ruines d'une forteresse de l'époque portugaise. Taxi privé sur WhatsApp.",
      "h1": "Ksar Sghir, petit port sur le détroit de Gibraltar",
      "intro": "Ksar Sghir, qu'on écrit aussi Ksar es-Seghir, est une petite ville de pêcheurs sur le détroit de Gibraltar, à l'est de Tanger, là où un oued se jette dans la mer face à la côte espagnole. On y trouve des plages simples, des cafés de poisson et un morceau d'histoire inattendu : les ruines d'un port fortifié occupé par les Portugais. Une échappée calme, par l'une des plus belles routes côtières du Nord.",
      "sections": [
        {
          "heading": "Ksar Sghir : histoire d'un port de passage",
          "paragraphs": [
            "Pendant des siècles, Ksar Sghir a été un point de passage entre le Maroc et l'Andalousie. Au Moyen Âge, armées, marchands et voyageurs embarquaient ici, sur la partie la plus étroite du détroit, et la ville est devenue un port fortifié avec remparts, portes, mosquée et bains.",
            "Au XVe siècle, les Portugais s'en emparent, comme d'autres ports de cette côte, et en font une de leurs places fortes. Ils finissent par l'abandonner ; le site disparaît peu à peu sous le sable et la végétation, jusqu'à ce que les archéologues en dégagent le plan."
          ]
        },
        {
          "heading": "Les ruines de la forteresse",
          "paragraphs": [
            "Les vestiges de la ville médiévale se trouvent aujourd'hui près de l'embouchure, à côté de la plage : une enceinte circulaire, des traces de portes et de tours, et des fondations de bâtiments des époques marocaine et portugaise. Ce n'est pas un monument aménagé avec musée, mais une ruine paisible dont on peut faire le tour en imaginant les navires partant vers l'Espagne.",
            "L'accès à l'intérieur du site peut varier : renseignez-vous sur place. Dans tous les cas, on voit bien les remparts depuis l'extérieur et depuis la plage."
          ]
        },
        {
          "heading": "La plage de Ksar Sghir et la côte du détroit",
          "paragraphs": [
            "La plage de Ksar Sghir est une bande de sable sur le détroit, en général plus calme que les plages atlantiques à l'ouest de Tanger. Par temps clair, les montagnes d'Espagne semblent toutes proches, et les ferries et cargos défilent à l'horizon toute la journée.",
            "Plus à l'est, la route côtière continue le long d'autres criques et plages, comme la plage Dalia, vers Belyounech et Fnideq. L'été, ces plages attirent beaucoup de familles marocaines ; hors saison, elles sont presque désertes."
          ]
        },
        {
          "heading": "Conseils pour visiter Ksar Sghir",
          "paragraphs": [
            "Venez le matin pour la vue la plus nette sur le détroit, ou en fin d'après-midi pour une lumière douce sur les ruines. Prévoyez de l'eau et un chapeau pour le tour des remparts, l'ombre est rare. Les petits cafés et restaurants servent le poisson des barques du port ; demandez le prix avant de commander, la carte n'est pas toujours affichée.",
            "Ksar Sghir est proche du grand port de Tanger Med : la route est donc en très bon état, avec des belvédères sur la mer en chemin."
          ]
        },
        {
          "heading": "Aller à Ksar Sghir depuis Tanger",
          "paragraphs": [
            "Le plus simple pour visiter Ksar Sghir est un taxi privé depuis Tanger ou l'aéroport, ce qui permet aussi d'enchaîner avec les plages du détroit, puis de continuer vers Tétouan si vous le souhaitez. Décrivez votre projet sur WhatsApp : nous confirmons le véhicule et le prix avant le trajet."
          ]
        }
      ],
      "faq": [
        {
          "q": "Pourquoi visiter Ksar Sghir ?",
          "a": "Pour sa situation sur le détroit de Gibraltar face à l'Espagne, ses plages et les ruines d'un port fortifié médiéval, occupé ensuite par les Portugais."
        },
        {
          "q": "Ksar Sghir et Ksar es-Seghir, est-ce le même endroit ?",
          "a": "Oui, ce sont deux orthographes, parmi d'autres, de la même petite ville à l'est de Tanger."
        },
        {
          "q": "Où se trouve la plage Dalia par rapport à Ksar Sghir ?",
          "a": "Elle se trouve plus à l'est sur la même route côtière du détroit, en direction de Fnideq. On peut facilement associer les deux dans la même sortie."
        },
        {
          "q": "Comment aller de Tanger à Ksar Sghir ?",
          "a": "Par la route côtière à l'est de Tanger. Un taxi privé depuis votre hôtel ou l'aéroport est la solution la plus confortable, avec la possibilité de s'arrêter aux belvédères et sur les plages."
        }
      ]
    }
  },
  "cabo-negro": {
    "en": {
      "name": "Cabo Negro",
      "title": "Cabo Negro Beach, Tetouan: Coves, Golf and Mediterranean Sea | AtlasTaxiTransfers",
      "description": "Cabo Negro near Tetouan: a green headland on the Mediterranean with sandy beaches, coves, beach clubs and a golf course. Book a private taxi on WhatsApp.",
      "h1": "Cabo Negro, the Mediterranean headland of Tetouan",
      "intro": "Cabo Negro is a green headland on the Mediterranean coast near Tetouan, set between the beaches of Martil and M'diq. Its name, Spanish for black cape, comes from the dark rocks of the point, but most visitors come for the opposite: long light sand, clear water and a relaxed resort atmosphere. It is one of the favourite summer escapes of northern Morocco.",
      "sections": [
        {
          "heading": "Cabo Negro, Morocco: a resort between Martil and M'diq",
          "paragraphs": [
            "The coast between Tetouan and Fnideq is lined with beaches facing the Mediterranean, and Cabo Negro is its most recognisable landmark: a wooded cape that rises from the sea, with villas, residences and hotels spread over its slopes and long beaches on both sides.",
            "In July and August the area fills with Moroccan families and visitors from all over the country, and the beach promenades stay busy late into the evening. Outside the summer season it is calm and green, ideal for walks and quiet days by the water."
          ]
        },
        {
          "heading": "Cabo Negro beach and the coves",
          "paragraphs": [
            "The main beaches of Cabo Negro have fine sand and usually gentle water, much calmer than the Atlantic side of Tangier, which makes them pleasant for swimming with children on calm days. Towards the rocky point, small coves offer clearer water and a more secluded feel, good for snorkelling when the sea is flat.",
            "Several beach clubs and resorts set up loungers, pools and restaurants by the sand, while public stretches of beach remain open to everyone. As everywhere, follow the flags and the advice of the lifeguards in season."
          ]
        },
        {
          "heading": "Golf, restaurants and walks",
          "paragraphs": [
            "Cabo Negro is known for its golf course, set among the green hills behind the coast, one of the reasons the resort attracts visitors outside the beach season too. Around the cape you will also find cafés, seafood restaurants and terraces with views over the sea; the choice is widest in summer, while some places close in the quieter months.",
            "The headland itself is lovely for a walk at the end of the day, when the light turns golden over the bay and the coast of M'diq and Martil appears on both sides."
          ]
        },
        {
          "heading": "Combine Cabo Negro with Tetouan, Martil and M'diq",
          "paragraphs": [
            "Cabo Negro is easy to pair with the white medina of Tetouan, listed by UNESCO, a short drive inland. Martil, with its long promenade and lively beach, lies to the south, and M'diq, a fishing port with a marina and fish restaurants, to the north. Many travellers also continue to Chefchaouen and its blue lanes in the Rif mountains."
          ]
        },
        {
          "heading": "Getting to Cabo Negro from Tangier or Tetouan",
          "paragraphs": [
            "The easiest way to reach Cabo Negro is by private taxi from Tangier, Tangier airport or Tetouan, dropped at your hotel, residence or beach. The car and driver are for your group only, and the vehicle and price are confirmed on WhatsApp before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is Cabo Negro in Morocco?",
          "a": "On the Mediterranean coast near Tetouan, between the towns of Martil and M'diq, in the north of the country."
        },
        {
          "q": "Is Cabo Negro beach good for swimming?",
          "a": "On calm days the Mediterranean water is usually gentle and clear, pleasant for families. Follow the flags and lifeguard advice in summer."
        },
        {
          "q": "Is there a golf course in Cabo Negro?",
          "a": "Yes, Cabo Negro has a golf course in the hills behind the beaches, which keeps the resort active outside the summer season."
        },
        {
          "q": "How do I get from Tangier to Cabo Negro?",
          "a": "The most comfortable option is a private taxi from Tangier or its airport straight to your hotel or beach in Cabo Negro, with the price confirmed before the ride."
        }
      ]
    },
    "fr": {
      "name": "Cabo Negro",
      "title": "Cabo Negro, Tétouan : plages, criques et golf en Méditerranée | AtlasTaxiTransfers",
      "description": "Cabo Negro près de Tétouan : un cap verdoyant sur la Méditerranée, avec plages de sable, criques, beach clubs et golf. Réservez votre taxi privé sur WhatsApp.",
      "h1": "Cabo Negro, le cap méditerranéen de Tétouan",
      "intro": "Cabo Negro est un cap verdoyant de la côte méditerranéenne, près de Tétouan, entre les plages de Martil et de M'diq. Son nom espagnol, le cap noir, vient des roches sombres de la pointe, mais on y vient surtout pour l'inverse : du sable clair, une eau limpide et une ambiance de station balnéaire décontractée. C'est l'un des lieux de vacances d'été préférés du nord du Maroc.",
      "sections": [
        {
          "heading": "Cabo Negro, station balnéaire de la côte de Tétouan",
          "paragraphs": [
            "La côte entre Tétouan et Fnideq aligne les plages face à la Méditerranée, et Cabo Negro en est le repère le plus reconnaissable : un cap boisé qui surgit de la mer, avec villas, résidences et hôtels sur ses pentes et de longues plages de chaque côté.",
            "En juillet et en août, le secteur se remplit de familles marocaines venues de tout le pays, et les promenades du bord de mer restent animées tard le soir. Hors saison, l'endroit redevient calme et vert, idéal pour marcher et profiter de la mer au calme."
          ]
        },
        {
          "heading": "La plage de Cabo Negro et ses criques",
          "paragraphs": [
            "Les grandes plages de Cabo Negro ont un sable fin et une mer en général douce, bien plus calme que l'Atlantique côté Tanger : par beau temps, on s'y baigne facilement avec des enfants. Vers la pointe rocheuse, de petites criques offrent une eau plus claire et un cadre plus intime, agréable pour le masque et tuba quand la mer est d'huile.",
            "Plusieurs beach clubs et complexes installent transats, piscines et restaurants au bord du sable, tandis que des portions de plage publique restent ouvertes à tous. Comme partout, respectez les drapeaux et les consignes des maîtres-nageurs en saison."
          ]
        },
        {
          "heading": "Golf, restaurants et balades",
          "paragraphs": [
            "Cabo Negro est connu pour son golf, niché dans les collines vertes en arrière de la côte, ce qui fait vivre la station en dehors de la saison des plages. Autour du cap, cafés, restaurants de poisson et terrasses avec vue sur la mer ne manquent pas ; le choix est plus large l'été, certains établissements fermant pendant les mois calmes.",
            "Le cap se prête aussi à une belle promenade en fin de journée, quand la lumière dore la baie et que la côte de M'diq et de Martil se dessine de part et d'autre."
          ]
        },
        {
          "heading": "Tétouan, Martil et M'diq autour de Cabo Negro",
          "paragraphs": [
            "Cabo Negro se combine facilement avec la médina blanche de Tétouan, inscrite au patrimoine mondial de l'UNESCO, un peu à l'intérieur des terres. Au sud, Martil et sa longue corniche animée ; au nord, M'diq, port de pêche avec marina et restaurants de poisson. Beaucoup de voyageurs poursuivent ensuite vers Chefchaouen et ses ruelles bleues dans le Rif."
          ]
        },
        {
          "heading": "Aller à Cabo Negro depuis Tanger ou Tétouan",
          "paragraphs": [
            "Le plus simple pour rejoindre Cabo Negro est un taxi privé depuis Tanger, l'aéroport de Tanger ou Tétouan, avec dépose à votre hôtel, votre résidence ou la plage. Voiture et chauffeur pour votre seul groupe, véhicule et prix confirmés sur WhatsApp avant le trajet."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouve Cabo Negro au Maroc ?",
          "a": "Sur la côte méditerranéenne près de Tétouan, entre Martil et M'diq, dans le nord du pays."
        },
        {
          "q": "Peut-on se baigner à la plage de Cabo Negro ?",
          "a": "Oui : par temps calme, la Méditerranée y est en général douce et claire, agréable en famille. Suivez les drapeaux et les consignes des maîtres-nageurs l'été."
        },
        {
          "q": "Y a-t-il un golf à Cabo Negro ?",
          "a": "Oui, Cabo Negro possède un golf dans les collines en arrière des plages, qui anime la station en dehors de l'été."
        },
        {
          "q": "Comment aller de Tanger à Cabo Negro ?",
          "a": "Le plus confortable est un taxi privé depuis Tanger ou son aéroport jusqu'à votre hôtel ou votre plage à Cabo Negro, avec le prix confirmé avant le trajet."
        }
      ]
    }
  },
  "asilah-medina": {
    "en": {
      "name": "Asilah medina and murals",
      "title": "Asilah Medina: Murals, White Lanes and Ocean Ramparts | AtlasTaxiTransfers",
      "description": "Asilah medina, Morocco: white and blue lanes inside Portuguese-era ramparts, murals by artists and sunsets over the Atlantic. Book a private taxi on WhatsApp.",
      "h1": "Asilah medina, white lanes and painted walls by the Atlantic",
      "intro": "The Asilah medina is one of the most charming old towns on Morocco's Atlantic coast: a small walled quarter of whitewashed houses, blue doors and quiet lanes, set right above the ocean. Its walls have become an open-air gallery, with murals painted by artists during the town's cultural festival. Compact, calm and photogenic, it is easy to explore on foot in a relaxed few hours or a lazy day.",
      "sections": [
        {
          "heading": "Asilah history: a walled town on the ocean",
          "paragraphs": [
            "Asilah has been a port since ancient times, but the ramparts you see today date mostly from the period when the Portuguese held the town, in the late Middle Ages. Their solid walls and bastions still surround the old medina on the land side and drop straight into the sea on the other.",
            "The town later returned to Moroccan rule and, in the early twentieth century, became the base of Moulay Ahmed er-Raissouni, a powerful local chief whose palace still stands inside the walls, looking over the ocean. Spanish influence during the protectorate period also left its mark on the newer town outside the gates."
          ]
        },
        {
          "heading": "Asilah murals: an open-air gallery",
          "paragraphs": [
            "What makes Asilah unique is its painted walls. For decades the town has held a cultural festival during which artists from Morocco and abroad cover the white façades of the medina with murals, from abstract shapes to poetic figures. Many walls are whitewashed and painted again over the years, so the murals change and every visit is a little different.",
            "Walking from one painted wall to the next is the best way to discover the medina: look up at the façades, down the dead-end lanes and around the small squares, where colours suddenly appear on the white."
          ]
        },
        {
          "heading": "What to see in the old medina",
          "paragraphs": [
            "Enter through one of the main gates and simply wander. The lanes are clean and peaceful, lined with flowerpots, blue and green doors and small craft shops selling paintings, ceramics and textiles. Follow the walls to the terrace above the sea at the edge of the medina, a favourite spot at sunset when the whole town gathers to watch the sun drop into the Atlantic.",
            "From the outside, the Raissouni Palace is one of the landmarks of the seafront walls. Just outside the ramparts, the cafés and fish restaurants near the gates are perfect for lunch after your walk."
          ]
        },
        {
          "heading": "Tips for visiting Asilah medina",
          "paragraphs": [
            "The medina is closed to cars, so you walk in from the gates and car parks outside the walls. Mornings are quiet and the light is soft on the white walls; late afternoon brings people out and ends with the sunset over the ocean. Summer is the busiest season, especially around the festival, while spring and autumn are calm and pleasant.",
            "Remember that people live in these lanes: ask before photographing residents and keep your voice down in the narrow streets. Comfortable shoes are enough, as the medina is small and mostly flat."
          ]
        },
        {
          "heading": "How to get to Asilah from Tangier or Rabat",
          "paragraphs": [
            "The easiest way to reach Asilah is by private taxi from Tangier or Tangier airport, or from Rabat further south, with the car and driver for your group only and the price confirmed on WhatsApp before the ride. From Asilah, it is easy to continue to the beaches south of town, to Larache and the ruins of Lixus."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is there to do in Asilah?",
          "a": "Wander the white lanes of the medina, look for the murals, watch the sunset from the ramparts, eat fresh fish near the gates and relax on the beaches outside town."
        },
        {
          "q": "Who painted the murals in Asilah?",
          "a": "Artists from Morocco and other countries, invited during the town's cultural festival. The walls are repainted over the years, so the murals change."
        },
        {
          "q": "Can you drive into the Asilah medina?",
          "a": "No, the medina is closed to cars. Drivers drop you at a gate or a car park just outside the walls, and you explore on foot."
        },
        {
          "q": "How do I get to Asilah from Tangier?",
          "a": "A private taxi from your hotel in Tangier or from Tangier airport is the simplest option, straight to the gates of the medina or your hotel."
        }
      ]
    },
    "fr": {
      "name": "Médina d'Asilah et ses fresques",
      "title": "Médina d'Asilah : fresques, ruelles blanches et remparts | AtlasTaxiTransfers",
      "description": "Médina d'Asilah : ruelles blanches et bleues dans des remparts de l'époque portugaise, fresques d'artistes et couchers de soleil. Réservez un taxi privé sur WhatsApp.",
      "h1": "La médina d'Asilah, ruelles blanches et murs peints sur l'Atlantique",
      "intro": "La médina d'Asilah est l'une des plus charmantes vieilles villes de la côte atlantique marocaine : un petit quartier fortifié de maisons blanchies à la chaux, de portes bleues et de ruelles paisibles, posé au-dessus de l'océan. Ses murs sont devenus une galerie à ciel ouvert, avec des fresques peintes par des artistes lors du festival culturel de la ville. Petite, calme et photogénique, elle se découvre à pied, sans se presser.",
      "sections": [
        {
          "heading": "Histoire d'Asilah, ville fortifiée sur l'océan",
          "paragraphs": [
            "Asilah est un port depuis l'Antiquité, mais les remparts actuels datent surtout de l'époque où les Portugais tenaient la ville, à la fin du Moyen Âge. Leurs murailles épaisses et leurs bastions entourent toujours l'ancienne médina côté terre et plongent directement dans la mer de l'autre côté.",
            "Revenue ensuite sous autorité marocaine, la ville devient au début du XXe siècle le fief de Moulay Ahmed er-Raissouni, puissant chef local dont le palais se dresse encore dans les remparts, face à l'océan. La période du protectorat espagnol a aussi marqué la ville nouvelle, hors des portes."
          ]
        },
        {
          "heading": "Les fresques d'Asilah, une galerie à ciel ouvert",
          "paragraphs": [
            "Ce qui rend Asilah unique, ce sont ses murs peints. Depuis des décennies, la ville accueille un festival culturel pendant lequel des artistes marocains et étrangers couvrent les façades blanches de la médina de fresques, des formes abstraites aux figures poétiques. Beaucoup de murs sont reblanchis puis repeints au fil des années : les fresques changent et chaque visite est un peu différente.",
            "Aller d'un mur peint à l'autre est la meilleure façon de découvrir la médina : levez les yeux vers les façades, jetez un œil au fond des impasses et autour des petites places, où les couleurs surgissent soudain sur le blanc."
          ]
        },
        {
          "heading": "Que voir dans l'ancienne médina ?",
          "paragraphs": [
            "Entrez par l'une des portes principales et laissez-vous guider. Les ruelles sont propres et tranquilles, bordées de pots de fleurs, de portes bleues et vertes et de petites boutiques d'artisanat : peintures, céramiques, textiles. Suivez les remparts jusqu'à la terrasse au-dessus de la mer, au bord de la médina, le rendez-vous de toute la ville au coucher du soleil sur l'Atlantique.",
            "Vu de l'extérieur, le palais Raissouni est l'un des repères des remparts côté mer. Juste hors les murs, les cafés et restaurants de poisson près des portes sont parfaits pour déjeuner après la balade."
          ]
        },
        {
          "heading": "Conseils pour visiter la médina d'Asilah",
          "paragraphs": [
            "La médina est fermée aux voitures : on entre à pied par les portes, depuis les parkings situés hors des remparts. Le matin, c'est calme et la lumière est douce sur les murs blancs ; en fin d'après-midi, la ville s'anime jusqu'au coucher du soleil. L'été est la saison la plus fréquentée, surtout autour du festival, tandis que le printemps et l'automne sont paisibles et agréables.",
            "N'oubliez pas que des familles vivent dans ces ruelles : demandez avant de photographier les habitants et parlez doucement dans les passages étroits. De bonnes chaussures suffisent, la médina est petite et presque plate."
          ]
        },
        {
          "heading": "Comment aller à Asilah depuis Tanger ou Rabat ?",
          "paragraphs": [
            "Le plus simple pour rejoindre Asilah est un taxi privé depuis Tanger ou l'aéroport de Tanger, ou depuis Rabat plus au sud, avec voiture et chauffeur pour votre seul groupe et prix confirmé sur WhatsApp avant le trajet. D'Asilah, on continue facilement vers les plages au sud de la ville, Larache et les ruines de Lixus."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quels sont les lieux à visiter à Asilah ?",
          "a": "Les ruelles blanches de la médina et ses fresques, les remparts et leur terrasse sur la mer au coucher du soleil, le palais Raissouni vu de l'extérieur, puis les plages autour de la ville."
        },
        {
          "q": "Qui a peint les fresques d'Asilah ?",
          "a": "Des artistes marocains et étrangers invités lors du festival culturel de la ville. Les murs sont repeints au fil des années, les fresques changent donc régulièrement."
        },
        {
          "q": "Peut-on entrer en voiture dans la médina d'Asilah ?",
          "a": "Non, la médina est fermée aux voitures. Le chauffeur vous dépose à une porte ou à un parking juste à l'extérieur des remparts."
        },
        {
          "q": "Comment se rendre à Asilah depuis Tanger ?",
          "a": "Le plus simple est un taxi privé depuis votre hôtel à Tanger ou depuis l'aéroport, jusqu'aux portes de la médina ou à votre hôtel."
        }
      ]
    }
  },
  "asilah-beaches": {
    "en": {
      "name": "Asilah beaches",
      "title": "Asilah Beach and Paradise Beach: Atlantic Sand Near the Medina | AtlasTaxiTransfers",
      "description": "Asilah beaches: the town beach by the medina, quieter sand north of town and wild Paradise Beach to the south. Book a private taxi on WhatsApp for your beach day.",
      "h1": "Asilah beaches, from the town sand to Paradise Beach",
      "intro": "The Asilah beaches are one of the main reasons to stay in this white town on the Atlantic. Right next to the medina there is a long sandy beach for an easy swim or a walk, and a little further away the coast becomes wilder, up to the famous Paradise Beach south of town. Whether you want cafés and sunshades or empty dunes, Asilah has a beach for the day.",
      "sections": [
        {
          "heading": "Asilah town beach, next to the medina",
          "paragraphs": [
            "The main beach of Asilah stretches along the bay on the north side of the medina, near the harbour and the seafront promenade. It is the most convenient option: you can walk there from your hotel or riad, have lunch in a nearby restaurant and return to the medina for the sunset on the ramparts.",
            "In summer the beach is lively, with families, football games, umbrellas for hire and snack sellers. Outside the season it is a peaceful place for a long walk on the sand with the white walls of the old town in the background."
          ]
        },
        {
          "heading": "Paradise Beach, Asilah's wild beach",
          "paragraphs": [
            "South of Asilah, Paradise Beach is the one everybody talks about: a wide beach of golden sand backed by dunes and low cliffs, with few buildings around and a much wilder feel than the town beach. The last part of the access is on a rough track, which keeps it quiet for most of the year.",
            "In summer, simple beach cafés set up a few tables and sunshades, and you can eat grilled fish with your feet in the sand. Out of season they may be closed, so bring water and a picnic."
          ]
        },
        {
          "heading": "Beaches north of Asilah",
          "paragraphs": [
            "North of town, towards Briech and the road to Tangier, the coast continues with long open beaches, often almost empty, used by local surfers, fishermen and riders. They are a good choice if you want space and big Atlantic views, but they have very few services."
          ]
        },
        {
          "heading": "Swimming and tips for Asilah beaches",
          "paragraphs": [
            "This is the Atlantic, so waves and currents can be strong, especially on the open beaches. Swim when the sea is calm, stay close to other people and follow the flags and lifeguards where they are present in summer. There is little shade on the wild beaches: bring a hat, sun cream and enough water.",
            "The best moment of the day is the late afternoon, when the light softens and the sun sets over the ocean. Spring and early autumn are lovely for walks; summer is the season for swimming and beach cafés."
          ]
        },
        {
          "heading": "Getting to Asilah beaches",
          "paragraphs": [
            "The town beach is a walk from the medina. For Paradise Beach and the quieter beaches, the easiest way is a private taxi from Asilah or directly from Tangier or its airport. Tell us on WhatsApp which beach you want, and we confirm the vehicle and the price before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is the best beach in Asilah?",
          "a": "For convenience, the town beach next to the medina. For wild nature and space, Paradise Beach south of town is the favourite."
        },
        {
          "q": "How do you get to Paradise Beach in Asilah?",
          "a": "It is south of the town, with a last stretch on a rough track. The simplest option is a car with a driver, from Asilah or from Tangier."
        },
        {
          "q": "Is there a restaurant at Paradise Beach Asilah?",
          "a": "In summer, simple beach cafés serve grilled fish and drinks. Out of season they may be closed, so bring water and food."
        },
        {
          "q": "Is it safe to swim at Asilah beach?",
          "a": "On calm days, yes, but the Atlantic can have strong currents. Swim near other people and follow flags and lifeguard advice in summer."
        }
      ]
    },
    "fr": {
      "name": "Plages d'Asilah",
      "title": "Plage d'Asilah et Paradise Beach : sable atlantique et dunes | AtlasTaxiTransfers",
      "description": "Plages d'Asilah : la plage de la ville au pied de la médina, des plages sauvages au nord et la célèbre Paradise Beach au sud. Taxi privé à réserver sur WhatsApp.",
      "h1": "Les plages d'Asilah, de la plage de la ville à Paradise Beach",
      "intro": "Les plages d'Asilah sont l'une des grandes raisons de séjourner dans cette ville blanche de l'Atlantique. Au pied de la médina s'étend une longue plage de sable pour une baignade ou une promenade facile, et un peu plus loin la côte devient sauvage, jusqu'à la fameuse Paradise Beach au sud. Cafés et parasols ou dunes désertes : à Asilah, chacun trouve sa plage.",
      "sections": [
        {
          "heading": "La plage d'Asilah, au pied de la médina",
          "paragraphs": [
            "La plage principale d'Asilah longe la baie au nord de la médina, près du port et de la promenade du front de mer. C'est la plus pratique : on y va à pied depuis son hôtel ou son riad, on déjeune dans un restaurant voisin et on revient sur les remparts pour le coucher du soleil.",
            "L'été, la plage est animée : familles, parties de foot, parasols à louer, vendeurs de beignets et de boissons. Hors saison, c'est un lieu paisible pour une longue marche sur le sable, avec les murs blancs de la vieille ville en toile de fond."
          ]
        },
        {
          "heading": "Paradise Beach, la plage sauvage d'Asilah",
          "paragraphs": [
            "Au sud d'Asilah, Paradise Beach est la plage dont tout le monde parle : une grande étendue de sable doré, bordée de dunes et de petites falaises, presque sans constructions, bien plus sauvage que la plage de la ville. La fin de l'accès se fait sur une piste, ce qui la garde tranquille une bonne partie de l'année.",
            "L'été, quelques cafés de plage installent tables et parasols, et l'on mange du poisson grillé les pieds dans le sable. Hors saison, ils peuvent être fermés : prévoyez de l'eau et un pique-nique."
          ]
        },
        {
          "heading": "Les plages au nord d'Asilah",
          "paragraphs": [
            "Au nord de la ville, vers Briech et la route de Tanger, la côte se prolonge en longues plages ouvertes, souvent presque vides, fréquentées par des surfeurs du coin, des pêcheurs et des cavaliers. Idéales pour l'espace et les grands horizons atlantiques, elles n'offrent en revanche quasiment aucun service."
          ]
        },
        {
          "heading": "Baignade et conseils pour les plages d'Asilah",
          "paragraphs": [
            "C'est l'Atlantique : vagues et courants peuvent être forts, surtout sur les plages ouvertes. Baignez-vous par mer calme, restez près des autres baigneurs et respectez les drapeaux et les maîtres-nageurs là où ils sont présents l'été. L'ombre est rare sur les plages sauvages : chapeau, crème solaire et eau en quantité.",
            "Le meilleur moment est la fin d'après-midi, quand la lumière s'adoucit et que le soleil se couche sur l'océan. Le printemps et le début de l'automne sont parfaits pour marcher ; l'été est la saison de la baignade et des cafés de plage."
          ]
        },
        {
          "heading": "Itinéraire vers les plages d'Asilah",
          "paragraphs": [
            "La plage de la ville se rejoint à pied depuis la médina. Pour Paradise Beach et les plages plus calmes, le plus simple est un taxi privé depuis Asilah, ou directement depuis Tanger ou son aéroport. Indiquez-nous sur WhatsApp la plage choisie : nous confirmons le véhicule et le prix avant le trajet."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quelle est la plus belle plage d'Asilah ?",
          "a": "Pour le côté pratique, la plage de la ville au pied de la médina. Pour la nature et l'espace, Paradise Beach au sud est la préférée."
        },
        {
          "q": "Comment aller à Paradise Beach depuis Asilah ?",
          "a": "La plage se trouve au sud de la ville, avec une fin d'accès sur piste. Le plus simple est une voiture avec chauffeur, depuis Asilah ou depuis Tanger."
        },
        {
          "q": "Y a-t-il des restaurants à Paradise Beach ?",
          "a": "L'été, des cafés de plage simples servent poisson grillé et boissons. Hors saison, ils peuvent être fermés : emportez de l'eau et de quoi manger."
        },
        {
          "q": "Peut-on se baigner à la plage d'Asilah ?",
          "a": "Oui, par mer calme, mais l'Atlantique peut avoir de forts courants. Restez près des autres baigneurs et suivez les drapeaux et les maîtres-nageurs en été."
        }
      ]
    }
  },
  "larache": {
    "en": {
      "name": "Larache",
      "title": "Larache, Morocco: Spanish Square, Medina and Atlantic Views | AtlasTaxiTransfers",
      "description": "Larache, Morocco: a port town with a round square from the Spanish era, a lively medina and a balcony over the Atlantic, near Lixus. Book a private taxi on WhatsApp.",
      "h1": "Larache, an Atlantic port with a Spanish accent",
      "intro": "Larache is a port town on Morocco's Atlantic coast, at the mouth of the Loukkos river, south of Asilah. It receives few foreign visitors, which is part of its charm: a round square from the Spanish era, a medina full of daily life, a cliff-top promenade over the ocean and fish restaurants by the port. With the ruins of Lixus just outside town, it makes a rewarding day out from Tangier or Asilah.",
      "sections": [
        {
          "heading": "Larache history: from Lixus to the Spanish protectorate",
          "paragraphs": [
            "People have lived at the mouth of the Loukkos since antiquity: the ancient city of Lixus stands on a hill just across the river. The town of Larache itself grew as a fortified port, coveted for its estuary and fought over by Moroccan rulers, the Spanish and the Portuguese over the centuries.",
            "In the twentieth century Larache was part of the Spanish protectorate in northern Morocco, and that period shaped the new town: whitewashed buildings with blue trim, arcades, balconies and the large round square at its heart. Spanish is still understood by many older residents."
          ]
        },
        {
          "heading": "What to see in Larache",
          "paragraphs": [
            "Start at the Place de la Libération, the round square from the Spanish era, once called Plaza de España, ringed by arcaded buildings and cafés. A monumental gate leads from there into the medina, where the old souk is busy with shoppers buying fish, spices, vegetables and household goods: an authentic market, far from tourist shops.",
            "Then walk to the Balcon de l'Atlantique, the promenade on the cliffs above the ocean, perfect at sunset. Below the town, the harbour and the river mouth are lively in the morning when the boats come in."
          ]
        },
        {
          "heading": "Jean Genet's grave and the old cemetery",
          "paragraphs": [
            "Literature lovers come to Larache for a quiet place on the cliffs: the old Spanish cemetery overlooking the sea, where the French writer Jean Genet chose to be buried. His simple grave is a small pilgrimage for readers from all over the world, in a peaceful setting facing the Atlantic."
          ]
        },
        {
          "heading": "Tips for visiting Larache",
          "paragraphs": [
            "Larache is best explored on foot: the square, the medina and the cliff promenade are close together. Come in the morning to see the market and port at their busiest, and stay for lunch: the fish restaurants are one of the town's pleasures. Dress modestly in the medina, which is a residential and commercial quarter rather than a tourist sight.",
            "Across the river mouth, there is a long sandy beach that is popular with local families in summer."
          ]
        },
        {
          "heading": "Combine Larache with Lixus and Asilah",
          "paragraphs": [
            "The archaeological site of Lixus, with its Phoenician and Roman ruins, is just outside Larache and easily visited the same day. Many travellers also pair Larache with Asilah and its painted medina. The easiest way is by private taxi from Tangier, Tangier airport or Rabat, with the car and driver for your group and the price confirmed before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Larache worth visiting?",
          "a": "Yes, if you like authentic towns: a Spanish-era square, a real working medina, sea views from the cliffs, good fish and the ruins of Lixus next door."
        },
        {
          "q": "What is Larache known for?",
          "a": "Its round Spanish-era square, its medina and market, its Atlantic promenade, the grave of Jean Genet and the nearby ancient city of Lixus."
        },
        {
          "q": "Is Jean Genet buried in Larache?",
          "a": "Yes, the French writer is buried in the old Spanish cemetery of Larache, on the cliffs facing the ocean."
        },
        {
          "q": "How do I get to Larache from Tangier or Rabat?",
          "a": "Larache lies on the Atlantic coast between the two cities. A private taxi from Tangier, its airport or Rabat is the most comfortable option, and lets you stop in Asilah or at Lixus."
        }
      ]
    },
    "fr": {
      "name": "Larache",
      "title": "Visiter Larache : place espagnole, médina et balcon atlantique | AtlasTaxiTransfers",
      "description": "Visiter Larache : une ville portuaire avec sa place ronde de l'époque espagnole, sa médina animée et son balcon sur l'Atlantique, près de Lixus. Taxi sur WhatsApp.",
      "h1": "Larache, un port atlantique à l'accent espagnol",
      "intro": "Larache est une ville portuaire de la côte atlantique marocaine, à l'embouchure de l'oued Loukkos, au sud d'Asilah. Elle voit passer peu de touristes étrangers, et c'est tout son charme : une place ronde de l'époque espagnole, une médina pleine de vie quotidienne, une promenade sur la falaise face à l'océan et des restaurants de poisson près du port. Avec les ruines de Lixus aux portes de la ville, c'est une très belle sortie depuis Tanger ou Asilah.",
      "sections": [
        {
          "heading": "Histoire de Larache, de Lixus au protectorat espagnol",
          "paragraphs": [
            "L'embouchure du Loukkos est habitée depuis l'Antiquité : la cité antique de Lixus se dresse sur une colline, juste de l'autre côté de l'oued. Larache elle-même s'est développée comme port fortifié, convoité pour son estuaire et disputé au fil des siècles entre souverains marocains, Espagnols et Portugais.",
            "Au XXe siècle, Larache fait partie du protectorat espagnol du nord du Maroc, une période qui a façonné la ville nouvelle : immeubles blancs aux encadrements bleus, arcades, balcons et grande place ronde au centre. Beaucoup d'anciens comprennent encore l'espagnol."
          ]
        },
        {
          "heading": "Que voir à Larache ?",
          "paragraphs": [
            "Commencez par la place de la Libération, la place ronde de l'époque espagnole, autrefois Plaza de España, entourée d'arcades et de cafés. Une porte monumentale mène de là à la médina, dont le vieux souk est animé par les habitants venus acheter poisson, épices, légumes et articles du quotidien : un vrai marché, loin des boutiques pour touristes.",
            "Rejoignez ensuite le Balcon de l'Atlantique, la promenade sur la falaise au-dessus de l'océan, superbe au coucher du soleil. En contrebas, le port et l'embouchure s'animent le matin au retour des bateaux."
          ]
        },
        {
          "heading": "La tombe de Jean Genet et le vieux cimetière",
          "paragraphs": [
            "Les amateurs de littérature viennent à Larache pour un lieu discret sur la falaise : l'ancien cimetière espagnol face à la mer, où l'écrivain Jean Genet a choisi d'être enterré. Sa tombe toute simple attire des lecteurs du monde entier, dans un cadre paisible tourné vers l'Atlantique."
          ]
        },
        {
          "heading": "Conseils pour visiter Larache",
          "paragraphs": [
            "Larache se découvre à pied : la place, la médina et la promenade sur la falaise sont proches les unes des autres. Venez le matin pour voir le marché et le port au plus fort de leur activité, et restez déjeuner : les restaurants de poisson font partie des plaisirs de la ville. Tenue correcte dans la médina, qui est un quartier d'habitation et de commerce plus qu'un site touristique.",
            "De l'autre côté de l'embouchure s'étend une longue plage de sable, très fréquentée par les familles de la région en été."
          ]
        },
        {
          "heading": "Larache, Lixus et Asilah dans la même journée",
          "paragraphs": [
            "Le site archéologique de Lixus, avec ses ruines phéniciennes et romaines, se trouve juste à la sortie de Larache et se visite facilement le même jour. Beaucoup de voyageurs associent aussi Larache à Asilah et à sa médina peinte. Le plus simple est un taxi privé depuis Tanger, l'aéroport de Tanger ou Rabat, avec voiture et chauffeur pour votre groupe et prix confirmé avant le trajet."
          ]
        }
      ],
      "faq": [
        {
          "q": "Larache vaut-elle le détour ?",
          "a": "Oui, si vous aimez les villes authentiques : une place de l'époque espagnole, une médina vivante, la mer vue des falaises, du bon poisson et les ruines de Lixus à côté."
        },
        {
          "q": "Pourquoi Larache est-elle connue ?",
          "a": "Pour sa place ronde de l'époque espagnole, sa médina et son marché, son balcon sur l'Atlantique, la tombe de Jean Genet et la cité antique de Lixus toute proche."
        },
        {
          "q": "Jean Genet est-il enterré à Larache ?",
          "a": "Oui, l'écrivain repose dans l'ancien cimetière espagnol de Larache, sur la falaise face à l'océan."
        },
        {
          "q": "Comment aller à Larache depuis Tanger ou Rabat ?",
          "a": "Larache se trouve sur la côte atlantique entre les deux villes. Un taxi privé depuis Tanger, son aéroport ou Rabat est le plus confortable, avec la possibilité de s'arrêter à Asilah ou à Lixus."
        }
      ]
    }
  },
  "lixus": {
    "en": {
      "name": "Lixus",
      "title": "Lixus Ruins, Larache: Phoenician and Roman City in Morocco | AtlasTaxiTransfers",
      "description": "Lixus ruins near Larache: one of Morocco's oldest cities, with Phoenician and Roman remains on a hill above the Loukkos river. Book a private taxi on WhatsApp.",
      "h1": "Lixus, the ancient city above the Loukkos",
      "intro": "Lixus is an archaeological site on a hill just outside Larache, overlooking the winding Loukkos river and the Atlantic. Founded by Phoenician sailors and later a Roman town, it counts among the oldest cities in Morocco. Today it is a quiet, open site of temples, baths and fish-salting tanks, with a view and an atmosphere that few visitors get to enjoy.",
      "sections": [
        {
          "heading": "Lixus history: Phoenicians, Mauretanians and Romans",
          "paragraphs": [
            "Lixus was founded by Phoenicians, the great sea traders of antiquity, who set up posts along the Atlantic coast of Africa. It later belonged to the Berber kingdom of Mauretania and then became a Roman town after Rome annexed the region. For centuries it lived from the sea and the river, trading salted fish and fish sauce across the Mediterranean world.",
            "Ancient authors linked Lixus with the legend of Hercules and the Garden of the Hesperides, where the hero was said to have taken the golden apples. Nobody can prove the story, but it gives the hill a special aura, especially with the river looping below like a serpent."
          ]
        },
        {
          "heading": "What to see at the Lixus archaeological site",
          "paragraphs": [
            "At the foot of the hill, near the road, lie the remains of the fish-salting factories: rows of stone tanks where fish was preserved and garum, the famous Roman fish sauce, was produced. They show how important this industry was for the town.",
            "A path climbs up to the upper town, where you walk among the foundations of houses, baths, a small theatre that was also used for games, and the temple area on the summit, the acropolis. Some floors still show traces of mosaics. The best part is the panorama: the meanders of the Loukkos, the salt marshes, Larache and the ocean."
          ]
        },
        {
          "heading": "Tips for visiting Lixus",
          "paragraphs": [
            "Lixus is an open-air site with little shade and uneven paths, so wear sturdy shoes, a hat and bring water. The morning and late afternoon are the most pleasant moments, with softer light and cooler air. Facilities are basic; the conditions of entry, opening times and prices can change, so check them on site before you go.",
            "A guide or a good guidebook helps to understand the ruins, as signage is limited. Allow time to sit at the top and take in the view."
          ]
        },
        {
          "heading": "Combine Lixus with Larache and Asilah",
          "paragraphs": [
            "Lixus is right next to Larache, so most visitors combine the ruins with a walk in the town's Spanish-era square, its medina and its cliff-top promenade, and a fish lunch by the port. It also fits into a coastal day from Tangier with a stop in Asilah and its painted medina."
          ]
        },
        {
          "heading": "Getting to Lixus",
          "paragraphs": [
            "Public transport does not serve the site well. The easiest way to visit Lixus is by private taxi from Tangier, Tangier airport or Rabat, with the car and driver for your group only and the price confirmed on WhatsApp before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is Lixus in Morocco?",
          "a": "An ancient city near Larache, founded by Phoenicians and later Roman, now an archaeological site on a hill above the Loukkos river."
        },
        {
          "q": "What is the history of Lixus?",
          "a": "It was a Phoenician trading post, then part of the kingdom of Mauretania, then a Roman town that lived from fishing and fish salting. Ancient writers linked it with the Garden of the Hesperides."
        },
        {
          "q": "What can you see at Lixus?",
          "a": "Fish-salting tanks at the foot of the hill, then houses, baths, a small theatre and the temple area at the top, with a wide view over the river and the ocean."
        },
        {
          "q": "How do I get to Lixus?",
          "a": "Lixus is just outside Larache. A private taxi from Tangier, its airport or Rabat is the easiest option, often combined with Larache and Asilah."
        }
      ]
    },
    "fr": {
      "name": "Site archéologique de Lixus",
      "title": "Site archéologique de Lixus à Larache : la cité antique | AtlasTaxiTransfers",
      "description": "Site archéologique de Lixus près de Larache : l'une des plus anciennes cités du Maroc, ruines phéniciennes et romaines au-dessus du Loukkos. Taxi privé sur WhatsApp.",
      "h1": "Le site archéologique de Lixus, cité antique au-dessus du Loukkos",
      "intro": "Le site archéologique de Lixus occupe une colline à la sortie de Larache, au-dessus des méandres de l'oued Loukkos et face à l'Atlantique. Fondée par des marins phéniciens puis devenue ville romaine, Lixus compte parmi les plus anciennes cités du Maroc. C'est aujourd'hui un site paisible et ouvert, avec temples, thermes et bassins de salaison, et une vue que peu de visiteurs ont la chance d'admirer.",
      "sections": [
        {
          "heading": "Histoire de Lixus : Phéniciens, Maurétaniens et Romains",
          "paragraphs": [
            "Lixus est fondée par les Phéniciens, grands navigateurs et marchands de l'Antiquité, qui installent des comptoirs le long de la côte atlantique de l'Afrique. La ville passe ensuite au royaume berbère de Maurétanie, puis devient romaine après l'annexion de la région par Rome. Pendant des siècles, elle vit de la mer et du fleuve, exportant poisson salé et sauces de poisson dans tout le monde méditerranéen.",
            "Des auteurs antiques associaient Lixus à la légende d'Hercule et au jardin des Hespérides, où le héros aurait cueilli les pommes d'or. Rien ne le prouve, mais l'histoire donne au lieu une aura particulière, surtout avec l'oued qui serpente en contrebas."
          ]
        },
        {
          "heading": "Que voir sur le site de Lixus ?",
          "paragraphs": [
            "Au pied de la colline, près de la route, s'alignent les vestiges des usines de salaison : des rangées de bassins en pierre où l'on conservait le poisson et produisait le garum, la célèbre sauce de poisson romaine. Ils montrent l'importance de cette activité pour la ville.",
            "Un sentier monte ensuite vers la ville haute, parmi les fondations de maisons, de thermes, d'un petit théâtre qui servait aussi aux jeux, et de la zone des temples au sommet, l'acropole. Certains sols gardent des traces de mosaïques. Le plus beau reste le panorama : les boucles du Loukkos, les salines, Larache et l'océan."
          ]
        },
        {
          "heading": "Conseils pour la visite de Lixus",
          "paragraphs": [
            "Lixus est un site en plein air, peu ombragé, aux sentiers irréguliers : bonnes chaussures, chapeau et eau sont indispensables. Le matin et la fin d'après-midi sont les moments les plus agréables, avec une lumière plus douce et moins de chaleur. Les équipements sont sommaires ; conditions d'accès, horaires et tarifs peuvent changer, renseignez-vous sur place avant la visite.",
            "Un guide ou un bon ouvrage aide à comprendre les ruines, la signalétique étant limitée. Prenez le temps de vous asseoir au sommet pour profiter de la vue."
          ]
        },
        {
          "heading": "Lixus, Larache et Asilah",
          "paragraphs": [
            "Lixus étant aux portes de Larache, la plupart des visiteurs associent les ruines à une balade sur la place de l'époque espagnole, dans la médina et sur la promenade de la falaise, avant un déjeuner de poisson près du port. Le site s'intègre aussi dans une journée sur la côte depuis Tanger, avec une halte à Asilah et sa médina peinte."
          ]
        },
        {
          "heading": "Comment aller au site de Lixus ?",
          "paragraphs": [
            "Les transports en commun desservent mal le site. Le plus simple pour visiter Lixus est un taxi privé depuis Tanger, l'aéroport de Tanger ou Rabat, avec voiture et chauffeur pour votre seul groupe et prix confirmé sur WhatsApp avant le trajet."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce que le site de Lixus ?",
          "a": "Une cité antique près de Larache, fondée par les Phéniciens puis romaine, aujourd'hui site archéologique sur une colline au-dessus de l'oued Loukkos."
        },
        {
          "q": "Quelle est l'histoire de Lixus ?",
          "a": "Comptoir phénicien, puis ville du royaume de Maurétanie, puis cité romaine vivant de la pêche et de la salaison. Les auteurs antiques la liaient au jardin des Hespérides."
        },
        {
          "q": "Que voir à Lixus ?",
          "a": "Les bassins de salaison au pied de la colline, puis maisons, thermes, petit théâtre et zone des temples au sommet, avec une vue large sur l'oued et l'océan."
        },
        {
          "q": "Comment aller à Lixus depuis Tanger ou Rabat ?",
          "a": "Lixus est à la sortie de Larache. Un taxi privé depuis Tanger, son aéroport ou Rabat est la solution la plus simple, souvent combinée avec Larache et Asilah."
        }
      ]
    }
  },
  "imouzzer-waterfalls": {
    "en": {
      "name": "Imouzzer waterfalls",
      "title": "Imouzzer Waterfalls, Agadir: Cascades of the Ida Outanane | AtlasTaxiTransfers",
      "description": "Imouzzer waterfalls above Agadir: cascades and pools below a Berber mountain village in the Ida Outanane hills, best after the rains. Book a private taxi on WhatsApp.",
      "h1": "Imouzzer waterfalls, a mountain escape above Agadir",
      "intro": "The Imouzzer waterfalls are the classic mountain day trip from Agadir: a series of cascades falling over limestone cliffs below the village of Imouzzer Ida Outanane, high in the hills of the Western High Atlas. The road up winds through Paradise Valley, argan and almond trees and Berber villages. After the rains the falls are a lovely sight; the cool air and the views make the trip worthwhile in any season.",
      "sections": [
        {
          "heading": "Imouzzer Ida Outanane, a village in the hills",
          "paragraphs": [
            "Imouzzer is the main village of the Ida Outanane, the Berber tribe and territory of the mountains north-east of Agadir. Its houses sit on a green plateau surrounded by olive, almond and argan trees, terraced fields and rocky ridges, a world away from the beach resort below.",
            "The area is famous for its honey: bees feed on the wild thyme, lavender and other mountain flowers, and the village is known throughout the region for it. You will see honey, amlou and argan oil sold by small producers along the road."
          ]
        },
        {
          "heading": "The waterfalls of Imouzzer",
          "paragraphs": [
            "Below the village, the water of a mountain spring flows down a series of rock steps, forming cascades and natural pools at the bottom of a small canyon. A path leads down from the village through the trees; local guides and children often offer to show the way, which is useful on the first visit.",
            "The flow depends entirely on the rain. In winter and spring after a wet season, the Imouzzer waterfalls run strongly and the whole valley is green. In dry years and in late summer, they can shrink to a trickle or stop; the walk and the scenery remain beautiful, but do not expect a big waterfall."
          ]
        },
        {
          "heading": "Best time to visit and tips",
          "paragraphs": [
            "The best time to visit is after the winter rains, when the falls and the almond blossom make the valley especially pretty. Ask locally about the recent rainfall before you set off if the cascades are the main goal of your day.",
            "Wear good shoes for the rocky path, bring water and a light jacket, as it is cooler in the mountains than in Agadir. Swimming in the pools is possible when there is enough water, but the rocks are slippery. A tagine lunch in one of the village guesthouses is part of the experience."
          ]
        },
        {
          "heading": "Combine with Paradise Valley",
          "paragraphs": [
            "The road to Imouzzer climbs through Paradise Valley, with its palm-lined gorge, river pools and cafés, so the two are easily combined in the same outing: a swim or a walk in the valley on the way up, and the waterfalls and village at the top. On the way back to the coast, a stop in Aourir, the banana village, or in Taghazout for the sunset rounds off the day."
          ]
        },
        {
          "heading": "Getting to the Imouzzer waterfalls from Agadir",
          "paragraphs": [
            "The mountain road has many bends and public transport is limited. The easiest way to reach the Imouzzer waterfalls is by private taxi from Agadir, Taghazout or Agadir airport, with the car and driver for your group and the price confirmed on WhatsApp before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "Are there waterfalls in Imouzzer all year?",
          "a": "Not always. The flow depends on the rain: the falls are at their best after a wet winter and spring, and can be very weak or dry in summer and in dry years."
        },
        {
          "q": "What is the best time to visit the Imouzzer waterfalls?",
          "a": "After the winter rains, usually in late winter and spring, when the water flows and the valley is green."
        },
        {
          "q": "Can you combine Imouzzer with Paradise Valley?",
          "a": "Yes. The road to Imouzzer passes through Paradise Valley, so most visitors stop in the valley on the way up or down."
        },
        {
          "q": "How do I get to Imouzzer from Agadir?",
          "a": "By the mountain road that starts near the coast north of Agadir and climbs through Paradise Valley. A private taxi from Agadir or Taghazout is the simplest option."
        }
      ]
    },
    "fr": {
      "name": "Cascades d'Imouzzer",
      "title": "Cascade d'Imouzzer, Agadir : chutes des Ida Outanane | AtlasTaxiTransfers",
      "description": "Cascade d'Imouzzer au-dessus d'Agadir : des chutes et des vasques sous un village berbère des Ida Outanane, plus belles après les pluies. Taxi privé sur WhatsApp.",
      "h1": "Les cascades d'Imouzzer, une escapade en montagne au-dessus d'Agadir",
      "intro": "La cascade d'Imouzzer est la grande sortie montagne au départ d'Agadir : une série de chutes sur des falaises calcaires, sous le village d'Imouzzer Ida Outanane, dans les collines du Haut Atlas occidental. La route y monte en lacets par la vallée du Paradis, entre arganiers, amandiers et villages berbères. Après les pluies, le spectacle est superbe ; le reste de l'année, l'air frais et les paysages valent déjà le voyage.",
      "sections": [
        {
          "heading": "Imouzzer Ida Outanane, un village dans les collines",
          "paragraphs": [
            "Imouzzer est le principal village des Ida Outanane, tribu et territoire berbères des montagnes au nord-est d'Agadir. Ses maisons occupent un plateau verdoyant entouré d'oliviers, d'amandiers et d'arganiers, de cultures en terrasses et de crêtes rocheuses, à mille lieues de la station balnéaire.",
            "La région est réputée pour son miel : les abeilles butinent le thym sauvage, la lavande et les fleurs de montagne, et le village est connu dans toute la région pour cette production. Le long de la route, de petits producteurs vendent miel, amlou et huile d'argan."
          ]
        },
        {
          "heading": "Les cascades d'Imouzzer",
          "paragraphs": [
            "Sous le village, l'eau d'une source de montagne dévale une série de marches rocheuses, formant des cascades et des vasques naturelles au fond d'un petit canyon. Un sentier descend du village à travers les arbres ; des guides locaux et des enfants proposent souvent de montrer le chemin, ce qui aide la première fois.",
            "Le débit dépend entièrement de la pluie. En hiver et au printemps, après une saison humide, les cascades coulent avec force et toute la vallée est verte. Les années sèches et en fin d'été, elles peuvent se réduire à un filet d'eau, voire s'arrêter ; la balade et le paysage restent beaux, mais n'espérez pas une grande chute."
          ]
        },
        {
          "heading": "Quand y aller ? Nos conseils",
          "paragraphs": [
            "Le meilleur moment est après les pluies d'hiver, quand les cascades et les amandiers en fleurs rendent la vallée particulièrement belle. Si les chutes sont le but principal de votre journée, renseignez-vous sur les pluies récentes avant de partir.",
            "Prévoyez de bonnes chaussures pour le sentier rocailleux, de l'eau et une petite veste : il fait plus frais en montagne qu'à Agadir. On peut se baigner dans les vasques quand il y a assez d'eau, mais les rochers sont glissants. Un tajine dans l'une des maisons d'hôtes du village fait partie du plaisir."
          ]
        },
        {
          "heading": "Imouzzer et la vallée du Paradis",
          "paragraphs": [
            "La route d'Imouzzer traverse la vallée du Paradis, avec ses gorges bordées de palmiers, ses vasques et ses cafés : les deux se combinent donc facilement dans la même sortie, une baignade ou une balade dans la vallée à l'aller, puis les cascades et le village en haut. Au retour vers la côte, une halte à Aourir, le village de la banane, ou à Taghazout pour le coucher du soleil termine bien la journée."
          ]
        },
        {
          "heading": "Aller à la cascade d'Imouzzer depuis Agadir",
          "paragraphs": [
            "La route de montagne est sinueuse et les transports en commun sont rares. Le plus simple pour rejoindre les cascades d'Imouzzer est un taxi privé depuis Agadir, Taghazout ou l'aéroport d'Agadir, avec voiture et chauffeur pour votre groupe et prix confirmé sur WhatsApp avant le trajet."
          ]
        }
      ],
      "faq": [
        {
          "q": "La cascade d'Imouzzer coule-t-elle toute l'année ?",
          "a": "Pas toujours. Le débit dépend des pluies : les chutes sont au plus beau après un hiver et un printemps humides, et peuvent être très faibles, voire à sec, en été et les années sèches."
        },
        {
          "q": "Quelle est la meilleure période pour voir les cascades d'Imouzzer ?",
          "a": "Après les pluies d'hiver, en général de la fin de l'hiver au printemps, quand l'eau coule et que la vallée est verte."
        },
        {
          "q": "Peut-on combiner Imouzzer et la vallée du Paradis ?",
          "a": "Oui, la route d'Imouzzer passe par la vallée du Paradis : la plupart des visiteurs s'y arrêtent à l'aller ou au retour."
        },
        {
          "q": "Comment aller à Imouzzer depuis Agadir ?",
          "a": "Par la route de montagne qui part de la côte au nord d'Agadir et monte par la vallée du Paradis. Un taxi privé depuis Agadir ou Taghazout est la solution la plus simple."
        }
      ]
    }
  },
  "aourir": {
    "en": {
      "name": "Aourir, the banana village",
      "title": "Aourir, Banana Village Near Agadir: Stalls, Argan and Beach | AtlasTaxiTransfers",
      "description": "Aourir, the banana village north of Agadir: roadside banana stalls, argan oil and amlou, a local souk and surf beaches on the coast road. Book a private taxi on WhatsApp.",
      "h1": "Aourir, the banana village on the coast road north of Agadir",
      "intro": "Aourir is the small town on the coast road just north of Agadir that everyone calls Banana Village. Along the main street, stalls are piled with bunches of small, sweet local bananas grown in the valley behind, next to shops selling argan oil, amlou and honey. It is a lively, everyday Moroccan town and a pleasant stop on the way to Tamraght, Taghazout or Paradise Valley.",
      "sections": [
        {
          "heading": "Why Aourir is called Banana Village",
          "paragraphs": [
            "Behind Aourir, the river valley is green with banana plantations, protected from the wind and watered by the stream coming down from the mountains. The fruit is sold right on the roadside, at simple stalls where bunches hang from hooks: smaller and sweeter than imported bananas, they are a favourite snack for travellers heading up the coast.",
            "That is how the town earned its nickname, Banana Village, used by visitors, surfers and even by many locals. Stop, taste a few and buy a bunch for the beach or for the road up into the mountains."
          ]
        },
        {
          "heading": "Argan oil, amlou and local products",
          "paragraphs": [
            "Aourir is also a good place to buy products from the Souss region. Small shops and cooperatives along the road sell argan oil, both cosmetic and for cooking, amlou, the rich spread of almonds, argan oil and honey, and honey from the nearby mountains.",
            "Ask about how the oil is made and taste before you buy; serious sellers are happy to explain the difference between the toasted oil for cooking and the plain oil for skin and hair. Prices vary, so compare and agree on the price before paying."
          ]
        },
        {
          "heading": "Aourir souk and daily life",
          "paragraphs": [
            "Unlike the beach resorts, Aourir is a real working town. Its weekly souk draws people from the surrounding villages to buy fruit, vegetables, spices, household goods and livestock, and it is a colourful slice of daily life. Ask your driver or your hotel which day it takes place during your stay.",
            "Around the main road you will also find simple cafés and grills where locals stop for a tea or lunch, often far cheaper and more authentic than in the resort."
          ]
        },
        {
          "heading": "Aourir beach and surf",
          "paragraphs": [
            "Below the town, the coast has rocky points and sandy coves with good surf breaks, part of the famous surf coast between Agadir and Taghazout. Surf houses and small schools have opened around Aourir and Tamraght, with Banana Beach nearby. The beaches are more for surfing and walking than for a calm swim, as the Atlantic can be strong."
          ]
        },
        {
          "heading": "Combine Aourir with Paradise Valley and Taghazout",
          "paragraphs": [
            "The road to Paradise Valley and the Imouzzer waterfalls starts close to Aourir, so the banana village is a natural stop on a day in the mountains. Along the coast, Tamraght and Taghazout are just beyond. The easiest way to get there is by private taxi from Agadir or Agadir airport, with the price confirmed on WhatsApp before the ride."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is Banana Village in Agadir?",
          "a": "Banana Village is the nickname of Aourir, the small town on the coast road just north of Agadir, on the way to Tamraght and Taghazout."
        },
        {
          "q": "Why is Aourir called Banana Village?",
          "a": "Because bananas are grown in the valley behind the town and sold at stalls all along the main road."
        },
        {
          "q": "What can you buy in Aourir?",
          "a": "Local bananas, argan oil, amlou, honey and other products of the Souss region, plus everything at the weekly souk."
        },
        {
          "q": "How do I get to Aourir from Agadir?",
          "a": "Aourir is on the coast road north of Agadir. A private taxi from your hotel or from Agadir airport is the simplest option, often combined with Paradise Valley or Taghazout."
        }
      ]
    },
    "fr": {
      "name": "Aourir, le village de la banane",
      "title": "Aourir, Banana Village près d'Agadir : bananes, argan et plage | AtlasTaxiTransfers",
      "description": "Aourir, le Banana Village au nord d'Agadir : étals de bananes, huile d'argan et amlou, souk local et plages de surf sur la route côtière. Taxi privé sur WhatsApp.",
      "h1": "Aourir, le village de la banane sur la route côtière d'Agadir",
      "intro": "Aourir est la petite ville de la route côtière, juste au nord d'Agadir, que tout le monde appelle Banana Village. Le long de la rue principale, les étals débordent de régimes de petites bananes locales, sucrées, cultivées dans la vallée voisine, à côté de boutiques d'huile d'argan, d'amlou et de miel. Une ville marocaine vivante et authentique, et une halte agréable en route vers Tamraght, Taghazout ou la vallée du Paradis.",
      "sections": [
        {
          "heading": "Pourquoi Aourir s'appelle Banana Village",
          "paragraphs": [
            "Derrière Aourir, la vallée de l'oued est couverte de bananeraies, à l'abri du vent et irriguées par l'eau qui descend de la montagne. Les fruits se vendent directement au bord de la route, sur de simples étals où pendent les régimes : plus petites et plus sucrées que les bananes importées, elles sont l'en-cas préféré des voyageurs qui remontent la côte.",
            "D'où le surnom de la ville, Banana Village, utilisé par les visiteurs, les surfeurs et même par beaucoup d'habitants. Arrêtez-vous, goûtez-en quelques-unes et repartez avec un régime pour la plage."
          ]
        },
        {
          "heading": "Huile d'argan, amlou et produits du terroir",
          "paragraphs": [
            "Aourir est aussi une bonne adresse pour les produits du Souss. Petites boutiques et coopératives le long de la route vendent huile d'argan cosmétique et alimentaire, amlou, cette pâte gourmande d'amandes, d'huile d'argan et de miel, et le miel des montagnes voisines.",
            "Demandez comment l'huile est fabriquée et goûtez avant d'acheter : les vendeurs sérieux expliquent volontiers. Les prix varient, comparez et mettez-vous d'accord avant de payer."
          ]
        },
        {
          "heading": "Le souk d'Aourir et la vie locale",
          "paragraphs": [
            "Contrairement aux stations balnéaires, Aourir est une vraie ville active. Son souk hebdomadaire attire les habitants des villages alentour, venus acheter fruits, légumes, épices, articles ménagers et bétail : une tranche de vie colorée. Demandez à votre chauffeur ou à votre hôtel quel jour il se tient pendant votre séjour.",
            "Autour de la route principale, de simples cafés et grillades accueillent les habitants pour un thé ou un déjeuner, souvent bien plus authentiques que dans la station."
          ]
        },
        {
          "heading": "Plage d'Aourir et surf",
          "paragraphs": [
            "En contrebas de la ville, la côte alterne pointes rocheuses et criques de sable avec de bons spots de surf, sur la célèbre côte entre Agadir et Taghazout. Surf houses et petites écoles se sont installées autour d'Aourir et de Tamraght, avec Banana Beach tout près. Ces plages se prêtent plus au surf et à la marche qu'à la baignade tranquille, l'Atlantique pouvant être puissant."
          ]
        },
        {
          "heading": "Aourir, la vallée du Paradis et Taghazout",
          "paragraphs": [
            "La route de la vallée du Paradis et des cascades d'Imouzzer part tout près d'Aourir : le village de la banane est donc une halte naturelle lors d'une journée en montagne. Sur la côte, Tamraght et Taghazout sont juste après. Le plus simple pour y aller est un taxi privé depuis Agadir ou l'aéroport d'Agadir, avec prix confirmé sur WhatsApp avant le trajet."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouve le Banana Village d'Agadir ?",
          "a": "Banana Village est le surnom d'Aourir, la petite ville de la route côtière juste au nord d'Agadir, en direction de Tamraght et de Taghazout."
        },
        {
          "q": "Pourquoi Aourir est-il appelé Banana Village ?",
          "a": "Parce que des bananes sont cultivées dans la vallée derrière la ville et vendues sur des étals tout le long de la route principale."
        },
        {
          "q": "Que peut-on acheter à Aourir ?",
          "a": "Des bananes locales, de l'huile d'argan, de l'amlou, du miel et d'autres produits du Souss, sans oublier tout ce que propose le souk hebdomadaire."
        },
        {
          "q": "Comment aller à Aourir depuis Agadir ?",
          "a": "Aourir est sur la route côtière au nord d'Agadir. Un taxi privé depuis votre hôtel ou l'aéroport d'Agadir est le plus simple, souvent combiné avec la vallée du Paradis ou Taghazout."
        }
      ]
    }
  },
  "tafraout-rocks": {
    "en": {
      "name": "Tafraout granite rocks",
      "title": "Tafraout Rocks: Granite Boulders and Napoleon's Hat | AtlasTaxiTransfers",
      "description": "Tafraout rocks: giant pink granite boulders, Napoleon's Hat, climbing and almond trees in the Anti-Atlas, with visit tips. Book a private taxi from Agadir on WhatsApp.",
      "h1": "Tafraout rocks, a landscape of pink granite in the Anti-Atlas",
      "intro": "The Tafraout rocks are the reason most travellers make the trip into the Anti-Atlas: a whole valley of giant rounded granite boulders piled on top of each other around a small mountain town. Their colour changes through the day, from pale grey to pink, orange and deep red at sunset. Add palm groves, almond trees and quiet villages, and Tafraout feels like nowhere else in Morocco.",
      "sections": [
        {
          "heading": "Tafraoute, a small town in a granite valley",
          "paragraphs": [
            "Tafraout, also spelled Tafraoute, sits in a high basin of the Anti-Atlas, inland from Agadir and Tiznit. The town itself is small and relaxed, with a market, a few cafés, craft shops and pink and ochre houses built to match the rocks around them. It is the main town of the Ammeln country, a region of Amazigh villages with a long tradition of trading families who settled in the big cities of Morocco and abroad.",
            "What makes it famous is the setting. Granite has been worn by wind and weather into smooth domes, towers and balancing stones, scattered across the valley floor and up the slopes. Walking out of town in almost any direction, you are among them within a few steps."
          ]
        },
        {
          "heading": "Napoleon's Hat and the shapes in the rocks",
          "paragraphs": [
            "The best-known formation is Napoleon's Hat, called Chapeau de Napoléon in French, a broad rock with a shape that recalls the famous two-cornered hat. It stands near the village of Agard Oudad, just outside Tafraout, and is a favourite spot for photos, especially in the warm light of the late afternoon.",
            "Many other boulders have nicknames given by locals and visitors, and part of the fun is spotting animals and faces in the stone as the shadows move. Nearby you can also visit the painted rocks, boulders coloured blue and pink by a Belgian artist, which make a strange contrast with the natural granite."
          ]
        },
        {
          "heading": "Tafraout climbing, walking and cycling",
          "paragraphs": [
            "Tafraout climbing has a good reputation among rock climbers, with traditional routes and bouldering on rough, grippy granite all around the valley. Climbers come with their own gear and guidebooks; beginners should go with a qualified local guide.",
            "Without ropes, the rocks are just as rewarding on foot. Easy paths wind between the boulders and the palm gardens, and longer walks lead into the Ammeln valley or towards the Ait Mansour gorge. Cycling on the quiet roads of the area is another popular way to explore."
          ]
        },
        {
          "heading": "Best time to visit Tafraout",
          "paragraphs": [
            "The most beautiful season is the end of winter, when the almond trees flower and the valley turns white and pink. Spring and autumn are pleasant for walking and climbing. Summer days are very hot, so plan outdoor visits early in the morning or late in the afternoon, and carry water and a hat.",
            "Sunset is the time not to miss: find a high spot among the boulders and watch the whole valley glow. Nights can be cold in winter, so bring a warm layer."
          ]
        },
        {
          "heading": "Getting to Tafraout from Agadir",
          "paragraphs": [
            "Tafraout makes a long and scenic day trip from Agadir, but it is even better with a night or two to enjoy the light on the rocks. The easiest way to get there is by private taxi from Agadir or Agadir airport, with a car and driver just for your group."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is Tafraout known for?",
          "a": "For its giant pink granite boulders, Napoleon's Hat, the painted rocks, the almond trees that flower at the end of winter and its rock climbing. It is also known for its leather slippers sold in the town's shops."
        },
        {
          "q": "Where is Napoleon's Hat in Tafraout?",
          "a": "Near the village of Agard Oudad, just outside the town. It is easy to see from the road and from the paths around the village."
        },
        {
          "q": "Is Tafraout good for climbing?",
          "a": "Yes, the granite around Tafraout offers many traditional routes and boulder problems. Bring your own equipment, use a guidebook and hire a local guide if you are not an experienced climber."
        },
        {
          "q": "Can you visit Tafraout on a day trip from Agadir?",
          "a": "Yes, but it is a full day with a mountain road on the way. Staying a night lets you see the rocks at sunset and in the soft morning light."
        }
      ]
    },
    "fr": {
      "name": "Rochers de Tafraout",
      "title": "Rochers de Tafraout : granit rose et chapeau de Napoléon | AtlasTaxiTransfers",
      "description": "Rochers de Tafraout : énormes blocs de granit rose, chapeau de Napoléon, escalade et amandiers dans l'Anti-Atlas. Taxi privé depuis Agadir sur WhatsApp.",
      "h1": "Les rochers de Tafraout, un paysage de granit rose dans l'Anti-Atlas",
      "intro": "Les rochers de Tafraout sont la raison pour laquelle on monte jusque dans l'Anti-Atlas : toute une vallée d'énormes blocs de granit arrondis, posés les uns sur les autres autour d'une petite ville de montagne. Leur couleur change au fil de la journée, du gris clair au rose, puis à l'orange et au rouge profond au coucher du soleil. Avec les palmeraies, les amandiers et les villages tranquilles, Tafraout ne ressemble à aucun autre endroit du Maroc.",
      "sections": [
        {
          "heading": "Tafraoute, une petite ville au milieu du granit",
          "paragraphs": [
            "Tafraout, que l'on écrit aussi Tafraoute, occupe un haut bassin de l'Anti-Atlas, dans l'arrière-pays d'Agadir et de Tiznit. La ville est petite et paisible, avec son marché, quelques cafés, des boutiques d'artisanat et des maisons roses et ocre, assorties aux rochers qui l'entourent. C'est le chef-lieu du pays des Ammeln, une région de villages amazighs dont beaucoup de familles sont parties faire du commerce dans les grandes villes du Maroc et à l'étranger.",
            "Ce qui fait sa réputation, c'est le décor. Le vent et le temps ont façonné le granit en dômes lisses, en tours et en blocs en équilibre, dispersés dans le fond de la vallée et sur les pentes. Où que l'on marche en sortant de la ville, on se retrouve au milieu d'eux en quelques pas."
          ]
        },
        {
          "heading": "Le rocher du chapeau de Napoléon",
          "paragraphs": [
            "La formation la plus célèbre est le chapeau de Napoléon, un large rocher dont la silhouette rappelle le fameux bicorne. Il se dresse près du village d'Agard Oudad, juste à la sortie de Tafraout, et c'est l'un des sites préférés des photographes, surtout dans la lumière chaude de la fin d'après-midi.",
            "Bien d'autres blocs portent des surnoms donnés par les habitants et les voyageurs, et l'on s'amuse à y deviner des animaux ou des visages quand les ombres tournent. Tout près, les rochers peints, colorés en bleu et en rose par un artiste belge, offrent un contraste étonnant avec le granit naturel."
          ]
        },
        {
          "heading": "Escalade à Tafraout, randonnée et vélo",
          "paragraphs": [
            "L'escalade à Tafraout est réputée chez les grimpeurs, avec des voies de terrain d'aventure et des blocs sur un granit rugueux qui accroche bien, tout autour de la vallée. Les grimpeurs viennent avec leur matériel et leur topo ; les débutants partiront avec un guide local qualifié.",
            "Sans corde, les rochers se découvrent tout aussi bien à pied. Des sentiers faciles serpentent entre les blocs et les jardins de palmiers, et de plus longues marches mènent vers la vallée des Ammeln ou les gorges d'Aït Mansour. Le vélo sur les petites routes de la région est une autre belle façon d'explorer."
          ]
        },
        {
          "heading": "Quand visiter Tafraout ?",
          "paragraphs": [
            "La plus belle saison est la fin de l'hiver, quand les amandiers fleurissent et que la vallée se couvre de blanc et de rose. Le printemps et l'automne sont agréables pour la marche et l'escalade. L'été, les journées sont très chaudes : prévoyez les sorties tôt le matin ou en fin d'après-midi, avec de l'eau et un chapeau.",
            "Le coucher du soleil est le moment à ne pas manquer : installez-vous en hauteur parmi les rochers et regardez toute la vallée s'embraser. Les nuits peuvent être froides en hiver, pensez à une petite laine."
          ]
        },
        {
          "heading": "Aller à Tafraout depuis Agadir",
          "paragraphs": [
            "Tafraout se visite dans une longue et belle excursion à la journée depuis Agadir, mais une ou deux nuits sur place permettent de mieux profiter de la lumière sur les rochers. Le plus simple pour y aller est le taxi privé depuis Agadir ou l'aéroport d'Agadir, avec une voiture et un chauffeur rien que pour votre groupe."
          ]
        }
      ],
      "faq": [
        {
          "q": "Pourquoi Tafraout est-elle célèbre ?",
          "a": "Pour ses énormes rochers de granit rose, le chapeau de Napoléon, les rochers peints, ses amandiers en fleurs à la fin de l'hiver et l'escalade. La ville est aussi connue pour ses babouches, vendues dans les boutiques du centre."
        },
        {
          "q": "Où se trouve le chapeau de Napoléon à Tafraout ?",
          "a": "Près du village d'Agard Oudad, juste à la sortie de la ville. On le voit facilement depuis la route et depuis les sentiers autour du village."
        },
        {
          "q": "Peut-on faire de l'escalade à Tafraout ?",
          "a": "Oui, le granit autour de Tafraout offre de nombreuses voies et des blocs. Venez avec votre matériel et un topo, et faites appel à un guide local si vous n'êtes pas un grimpeur expérimenté."
        },
        {
          "q": "Peut-on visiter Tafraout dans la journée depuis Agadir ?",
          "a": "Oui, mais c'est une journée bien remplie, avec une route de montagne. Passer une nuit sur place permet de voir les rochers au coucher du soleil et dans la douce lumière du matin."
        }
      ]
    }
  },
  "ammeln-valley": {
    "en": {
      "name": "Ameln valley",
      "title": "Ameln Valley Morocco: Villages and Hikes near Tafraout | AtlasTaxiTransfers",
      "description": "Ameln valley near Tafraout: stone villages at the foot of Jebel Lekst, palm gardens, almond trees and easy hikes in the Anti-Atlas. Book a private taxi on WhatsApp.",
      "h1": "The Ameln valley, villages and footpaths below Jebel Lekst",
      "intro": "The Ameln valley, also written Ammeln, stretches along the foot of Jebel Lekst just north of Tafraout. A string of villages of stone and earth houses cling to the bottom of the mountain, above terraces of palms, almond and argan trees. Linked by old footpaths, it is one of the most peaceful places to walk in the Anti-Atlas.",
      "sections": [
        {
          "heading": "The Ameln people and their villages",
          "paragraphs": [
            "The valley is the home of the Ammeln, an Amazigh tribe of the Anti-Atlas. Many families left over the generations to work as traders and shopkeepers in the big Moroccan cities and in Europe, and some came back to build new houses next to the old ones. The result is a mix of traditional stone homes, some half-ruined, and freshly painted houses in pink and ochre.",
            "Each village has its mosque, its gardens and its water channels, and the houses are built along the slope so that the flat land below stays free for crops. In the morning and evening you see women working in the fields and children walking along the paths between villages."
          ]
        },
        {
          "heading": "Jebel Lekst, the mountain above the valley",
          "paragraphs": [
            "Jebel Lekst rises like a wall above the valley, its bare rock turning purple and red at the end of the day. Springs at its foot feed the gardens, which is why the villages are lined up along the base of the mountain. Experienced walkers sometimes climb towards the summit with a local guide, while most visitors simply enjoy the view from the valley floor."
          ]
        },
        {
          "heading": "Ameln valley hikes",
          "paragraphs": [
            "An Ameln valley hike is the best way to discover the area. Paths run from village to village along the foot of the mountain, through palm groves and almond orchards, with only gentle slopes. You can walk a short loop between two or three villages, or spend a whole day crossing the valley and come back to Tafraout in the afternoon.",
            "Bring good shoes, sun protection and enough water, as there are few shops along the way. A local guide is useful to find the best paths and to visit a traditional house; if you hire one, agree on the route and what is included before you start."
          ]
        },
        {
          "heading": "Tips for visiting",
          "paragraphs": [
            "The villages are lived-in places, not open-air museums. Greet people, dress modestly, ask before taking photos of people and stay on the paths so as not to damage the gardens and terraces. The end of winter is the prettiest time, when the almond trees are in flower; spring and autumn are also ideal for walking, while summer is hot in the middle of the day."
          ]
        },
        {
          "heading": "Combine with Tafraout and getting there",
          "paragraphs": [
            "The valley fits easily into a stay in Tafraout, together with the granite rocks, Napoleon's Hat, the painted rocks and the Ait Mansour gorge. The easiest way to get there is by private taxi from Agadir or Agadir airport to Tafraout, then on foot or by car into the valley."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is the Ameln valley?",
          "a": "In the Anti-Atlas mountains of southern Morocco, just north of the town of Tafraout, at the foot of Jebel Lekst."
        },
        {
          "q": "Is the Ameln valley hike difficult?",
          "a": "No, the paths between the villages are mostly easy, with gentle slopes. The difficulty depends on how far you go; climbing Jebel Lekst itself is a much harder outing for experienced walkers."
        },
        {
          "q": "Do I need a guide in the Ameln valley?",
          "a": "Not for the main paths between villages, but a local guide helps you find the nicest routes, explains village life and can arrange a visit to a traditional house."
        },
        {
          "q": "When is the best time to visit the Ameln valley?",
          "a": "The end of winter, when the almond trees flower, and the spring and autumn months for comfortable walking. Avoid the hottest part of the day in summer."
        }
      ]
    },
    "fr": {
      "name": "Vallée des Ammeln",
      "title": "Vallée des Ammeln : villages et randonnées près de Tafraout | AtlasTaxiTransfers",
      "description": "Vallée des Ammeln près de Tafraout : villages de pierre au pied du Jbel Lekst, jardins, amandiers et randonnées faciles dans l'Anti-Atlas. Taxi privé sur WhatsApp.",
      "h1": "La vallée des Ammeln, villages et sentiers au pied du Jbel Lekst",
      "intro": "La vallée des Ammeln, qu'on écrit aussi Ameln, s'étire au pied du Jbel Lekst, juste au nord de Tafraout. Un chapelet de villages aux maisons en pierre et en terre s'accroche au bas de la montagne, au-dessus de terrasses de palmiers, d'amandiers et d'arganiers. Reliés par de vieux sentiers, ils forment l'un des coins les plus paisibles de l'Anti-Atlas pour marcher.",
      "sections": [
        {
          "heading": "Les Ammeln et leurs villages",
          "paragraphs": [
            "La vallée est le pays des Ammeln, une tribu amazighe de l'Anti-Atlas. Au fil des générations, beaucoup de familles sont parties tenir des commerces et des épiceries dans les grandes villes du Maroc et en Europe, et certaines sont revenues construire de nouvelles maisons à côté des anciennes. On voit donc se côtoyer des demeures traditionnelles en pierre, parfois à moitié en ruine, et des maisons fraîchement peintes en rose et en ocre.",
            "Chaque village a sa mosquée, ses jardins et ses canaux d'irrigation, et les maisons sont bâties à flanc de pente pour laisser libres les terres cultivables en contrebas. Le matin et le soir, on croise des femmes aux champs et des enfants qui marchent d'un village à l'autre."
          ]
        },
        {
          "heading": "Le Jbel Lekst, la montagne qui domine la vallée",
          "paragraphs": [
            "Le Jbel Lekst se dresse comme une muraille au-dessus de la vallée, et sa roche nue vire au violet et au rouge en fin de journée. Les sources qui jaillissent à son pied arrosent les jardins : c'est pour cela que les villages s'alignent le long de la montagne. Des randonneurs expérimentés montent parfois vers le sommet avec un guide local, mais la plupart des visiteurs se contentent de la vue depuis le fond de la vallée."
          ]
        },
        {
          "heading": "Randonnée dans la vallée des Ammeln",
          "paragraphs": [
            "La randonnée est la meilleure façon de découvrir la vallée des Ammeln. Les sentiers vont d'un village à l'autre au pied de la montagne, à travers palmeraies et vergers d'amandiers, avec des pentes douces. On peut faire une petite boucle entre deux ou trois villages, ou traverser toute la vallée dans la journée et rentrer à Tafraout l'après-midi.",
            "Prévoyez de bonnes chaussures, une protection solaire et assez d'eau : il y a peu de boutiques en chemin. Un guide local est précieux pour trouver les plus beaux sentiers et visiter une maison traditionnelle ; si vous en prenez un, mettez-vous d'accord sur l'itinéraire et ce qui est compris avant de partir."
          ]
        },
        {
          "heading": "Conseils de visite",
          "paragraphs": [
            "Les villages sont habités, ce ne sont pas des musées en plein air. Saluez les habitants, portez une tenue correcte, demandez avant de photographier quelqu'un et restez sur les sentiers pour ne pas abîmer les jardins et les terrasses. La fin de l'hiver est la plus belle période, avec les amandiers en fleurs ; le printemps et l'automne sont aussi parfaits pour marcher, tandis que l'été est chaud en milieu de journée."
          ]
        },
        {
          "heading": "À combiner avec Tafraout et comment y aller",
          "paragraphs": [
            "La vallée se visite facilement pendant un séjour à Tafraout, avec les rochers de granit, le chapeau de Napoléon, les rochers peints et les gorges d'Aït Mansour. Le plus simple est de venir en taxi privé depuis Agadir ou l'aéroport d'Agadir jusqu'à Tafraout, puis de rejoindre la vallée à pied ou en voiture."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouve la vallée des Ammeln ?",
          "a": "Dans l'Anti-Atlas, au sud du Maroc, juste au nord de la ville de Tafraout, au pied du Jbel Lekst."
        },
        {
          "q": "La randonnée dans la vallée des Ammeln est-elle difficile ?",
          "a": "Non, les sentiers entre les villages sont plutôt faciles, avec des pentes douces. Tout dépend de la distance parcourue ; l'ascension du Jbel Lekst est en revanche une sortie bien plus exigeante, réservée aux marcheurs expérimentés."
        },
        {
          "q": "Faut-il un guide dans la vallée des Ammeln ?",
          "a": "Pas pour les sentiers principaux, mais un guide local aide à trouver les plus beaux itinéraires, raconte la vie des villages et peut organiser la visite d'une maison traditionnelle."
        },
        {
          "q": "Quelle est la meilleure période pour visiter la vallée ?",
          "a": "La fin de l'hiver, pour la floraison des amandiers, ainsi que le printemps et l'automne pour marcher sans trop de chaleur. En été, évitez le milieu de la journée."
        }
      ]
    }
  },
  "painted-rocks": {
    "en": {
      "name": "Tafraout painted rocks",
      "title": "Painted Rocks Tafraoute: the Blue Rocks of Morocco | AtlasTaxiTransfers",
      "description": "Painted rocks of Tafraoute: granite boulders painted blue and pink by Belgian artist Jean Vérame, with tips for your visit. Book a private taxi from Agadir on WhatsApp.",
      "h1": "The painted rocks of Tafraoute, blue boulders in the Anti-Atlas",
      "intro": "The painted rocks of Tafraoute are one of the strangest sights in Morocco: a group of huge granite boulders covered in bright blue, pink and purple paint, standing in a dry valley of the Anti-Atlas. They were painted in the 1980s by the Belgian artist Jean Vérame, and today they are one of the most photographed places around Tafraout.",
      "sections": [
        {
          "heading": "Jean Vérame and the story of the painted rocks",
          "paragraphs": [
            "Jean Vérame was a Belgian artist known for working on a giant scale in natural landscapes. In the Anti-Atlas he chose a field of rounded granite boulders south of Tafraout and painted them in vivid colours, turning the hillside into a huge open-air artwork. The project was meant to be seen from a distance, as a play of colour against the ochre and grey of the mountains.",
            "Sun and wind fade the paint over the years, and the rocks have been repainted since they were first created, so the colours you see today are not exactly the original ones. Whatever you think of land art, the contrast between the blue stones and the desert landscape is striking."
          ]
        },
        {
          "heading": "What to see at the blue rocks of Tafraout",
          "paragraphs": [
            "The site is a wide, open area where painted boulders are scattered across the slopes, some alone, some in groups. Blue dominates, which is why people often call them the blue rocks of Tafraout, with touches of pink, red and purple. You can walk freely between them and look back at the valley and the surrounding granite hills.",
            "There is little shade and few facilities on site, so treat it as a short stop rather than a long visit. A simple café or stall may be found near the access track, but do not count on it."
          ]
        },
        {
          "heading": "Tips for photos and your visit",
          "paragraphs": [
            "The colours look best in the soft light of the morning or late afternoon, when the low sun brings out the contrast between the paint and the natural stone. Midday light is harsh and the ground gets very hot in summer. Wear good shoes for the stony ground, take water and a hat, and please do not add paint, graffiti or stones to the site.",
            "The rocks are reached from the road by a track. Ask locally about its condition before going, especially after rain."
          ]
        },
        {
          "heading": "Painted rocks near Tafraoute: what to combine",
          "paragraphs": [
            "The painted rocks sit close to the village of Agard Oudad and Napoleon's Hat, so the three are easy to combine in a half-day outing from Tafraout. Add the granite boulders around the town at sunset, a walk in the Ammeln valley or a drive through the palm-filled Ait Mansour gorge to make a full day."
          ]
        },
        {
          "heading": "Getting there",
          "paragraphs": [
            "The easiest way to reach Tafraout and its painted rocks is by private taxi from Agadir or Agadir airport, with a driver for your group only."
          ]
        }
      ],
      "faq": [
        {
          "q": "Who painted the rocks in Tafraout?",
          "a": "The Belgian artist Jean Vérame, who painted the boulders in the 1980s as a large land-art project."
        },
        {
          "q": "Why are the rocks in Tafraout painted blue?",
          "a": "It was an artistic choice: Vérame wanted strong colours, mostly blue with pink and purple, to stand out against the natural colours of the granite and the mountains."
        },
        {
          "q": "Are the painted rocks worth visiting?",
          "a": "Yes, if you are in Tafraout. It is an unusual and very photogenic place, best combined with Napoleon's Hat and the granite rocks nearby."
        },
        {
          "q": "Where exactly are the painted rocks?",
          "a": "A short way south of Tafraout, near the village of Agard Oudad. A track leads to the site from the road."
        }
      ]
    },
    "fr": {
      "name": "Rochers peints de Tafraout",
      "title": "Rochers peints de Tafraout : les rochers bleus de Vérame | AtlasTaxiTransfers",
      "description": "Rochers peints de Tafraout : des blocs de granit peints en bleu et rose par l'artiste belge Jean Vérame, et nos conseils de visite. Taxi privé depuis Agadir sur WhatsApp.",
      "h1": "Les rochers peints de Tafraout, des blocs bleus dans l'Anti-Atlas",
      "intro": "Les rochers peints de Tafraout sont l'un des spectacles les plus étranges du Maroc : d'énormes blocs de granit couverts de bleu vif, de rose et de violet, au milieu d'une vallée sèche de l'Anti-Atlas. Ils ont été peints dans les années 1980 par l'artiste belge Jean Vérame et sont aujourd'hui l'un des lieux les plus photographiés autour de Tafraout.",
      "sections": [
        {
          "heading": "Jean Vérame et l'histoire des rochers peints",
          "paragraphs": [
            "Jean Vérame était un artiste belge connu pour ses œuvres à très grande échelle, réalisées directement dans les paysages. Dans l'Anti-Atlas, il a choisi un champ de rochers de granit arrondis au sud de Tafraout et les a peints de couleurs vives, transformant la colline en une immense œuvre à ciel ouvert. L'idée était de jouer avec la couleur, vue de loin, sur le fond ocre et gris des montagnes.",
            "Le soleil et le vent ternissent la peinture au fil des ans, et les rochers ont été repeints depuis leur création : les couleurs actuelles ne sont donc pas tout à fait celles d'origine. Que l'on aime ou non le land art, le contraste entre les pierres bleues et ce paysage presque désertique ne laisse pas indifférent."
          ]
        },
        {
          "heading": "Les rochers bleus de Tafraout : que voir ?",
          "paragraphs": [
            "Le site est un vaste espace ouvert où les blocs peints sont dispersés sur les pentes, isolés ou en groupes. Le bleu domine, d'où le surnom de rochers bleus de Tafraout, avec des touches de rose, de rouge et de violet. On circule librement entre eux, avec la vue sur la vallée et les collines de granit alentour.",
            "Il y a peu d'ombre et presque pas d'équipements sur place : c'est une halte plutôt qu'une longue visite. Un petit café ou un étal peut se trouver près de la piste d'accès, mais mieux vaut ne pas compter dessus."
          ]
        },
        {
          "heading": "Conseils pour la visite et les photos",
          "paragraphs": [
            "Les couleurs sont plus belles dans la lumière douce du matin ou de la fin d'après-midi, quand le soleil bas fait ressortir le contraste entre la peinture et la pierre naturelle. À midi, la lumière est dure et le sol devient brûlant en été. Portez de bonnes chaussures pour le terrain caillouteux, emportez de l'eau et un chapeau, et n'ajoutez ni peinture, ni graffiti, ni pierres sur le site.",
            "On rejoint les rochers depuis la route par une piste. Renseignez-vous sur son état avant d'y aller, surtout après la pluie."
          ]
        },
        {
          "heading": "Autour des rochers peints de Tafraout",
          "paragraphs": [
            "Les rochers peints se trouvent près du village d'Agard Oudad et du chapeau de Napoléon : les trois se combinent facilement en une demi-journée depuis Tafraout. Ajoutez les rochers de granit autour de la ville au coucher du soleil, une marche dans la vallée des Ammeln ou la route des gorges d'Aït Mansour pour une journée complète."
          ]
        },
        {
          "heading": "Comment y aller",
          "paragraphs": [
            "Le plus simple pour rejoindre Tafraout et ses rochers peints est le taxi privé depuis Agadir ou l'aéroport d'Agadir, avec un chauffeur rien que pour votre groupe."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qui a peint les rochers de Tafraout ?",
          "a": "L'artiste belge Jean Vérame, qui a peint ces blocs dans les années 1980 dans le cadre d'un grand projet de land art."
        },
        {
          "q": "Pourquoi les rochers de Tafraout sont-ils bleus ?",
          "a": "C'est un choix artistique : Vérame voulait des couleurs fortes, surtout du bleu avec du rose et du violet, qui ressortent sur les teintes naturelles du granit et des montagnes."
        },
        {
          "q": "Les rochers peints valent-ils le détour ?",
          "a": "Oui, si vous êtes à Tafraout. C'est un lieu insolite et très photogénique, à combiner avec le chapeau de Napoléon et les rochers de granit voisins."
        },
        {
          "q": "Où se trouvent exactement les rochers peints ?",
          "a": "Un peu au sud de Tafraout, près du village d'Agard Oudad. Une piste mène au site depuis la route."
        }
      ]
    }
  },
  "ait-mansour-gorge": {
    "en": {
      "name": "Ait Mansour gorge",
      "title": "Ait Mansour Gorge Morocco: Palm Oasis near Tafraout | AtlasTaxiTransfers",
      "description": "Ait Mansour gorge near Tafraout: a narrow canyon of palm trees, springs and little villages in the Anti-Atlas, with tips for your visit. Book a private taxi on WhatsApp.",
      "h1": "Ait Mansour gorge, a hidden palm oasis south of Tafraout",
      "intro": "The Ait Mansour gorge is a narrow canyon south of Tafraout where a ribbon of palm trees fills the bottom of a rocky valley. Springs keep the oasis green all year, and small villages of earth and stone sit among the trees. After the bare mountains of the Anti-Atlas, arriving in this cool, shaded gorge feels like discovering a secret garden.",
      "sections": [
        {
          "heading": "An oasis between red cliffs",
          "paragraphs": [
            "The gorge cuts through the mountains south of the Ameln country. High walls of red and brown rock rise on both sides, while the valley floor is covered with date palms, small gardens and irrigation channels. Water runs in places along the road, and in the shade of the palms it is noticeably cooler than on the plateau above.",
            "The scenery changes along the way, from open stretches where you can see the whole oasis to tight bends where the cliffs close in. It is one of the most beautiful drives of the Tafraout area."
          ]
        },
        {
          "heading": "Villages and daily life in the Ait Mansour valley",
          "paragraphs": [
            "Several small villages are scattered along the gorge, with mud-brick houses, a mosque and paths leading into the gardens. Life follows the rhythm of the oasis: tending the palms, watering the plots and gathering dates. Some families welcome visitors for tea or a simple meal, and a few guesthouses offer a quiet night in the gorge.",
            "Remember that these are people's homes and fields. Walk on the paths, ask before taking photos of people and leave the gardens and water channels as you found them."
          ]
        },
        {
          "heading": "Ait Mansour gorge hike and things to do",
          "paragraphs": [
            "Walking is the best way to enjoy the gorge. Easy paths follow the valley floor under the palms, between springs and villages, and you can choose a short stroll or a longer walk towards the open landscapes at the end of the gorge. A local guide can show you the springs and the nicest viewpoints.",
            "Photographers love the contrast between the green palms, the red rock and the blue sky, especially in the morning and late afternoon. Birdwatchers will also find plenty of life around the water."
          ]
        },
        {
          "heading": "Practical tips",
          "paragraphs": [
            "The road through the gorge is narrow and winding, with some sections next to the stream, so it is best driven slowly and in daylight. After heavy rain, the stream can rise and cover parts of the road: check conditions in Tafraout before setting off. Bring water and sun protection, and wear shoes you do not mind getting wet if you explore near the springs.",
            "Spring and autumn are the most pleasant seasons. In summer, the shade of the palms helps, but the drive in and out is hot."
          ]
        },
        {
          "heading": "Combine with Tafraout and getting there",
          "paragraphs": [
            "The gorge is an easy half-day trip from Tafraout and pairs well with the painted rocks and Napoleon's Hat on the way. The easiest way to get there is by private taxi from Agadir or Agadir airport, with a driver who takes your group from Tafraout into the gorge."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is the Ait Mansour gorge?",
          "a": "In the Anti-Atlas mountains of southern Morocco, south of Tafraout, below the Ameln country."
        },
        {
          "q": "Is the Ait Mansour gorge worth visiting?",
          "a": "Yes. It is one of the most beautiful palm oases of the Anti-Atlas, with springs, small villages and dramatic red cliffs, and it is still quiet and authentic."
        },
        {
          "q": "Can you hike in the Ait Mansour gorge?",
          "a": "Yes, easy paths follow the valley floor under the palms between villages and springs. A local guide is useful for longer walks."
        },
        {
          "q": "Is the road through the Ait Mansour gorge safe?",
          "a": "It is narrow and winding, so it must be driven slowly. After heavy rain the stream can flood parts of it, so check conditions locally before going."
        }
      ]
    },
    "fr": {
      "name": "Gorges d'Aït Mansour",
      "title": "Gorges d'Aït Mansour : oasis de palmiers près de Tafraout | AtlasTaxiTransfers",
      "description": "Gorges d'Aït Mansour près de Tafraout : un canyon étroit de palmiers, de sources et de petits villages dans l'Anti-Atlas, avec nos conseils. Taxi privé sur WhatsApp.",
      "h1": "Les gorges d'Aït Mansour, une oasis cachée au sud de Tafraout",
      "intro": "Les gorges d'Aït Mansour sont un canyon étroit au sud de Tafraout, où un ruban de palmiers tapisse le fond d'une vallée rocheuse. Des sources gardent l'oasis verte toute l'année, et de petits villages en terre et en pierre se cachent entre les arbres. Après les montagnes nues de l'Anti-Atlas, arriver dans ces gorges fraîches et ombragées donne l'impression de découvrir un jardin secret.",
      "sections": [
        {
          "heading": "Une oasis entre des falaises rouges",
          "paragraphs": [
            "Les gorges entaillent la montagne au sud du pays des Ammeln. De hautes parois de roche rouge et brune se dressent de chaque côté, tandis que le fond de la vallée est couvert de palmiers dattiers, de petits jardins et de canaux d'irrigation. L'eau coule par endroits le long de la route, et à l'ombre des palmes il fait nettement plus frais que sur le plateau.",
            "Le paysage change au fil du parcours, entre des passages ouverts d'où l'on voit toute l'oasis et des virages serrés où les falaises se referment. C'est l'une des plus belles routes de la région de Tafraout."
          ]
        },
        {
          "heading": "Villages et vie quotidienne dans la vallée d'Aït Mansour",
          "paragraphs": [
            "Plusieurs petits villages s'égrènent le long des gorges, avec leurs maisons en terre, leur mosquée et des sentiers qui s'enfoncent dans les jardins. La vie suit le rythme de l'oasis : l'entretien des palmiers, l'irrigation des parcelles, la récolte des dattes. Certaines familles accueillent les visiteurs pour un thé ou un repas simple, et quelques maisons d'hôtes proposent une nuit au calme dans les gorges.",
            "N'oubliez pas qu'il s'agit de maisons et de champs habités. Restez sur les sentiers, demandez avant de photographier les gens et laissez les jardins et les canaux comme vous les avez trouvés."
          ]
        },
        {
          "heading": "Randonnée dans les gorges d'Aït Mansour",
          "paragraphs": [
            "La marche est la meilleure façon de profiter des gorges. Des sentiers faciles suivent le fond de la vallée sous les palmiers, entre sources et villages : on peut choisir une courte balade ou une marche plus longue vers les paysages ouverts au bout des gorges. Un guide local saura vous montrer les sources et les plus beaux points de vue.",
            "Les photographes adorent le contraste entre le vert des palmes, le rouge de la roche et le bleu du ciel, surtout le matin et en fin d'après-midi. Les amateurs d'oiseaux trouveront aussi beaucoup de vie autour de l'eau."
          ]
        },
        {
          "heading": "Conseils pratiques",
          "paragraphs": [
            "La route des gorges est étroite et sinueuse, avec des passages au bord du ruisseau : elle se fait lentement et de jour. Après de fortes pluies, l'oued peut monter et recouvrir certaines portions de la route ; renseignez-vous à Tafraout avant de partir. Emportez de l'eau et une protection solaire, et des chaussures qui ne craignent pas l'eau si vous explorez près des sources.",
            "Le printemps et l'automne sont les saisons les plus agréables. En été, l'ombre des palmiers aide, mais la route pour y arriver est chaude."
          ]
        },
        {
          "heading": "À combiner avec Tafraout et comment y aller",
          "paragraphs": [
            "Les gorges se visitent facilement en une demi-journée depuis Tafraout, en passant par les rochers peints et le chapeau de Napoléon. Le plus simple est le taxi privé depuis Agadir ou l'aéroport d'Agadir, avec un chauffeur qui emmène votre groupe de Tafraout jusque dans les gorges."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouvent les gorges d'Aït Mansour ?",
          "a": "Dans l'Anti-Atlas, au sud du Maroc, au sud de Tafraout et en contrebas du pays des Ammeln."
        },
        {
          "q": "Les gorges d'Aït Mansour valent-elles le détour ?",
          "a": "Oui. C'est l'une des plus belles oasis de palmiers de l'Anti-Atlas, avec ses sources, ses petits villages et ses falaises rouges, et l'endroit reste calme et authentique."
        },
        {
          "q": "Peut-on faire une randonnée dans les gorges d'Aït Mansour ?",
          "a": "Oui, des sentiers faciles suivent le fond de la vallée sous les palmiers, entre villages et sources. Un guide local est utile pour les marches plus longues."
        },
        {
          "q": "Peut-on aller aux gorges d'Aït Mansour en camping-car ?",
          "a": "La route est étroite et sinueuse, avec des passages près de l'oued : elle demande de la prudence avec un grand véhicule. Renseignez-vous sur son état à Tafraout avant de vous y engager, surtout après la pluie."
        }
      ]
    }
  },
  "legzira-beach": {
    "en": {
      "name": "Legzira beach",
      "title": "Legzira Beach Morocco: Red Cliffs and the Legzira Arch | AtlasTaxiTransfers",
      "description": "Legzira beach, Morocco: red sandstone cliffs, the remaining rock arch, low tide walks and sunsets between Mirleft and Sidi Ifni. Book a private taxi on WhatsApp.",
      "h1": "Legzira beach, red cliffs and a rock arch on the Atlantic",
      "intro": "Legzira beach is one of the most spectacular beaches in Morocco: a long stretch of sand at the foot of red sandstone cliffs, with a natural rock arch standing on the shore. It lies on the wild Atlantic coast between Mirleft and Sidi Ifni, south of Agadir. At low tide and at sunset, when the cliffs glow deep orange, it is simply unforgettable.",
      "sections": [
        {
          "heading": "The Legzira arch, and the one that fell",
          "paragraphs": [
            "Legzira was long famous for its two great arches, carved by the waves in the soft red rock. In 2016 one of them collapsed, leaving a pile of boulders on the sand. The other arch still stands and remains the symbol of the beach, a huge doorway of stone that you can walk through at low tide.",
            "The collapse is a reminder that this coastline is alive: the sea keeps shaping the cliffs, and rocks can fall at any time. Admire the arch from the beach rather than climbing on it, and stay away from the base of the cliffs."
          ]
        },
        {
          "heading": "What to see and do at Legzira",
          "paragraphs": [
            "Apart from the arch, the pleasure is to walk along the sand between the cliffs, look at the layers and colours of the rock and watch the waves roll in. Surfers and bodyboarders sometimes ride the waves here, and the beach is a favourite spot for photography.",
            "Small cafés and guesthouses stand at the top of the access path, a good place for tea or a grilled fish while looking at the ocean. Outside the busiest periods, you may have long stretches of beach almost to yourself."
          ]
        },
        {
          "heading": "Legzira at low tide: safety first",
          "paragraphs": [
            "The tide is the most important thing to check before your visit. At high tide the sea reaches the cliffs in several places and you can get cut off, so plan your walk to the arch around low tide and keep an eye on the water. Ask locally or check a tide table for the day.",
            "The Atlantic here has strong waves and currents. Swim only when the sea is calm, never alone, and stay close to the shore. The path down to the beach is steep in places, so wear good shoes."
          ]
        },
        {
          "heading": "Best time to visit Legzira beach",
          "paragraphs": [
            "The beach is beautiful all year, but the light is best in the late afternoon. Come at low tide in the afternoon, walk to the arch, then stay for the sunset, when the whole cliff turns red and gold. The coast is often windy and sometimes misty in the morning, so bring a warm layer even on sunny days."
          ]
        },
        {
          "heading": "Legzira, Mirleft and Sidi Ifni: getting there",
          "paragraphs": [
            "Legzira is easy to combine with the village of Mirleft and its coves to the north and the art deco town of Sidi Ifni to the south, for a day trip or a few days on this coast. The easiest way to get there is by private taxi from Agadir or Agadir airport, with a driver just for your group."
          ]
        }
      ],
      "faq": [
        {
          "q": "Did the Legzira arch collapse?",
          "a": "Yes, one of the two arches of Legzira collapsed in 2016. The second arch is still standing and can be seen and walked under at low tide."
        },
        {
          "q": "How do I get to Legzira beach from Agadir?",
          "a": "The beach is on the coast south of Agadir, between Mirleft and Sidi Ifni. The simplest way is a private taxi from Agadir or the airport, which drops you near the path that leads down to the sand."
        },
        {
          "q": "When is the best time to visit Legzira?",
          "a": "At low tide, ideally in the late afternoon, so you can walk to the arch safely and stay for the sunset on the red cliffs."
        },
        {
          "q": "Can you swim at Legzira beach?",
          "a": "Sometimes, when the sea is calm, but the Atlantic here has strong waves and currents. Stay close to the shore, never swim alone and follow local advice."
        }
      ]
    },
    "fr": {
      "name": "Plage de Legzira",
      "title": "Plage de Legzira : falaises rouges et arche de Legzira | AtlasTaxiTransfers",
      "description": "Plage de Legzira au Maroc : falaises de grès rouge, l'arche encore debout, balades à marée basse et coucher de soleil entre Mirleft et Sidi Ifni. Taxi privé sur WhatsApp.",
      "h1": "La plage de Legzira, falaises rouges et arche sur l'Atlantique",
      "intro": "La plage de Legzira est l'une des plus spectaculaires du Maroc : une longue bande de sable au pied de falaises de grès rouge, avec une arche naturelle posée sur le rivage. Elle se trouve sur la côte atlantique sauvage entre Mirleft et Sidi Ifni, au sud d'Agadir. À marée basse et au coucher du soleil, quand les falaises prennent une couleur orange profond, le spectacle est inoubliable.",
      "sections": [
        {
          "heading": "L'arche de Legzira, et celle qui s'est effondrée",
          "paragraphs": [
            "Legzira a longtemps été célèbre pour ses deux grandes arches, creusées par les vagues dans la roche rouge et tendre. En 2016, l'une d'elles s'est effondrée, laissant un amas de blocs sur le sable. L'autre arche est toujours debout et reste le symbole de la plage : une immense porte de pierre que l'on peut franchir à marée basse.",
            "Cet effondrement rappelle que cette côte est vivante : la mer continue de sculpter les falaises et des pierres peuvent tomber à tout moment. Admirez l'arche depuis la plage plutôt que de grimper dessus, et ne restez pas au pied des falaises."
          ]
        },
        {
          "heading": "Que faire à la plage de Legzira ?",
          "paragraphs": [
            "En plus de l'arche, le plaisir est de marcher sur le sable entre les falaises, d'observer les couches et les couleurs de la roche et de regarder rouler les vagues. Surfeurs et bodyboardeurs y viennent parfois, et la plage est un rendez-vous des photographes.",
            "De petits cafés et des maisons d'hôtes se tiennent en haut du chemin d'accès, parfaits pour un thé ou un poisson grillé face à l'océan. Hors des périodes chargées, vous aurez peut-être de longues portions de plage presque pour vous seuls."
          ]
        },
        {
          "heading": "Legzira à marée basse : la sécurité d'abord",
          "paragraphs": [
            "La marée est le premier point à vérifier avant la visite. À marée haute, la mer atteint les falaises à plusieurs endroits et l'on peut se retrouver bloqué : prévoyez votre balade vers l'arche autour de la marée basse et surveillez l'eau. Renseignez-vous sur place ou consultez un horaire des marées du jour.",
            "L'Atlantique a ici de fortes vagues et des courants. Ne vous baignez que par mer calme, jamais seul, et restez près du bord. Le chemin qui descend à la plage est raide par endroits : prévoyez de bonnes chaussures."
          ]
        },
        {
          "heading": "Quand visiter la plage de Legzira ?",
          "paragraphs": [
            "La plage est belle toute l'année, mais la lumière est la plus belle en fin d'après-midi. Venez à marée basse dans l'après-midi, marchez jusqu'à l'arche, puis restez pour le coucher du soleil, quand toute la falaise vire au rouge et à l'or. La côte est souvent ventée et parfois brumeuse le matin : emportez un pull même par beau temps."
          ]
        },
        {
          "heading": "Legzira, Mirleft et Sidi Ifni : comment y aller",
          "paragraphs": [
            "Legzira se combine facilement avec le village de Mirleft et ses criques au nord, et la ville art déco de Sidi Ifni au sud, pour une excursion à la journée ou quelques jours sur cette côte. Le plus simple est le taxi privé depuis Agadir ou l'aéroport d'Agadir, avec un chauffeur rien que pour votre groupe."
          ]
        }
      ],
      "faq": [
        {
          "q": "L'arche de Legzira s'est-elle effondrée ?",
          "a": "Oui, l'une des deux arches de Legzira s'est effondrée en 2016. La seconde est toujours debout et l'on peut passer dessous à marée basse."
        },
        {
          "q": "Comment aller à la plage de Legzira depuis Agadir ?",
          "a": "La plage se trouve sur la côte au sud d'Agadir, entre Mirleft et Sidi Ifni. Le plus simple est un taxi privé depuis Agadir ou l'aéroport, qui vous dépose près du chemin qui descend vers le sable."
        },
        {
          "q": "Quel est le meilleur moment pour visiter Legzira ?",
          "a": "À marée basse, idéalement en fin d'après-midi, pour rejoindre l'arche en sécurité et profiter du coucher de soleil sur les falaises rouges."
        },
        {
          "q": "Peut-on se baigner à la plage de Legzira ?",
          "a": "Parfois, par mer calme, mais l'Atlantique y a de fortes vagues et des courants. Restez près du bord, ne vous baignez jamais seul et suivez les conseils locaux."
        }
      ]
    }
  },
  "mirleft": {
    "en": {
      "name": "Mirleft",
      "title": "Mirleft Morocco: Beaches, Surf and Things to Do | AtlasTaxiTransfers",
      "description": "Mirleft, Morocco: a quiet village above wild beaches and coves, with surf spots, fishing and sunsets near Legzira. Book a private taxi from Agadir on WhatsApp.",
      "h1": "Mirleft, a quiet surf village on Morocco's wild coast",
      "intro": "Mirleft is a small, relaxed village on the Atlantic coast south of Agadir, perched above a string of sandy beaches and rocky coves. With its colourful shopfronts, simple cafés and empty beaches, it attracts surfers, fishermen, artists and travellers looking for slow days by the sea. It is also the perfect base for visiting Legzira beach and Sidi Ifni.",
      "sections": [
        {
          "heading": "Mirleft, a village of travellers and surfers",
          "paragraphs": [
            "Mirleft has kept the feel of a country village: a main street with grocery shops, cafés and craft stalls, a weekly market, and houses painted in bright colours. Over the years it has drawn a mix of Moroccan and foreign residents who opened small guesthouses, surf houses and art spaces, giving the village a calm, slightly bohemian atmosphere.",
            "Here there are no big resorts or busy promenades. Days are spent walking from cove to cove, reading in the shade, eating grilled fish and watching the sun go down over the ocean."
          ]
        },
        {
          "heading": "Mirleft beaches",
          "paragraphs": [
            "The coast around Mirleft is a succession of beaches separated by rocky headlands. Aftas beach, one of the best known, is a wide sandy bay close to the village, while other coves are hidden below the cliffs and reached by tracks and paths. Some are sheltered, others open to the full power of the Atlantic, and many are almost empty outside the busy season.",
            "Fishermen cast their lines from the rocks, and at low tide rock pools appear along the shore. A little further south, Legzira beach and its red cliffs and arch are among the most beautiful sights of the region."
          ]
        },
        {
          "heading": "Mirleft surf and outdoor activities",
          "paragraphs": [
            "Mirleft surf spots offer waves for different levels, from beach breaks to reef breaks. Several surf houses and schools rent boards and give lessons, which makes it a good place to learn in a quieter setting than the busier spots north of Agadir.",
            "Beyond surfing, the area is good for fishing, coastal walks along the cliffs and, when the wind is right, paragliding. Always check the conditions and go with qualified local instructors for any sport you do not know well."
          ]
        },
        {
          "heading": "Tips for visiting Mirleft",
          "paragraphs": [
            "The ocean is powerful here: swim only in calm conditions, stay near the shore and ask locals which beaches are safe. The coast is often windy and the mornings can be misty, so bring a warm layer. Mirleft is a conservative village: wear a swimsuit on the beach, but dress modestly in the village streets. Spring and autumn are lovely, and winter is mild and sunny on most days."
          ]
        },
        {
          "heading": "Mirleft things to do nearby and getting there",
          "paragraphs": [
            "Combine Mirleft with Legzira beach and the art deco town of Sidi Ifni to the south, and the silver souk of Tiznit inland. The easiest way to get there is by private taxi from Agadir or Agadir airport, with a driver for your group only."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is Mirleft known for?",
          "a": "For its quiet beaches and coves, its surf spots, its relaxed village atmosphere and its position close to Legzira beach and Sidi Ifni."
        },
        {
          "q": "Is Mirleft good for surfing?",
          "a": "Yes, there are several spots for different levels around the village, and local surf houses offer board rental and lessons."
        },
        {
          "q": "What are the best beaches in Mirleft?",
          "a": "Aftas beach close to the village is the best known, and many smaller coves lie along the cliffs. Legzira beach, with its red cliffs and arch, is just down the coast."
        },
        {
          "q": "Is Mirleft worth visiting?",
          "a": "Yes, if you like calm, wild coastline and slow days. It is a good base for exploring Legzira and Sidi Ifni away from the crowds."
        }
      ]
    },
    "fr": {
      "name": "Mirleft",
      "title": "Mirleft Maroc : plages, surf et que faire à Mirleft | AtlasTaxiTransfers",
      "description": "Mirleft au Maroc : un village paisible au-dessus de plages sauvages et de criques, avec surf, pêche et couchers de soleil. Taxi privé depuis Agadir sur WhatsApp.",
      "h1": "Mirleft, un village de surf tranquille sur la côte sauvage",
      "intro": "Mirleft est un petit village paisible de la côte atlantique au sud d'Agadir, perché au-dessus d'une série de plages de sable et de criques rocheuses. Avec ses devantures colorées, ses cafés simples et ses plages désertes, il attire surfeurs, pêcheurs, artistes et voyageurs en quête de journées lentes au bord de l'océan. C'est aussi la base idéale pour visiter la plage de Legzira et Sidi Ifni.",
      "sections": [
        {
          "heading": "Mirleft, un village de voyageurs et de surfeurs",
          "paragraphs": [
            "Mirleft a gardé une ambiance de village : une rue principale avec ses épiceries, ses cafés et ses étals d'artisanat, un marché hebdomadaire et des maisons aux couleurs vives. Au fil des ans, des habitants marocains et étrangers y ont ouvert de petites maisons d'hôtes, des surf houses et des lieux d'art, ce qui donne au village une atmosphère calme et un brin bohème.",
            "Ici, pas de grands complexes ni de promenade animée. On passe ses journées à marcher de crique en crique, à lire à l'ombre, à manger du poisson grillé et à regarder le soleil se coucher sur l'océan."
          ]
        },
        {
          "heading": "Les plages de Mirleft",
          "paragraphs": [
            "La côte autour de Mirleft est une succession de plages séparées par des pointes rocheuses. La plage d'Aftas, l'une des plus connues, est une large baie de sable proche du village, tandis que d'autres criques se cachent au pied des falaises et se rejoignent par des pistes et des sentiers. On parle souvent de « plage sauvage » : certaines sont abritées, d'autres ouvertes à toute la puissance de l'Atlantique, et beaucoup sont presque vides hors saison.",
            "Les pêcheurs lancent leurs lignes depuis les rochers, et à marée basse des piscines naturelles apparaissent le long du rivage. Un peu plus au sud, la plage de Legzira, ses falaises rouges et son arche comptent parmi les plus beaux paysages de la région."
          ]
        },
        {
          "heading": "Surf à Mirleft et activités de plein air",
          "paragraphs": [
            "Les spots de surf de Mirleft conviennent à différents niveaux, entre beach breaks et reef breaks. Plusieurs surf houses et écoles louent des planches et donnent des cours, ce qui en fait un bon endroit pour apprendre dans un cadre plus calme que les spots animés au nord d'Agadir.",
            "En plus du surf, la région se prête à la pêche, aux balades sur les falaises et, quand le vent s'y prête, au parapente. Vérifiez toujours les conditions et partez avec des moniteurs locaux qualifiés pour tout sport que vous connaissez mal."
          ]
        },
        {
          "heading": "Conseils pour visiter Mirleft",
          "paragraphs": [
            "L'océan est puissant ici : ne vous baignez que par mer calme, restez près du bord et demandez aux habitants quelles plages sont sûres. La côte est souvent ventée et les matinées peuvent être brumeuses, prévoyez un pull. Mirleft reste un village traditionnel : maillot de bain sur la plage, mais tenue correcte dans les rues. Le printemps et l'automne sont très agréables, et l'hiver est doux et ensoleillé la plupart du temps."
          ]
        },
        {
          "heading": "Autour de Mirleft et comment y aller",
          "paragraphs": [
            "Associez Mirleft à la plage de Legzira et à la ville art déco de Sidi Ifni au sud, et au souk de l'argent de Tiznit dans les terres. Le plus simple est le taxi privé depuis Agadir ou l'aéroport d'Agadir, avec un chauffeur rien que pour votre groupe."
          ]
        }
      ],
      "faq": [
        {
          "q": "Que faire à Mirleft ?",
          "a": "Profiter des plages et des criques, surfer ou prendre un cours, pêcher depuis les rochers, marcher sur les falaises et visiter la plage de Legzira et Sidi Ifni tout près."
        },
        {
          "q": "Mirleft est-il un bon spot de surf ?",
          "a": "Oui, il y a plusieurs spots pour différents niveaux autour du village, et des surf houses proposent location de planches et cours."
        },
        {
          "q": "Quelles sont les plus belles plages de Mirleft ?",
          "a": "La plage d'Aftas, près du village, est la plus connue, et de nombreuses petites criques s'étendent au pied des falaises. La plage de Legzira, avec ses falaises rouges et son arche, se trouve juste plus au sud."
        },
        {
          "q": "Mirleft vaut-il le détour ?",
          "a": "Oui, si vous aimez les côtes sauvages et le calme. C'est une bonne base pour découvrir Legzira et Sidi Ifni loin de la foule."
        }
      ]
    }
  },
  "sidi-ifni": {
    "en": {
      "name": "Sidi Ifni",
      "title": "Sidi Ifni Morocco: Spanish Art Deco Town and Surf Beach | AtlasTaxiTransfers",
      "description": "Sidi Ifni, Morocco: a former Spanish town with art deco buildings, blue and white houses, a surf beach and Legzira nearby. Book a private taxi from Agadir on WhatsApp.",
      "h1": "Sidi Ifni, a Spanish art deco town on the Atlantic",
      "intro": "Sidi Ifni is a small town on the Atlantic coast south of Agadir, with a past unlike any other in Morocco. For decades it was a Spanish enclave, and its centre is still full of art deco buildings painted white and blue, standing on a cliff above a long surf beach. Quiet, often misty and a little melancholic, it has a charm that many travellers fall for.",
      "sections": [
        {
          "heading": "Sidi Ifni history: a Spanish enclave",
          "paragraphs": [
            "Spain occupied Ifni in the twentieth century and made Sidi Ifni the capital of a small colony on the Moroccan coast. The Spanish built a planned town with wide streets, squares, gardens and public buildings in the style of the time. The territory was handed back to Morocco in 1969, but the Spanish heritage is still visible everywhere, and some older residents still speak Spanish.",
            "Since then the town has kept a slow pace of life, living from fishing, its port and a growing number of visitors who come for the beach, the waves and the atmosphere."
          ]
        },
        {
          "heading": "Sidi Ifni art deco: what to see in town",
          "paragraphs": [
            "The heart of town is the large square once called Plaza de España, now Place Hassan II, surrounded by gardens and colonial buildings: the former Spanish consulate, administrative buildings and houses with rounded corners and geometric details. Walk the surrounding streets to see more art deco facades, many painted white with blue trim.",
            "One of the most surprising buildings is shaped like a ship, with portholes and a deck-like terrace, a fun example of the architecture of the period. From the edge of the cliff, viewpoints look down on the beach and the ocean, especially beautiful at sunset."
          ]
        },
        {
          "heading": "Sidi Ifni beach and surf",
          "paragraphs": [
            "Below the town, a long beach stretches along the ocean, with fishing boats at one end and surfers in the waves. Sidi Ifni surf is known for consistent waves, and local surf schools rent boards and give lessons. The Atlantic is strong here, so swim only in calm conditions and listen to local advice.",
            "Further north, Legzira beach and its red cliffs and arch can be reached along the coast, while to the south lie wilder stretches of shoreline."
          ]
        },
        {
          "heading": "Tips for visiting Sidi Ifni",
          "paragraphs": [
            "Mornings are often misty, with the sun breaking through later in the day, so bring a warm layer even in summer. The town is calm and safe to explore on foot. Try the fresh fish in the simple restaurants near the port and on the main streets. Spring and autumn are especially pleasant, but the mild ocean climate makes it a good place to visit all year."
          ]
        },
        {
          "heading": "Things to do nearby and getting there",
          "paragraphs": [
            "Sidi Ifni combines well with Legzira beach and the village of Mirleft on the way, and with Tiznit and its silver souk or Guelmim further inland. The easiest way to get there is by private taxi from Agadir or Agadir airport, with a driver for your group only."
          ]
        }
      ],
      "faq": [
        {
          "q": "Was Sidi Ifni Spanish?",
          "a": "Yes, Sidi Ifni was the capital of the Spanish territory of Ifni until it was handed back to Morocco in 1969. Its art deco buildings date from that period."
        },
        {
          "q": "What is Sidi Ifni known for?",
          "a": "For its Spanish colonial and art deco architecture, its blue and white houses, its surf beach, its calm atmosphere and its proximity to Legzira beach."
        },
        {
          "q": "Is Sidi Ifni good for surfing?",
          "a": "Yes, the town beach offers regular waves, and local schools rent boards and give lessons. Always check the conditions, as the Atlantic is powerful here."
        },
        {
          "q": "Is Sidi Ifni worth visiting?",
          "a": "Yes, if you like quiet places with character. Its architecture, its beach and the nearby Legzira cliffs make it one of the most unusual stops on the southern coast."
        }
      ]
    },
    "fr": {
      "name": "Sidi Ifni",
      "title": "Sidi Ifni : ville art déco espagnole et plage de surf | AtlasTaxiTransfers",
      "description": "Sidi Ifni au Maroc : une ancienne ville espagnole aux bâtiments art déco, aux maisons bleues et blanches et à la plage de surf. Taxi privé sur WhatsApp.",
      "h1": "Sidi Ifni, une ville art déco espagnole au bord de l'Atlantique",
      "intro": "Sidi Ifni est une petite ville de la côte atlantique au sud d'Agadir, au passé unique au Maroc. Pendant des décennies, ce fut une enclave espagnole, et son centre est encore rempli de bâtiments art déco blancs et bleus, posés sur une falaise au-dessus d'une longue plage de surf. Calme, souvent brumeuse et un brin mélancolique, la ville a un charme qui séduit beaucoup de voyageurs.",
      "sections": [
        {
          "heading": "Sidi Ifni et l'Espagne : un peu d'histoire",
          "paragraphs": [
            "L'Espagne a occupé Ifni au XXe siècle et fait de Sidi Ifni la capitale d'une petite colonie sur la côte marocaine. Les Espagnols y ont construit une ville planifiée, avec de larges rues, des places, des jardins et des bâtiments publics dans le style de l'époque. Le territoire a été rendu au Maroc en 1969, mais l'héritage espagnol reste visible partout, et certains anciens parlent encore espagnol.",
            "Depuis, la ville vit à son rythme, de la pêche, de son port et de visiteurs de plus en plus nombreux, attirés par la plage, les vagues et l'ambiance."
          ]
        },
        {
          "heading": "Sidi Ifni art déco : que voir en ville ?",
          "paragraphs": [
            "Le cœur de la ville est la grande place autrefois appelée Plaza de España, aujourd'hui place Hassan II, entourée de jardins et de bâtiments coloniaux : l'ancien consulat d'Espagne, des édifices administratifs et des maisons aux angles arrondis et aux motifs géométriques. Flânez dans les rues voisines pour découvrir d'autres façades art déco, souvent blanches aux encadrements bleus.",
            "L'un des bâtiments les plus étonnants a la forme d'un bateau, avec ses hublots et sa terrasse en forme de pont, un clin d'œil amusant à l'architecture de l'époque. Depuis le bord de la falaise, des belvédères dominent la plage et l'océan, superbes au coucher du soleil."
          ]
        },
        {
          "heading": "La plage de Sidi Ifni et le surf",
          "paragraphs": [
            "Sous la ville, une longue plage borde l'océan, avec les barques de pêcheurs à une extrémité et les surfeurs dans les vagues. Le surf à Sidi Ifni est réputé pour ses vagues régulières, et des écoles locales louent des planches et donnent des cours. L'Atlantique est puissant ici : ne vous baignez que par mer calme et écoutez les conseils locaux.",
            "Plus au nord, la plage de Legzira, ses falaises rouges et son arche se rejoignent par la côte, tandis qu'au sud s'étendent des rivages encore plus sauvages."
          ]
        },
        {
          "heading": "Conseils pour visiter Sidi Ifni",
          "paragraphs": [
            "Les matinées sont souvent brumeuses et le soleil perce plus tard dans la journée : prévoyez un pull, même en été. La ville est calme et se découvre facilement à pied. Goûtez le poisson frais dans les petits restaurants près du port et dans les rues principales. Le printemps et l'automne sont particulièrement agréables, mais le climat océanique doux permet d'y venir toute l'année."
          ]
        },
        {
          "heading": "Que faire autour de Sidi Ifni et comment y aller",
          "paragraphs": [
            "Sidi Ifni se combine bien avec la plage de Legzira et le village de Mirleft sur la route, et avec Tiznit et son souk de l'argent ou Guelmim dans les terres. Le plus simple est le taxi privé depuis Agadir ou l'aéroport d'Agadir, avec un chauffeur rien que pour votre groupe."
          ]
        }
      ],
      "faq": [
        {
          "q": "Sidi Ifni était-elle espagnole ?",
          "a": "Oui, Sidi Ifni était la capitale du territoire espagnol d'Ifni jusqu'à sa rétrocession au Maroc en 1969. Ses bâtiments art déco datent de cette période."
        },
        {
          "q": "Quoi visiter à Sidi Ifni ?",
          "a": "La place Hassan II et ses bâtiments coloniaux, les façades art déco du centre, le bâtiment en forme de bateau, les belvédères sur la falaise, la plage et le port, puis la plage de Legzira toute proche."
        },
        {
          "q": "Peut-on surfer à Sidi Ifni ?",
          "a": "Oui, la plage de la ville offre des vagues régulières, et des écoles locales louent des planches et donnent des cours. Vérifiez toujours les conditions, l'océan est puissant."
        },
        {
          "q": "Sidi Ifni vaut-elle le détour ?",
          "a": "Oui, si vous aimez les lieux calmes et pleins de caractère. Son architecture, sa plage et les falaises de Legzira en font l'une des étapes les plus originales de la côte sud."
        }
      ]
    }
  },
  "tiznit": {
    "en": {
      "name": "Tiznit",
      "title": "Tiznit Morocco: Silver Souk, Medina and Ramparts | AtlasTaxiTransfers",
      "description": "Tiznit, Morocco: the walled town of silver, with its jewellery souk, earthen ramparts, Grand Mosque and Source Bleue. Book a private taxi from Agadir on WhatsApp.",
      "h1": "Tiznit, the walled town of silver jewellery",
      "intro": "Tiznit is a small walled town south of Agadir, famous across Morocco for its silver jewellery. Behind long ochre ramparts, its medina hides a busy silver souk, quiet lanes, a mosque with an unusual minaret and a historic spring. It is an easy and authentic stop on the way to Mirleft, Legzira and Sidi Ifni.",
      "sections": [
        {
          "heading": "Tiznit history and its ramparts",
          "paragraphs": [
            "Tiznit grew as a market town on the plains between the Atlantic and the Anti-Atlas. In the late nineteenth century, Sultan Moulay Hassan I had the town enclosed in a long wall of rammed earth to strengthen royal authority in the south. These ramparts, with their towers and several gates, still surround the old town today and give Tiznit its fortified look.",
            "Inside the walls, the medina is calm and easy to explore, with earthen houses, small squares and lanes that lead to the souks and the mosque."
          ]
        },
        {
          "heading": "Tiznit silver souk",
          "paragraphs": [
            "The Tiznit silver souk is the main reason many visitors come. Dozens of small shops and workshops sell traditional Amazigh jewellery: heavy necklaces, fibulae, bracelets, earrings and rings, often decorated with enamel, coloured stones or engraved patterns. Some pieces are new, others older or inspired by the old designs of southern Morocco.",
            "Take your time, compare shops and ask questions about how the pieces are made. Prices are negotiable and vary a lot depending on the weight, the work and the age of each piece, so look around before you buy."
          ]
        },
        {
          "heading": "What to see in Tiznit medina",
          "paragraphs": [
            "Beyond the jewellery, look for the Grand Mosque, whose minaret is studded with wooden poles sticking out of its walls, a style more usual in the Sahel than in Morocco. Nearby, the Source Bleue is an old spring and pool linked to the founding legends of the town.",
            "The main square near the souks is lively in the late afternoon, and walking along the ramparts from the outside gives a good idea of the size of the walled town."
          ]
        },
        {
          "heading": "Tips for your visit",
          "paragraphs": [
            "Tiznit is a traditional, conservative town: dress modestly and ask before taking photos of people. The souks are most active in the morning and late afternoon, and quieter in the heat of the middle of the day. If you want to buy silver, choose a shop you trust, check the quality and keep a receipt for expensive pieces."
          ]
        },
        {
          "heading": "Tiznit, the coast and getting there",
          "paragraphs": [
            "Tiznit is the gateway to the southern coast: Mirleft, Legzira beach and Sidi Ifni are nearby, and Tafraout lies inland through the Anti-Atlas. The easiest way to get there is by private taxi from Agadir or Agadir airport, with a driver for your group only."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is Tiznit famous for?",
          "a": "For its silver jewellery and its silver souk, its long earthen ramparts and its Grand Mosque with a minaret bristling with wooden poles."
        },
        {
          "q": "Is Tiznit silver real silver?",
          "a": "Many shops sell genuine silver jewellery, but quality varies, and some pieces are plated or mixed with other metals. Ask the seller, compare shops and buy from a shop you trust."
        },
        {
          "q": "What is there to do in Tiznit?",
          "a": "Browse the silver souk, walk through the medina, see the Grand Mosque and the Source Bleue, and follow the ramparts. Then continue to the coast at Mirleft or Legzira."
        },
        {
          "q": "Is Tiznit worth a stop?",
          "a": "Yes, especially on the way to Mirleft, Legzira or Sidi Ifni. It is calm, authentic and the best place in the region to look for traditional silver jewellery."
        }
      ]
    },
    "fr": {
      "name": "Tiznit",
      "title": "Tiznit : souk des bijoux en argent, médina et remparts | AtlasTaxiTransfers",
      "description": "Tiznit au Maroc : la ville de l'argent, avec son souk des bijoux berbères, ses remparts en terre et sa grande mosquée. Taxi privé depuis Agadir sur WhatsApp.",
      "h1": "Tiznit, la ville fortifiée des bijoux en argent",
      "intro": "Tiznit est une petite ville fortifiée au sud d'Agadir, connue dans tout le Maroc pour ses bijoux en argent. Derrière de longs remparts ocre, sa médina abrite un souk de l'argent animé, des ruelles tranquilles, une mosquée au minaret étonnant et une source historique. C'est une étape facile et authentique sur la route de Mirleft, Legzira et Sidi Ifni.",
      "sections": [
        {
          "heading": "Tiznit : histoire et remparts",
          "paragraphs": [
            "Tiznit s'est développée comme ville de marché dans la plaine entre l'Atlantique et l'Anti-Atlas. À la fin du XIXe siècle, le sultan Moulay Hassan Ier l'a fait entourer d'une longue muraille en pisé pour affirmer l'autorité royale dans le Sud. Ces remparts, avec leurs tours et leurs portes, ceinturent toujours la vieille ville et lui donnent son allure de place forte.",
            "À l'intérieur, la médina est calme et facile à parcourir, avec ses maisons en terre, ses petites places et ses ruelles qui mènent aux souks et à la mosquée."
          ]
        },
        {
          "heading": "Le souk des bijoux de Tiznit",
          "paragraphs": [
            "Le souk de l'argent est la principale raison de venir à Tiznit. Des dizaines de petites boutiques et d'ateliers vendent des bijoux berbères traditionnels : lourds colliers, fibules, bracelets, boucles d'oreilles et bagues, souvent ornés d'émail, de pierres de couleur ou de motifs gravés. Certaines pièces sont neuves, d'autres plus anciennes ou inspirées des modèles d'autrefois du Sud marocain.",
            "Prenez votre temps, comparez les boutiques et posez des questions sur la fabrication. Les prix se discutent et varient beaucoup selon le poids, le travail et l'ancienneté de chaque pièce : faites le tour avant d'acheter."
          ]
        },
        {
          "heading": "Que voir dans la médina de Tiznit ?",
          "paragraphs": [
            "En dehors des bijoux, ne manquez pas la grande mosquée, dont le minaret est hérissé de perches en bois qui dépassent des murs, un style plus courant au Sahel qu'au Maroc. Tout près, la Source bleue est une ancienne source et un bassin liés aux légendes de la fondation de la ville.",
            "La place principale près des souks s'anime en fin d'après-midi, et longer les remparts par l'extérieur donne une bonne idée de la taille de la ville fortifiée."
          ]
        },
        {
          "heading": "Conseils de visite",
          "paragraphs": [
            "Tiznit est une ville traditionnelle et conservatrice : portez une tenue correcte et demandez avant de photographier quelqu'un. Les souks sont plus animés le matin et en fin d'après-midi, et plus calmes pendant les heures chaudes. Si vous achetez de l'argent, choisissez une boutique de confiance, vérifiez la qualité et gardez un reçu pour les pièces chères."
          ]
        },
        {
          "heading": "Visiter Tiznit et la côte : comment y aller",
          "paragraphs": [
            "Tiznit est la porte de la côte sud : Mirleft, la plage de Legzira et Sidi Ifni sont proches, et Tafraout se trouve dans les terres, à travers l'Anti-Atlas. Le plus simple est le taxi privé depuis Agadir ou l'aéroport d'Agadir, avec un chauffeur rien que pour votre groupe."
          ]
        }
      ],
      "faq": [
        {
          "q": "Pourquoi Tiznit est-elle célèbre ?",
          "a": "Pour ses bijoux en argent et son souk de l'argent, ses longs remparts en pisé et sa grande mosquée au minaret hérissé de perches en bois."
        },
        {
          "q": "Les bijoux de Tiznit sont-ils en vrai argent ?",
          "a": "Beaucoup de boutiques vendent de l'argent véritable, mais la qualité varie et certaines pièces sont plaquées ou mêlées à d'autres métaux. Interrogez le vendeur, comparez et achetez dans une boutique de confiance."
        },
        {
          "q": "Que faire à Tiznit ?",
          "a": "Flâner dans le souk de l'argent, parcourir la médina, voir la grande mosquée et la Source bleue, et longer les remparts. Puis continuer vers la côte, à Mirleft ou Legzira."
        },
        {
          "q": "Tiznit vaut-elle une étape ?",
          "a": "Oui, surtout sur la route de Mirleft, Legzira ou Sidi Ifni. La ville est calme, authentique et c'est le meilleur endroit de la région pour chercher des bijoux berbères en argent."
        }
      ]
    }
  },
  "guelmim": {
    "en": {
      "name": "Guelmim camel market",
      "title": "Guelmim Camel Market: the Gateway to the Desert | AtlasTaxiTransfers",
      "description": "Guelmim camel market and the 'gateway to the desert': caravan history, the souk, Tighmert oasis and Plage Blanche nearby, with tips. Book a private taxi on WhatsApp.",
      "h1": "Guelmim camel market and the gateway to the desert",
      "intro": "The Guelmim camel market is one of the most famous livestock markets in southern Morocco, held on the edge of a town long known as the 'gateway to the desert'. Guelmim marks the point where the Anti-Atlas gives way to the open spaces of the Sahara, and for centuries it was a meeting place for caravans, nomads and traders. Today it is a working town with a strong desert identity and a few beautiful oases nearby.",
      "sections": [
        {
          "heading": "Guelmim, the gateway to the desert",
          "paragraphs": [
            "Guelmim is the main town of the Oued Noun region, on the old caravan routes between southern Morocco and the Sahara. Goods crossed the desert and were traded here, and the town grew rich as a market for the nomadic tribes of the south. Its nickname, the gateway to the desert, comes from that role.",
            "The culture here is marked by the Saharan traditions of the Hassani-speaking tribes: wide blue or white robes, colourful women's veils, tea ceremonies and a strong attachment to camels."
          ]
        },
        {
          "heading": "The Guelmim camel market today",
          "paragraphs": [
            "The camel souk is where herders and traders buy and sell camels, along with goats, sheep and other animals. It is a real market for local people, not a show for tourists: deals are made with long discussions, animals are inspected closely and buyers come from across the region. It is usually busiest early in the morning.",
            "The market day and its size have changed over time, and it does not always run the way older guidebooks describe it. Check locally, for example with your guesthouse, before planning your visit around it."
          ]
        },
        {
          "heading": "Visiting the souk: tips and respect",
          "paragraphs": [
            "Go early, wear closed shoes and keep a safe distance from the animals, which can kick or bite. Ask before taking photos of people, and remember that this is a place of business: stay out of the way of the traders and their animals. A local guide can explain what is going on and introduce you to the herders.",
            "The town is hot for much of the year, so bring water, a hat and sun protection. The cooler months are the most comfortable for a visit."
          ]
        },
        {
          "heading": "Around Guelmim: oases and Plage Blanche",
          "paragraphs": [
            "Several palm oases lie close to the town, such as Tighmert, with gardens, old earth houses and small guesthouses that offer a gentle introduction to desert life. The Abaynou springs are another local stop, and towards the coast, the wild Plage Blanche stretches along the Atlantic for those who want to see where the desert meets the sea."
          ]
        },
        {
          "heading": "Guelmim, Sidi Ifni and getting there",
          "paragraphs": [
            "Guelmim combines well with Sidi Ifni, Legzira beach and Tiznit on a trip along the southern coast. The easiest way to get there is by private taxi from Agadir or Agadir airport, with a driver for your group only."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is the Guelmim camel market still running?",
          "a": "There is still a livestock market in Guelmim, but its day and size have changed over the years. Check locally before you plan your visit around it."
        },
        {
          "q": "Why is Guelmim called the gateway to the desert?",
          "a": "Because it stands where the Anti-Atlas gives way to the Sahara, on the old caravan routes, and was long the market town where nomads and traders met."
        },
        {
          "q": "What is there to see around Guelmim?",
          "a": "The camel and livestock souk, the oasis of Tighmert, the Abaynou springs and, towards the coast, the wild Plage Blanche."
        },
        {
          "q": "Can you visit Guelmim from Agadir?",
          "a": "Yes, it is a long day trip from Agadir, but it fits best into a few days in the south combined with Tiznit, Legzira and Sidi Ifni."
        }
      ]
    },
    "fr": {
      "name": "Souk aux dromadaires de Guelmim",
      "title": "Souk aux dromadaires de Guelmim, la porte du désert | AtlasTaxiTransfers",
      "description": "Souk aux dromadaires de Guelmim, la « porte du désert » : histoire caravanière, oasis de Tighmert, Plage Blanche et conseils. Taxi privé depuis Agadir sur WhatsApp.",
      "h1": "Le souk aux dromadaires de Guelmim, aux portes du désert",
      "intro": "Le souk aux dromadaires de Guelmim est l'un des marchés aux bestiaux les plus célèbres du Sud marocain, aux abords d'une ville surnommée depuis longtemps la « porte du désert ». Guelmim marque l'endroit où l'Anti-Atlas laisse place aux grands espaces du Sahara, et pendant des siècles la ville a été un lieu de rencontre pour les caravanes, les nomades et les marchands. C'est aujourd'hui une ville active à forte identité saharienne, avec de belles oasis tout autour.",
      "sections": [
        {
          "heading": "Guelmim, la porte du désert",
          "paragraphs": [
            "Guelmim est la principale ville de la région de l'Oued Noun, sur les anciennes routes caravanières entre le Sud marocain et le Sahara. Les marchandises qui traversaient le désert s'y échangeaient, et la ville s'est enrichie comme marché des tribus nomades du Sud. Son surnom de porte du désert vient de ce rôle.",
            "La culture locale est marquée par les traditions sahariennes des tribus hassanophones : larges robes bleues ou blanches, voiles colorés des femmes, cérémonie du thé et profond attachement aux dromadaires."
          ]
        },
        {
          "heading": "Le marché aux chameaux de Guelmim aujourd'hui",
          "paragraphs": [
            "Au souk aux dromadaires, éleveurs et marchands achètent et vendent des chameaux, mais aussi des chèvres, des moutons et d'autres bêtes. C'est un vrai marché pour les gens de la région, pas un spectacle pour touristes : les affaires se concluent après de longues discussions, les animaux sont examinés de près et les acheteurs viennent de toute la région. L'animation est en général plus forte tôt le matin.",
            "Le jour du marché et son importance ont changé avec le temps, et il ne se tient pas toujours comme le décrivent les anciens guides. Renseignez-vous sur place, par exemple auprès de votre maison d'hôtes, avant d'organiser votre visite autour de lui."
          ]
        },
        {
          "heading": "Visiter le souk : conseils et respect",
          "paragraphs": [
            "Venez tôt, portez des chaussures fermées et gardez vos distances avec les animaux, qui peuvent ruer ou mordre. Demandez avant de photographier les gens et n'oubliez pas qu'il s'agit d'un lieu de commerce : ne gênez pas les marchands et leurs bêtes. Un guide local peut vous expliquer ce qui se passe et vous présenter aux éleveurs.",
            "Il fait chaud une grande partie de l'année : emportez de l'eau, un chapeau et une protection solaire. Les mois plus frais sont les plus agréables pour la visite."
          ]
        },
        {
          "heading": "Autour de Guelmim : oasis et Plage Blanche",
          "paragraphs": [
            "Plusieurs palmeraies entourent la ville, comme l'oasis de Tighmert, avec ses jardins, ses vieilles maisons en terre et ses petites maisons d'hôtes, idéale pour une première approche de la vie saharienne. Les sources d'Abaynou sont une autre halte locale, et vers la côte, la sauvage Plage Blanche s'étire le long de l'Atlantique, là où le désert rejoint l'océan."
          ]
        },
        {
          "heading": "Guelmim, Sidi Ifni et comment y aller",
          "paragraphs": [
            "Guelmim se combine bien avec Sidi Ifni, la plage de Legzira et Tiznit lors d'un voyage sur la côte sud. Le plus simple est le taxi privé depuis Agadir ou l'aéroport d'Agadir, avec un chauffeur rien que pour votre groupe."
          ]
        }
      ],
      "faq": [
        {
          "q": "Le souk aux chameaux de Guelmim existe-t-il toujours ?",
          "a": "Il y a toujours un marché aux bestiaux à Guelmim, mais son jour et son importance ont évolué au fil des ans. Renseignez-vous sur place avant d'organiser votre visite autour de lui."
        },
        {
          "q": "Pourquoi Guelmim est-elle appelée la porte du désert ?",
          "a": "Parce qu'elle se trouve là où l'Anti-Atlas laisse place au Sahara, sur les anciennes routes caravanières, et qu'elle a longtemps été le marché où se retrouvaient nomades et marchands."
        },
        {
          "q": "Que visiter à Guelmim et autour ?",
          "a": "Le souk aux dromadaires et aux bestiaux, l'oasis de Tighmert, les sources d'Abaynou et, vers la côte, la sauvage Plage Blanche."
        },
        {
          "q": "Peut-on visiter Guelmim depuis Agadir ?",
          "a": "Oui, en une longue journée depuis Agadir, mais la ville trouve mieux sa place dans un séjour de quelques jours dans le Sud, avec Tiznit, Legzira et Sidi Ifni."
        }
      ]
    }
  },
  "draa-valley": {
    "en": {
      "name": "Draa Valley",
      "title": "Draa Valley Morocco: Agdz, Palm Groves and Kasbahs | AtlasTaxiTransfers",
      "description": "Draa valley in Morocco: a green oasis along the Draa river around Agdz, with palm groves, earthen ksour and mountain views. Book a private taxi on WhatsApp.",
      "h1": "The Draa valley in Morocco, an oasis of palms around Agdz",
      "intro": "The Draa valley in Morocco is one of the great river oases of the south, a long band of date palms and earthen villages that follows the Draa river below Ouarzazate. Around the town of Agdz, where the palm groves begin, it shows better than anywhere how life in the pre-Saharan south depends on water, shade and earth.",
      "sections": [
        {
          "heading": "The Draa river and its oasis",
          "paragraphs": [
            "The Draa is the longest river in Morocco. It is born from streams coming down the High Atlas, gathers near Ouarzazate and then flows south-east through the desert, turning a narrow strip of land on its banks into a garden. For centuries, families have grown dates, barley, vegetables and henna here, sharing the water through a network of small channels that each household uses in turn. Beyond the oasis, the river slowly fades into the sand and rarely reaches the ocean, which makes this ribbon of green all the more striking against the bare stone hills."
          ]
        },
        {
          "heading": "Agdz, the gateway to the Draa valley oasis",
          "paragraphs": [
            "Coming from Ouarzazate, the road crosses the dry, folded mountains of the Anti-Atlas, with layers of rock in brown, purple and grey, then drops towards Agdz. This small town marks the start of the palm groves and sits beneath a distinctive flat-topped mountain. It is a calm, friendly place with a traditional souk, a few old kasbahs on the edge of the oasis and paths that lead straight into the shade of the palms. Agdz is a natural stop to stretch your legs and feel the change of landscape from mountains to oasis."
          ]
        },
        {
          "heading": "Ksour and kasbahs of the Draa valley",
          "paragraphs": [
            "All along the valley, fortified earthen villages called ksour stand where the green of the gardens meets the stony desert, so that no farmland is lost to buildings. Some are still lived in, others are slowly melting back into the earth they were built from. Near Agdz, the old ksar of Tamnougalt is one of the best known, a maze of covered lanes, courtyards and towers that local guides can show you. Look at the decorated upper walls of the kasbahs, with geometric patterns cut into the clay, and at the way every village faces the river."
          ]
        },
        {
          "heading": "Tips for a Draa valley tour by car",
          "paragraphs": [
            "The road through the valley is long and winding, so take it slowly and plan several stops for viewpoints and a walk among the palms. Spring and autumn are the most pleasant seasons; summer is very hot, and winter brings bright days and cold nights. Autumn is the date harvest, a beautiful time to see the oasis at work. Morning light is soft on the palms and the earthen walls. Dress modestly, carry water and sun protection, and always ask before photographing people in the villages. If you want to understand the irrigation and the gardens, a local guide is well worth it."
          ]
        },
        {
          "heading": "Combining the Draa valley with the region",
          "paragraphs": [
            "The valley is the natural road south from Ouarzazate, so many travellers combine it with the Taourirt kasbah and the ksar of Aït Benhaddou, then continue down the Draa to Zagora, Tamegroute and the desert. Getting there is easiest by private taxi from Marrakech, over the High Atlas, or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is the Draa valley in Morocco?",
          "a": "In the south of the country, below Ouarzazate. The valley follows the Draa river south-east through Agdz towards Zagora and the edge of the Sahara."
        },
        {
          "q": "Is the Draa valley worth visiting?",
          "a": "Yes. It is one of the most beautiful oasis landscapes in Morocco, with palm groves, earthen ksour and mountain scenery, and it lies on the way to the desert of Zagora."
        },
        {
          "q": "What is there to see in Agdz?",
          "a": "The start of the palm groves, old kasbahs on the edge of the oasis, the traditional souk and, nearby, the ksar of Tamnougalt with its lanes and towers."
        },
        {
          "q": "What is the best time to visit the Draa valley?",
          "a": "Spring and autumn are the most comfortable seasons. Autumn adds the date harvest, while summer is very hot and winter nights are cold."
        }
      ]
    },
    "fr": {
      "name": "Vallée du Drâa",
      "title": "Vallée du Drâa au Maroc : Agdz, palmeraies et ksour | AtlasTaxiTransfers",
      "description": "Vallée du Drâa au Maroc : l'oasis du fleuve Drâa autour d'Agdz, ses palmeraies, ses ksour de terre et ses montagnes. Réservez votre taxi privé sur WhatsApp.",
      "h1": "La vallée du Drâa, une oasis de palmiers autour d'Agdz",
      "intro": "La vallée du Drâa est l'une des grandes oasis fluviales du Maroc : une longue bande de palmiers-dattiers et de villages de terre qui suit le fleuve Drâa en aval de Ouarzazate. Autour d'Agdz, là où commencent les palmeraies, on comprend mieux que nulle part ailleurs comment la vie du Sud présaharien s'organise autour de l'eau, de l'ombre et de la terre.",
      "sections": [
        {
          "heading": "Le Drâa, plus long fleuve du Maroc",
          "paragraphs": [
            "Le Drâa est le plus long fleuve du pays. Il naît des torrents du Haut Atlas, se forme près de Ouarzazate puis file vers le sud-est à travers le désert, en transformant une étroite bande de terre en jardin. Depuis des siècles, les familles y cultivent dattes, orge, légumes et henné, et se partagent l'eau grâce à un réseau de petites rigoles que chaque foyer utilise à son tour. Au-delà de l'oasis, le fleuve se perd peu à peu dans le sable et n'atteint que rarement l'océan : ce ruban vert n'en est que plus saisissant au milieu des collines de pierre."
          ]
        },
        {
          "heading": "Agdz, porte de la vallée du Drâa",
          "paragraphs": [
            "Depuis Ouarzazate, la route traverse les montagnes sèches et plissées de l'Anti-Atlas, aux roches feuilletées brunes, violettes et grises, puis redescend vers Agdz. Cette petite ville marque le début des palmeraies, au pied d'une montagne à la silhouette tabulaire bien reconnaissable. L'ambiance y est calme et accueillante : un souk traditionnel, quelques vieilles kasbahs en bordure d'oasis et des sentiers qui plongent directement sous les palmiers. C'est l'arrêt idéal pour sentir le passage de la montagne à l'oasis."
          ]
        },
        {
          "heading": "Ksour et kasbahs du Drâa",
          "paragraphs": [
            "Tout au long de la vallée, les villages fortifiés en terre, les ksour, se dressent à la limite des jardins et du désert de pierres, pour ne pas prendre un mètre de terre cultivable. Certains sont encore habités, d'autres retournent lentement à la terre dont ils sont faits. Près d'Agdz, le vieux ksar de Tamnougalt est l'un des plus connus, avec ses ruelles couvertes, ses cours et ses tours, que des guides locaux font visiter. Observez les motifs géométriques sculptés dans l'argile en haut des murs des kasbahs."
          ]
        },
        {
          "heading": "La vallée du Drâa en voiture : nos conseils",
          "paragraphs": [
            "La route est longue et sinueuse : prenez votre temps et prévoyez plusieurs arrêts pour les points de vue et une balade dans la palmeraie. Le printemps et l'automne sont les saisons les plus agréables ; l'été est très chaud et l'hiver offre des journées lumineuses et des nuits froides. L'automne, c'est la récolte des dattes, un beau moment pour voir l'oasis au travail. Le matin, la lumière est douce sur les palmiers et les murs de terre. Habillez-vous sobrement, emportez de l'eau et une protection solaire, et demandez toujours avant de photographier quelqu'un. Pour comprendre l'irrigation et les jardins, un guide local vaut vraiment le coup."
          ]
        },
        {
          "heading": "Votre itinéraire dans la région",
          "paragraphs": [
            "La vallée est la route naturelle vers le sud depuis Ouarzazate : beaucoup de voyageurs la combinent avec la kasbah de Taourirt et le ksar d'Aït Benhaddou, puis descendent le Drâa jusqu'à Zagora, Tamegroute et le désert. Le plus simple pour y aller reste le taxi privé depuis Marrakech, par la route du Haut Atlas, ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouve la vallée du Drâa ?",
          "a": "Dans le sud du Maroc, en aval de Ouarzazate. Elle suit le fleuve Drâa vers le sud-est, par Agdz, jusqu'à Zagora et aux portes du Sahara."
        },
        {
          "q": "La vallée du Drâa vaut-elle le détour ?",
          "a": "Oui. C'est l'un des plus beaux paysages d'oasis du pays, avec ses palmeraies, ses ksour de terre et ses montagnes, et elle mène au désert de Zagora."
        },
        {
          "q": "Que voir à Agdz ?",
          "a": "Le début des palmeraies, de vieilles kasbahs en bordure d'oasis, le souk traditionnel et, tout près, le ksar de Tamnougalt avec ses ruelles et ses tours."
        },
        {
          "q": "Quand visiter la vallée du Drâa ?",
          "a": "Au printemps et à l'automne, quand les températures sont douces. L'automne ajoute la récolte des dattes ; l'été est très chaud et les nuits d'hiver sont froides."
        }
      ]
    }
  },
  "zagora": {
    "en": {
      "name": "Zagora",
      "title": "Zagora Desert, Morocco: Camps, Dunes and Tamegroute | AtlasTaxiTransfers",
      "description": "Zagora desert in Morocco: camel rides, a night in a dune camp, the palm grove and Tamegroute's green pottery, and Zagora vs Merzouga. Book a private taxi on WhatsApp.",
      "h1": "The Zagora desert and its gateway town at the end of the Draa valley",
      "intro": "The Zagora desert is the closest taste of the Sahara for many travellers in southern Morocco. Zagora itself is a palm-grove town at the lower end of the Draa valley, and from here camel rides, dune camps and the pottery village of Tamegroute are all within easy reach.",
      "sections": [
        {
          "heading": "Zagora, Morocco: a caravan town on the Draa",
          "paragraphs": [
            "Zagora grew up where the Draa valley opens towards the desert. For centuries, caravans crossing the Sahara passed this way, and the town still has the feel of a last stop before the great emptiness to the south. Today it is a calm regional town with wide streets, a large palm grove and a rocky mountain rising behind it. Climbing to the viewpoints on that mountain at the end of the day gives a wide view over the palms, the river and the plain beyond."
          ]
        },
        {
          "heading": "Zagora desert camp and camel rides",
          "paragraphs": [
            "Most visitors come for the desert. Around Zagora, small dune areas and stony plains host camps where you can ride a camel at sunset, share a dinner under the stars and sleep in a tent. It is a gentle, accessible desert experience, well suited to families and to travellers with little time. For bigger, wilder dunes, the road continues further south to M'Hamid and the great erg of Chigaga, a longer adventure usually done with a four-wheel drive and a local guide."
          ]
        },
        {
          "heading": "Tamegroute pottery and its old library",
          "paragraphs": [
            "Just south of Zagora, the village of Tamegroute is famous for its green pottery. Potters still shape bowls, plates and candle holders by hand and fire them in traditional earth kilns, and the deep green glaze, never quite even, makes every piece unique. The village is also home to a religious zawiya with a library of old manuscripts, including Korans and works of science and law, which visitors can usually see with a guide. Walking through the covered lanes of the old ksar completes a fascinating stop."
          ]
        },
        {
          "heading": "Zagora desert vs Merzouga",
          "paragraphs": [
            "This is one of the most searched questions about the region. Merzouga, near Erfoud and Rissani, has the high golden dunes of Erg Chebbi, the classic image of the Sahara. Zagora has smaller dunes, but it is easier to combine with Ouarzazate, Aït Benhaddou and the Draa valley, and its landscapes of palm groves, ksour and black stony desert are beautiful in their own way. If tall dunes are your dream, choose Merzouga or Chigaga; if you want a softer desert taste in a round trip from Marrakech, Zagora is a good choice."
          ]
        },
        {
          "heading": "Practical tips for visiting Zagora",
          "paragraphs": [
            "Spring and autumn are the best seasons, as summer is extremely hot and winter nights in the desert are very cold, so bring warm layers whatever the season. Protect yourself from the sun with a hat, a scarf and sunglasses. In camps, check what is included before you book and agree on the details in advance. Getting there is easiest by private taxi from Marrakech, over the High Atlas and down the Draa valley, or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "How to get to Zagora from Marrakech?",
          "a": "The road crosses the High Atlas to Ouarzazate, then follows the Draa valley south through Agdz to Zagora. A private taxi is the most comfortable way to do it with stops on the way."
        },
        {
          "q": "Is Zagora desert or Merzouga better?",
          "a": "Merzouga has the higher dunes of Erg Chebbi. Zagora has smaller dunes but fits easily into a trip with Ouarzazate and the Draa valley. It depends on your time and your dream of the desert."
        },
        {
          "q": "What is Tamegroute known for?",
          "a": "For its hand-made green glazed pottery, fired in traditional kilns, and for the library of old manuscripts in its religious zawiya."
        },
        {
          "q": "Can you sleep in the desert at Zagora?",
          "a": "Yes. Camps near Zagora offer camel rides at sunset, dinner and a night in a tent among small dunes."
        }
      ]
    },
    "fr": {
      "name": "Zagora",
      "title": "Désert de Zagora : bivouac, dunes et poterie de Tamegroute | AtlasTaxiTransfers",
      "description": "Désert de Zagora : balade à dos de dromadaire, nuit en bivouac, palmeraie, poterie verte de Tamegroute, et Zagora ou Merzouga ? Taxi privé à réserver sur WhatsApp.",
      "h1": "Le désert de Zagora et sa ville-porte au bout de la vallée du Drâa",
      "intro": "Le désert de Zagora offre à beaucoup de voyageurs leur premier contact avec le Sahara. Zagora est une ville de palmeraie au bout de la vallée du Drâa, et c'est d'ici que l'on rejoint facilement les bivouacs, les balades à dos de dromadaire et le village potier de Tamegroute.",
      "sections": [
        {
          "heading": "Zagora, ancienne étape caravanière",
          "paragraphs": [
            "Zagora s'est développée là où la vallée du Drâa s'ouvre sur le désert. Pendant des siècles, les caravanes qui traversaient le Sahara passaient par ici, et la ville garde quelque chose d'une dernière étape avant le grand vide du sud. C'est aujourd'hui une ville calme, aux larges avenues, entourée d'une vaste palmeraie et dominée par une montagne rocheuse. Monter vers ses points de vue en fin de journée offre un large panorama sur les palmiers, le fleuve et la plaine."
          ]
        },
        {
          "heading": "Bivouac et balade à dos de dromadaire",
          "paragraphs": [
            "La plupart des visiteurs viennent pour le désert. Autour de Zagora, de petits ensembles de dunes et des plaines caillouteuses accueillent des bivouacs : balade à dos de dromadaire au coucher du soleil, dîner sous les étoiles et nuit sous la tente. C'est une expérience du désert douce et accessible, idéale en famille ou quand on a peu de temps. Pour des dunes plus hautes et plus sauvages, la route continue vers M'Hamid et le grand erg Chigaga, une aventure plus longue, généralement en quatre-quatre avec un guide local."
          ]
        },
        {
          "heading": "Tamegroute, poterie verte et manuscrits",
          "paragraphs": [
            "Juste au sud de Zagora, le village de Tamegroute est célèbre pour sa poterie verte. Les potiers façonnent encore à la main bols, plats et photophores, cuits dans des fours traditionnels en terre ; l'émail vert profond, jamais tout à fait régulier, rend chaque pièce unique. Le village abrite aussi une zaouïa dont la bibliothèque conserve des manuscrits anciens, corans et traités de sciences et de droit, que l'on visite en général avec un guide. Une promenade dans les ruelles couvertes du vieux ksar complète la visite."
          ]
        },
        {
          "heading": "Désert de Zagora ou Merzouga ?",
          "paragraphs": [
            "C'est l'une des questions les plus fréquentes. Merzouga, près d'Erfoud et de Rissani, possède les hautes dunes dorées de l'erg Chebbi, l'image même du Sahara. Zagora a des dunes plus modestes, mais se combine facilement avec Ouarzazate, Aït Benhaddou et la vallée du Drâa, et ses paysages de palmeraies, de ksour et de désert de pierres noires ont leur propre beauté. Si vous rêvez de grandes dunes, choisissez Merzouga ou Chigaga ; pour un premier goût du désert lors d'une boucle depuis Marrakech, Zagora est un bon choix."
          ]
        },
        {
          "heading": "Nos conseils pour visiter Zagora",
          "paragraphs": [
            "Le printemps et l'automne sont les meilleures saisons : l'été est torride et les nuits d'hiver au désert sont très froides, alors prévoyez des vêtements chauds quelle que soit la saison. Protégez-vous du soleil avec un chapeau, un chèche et des lunettes. Pour le bivouac, vérifiez ce qui est compris et mettez-vous d'accord sur les détails avant de réserver. Le plus simple pour y aller reste le taxi privé depuis Marrakech, par le Haut Atlas puis la vallée du Drâa, ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Comment aller à Zagora depuis Marrakech ?",
          "a": "La route franchit le Haut Atlas jusqu'à Ouarzazate, puis descend la vallée du Drâa par Agdz jusqu'à Zagora. Le taxi privé est la façon la plus confortable de faire le trajet avec des arrêts en chemin."
        },
        {
          "q": "Désert de Zagora ou Merzouga : lequel choisir ?",
          "a": "Merzouga offre les grandes dunes de l'erg Chebbi. Zagora a des dunes plus petites mais s'intègre facilement à un circuit avec Ouarzazate et la vallée du Drâa. Tout dépend de votre temps et de vos envies."
        },
        {
          "q": "Que visiter à Zagora ?",
          "a": "La palmeraie, les points de vue sur la montagne qui domine la ville, un bivouac dans les dunes et, tout près, Tamegroute avec sa poterie verte et sa bibliothèque de manuscrits."
        },
        {
          "q": "Pourquoi la poterie de Tamegroute est-elle verte ?",
          "a": "Elle est recouverte d'un émail vert traditionnel et cuite dans des fours en terre, ce qui donne ces nuances irrégulières propres à chaque pièce."
        }
      ]
    }
  },
  "todgha-gorge": {
    "en": {
      "name": "Todgha Gorge (Todra)",
      "title": "Todra Gorge, Tinghir: Todgha Canyon Walk and Climbing | AtlasTaxiTransfers",
      "description": "Todra gorge near Tinghir, also spelled Todgha: sheer canyon walls, a walk by the river, hikes, climbing and the palm grove. Book a private taxi on WhatsApp.",
      "h1": "The Todra gorge near Tinghir, Morocco's most dramatic canyon",
      "intro": "The Todra gorge, also written Todgha gorge, is a narrow canyon of sheer limestone walls just outside Tinghir, on the southern side of the High Atlas. At its narrowest point the cliffs seem to close above your head, and a clear stream runs at your feet: one of the most striking places in southern Morocco.",
      "sections": [
        {
          "heading": "Todgha gorge, Tinghir: a canyon cut by a river",
          "paragraphs": [
            "Over a very long time, the Todgha river coming down from the High Atlas has cut a deep passage through the limestone of the mountains. Where it leaves the gorge, it waters a long palm grove that stretches down past Tinghir, dotted with old earthen villages and kasbahs. The contrast is unforgettable: bare, sheer rock on one side and a green carpet of palms, olive trees and small fields on the other. The two names, Todgha and Todra, describe the same river and the same canyon, simply spelled in different ways."
          ]
        },
        {
          "heading": "The Todra gorge walk: what to see",
          "paragraphs": [
            "The highlight is the narrowest section of the gorge, where a flat path follows the river between walls that rise straight up from the water. When the sun reaches them, the cliffs glow orange and red; in the shade the air is cool even on hot days. Take time to listen to the echo of water and voices, and watch the climbers on the rock above you. On the way in, stop at the viewpoints over the Tinghir palm grove, one of the most photographed oasis scenes in the country."
          ]
        },
        {
          "heading": "Todra gorge hike and loop trails",
          "paragraphs": [
            "Beyond the narrow passage, trails climb out of the canyon and loop back over the plateau, offering views down into the gorge and across the mountains. The paths cross nomad grazing land and are not always marked, so a local guide is a good idea and helps you choose a walk that suits your level. Wear sturdy shoes, carry water and a layer, and avoid the riverbed after heavy rain, when the water can rise quickly. Even a short walk upstream from the narrow section shows a quieter, wilder side of the gorge."
          ]
        },
        {
          "heading": "Todgha gorge climbing",
          "paragraphs": [
            "The tall limestone walls are among the best-known climbing areas in Morocco, with many bolted routes from easy to very hard. Climbers come from all over the world, especially in spring and autumn, when the temperature on the rock is pleasant. Bring your own equipment or arrange it locally, and if you are a beginner, only climb with a qualified instructor."
          ]
        },
        {
          "heading": "Tips for visiting and combining the gorge",
          "paragraphs": [
            "Morning is the best time for soft light and a quieter path. Spring and autumn are the most comfortable seasons, but the gorge stays cool in summer, and winter mornings can be cold in the shade. Dress modestly in the villages and ask before photographing people. The Todra gorge combines well with the Dades valley, the Valley of Roses around Kelaat M'Gouna and the oasis of Skoura. Getting there is easiest by private taxi from Marrakech, over the High Atlas, or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is the Todra gorge worth visiting?",
          "a": "Yes. Walking between walls that rise straight up from the river is one of the most striking experiences in southern Morocco, and the Tinghir palm grove on the way is beautiful too."
        },
        {
          "q": "Is the Todra gorge hike difficult?",
          "a": "The walk through the narrow section is flat and easy. The loop trails over the plateau are more demanding, with climbs and unmarked paths, so a local guide is useful."
        },
        {
          "q": "Is it Todgha or Todra gorge?",
          "a": "Both. Todgha and Todra are two spellings of the same river and canyon near Tinghir."
        },
        {
          "q": "Is the Todra gorge in the Atlas Mountains?",
          "a": "Yes. It cuts through the southern edge of the High Atlas, where the mountains meet the pre-Saharan plains around Tinghir."
        }
      ]
    },
    "fr": {
      "name": "Gorges du Todgha (Todra)",
      "title": "Gorges du Todra à Tinghir : balade, randonnée et escalade | AtlasTaxiTransfers",
      "description": "Gorges du Todra près de Tinghir, aussi appelées gorges du Todgha : parois à pic, balade au bord de l'oued, randonnée, escalade. Réservez un taxi privé sur WhatsApp.",
      "h1": "Les gorges du Todra à Tinghir, le canyon le plus spectaculaire du Maroc",
      "intro": "Les gorges du Todra, qu'on écrit aussi gorges du Todgha, forment un canyon étroit aux parois de calcaire à pic, aux portes de Tinghir, sur le versant sud du Haut Atlas. Au passage le plus serré, les falaises semblent se refermer au-dessus de vous et un ruisseau limpide coule à vos pieds : l'un des sites les plus saisissants du Sud marocain.",
      "sections": [
        {
          "heading": "Gorges du Todgha, Tinghir : un canyon creusé par l'eau",
          "paragraphs": [
            "Au fil d'un temps très long, l'oued Todgha descendu du Haut Atlas a creusé un profond passage dans le calcaire de la montagne. À la sortie des gorges, il irrigue une longue palmeraie qui s'étire jusqu'à Tinghir et au-delà, semée de vieux villages en terre et de kasbahs. Le contraste est inoubliable : la roche nue et verticale d'un côté, un tapis vert de palmiers, d'oliviers et de petits champs de l'autre. Todgha et Todra désignent le même oued et le même canyon, simplement orthographiés différemment."
          ]
        },
        {
          "heading": "Visiter les gorges du Todra : que voir ?",
          "paragraphs": [
            "Le moment fort, c'est le passage le plus étroit des gorges : un chemin plat longe l'oued entre des falaises qui montent droit depuis l'eau. Quand le soleil les atteint, elles rougeoient ; à l'ombre, l'air reste frais même par temps chaud. Prenez le temps d'écouter l'écho de l'eau et des voix, et d'observer les grimpeurs sur la paroi. En chemin, arrêtez-vous aux points de vue sur la palmeraie de Tinghir, l'une des scènes d'oasis les plus photographiées du pays."
          ]
        },
        {
          "heading": "Randonnée dans les gorges du Todgha",
          "paragraphs": [
            "Au-delà du passage étroit, des sentiers sortent du canyon et font une boucle par le plateau, avec des vues plongeantes sur les gorges et les montagnes. Ils traversent des terres de pâturage nomades et ne sont pas toujours balisés : un guide local est une bonne idée et vous aide à choisir une marche adaptée à votre niveau. Mettez de bonnes chaussures, prenez de l'eau et une petite laine, et évitez le lit de l'oued après de fortes pluies, quand l'eau peut monter vite."
          ]
        },
        {
          "heading": "Escalade dans les gorges du Todgha",
          "paragraphs": [
            "Les grandes parois calcaires comptent parmi les sites d'escalade les plus connus du Maroc, avec de nombreuses voies équipées, des plus faciles aux plus difficiles. Les grimpeurs viennent du monde entier, surtout au printemps et à l'automne, quand la température sur le rocher est agréable. Apportez votre matériel ou organisez-le sur place, et si vous débutez, ne grimpez qu'avec un moniteur qualifié."
          ]
        },
        {
          "heading": "Conseils de visite et itinéraire",
          "paragraphs": [
            "Le matin offre la plus belle lumière et un chemin plus calme. Le printemps et l'automne sont les saisons les plus agréables, mais les gorges restent fraîches en été, et les matins d'hiver sont froids à l'ombre. Habillez-vous sobrement dans les villages et demandez avant de photographier les habitants. Les gorges du Todra se combinent bien avec la vallée du Dadès, la vallée des Roses autour de Kelaat M'Gouna et l'oasis de Skoura. Le plus simple pour y aller reste le taxi privé depuis Marrakech, par le Haut Atlas, ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Les gorges du Todra valent-elles le détour ?",
          "a": "Oui. Marcher entre des parois qui montent droit depuis l'oued est l'une des expériences les plus marquantes du Sud marocain, et la palmeraie de Tinghir en chemin est superbe."
        },
        {
          "q": "La randonnée dans les gorges du Todgha est-elle difficile ?",
          "a": "La balade dans le passage étroit est plate et facile. Les boucles par le plateau sont plus exigeantes, avec des montées et des sentiers non balisés : un guide local est utile."
        },
        {
          "q": "Faut-il dire gorges du Todgha ou du Todra ?",
          "a": "Les deux se disent : ce sont deux orthographes du même oued et du même canyon près de Tinghir."
        },
        {
          "q": "Peut-on visiter les gorges du Todra en voiture ?",
          "a": "Oui, une route mène jusqu'au passage étroit et continue vers la montagne. En taxi privé, vous profitez des arrêts aux points de vue sur la palmeraie de Tinghir."
        }
      ]
    }
  },
  "dades-valley": {
    "en": {
      "name": "Dades Valley",
      "title": "Dades Valley and Gorge: Monkey Fingers and Hairpin Road | AtlasTaxiTransfers",
      "description": "Dades valley and Dades gorge in Morocco: kasbahs, the monkey fingers rocks, hikes and the famous hairpin road above Boumalne. Book a private taxi on WhatsApp.",
      "h1": "The Dades valley and gorge, kasbahs and strange rocks",
      "intro": "The Dades valley is one of the most scenic corners of southern Morocco: a green river valley lined with kasbahs and fields, set between the High Atlas and the Jbel Saghro. Above the town of Boumalne Dades, it narrows into the Dades gorge, with strange rock shapes and a famous road of hairpin bends.",
      "sections": [
        {
          "heading": "The Dades valley, Morocco: a river of kasbahs",
          "paragraphs": [
            "The Dades river flows down from the High Atlas and waters a long ribbon of gardens, almond and fig trees, poplars and small terraced fields. Along its banks stand earthen kasbahs and ksour, some still lived in, others slowly crumbling, which is why the road through this part of the south is often called the road of a thousand kasbahs. The colours change constantly, from the deep green of the fields to the red, ochre and pink of the surrounding hills."
          ]
        },
        {
          "heading": "Monkey fingers and the rock formations",
          "paragraphs": [
            "Upstream from Boumalne Dades, the valley is famous for its unusual rocks. Erosion has carved the soft red conglomerate into rounded, ribbed shapes that locals compare to monkey fingers, or to the brains of giants. A short hike with a local guide leads through narrow passages between these formations, a fun and surprising walk. Further on, other cliffs look like folded cloth or melted wax, especially beautiful in the warm light of late afternoon."
          ]
        },
        {
          "heading": "The Dades gorge and its hairpin road",
          "paragraphs": [
            "Higher up, the valley closes into the Dades gorge, where the river squeezes between tall walls. The road climbs out of the gorge in a tight series of hairpin bends, one of the most photographed roads in Morocco. The viewpoint at the top, with a café looking down on the bends, is a classic stop. Beyond, the road continues deeper into the mountains towards remote Berber villages."
          ]
        },
        {
          "heading": "What to do in the Dades valley",
          "paragraphs": [
            "Walk through the gardens along the river and look at the irrigation channels that feed them, hike among the monkey fingers, stop at the gorge viewpoint and simply enjoy the changing views from the road. Many travellers spend a night in a guesthouse or kasbah hotel in the valley to see the sunset and sunrise on the rocks. Spring brings blossom and green fields, autumn soft light; winter nights are cold at this altitude. Wear good shoes for the hikes and follow local advice after rain."
          ]
        },
        {
          "heading": "Dades gorge vs Todra gorge",
          "paragraphs": [
            "The two are often compared and usually combined. The Todra gorge near Tinghir is a short, very narrow canyon with towering walls you walk between. The Dades gorge offers more variety: a whole valley of kasbahs, the rock formations and the famous road. Seeing both gives the full picture, together with the Valley of Roses at Kelaat M'Gouna nearby. Getting there is easiest by private taxi from Marrakech, over the High Atlas, or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What are the monkey fingers in the Dades valley?",
          "a": "Rounded, ribbed rock formations carved by erosion in the red conglomerate above Boumalne Dades. A short guided hike leads between them."
        },
        {
          "q": "Dades gorge vs Todra gorge: which is better?",
          "a": "Todra has the most dramatic narrow canyon. Dades has more variety, with kasbahs, rock formations and the hairpin road. If you can, see both."
        },
        {
          "q": "Can you drive the Dades gorge?",
          "a": "Yes. A road follows the valley from Boumalne Dades up through the gorge and climbs out in hairpin bends, with a viewpoint at the top."
        },
        {
          "q": "How to get to the Dades valley from Marrakech?",
          "a": "The road crosses the High Atlas to Ouarzazate, then heads east past Skoura and Kelaat M'Gouna to Boumalne Dades. A private taxi makes it easy to stop on the way."
        }
      ]
    },
    "fr": {
      "name": "Vallée du Dadès",
      "title": "Vallée du Dadès : gorges, doigts de singe et route en lacets | AtlasTaxiTransfers",
      "description": "Vallée du Dadès et gorges du Dadès : kasbahs, rochers en doigts de singe, randonnée et célèbre route en lacets au-dessus de Boumalne. Taxi privé à réserver sur WhatsApp.",
      "h1": "La vallée du Dadès et ses gorges, kasbahs et roches étranges",
      "intro": "La vallée du Dadès est l'un des coins les plus photogéniques du Sud marocain : une vallée verte bordée de kasbahs et de champs, entre le Haut Atlas et le Jbel Saghro. En amont de Boumalne Dadès, elle se resserre pour former les gorges du Dadès, avec leurs roches aux formes étranges et leur célèbre route en lacets.",
      "sections": [
        {
          "heading": "La vallée du Dadès, route des mille kasbahs",
          "paragraphs": [
            "L'oued Dadès descend du Haut Atlas et irrigue un long ruban de jardins, d'amandiers, de figuiers, de peupliers et de petits champs en terrasses. Sur ses rives se dressent kasbahs et ksour en terre, certains encore habités, d'autres en train de s'effriter : c'est pourquoi on surnomme cette partie du Sud la route des mille kasbahs. Les couleurs changent sans cesse, du vert profond des cultures au rouge, à l'ocre et au rose des collines."
          ]
        },
        {
          "heading": "Les doigts de singe et les formations rocheuses",
          "paragraphs": [
            "En amont de Boumalne Dadès, la vallée est célèbre pour ses roches insolites. L'érosion a sculpté le conglomérat rouge en formes arrondies et plissées que l'on compare à des doigts de singe, ou à des cerveaux de géants. Une courte randonnée avec un guide local permet de se faufiler entre ces formations, une balade ludique et étonnante. Plus loin, d'autres falaises ressemblent à des drapés ou à de la cire fondue, superbes dans la lumière chaude de la fin d'après-midi."
          ]
        },
        {
          "heading": "Les gorges du Dadès en voiture",
          "paragraphs": [
            "Plus haut, la vallée se referme dans les gorges du Dadès, où l'oued se faufile entre de hautes parois. La route en sort par une série serrée de virages en épingle, l'une des routes les plus photographiées du Maroc. Le point de vue au sommet, avec un café qui surplombe les lacets, est un arrêt incontournable. Au-delà, la route s'enfonce dans la montagne vers des villages berbères isolés."
          ]
        },
        {
          "heading": "Que faire dans la vallée du Dadès ?",
          "paragraphs": [
            "Se promener dans les jardins au bord de l'oued et observer les canaux d'irrigation, randonner parmi les doigts de singe, s'arrêter au belvédère des gorges et profiter des vues depuis la route. Beaucoup de voyageurs passent une nuit dans une maison d'hôtes ou une kasbah de la vallée pour voir le coucher et le lever du soleil sur les roches. Le printemps apporte fleurs et champs verts, l'automne une lumière douce ; les nuits d'hiver sont froides en altitude. Prévoyez de bonnes chaussures et suivez les conseils locaux après la pluie."
          ]
        },
        {
          "heading": "Gorges du Dadès et du Todra : que choisir ?",
          "paragraphs": [
            "On les compare souvent et on les combine presque toujours. Les gorges du Todra, près de Tinghir, forment un canyon court et très étroit entre de hautes parois. Les gorges du Dadès offrent plus de variété : toute une vallée de kasbahs, les formations rocheuses et la fameuse route. Voir les deux donne l'image complète, avec la vallée des Roses à Kelaat M'Gouna tout près. Le plus simple pour y aller reste le taxi privé depuis Marrakech, par le Haut Atlas, ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Que sont les doigts de singe du Dadès ?",
          "a": "Des formations rocheuses arrondies et plissées, sculptées par l'érosion dans le conglomérat rouge en amont de Boumalne Dadès. Une courte randonnée guidée passe entre elles."
        },
        {
          "q": "Gorges du Dadès ou du Todra : lesquelles voir ?",
          "a": "Le Todra offre le canyon étroit le plus spectaculaire, le Dadès plus de variété avec ses kasbahs, ses roches et sa route en lacets. Si possible, voyez les deux."
        },
        {
          "q": "Peut-on faire les gorges du Dadès en voiture ?",
          "a": "Oui. Une route remonte la vallée depuis Boumalne Dadès, traverse les gorges et en sort par des virages en épingle, avec un point de vue au sommet."
        },
        {
          "q": "Combien de temps prévoir pour les gorges du Dadès ?",
          "a": "Tout dépend de vos envies : un arrêt aux points de vue suffit pour un aperçu, mais une nuit dans la vallée permet de randonner et de voir la lumière changer sur les roches."
        }
      ]
    }
  },
  "skoura": {
    "en": {
      "name": "Skoura Palm Grove",
      "title": "Skoura Oasis and Kasbah Amridil: Palm Grove Guide | AtlasTaxiTransfers",
      "description": "Skoura oasis near Ouarzazate: a vast palm grove of earthen kasbahs, Kasbah Amridil and its history, walks and things to do. Book a private taxi on WhatsApp.",
      "h1": "The Skoura oasis, a palm grove of earthen kasbahs",
      "intro": "The Skoura oasis is one of the most beautiful palm groves in southern Morocco, spread along the road east of Ouarzazate. Hidden among its date palms and olive trees stand dozens of earthen kasbahs, the best known being Kasbah Amridil, so a stop here is a journey into the traditional architecture of the south.",
      "sections": [
        {
          "heading": "Skoura, Morocco: an oasis between mountains and desert",
          "paragraphs": [
            "Skoura lies on a plain at the foot of the High Atlas, where streams coming down from the mountains are led into the gardens by an old system of channels and underground galleries. Under the tall palms grow olive, fig and almond trees, and below them barley, alfalfa and vegetables, in the classic three layers of an oasis garden. The village itself is small and quiet, and the life of the palm grove, with donkeys on the paths and farmers in the fields, has kept a very authentic feel."
          ]
        },
        {
          "heading": "Kasbah Amridil, the jewel of Skoura",
          "paragraphs": [
            "Kasbah Amridil is one of the most famous kasbahs in Morocco and a symbol of the region. Built of rammed earth and mud brick, it has the high corner towers, the tapering walls and the carved geometric decoration typical of the great family houses of the south. It is still owned by the family whose ancestors built it, and part of it is open to visitors, with rooms showing traditional tools, an old olive press, the kitchen and daily life of the past. Climbing to the upper terraces gives lovely views over the towers and the palm grove."
          ]
        },
        {
          "heading": "Kasbah Amridil history and other kasbahs",
          "paragraphs": [
            "The kasbahs of Skoura were the homes and strongholds of important local families, who controlled the land and the water of the oasis. Their thick earthen walls kept the rooms cool in summer and warm in winter, and their towers watched over the gardens. Kasbah Amridil has been restored and maintained over generations, which is why it is in such good condition compared with many of its neighbours. Walking through the palm grove, you will discover other kasbahs, some restored as guesthouses, others slowly returning to the earth."
          ]
        },
        {
          "heading": "Things to do in the Skoura palm grove",
          "paragraphs": [
            "The best way to discover Skoura is on foot or by bike along the paths between the gardens, ideally with a local guide who knows the way through the maze of walls and channels. Early morning and the end of the day bring soft light and cooler air. Several kasbah guesthouses in the palm grove offer a peaceful night away from the road. Respect the gardens, which are private farmland, stay on the paths and ask before taking photos of people."
          ]
        },
        {
          "heading": "Combining Skoura with the region",
          "paragraphs": [
            "Skoura is the first oasis on the road east from Ouarzazate, so it combines naturally with the Taourirt kasbah, the ksar of Aït Benhaddou, the Valley of Roses at Kelaat M'Gouna and the Dades and Todra gorges further on. Getting there is easiest by private taxi from Marrakech, over the High Atlas, or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "What is Kasbah Amridil?",
          "a": "A famous earthen kasbah in the Skoura palm grove, with corner towers and carved decoration. Still owned by its family, it is partly open to visitors and shows traditional daily life."
        },
        {
          "q": "Is Skoura worth visiting?",
          "a": "Yes. Its palm grove full of earthen kasbahs is one of the most authentic oases in the south and an easy stop between Ouarzazate and the Dades valley."
        },
        {
          "q": "What are the things to do in Skoura?",
          "a": "Visit Kasbah Amridil, walk or cycle through the palm grove with a guide, discover the other kasbahs and spend a quiet night in a kasbah guesthouse."
        },
        {
          "q": "Kasbah Amridil price: how much is the entrance?",
          "a": "Entrance prices and visiting times change, so check them on site or with your guesthouse before going."
        }
      ]
    },
    "fr": {
      "name": "Palmeraie de Skoura",
      "title": "Palmeraie de Skoura et kasbah Amridil : guide de visite | AtlasTaxiTransfers",
      "description": "Palmeraie de Skoura près de Ouarzazate : une oasis semée de kasbahs en terre, la kasbah Amridil et son histoire, balades et visite. Taxi privé à réserver sur WhatsApp.",
      "h1": "La palmeraie de Skoura, l'oasis aux kasbahs de terre",
      "intro": "La palmeraie de Skoura est l'une des plus belles oasis du Sud marocain, étirée le long de la route à l'est de Ouarzazate. Cachées parmi ses palmiers et ses oliviers se dressent de nombreuses kasbahs en terre, dont la célèbre kasbah Amridil : une étape ici est une plongée dans l'architecture traditionnelle du Sud.",
      "sections": [
        {
          "heading": "Skoura, une oasis entre montagne et désert",
          "paragraphs": [
            "Skoura s'étend sur une plaine au pied du Haut Atlas, où l'eau descendue des montagnes est conduite jusqu'aux jardins par un ancien réseau de canaux et de galeries souterraines, les khettaras. Sous les hauts palmiers poussent oliviers, figuiers et amandiers, et plus bas l'orge, la luzerne et les légumes : les trois étages classiques du jardin d'oasis. Le village est petit et paisible, et la vie de la palmeraie, avec ses ânes sur les chemins et ses paysans aux champs, a gardé un caractère très authentique."
          ]
        },
        {
          "heading": "La kasbah Amridil, joyau de Skoura",
          "paragraphs": [
            "La kasbah Amridil est l'une des kasbahs les plus célèbres du Maroc et un symbole de la région. Bâtie en pisé et en briques de terre crue, elle présente les hautes tours d'angle, les murs en fruit et les décors géométriques sculptés typiques des grandes demeures familiales du Sud. Elle appartient toujours à la famille de ses bâtisseurs, et une partie se visite : pièces d'outils traditionnels, ancien pressoir à olives, cuisine et scènes de la vie d'autrefois. Les terrasses du haut offrent de jolies vues sur les tours et la palmeraie."
          ]
        },
        {
          "heading": "Kasbah Amridil : histoire et autres kasbahs",
          "paragraphs": [
            "Les kasbahs de Skoura étaient les demeures et les places fortes de grandes familles locales, qui contrôlaient la terre et l'eau de l'oasis. Leurs épais murs de terre gardaient la fraîcheur en été et la chaleur en hiver, et leurs tours surveillaient les jardins. La kasbah Amridil a été entretenue et restaurée au fil des générations, d'où son bel état comparé à bien de ses voisines. En parcourant la palmeraie, vous découvrirez d'autres kasbahs, certaines devenues maisons d'hôtes, d'autres en train de retourner à la terre."
          ]
        },
        {
          "heading": "Visiter la palmeraie de Skoura",
          "paragraphs": [
            "La meilleure façon de découvrir Skoura est à pied ou à vélo, sur les chemins entre les jardins, idéalement avec un guide local qui connaît le labyrinthe des murets et des canaux. Le petit matin et la fin de journée offrent une lumière douce et plus de fraîcheur. Plusieurs kasbahs-maisons d'hôtes de la palmeraie proposent une nuit au calme, loin de la route. Respectez les jardins, qui sont des terres privées, restez sur les chemins et demandez avant de photographier les habitants."
          ]
        },
        {
          "heading": "Skoura dans votre itinéraire",
          "paragraphs": [
            "Skoura est la première oasis sur la route de l'est depuis Ouarzazate : elle se combine naturellement avec la kasbah de Taourirt, le ksar d'Aït Benhaddou, la vallée des Roses à Kelaat M'Gouna puis les gorges du Dadès et du Todra. Le plus simple pour y aller reste le taxi privé depuis Marrakech, par le Haut Atlas, ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Qu'est-ce que la kasbah Amridil ?",
          "a": "Une célèbre kasbah en terre de la palmeraie de Skoura, avec ses tours d'angle et ses décors sculptés. Toujours propriété de sa famille, elle se visite en partie et montre la vie traditionnelle."
        },
        {
          "q": "Quel est le prix de la kasbah Amridil ?",
          "a": "Les tarifs et les horaires de visite changent : vérifiez-les sur place ou auprès de votre hébergement avant d'y aller."
        },
        {
          "q": "Que faire à Skoura ?",
          "a": "Visiter la kasbah Amridil, se promener à pied ou à vélo dans la palmeraie avec un guide, découvrir les autres kasbahs et passer une nuit au calme dans une kasbah-maison d'hôtes."
        },
        {
          "q": "La palmeraie de Skoura vaut-elle le détour ?",
          "a": "Oui, c'est l'une des oasis les plus authentiques du Sud, et une étape facile entre Ouarzazate et la vallée du Dadès."
        }
      ]
    }
  },
  "kelaat-mgouna": {
    "en": {
      "name": "Kelaat M'Gouna, Valley of Roses",
      "title": "Valley of Roses Morocco: Kelaat M'Gouna and Rose Water | AtlasTaxiTransfers",
      "description": "Valley of Roses in Morocco around Kelaat M'Gouna: Damask rose hedges, rose water, cooperatives, the rose festival and walks. Book a private taxi on WhatsApp.",
      "h1": "Kelaat M'Gouna and the Valley of Roses in Morocco",
      "intro": "The Valley of Roses in Morocco stretches around Kelaat M'Gouna, a small town between Skoura and the Dades valley. Here the Damask rose grows in long hedges between the fields, and its flowers are turned into rose water, oils and cosmetics sold all over the country.",
      "sections": [
        {
          "heading": "Kelaat M'Gouna, the town of the rose",
          "paragraphs": [
            "Kelaat M'Gouna sits where the M'Goun river comes down from the High Atlas to join the Dades. The town itself is a modest market centre, but its name is linked everywhere in Morocco with the rose. Along the main street, shops and cooperatives sell rose water, soaps, creams, perfumes and dried rosebuds, and even the decoration of the town echoes the flower. All around, earthen villages and kasbahs overlook the green gardens along the river."
          ]
        },
        {
          "heading": "What is the Moroccan rose?",
          "paragraphs": [
            "The roses of Kelaat M'Gouna are Damask roses, a very fragrant variety prized for perfume and rose water. Here they are not grown in large fields but as hedges that line the edges of the irrigated plots, protecting the crops and marking the boundaries between family gardens. In the flowering season, women and children pick the flowers early in the morning, when their scent is strongest, and the valley fills with a sweet perfume. The petals are then distilled to make rose water and the precious rose oil."
          ]
        },
        {
          "heading": "Rose water and the cooperatives",
          "paragraphs": [
            "A visit to a rose cooperative or a small distillery is the best way to understand the process, from fresh petals to the copper stills and the finished bottles. Many cooperatives are run by local women and sell directly. Rose water is used in Moroccan homes to scent tea and pastries, to freshen the skin and to welcome guests. Take time to compare quality, and ask how the products are made before you buy."
          ]
        },
        {
          "heading": "Rose valley Morocco: best time to visit and the festival",
          "paragraphs": [
            "The roses bloom in spring, the most colourful and fragrant time to come, when the harvest is in full swing. The town celebrates it with a well-known rose festival, with music, dances, a market of rose products and a parade; its date changes from year to year, so check before planning around it. Outside the flowering season, the valley is still lovely for walks among the gardens, the kasbahs and the red hills, and the shops sell rose products all year."
          ]
        },
        {
          "heading": "Walks and combining the Valley of Roses",
          "paragraphs": [
            "Paths lead from the town through the gardens and up into the M'Goun valley, with villages, earthen kasbahs and wide mountain views; a local guide helps you find the best routes. Kelaat M'Gouna lies on the road between the Skoura oasis and Boumalne Dades, so it fits easily between the Dades gorge, the Todra gorge and Ouarzazate. Getting there is easiest by private taxi from Marrakech, over the High Atlas, or from the airport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Where is the Valley of Roses in Morocco?",
          "a": "Around Kelaat M'Gouna, in the south of the country, on the road between Ouarzazate, Skoura and the Dades valley."
        },
        {
          "q": "What is the best time to visit the Valley of Roses?",
          "a": "Spring, when the Damask roses bloom and are harvested. The rest of the year the valley is still pleasant and rose products are on sale everywhere."
        },
        {
          "q": "Is there a rose festival in Kelaat M'Gouna?",
          "a": "Yes. The town holds a rose festival after the harvest, with music, dances and a market. Its date changes each year, so check it before you travel."
        },
        {
          "q": "What is Moroccan rose water made from?",
          "a": "From the petals of the Damask rose, picked by hand and distilled. It is used to scent tea, pastries and cosmetics."
        }
      ]
    },
    "fr": {
      "name": "Kelaat M'Gouna, vallée des roses",
      "title": "Vallée des roses au Maroc : Kelaat M'Gouna et eau de rose | AtlasTaxiTransfers",
      "description": "Vallée des roses au Maroc, autour de Kelaat M'Gouna : haies de roses de Damas, eau de rose, coopératives, festival et balades. Taxi privé à réserver sur WhatsApp.",
      "h1": "Kelaat M'Gouna et la vallée des roses au Maroc",
      "intro": "La vallée des roses s'étend autour de Kelaat M'Gouna, une petite ville entre Skoura et la vallée du Dadès. La rose de Damas y pousse en longues haies entre les champs, et ses fleurs deviennent eau de rose, huiles et cosmétiques vendus dans tout le Maroc.",
      "sections": [
        {
          "heading": "Kelaat M'Gouna, la ville de la rose",
          "paragraphs": [
            "Kelaat M'Gouna se trouve là où l'oued M'Goun, descendu du Haut Atlas, rejoint le Dadès. La ville est un modeste centre de marché, mais son nom est associé partout au Maroc à la rose. Le long de la rue principale, boutiques et coopératives vendent eau de rose, savons, crèmes, parfums et boutons de rose séchés, et jusqu'à la décoration de la ville rappelle la fleur. Tout autour, villages et kasbahs de terre dominent les jardins verts au bord de l'oued."
          ]
        },
        {
          "heading": "La rose de Damas, trésor de la vallée",
          "paragraphs": [
            "Les roses de Kelaat M'Gouna sont des roses de Damas, une variété très parfumée recherchée pour la parfumerie et l'eau de rose. Ici, on ne les cultive pas en grands champs mais en haies qui bordent les parcelles irriguées, protègent les cultures et marquent les limites des jardins familiaux. À la floraison, femmes et enfants cueillent les fleurs tôt le matin, quand leur parfum est le plus fort, et toute la vallée embaume. Les pétales sont ensuite distillés pour obtenir l'eau de rose et la précieuse essence."
          ]
        },
        {
          "heading": "Eau de rose et coopératives",
          "paragraphs": [
            "La visite d'une coopérative ou d'une petite distillerie est la meilleure façon de comprendre le travail, des pétales frais aux alambics de cuivre et aux flacons. Beaucoup de coopératives sont tenues par des femmes de la région et vendent en direct. Au Maroc, l'eau de rose parfume le thé et les pâtisseries, rafraîchit la peau et accueille les invités. Prenez le temps de comparer la qualité et demandez comment les produits sont fabriqués avant d'acheter."
          ]
        },
        {
          "heading": "Vallée des roses : la bonne saison et le festival",
          "paragraphs": [
            "Les roses fleurissent au printemps, la saison la plus colorée et la plus parfumée, en pleine récolte. La ville la célèbre par un festival des roses réputé, avec musique, danses, marché de produits à la rose et défilé ; sa date change d'une année à l'autre, vérifiez-la avant de caler votre voyage dessus. Hors floraison, la vallée reste très belle pour se promener entre jardins, kasbahs et collines rouges, et les boutiques vendent des produits à la rose toute l'année."
          ]
        },
        {
          "heading": "Balades et itinéraire dans la vallée des roses",
          "paragraphs": [
            "Des sentiers partent de la ville à travers les jardins et remontent la vallée du M'Goun, avec villages, kasbahs de terre et larges vues sur la montagne ; un guide local vous aide à trouver les meilleurs parcours. Kelaat M'Gouna se trouve sur la route entre l'oasis de Skoura et Boumalne Dadès : elle s'intègre facilement entre les gorges du Dadès, les gorges du Todra et Ouarzazate. Le plus simple pour y aller reste le taxi privé depuis Marrakech, par le Haut Atlas, ou depuis l'aéroport."
          ]
        }
      ],
      "faq": [
        {
          "q": "Où se trouve la vallée des roses au Maroc ?",
          "a": "Autour de Kelaat M'Gouna, dans le sud du pays, sur la route entre Ouarzazate, Skoura et la vallée du Dadès."
        },
        {
          "q": "Quelle est la meilleure saison pour la vallée des roses ?",
          "a": "Le printemps, quand les roses de Damas fleurissent et sont récoltées. Le reste de l'année, la vallée reste agréable et les produits à la rose sont en vente partout."
        },
        {
          "q": "Y a-t-il un festival des roses à Kelaat M'Gouna ?",
          "a": "Oui, la ville organise un festival des roses après la récolte, avec musique, danses et marché. Sa date change chaque année : vérifiez-la avant de partir."
        },
        {
          "q": "Peut-on visiter la vallée des roses en octobre ?",
          "a": "Oui, pour les balades, les kasbahs et les coopératives, mais les roses ne sont pas en fleur : pour la floraison, il faut venir au printemps."
        }
      ]
    }
  },
  "rissani": {
    "en": {
      "name": "Rissani",
      "title": "Rissani, Morocco: Market, Sijilmasa Ruins and Ksour | AtlasTaxiTransfers",
      "description": "Rissani in Morocco: the great Tafilalet souk, the ruins of Sijilmasa, Moulay Ali Cherif and the ksour, on the road to Merzouga. Book a private taxi on WhatsApp.",
      "h1": "Rissani, the old market town of the Tafilalet",
      "intro": "Rissani, Morocco, is the historic heart of the Tafilalet, a vast oasis of palm groves in the south-east of the country and the last town before the dunes of Merzouga. Most travellers drive straight through, but its traditional market, its ksour and the ruins of Sijilmasa make it one of the most rewarding stops on the way to the desert.",
      "sections": [
        {
          "heading": "Sijilmasa and the trans-Saharan trade",
          "paragraphs": [
            "Just outside Rissani lie the ruins of Sijilmasa, once one of the great caravan cities of North Africa. In the Middle Ages, routes across the Sahara ended here, and gold, salt, cloth and other goods passed between West Africa and the Mediterranean world. The city was rich, famous and fought over. Today only fragments of earthen walls and gates remain among the palms, but standing there helps you imagine the oasis at the height of its power, when its name was known from Timbuktu to Andalusia."
          ]
        },
        {
          "heading": "Rissani, cradle of the Alaouite dynasty",
          "paragraphs": [
            "The Tafilalet is also the land of origin of the Alaouite dynasty, which still reigns over Morocco. Near Rissani stands the mausoleum of Moulay Ali Cherif, honoured as the ancestor of the dynasty, a place of great respect where you should dress modestly and follow any rules on access. As you enter the town, a monumental gate welcomes travellers, a reminder of the importance of this small place in the history of the country."
          ]
        },
        {
          "heading": "Rissani market and souk",
          "paragraphs": [
            "The Rissani market is one of the liveliest traditional souks of the south and a real working market for the people of the oasis. Under arcades and in open squares, stalls sell spices, dates, vegetables, cloth, baskets, silver jewellery, leather and crafts. Livestock is traded nearby, and one corner is famous for its donkey parking, where animals wait while their owners shop. The big souk days are the busiest and most colourful, so ask locally or at your hotel which days the market is in full swing."
          ]
        },
        {
          "heading": "The ksour around Rissani",
          "paragraphs": [
            "A road loops through the palm groves around Rissani, past many ksour, the fortified earthen villages of the Tafilalet. Some are still home to families, with narrow covered lanes, wells and small mosques; others are partly ruined. Among the best known is the ksar of Oulad Abdelhalim, with its tall gate and decorated walls. A local guide can open doors and explain how life in these villages is organised around water, shade and community."
          ]
        },
        {
          "heading": "Tips for visiting Rissani",
          "paragraphs": [
            "Mornings are the liveliest time in the market and the coolest in summer, when afternoons get very hot. Spring, autumn and winter are the most pleasant seasons. Dress modestly, ask before photographing people and bargain with a smile. Rissani combines naturally with Erfoud and its fossils and with a night in the dunes of Merzouga. Getting there is easiest by private taxi from Fès or Marrakech as part of a desert itinerary."
          ]
        }
      ],
      "faq": [
        {
          "q": "Is Rissani worth visiting?",
          "a": "Yes, especially for its traditional market, the ruins of Sijilmasa, the mausoleum of Moulay Ali Cherif and the ksour. It is an easy and rewarding stop on the way to Merzouga."
        },
        {
          "q": "What are the Rissani market days?",
          "a": "The big souk is held on set days each week. Market days can change, so ask locally or at your hotel before planning your visit."
        },
        {
          "q": "What was Sijilmasa?",
          "a": "A great medieval city near today's Rissani, where caravan routes across the Sahara ended. Only ruined walls and gates remain."
        },
        {
          "q": "Who is buried in Rissani?",
          "a": "Moulay Ali Cherif, honoured as the ancestor of the Alaouite dynasty that still reigns in Morocco, rests in a mausoleum near the town."
        }
      ]
    },
    "fr": {
      "name": "Rissani",
      "title": "Rissani au Maroc : souk, ruines de Sijilmassa et ksour | AtlasTaxiTransfers",
      "description": "Rissani au Maroc : le grand souk du Tafilalet, les ruines de Sijilmassa, Moulay Ali Cherif et les ksour, sur la route de Merzouga. Réservez votre taxi privé sur WhatsApp.",
      "h1": "Rissani, vieille ville de marché du Tafilalet",
      "intro": "Rissani est le cœur historique du Tafilalet, une vaste oasis de palmeraies du sud-est du Maroc, et la dernière ville avant les dunes de Merzouga. La plupart des voyageurs la traversent sans s'arrêter, mais son souk traditionnel, ses ksour et les ruines de Sijilmassa en font l'une des étapes les plus riches sur la route du désert.",
      "sections": [
        {
          "heading": "Sijilmassa, cité caravanière du Sahara",
          "paragraphs": [
            "Aux portes de Rissani se trouvent les ruines de Sijilmassa, qui fut l'une des grandes cités caravanières d'Afrique du Nord. Au Moyen Âge, les routes transsahariennes y aboutissaient : or, sel, tissus et marchandises circulaient entre l'Afrique de l'Ouest et le monde méditerranéen. La ville était riche, célèbre et convoitée. Il n'en reste aujourd'hui que des pans de murs et de portes en terre au milieu des palmiers, mais le lieu aide à imaginer l'oasis au temps de sa splendeur, quand son nom était connu de Tombouctou à l'Andalousie."
          ]
        },
        {
          "heading": "Rissani, berceau de la dynastie alaouite",
          "paragraphs": [
            "Le Tafilalet est aussi la terre d'origine de la dynastie alaouite, qui règne toujours sur le Maroc. Près de Rissani se dresse le mausolée de Moulay Ali Cherif, honoré comme l'ancêtre de la dynastie : un lieu très respecté, où l'on vient vêtu sobrement en suivant les règles d'accès. À l'entrée de la ville, une porte monumentale accueille les voyageurs, rappel de l'importance de cette petite cité dans l'histoire du pays."
          ]
        },
        {
          "heading": "Le souk de Rissani",
          "paragraphs": [
            "Le souk de Rissani est l'un des marchés traditionnels les plus vivants du Sud, un vrai marché de l'oasis et non un spectacle pour touristes. Sous les arcades et sur les places, les étals proposent épices, dattes, légumes, tissus, vannerie, bijoux en argent, cuir et artisanat. Le bétail s'échange tout près, et un coin est célèbre pour son « parking à ânes », où les bêtes attendent pendant que leurs propriétaires font leurs courses. Les jours de grand souk hebdomadaire sont les plus animés : renseignez-vous sur place ou à votre hôtel pour savoir quand venir."
          ]
        },
        {
          "heading": "Les ksour autour de Rissani",
          "paragraphs": [
            "Une route fait le tour des palmeraies autour de Rissani et passe devant de nombreux ksour, les villages fortifiés en terre du Tafilalet. Certains sont encore habités, avec leurs ruelles couvertes, leurs puits et leurs petites mosquées ; d'autres sont en partie en ruine. L'un des plus connus est le ksar d'Oulad Abdelhalim, avec sa haute porte et ses murs décorés. Un guide local saura vous ouvrir des portes et vous expliquer comment la vie s'organise autour de l'eau, de l'ombre et de la communauté."
          ]
        },
        {
          "heading": "Conseils pour visiter Rissani",
          "paragraphs": [
            "Le matin est le moment le plus animé au souk et le plus frais en été, quand les après-midi deviennent brûlants. Le printemps, l'automne et l'hiver sont les saisons les plus agréables. Habillez-vous sobrement, demandez avant de photographier et négociez avec le sourire. Rissani se combine naturellement avec Erfoud et ses fossiles, puis une nuit dans les dunes de Merzouga. Le plus simple pour y aller reste le taxi privé depuis Fès ou Marrakech, dans le cadre d'un circuit dans le désert."
          ]
        }
      ],
      "faq": [
        {
          "q": "Rissani vaut-elle le détour ?",
          "a": "Oui, surtout pour son souk traditionnel, les ruines de Sijilmassa, le mausolée de Moulay Ali Cherif et les ksour. C'est une étape facile et passionnante sur la route de Merzouga."
        },
        {
          "q": "Quand a lieu le souk hebdomadaire de Rissani ?",
          "a": "Le grand souk se tient certains jours fixes de la semaine, qui peuvent changer : renseignez-vous sur place ou auprès de votre hôtel avant de prévoir votre visite."
        },
        {
          "q": "Qu'était Sijilmassa ?",
          "a": "Une grande cité médiévale près de l'actuelle Rissani, où aboutissaient les routes caravanières du Sahara. Il n'en reste que des ruines de murs et de portes."
        },
        {
          "q": "Qui est Moulay Ali Cherif ?",
          "a": "L'ancêtre honoré de la dynastie alaouite, qui règne toujours au Maroc. Son mausolée se trouve près de Rissani."
        }
      ]
    }
  },
  "erfoud": {
    "en": {
      "name": "Erfoud",
      "title": "Erfoud, Morocco: Fossils, Black Marble and Dates | AtlasTaxiTransfers",
      "description": "Erfoud in Morocco: fossil workshops, black marble with ammonites, Tafilalet dates and the date festival, near Rissani and Merzouga. Book a private taxi on WhatsApp.",
      "h1": "Erfoud, the fossil and date town of the Tafilalet",
      "intro": "Erfoud, Morocco, is a palm-grove town on the Ziz river and the northern gateway to the Tafilalet oasis. It is famous for two treasures: fossils hundreds of millions of years old, polished in its workshops, and the dates of its palm groves, among the best in the country.",
      "sections": [
        {
          "heading": "Erfoud, gateway to the Tafilalet",
          "paragraphs": [
            "Erfoud stands where the Ziz river, having crossed the mountains and the valley from Errachidia, spreads into the great palm groves of the Tafilalet. The town is laid out with wide, calm streets and is a practical base for the region, with Rissani just to the south and the dunes of Merzouga beyond. Around it, the palms, gardens and earthen ksour show how an oasis lives on the water of a single river. Its markets, cafés and kasbah-style hotels make it a comfortable stop, and late in the day the low sun turns the earthen walls of the nearby villages a warm orange."
          ]
        },
        {
          "heading": "Erfoud fossils and black marble",
          "paragraphs": [
            "The stone around Erfoud was once the floor of an ancient sea, and it is packed with marine fossils: coiled ammonites, long cone-shaped orthoceras and trilobites. Quarried nearby, this dark stone, often called black marble, is cut and polished in local workshops to reveal the fossils inside. It becomes tables, basins, plates, slabs and small souvenirs sold all over the world. Fossil collecting and dealing is a major local trade, and you will see shops and workshops all along the roads."
          ]
        },
        {
          "heading": "Visiting a fossil workshop and museum",
          "paragraphs": [
            "The best way to understand the fossils is to visit a workshop, where you can watch the stone being cut, ground and polished, and to look around one of the fossil exhibitions or museum-shops in town, which display remarkable pieces. Take your time before buying, compare quality and finishing, and be aware that some pieces, especially trilobites, are restored or even made up. Ask for explanations and keep any papers given with larger purchases."
          ]
        },
        {
          "heading": "Tafilalet dates and the Erfoud date festival",
          "paragraphs": [
            "The palm groves of the Tafilalet produce some of the most famous dates in Morocco, including the large, soft Medjool. The harvest takes place in autumn, when the palms are heavy with fruit and the markets are full of different varieties to taste. Erfoud celebrates it with a well-known date festival, with music, dances and markets; its date changes every year, so check before planning your trip around it. Whatever the season, buying dates here is a treat."
          ]
        },
        {
          "heading": "Erfoud to Merzouga and things to do nearby",
          "paragraphs": [
            "Erfoud combines easily with the market and ksour of Rissani and with a night in the dunes of Erg Chebbi at Merzouga, and many desert trips pass through on the way. Spring, autumn and winter are the most pleasant seasons; summer is very hot. Getting there is easiest by private taxi from Fès, through the Middle Atlas and the Ziz valley, or from Marrakech as part of a desert itinerary."
          ]
        }
      ],
      "faq": [
        {
          "q": "What are the fossils of Erfoud?",
          "a": "Ancient marine fossils such as ammonites, orthoceras and trilobites, preserved in the dark stone of the region and cut and polished in local workshops."
        },
        {
          "q": "What are the things to do in Erfoud?",
          "a": "Visit a fossil workshop and a fossil museum-shop, walk in the palm groves, taste Tafilalet dates and continue to Rissani and the dunes of Merzouga."
        },
        {
          "q": "When is the Erfoud date festival?",
          "a": "It is held after the autumn date harvest, but its exact date changes each year, so check before you travel."
        },
        {
          "q": "How to get from Erfoud to Merzouga?",
          "a": "The road runs south through Rissani to the dunes of Erg Chebbi. A private taxi lets you stop at the market and ksour on the way."
        }
      ]
    },
    "fr": {
      "name": "Erfoud",
      "title": "Erfoud au Maroc : fossiles, marbre noir et dattes | AtlasTaxiTransfers",
      "description": "Erfoud au Maroc : ateliers de fossiles, marbre noir aux ammonites, dattes du Tafilalet et festival des dattes, près de Rissani et Merzouga. Taxi privé sur WhatsApp.",
      "h1": "Erfoud, ville des fossiles et des dattes du Tafilalet",
      "intro": "Erfoud est une ville de palmeraie sur l'oued Ziz et la porte nord de l'oasis du Tafilalet. Elle est célèbre pour deux trésors : des fossiles vieux de centaines de millions d'années, polis dans ses ateliers, et les dattes de ses palmeraies, parmi les meilleures du Maroc.",
      "sections": [
        {
          "heading": "Erfoud, porte du Tafilalet",
          "paragraphs": [
            "Erfoud se trouve là où l'oued Ziz, après avoir traversé les montagnes et la vallée depuis Errachidia, s'étale dans les grandes palmeraies du Tafilalet. La ville, aux rues larges et calmes, est une base pratique pour la région, avec Rissani juste au sud et les dunes de Merzouga au-delà. Tout autour, palmiers, jardins et ksour de terre montrent comment une oasis vit de l'eau d'un seul oued. Ses marchés, ses cafés et ses hôtels de style kasbah en font une étape confortable, et en fin de journée le soleil bas teinte d'orange les murs de terre des villages voisins."
          ]
        },
        {
          "heading": "Les fossiles d'Erfoud et le marbre noir",
          "paragraphs": [
            "La roche des environs d'Erfoud était autrefois le fond d'une mer ancienne, et elle regorge de fossiles marins : ammonites enroulées, orthocères en forme de long cône et trilobites. Extraite tout près, cette pierre sombre, souvent appelée marbre noir, est découpée et polie dans les ateliers locaux pour faire apparaître les fossiles. Elle devient tables, vasques, assiettes, plaques et petits souvenirs vendus dans le monde entier. Le commerce des fossiles est une activité majeure de la région, et boutiques et ateliers bordent les routes."
          ]
        },
        {
          "heading": "Visiter un atelier et un musée de fossiles",
          "paragraphs": [
            "Pour bien comprendre, visitez un atelier où l'on voit la pierre découpée, poncée et polie, puis l'une des expositions ou boutiques-musées de la ville, qui présentent des pièces remarquables. Prenez votre temps avant d'acheter, comparez la qualité et la finition, et sachez que certaines pièces, surtout les trilobites, sont restaurées, voire reconstituées. Demandez des explications et conservez les documents remis avec les achats importants."
          ]
        },
        {
          "heading": "Les dattes du Tafilalet et le festival d'Erfoud",
          "paragraphs": [
            "Les palmeraies du Tafilalet produisent certaines des dattes les plus réputées du Maroc, dont la grosse et moelleuse medjool, appelée majhoul ici. La récolte a lieu à l'automne, quand les palmiers ploient sous les régimes et que les marchés débordent de variétés à goûter. Erfoud la célèbre avec un festival des dattes réputé, entre musique, danses et marchés ; sa date change chaque année, vérifiez-la avant de bâtir votre voyage autour. En toute saison, acheter des dattes ici est un plaisir."
          ]
        },
        {
          "heading": "D'Erfoud à Merzouga : que faire autour ?",
          "paragraphs": [
            "Erfoud se combine facilement avec le souk et les ksour de Rissani et une nuit dans les dunes de l'erg Chebbi à Merzouga ; beaucoup de circuits dans le désert y passent. Le printemps, l'automne et l'hiver sont les saisons les plus agréables ; l'été est très chaud. Le plus simple pour y aller reste le taxi privé depuis Fès, par le Moyen Atlas et la vallée du Ziz, ou depuis Marrakech dans le cadre d'un circuit dans le désert."
          ]
        }
      ],
      "faq": [
        {
          "q": "Quels fossiles trouve-t-on à Erfoud ?",
          "a": "Des fossiles marins anciens comme les ammonites, les orthocères et les trilobites, conservés dans la pierre sombre de la région et polis dans les ateliers locaux."
        },
        {
          "q": "Que visiter à Erfoud ?",
          "a": "Un atelier de fossiles, une boutique-musée, la palmeraie et les marchés de dattes, avant de continuer vers Rissani et les dunes de Merzouga."
        },
        {
          "q": "Quand a lieu le festival des dattes d'Erfoud ?",
          "a": "Après la récolte d'automne, mais sa date exacte change chaque année : vérifiez-la avant de partir."
        },
        {
          "q": "Comment aller d'Erfoud à Merzouga ?",
          "a": "La route descend vers le sud par Rissani jusqu'aux dunes de l'erg Chebbi. En taxi privé, vous pouvez vous arrêter au souk et aux ksour en chemin."
        }
      ]
    }
  },
};
