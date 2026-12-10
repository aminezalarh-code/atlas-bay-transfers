/**
 * Destination photos: free-licence files from Wikimedia Commons (some first published on Flickr), downloaded
 * 2026-12-09 with the owner's OK, resized by scratch script to public/media/destinations/{id}.jpg (1600x900)
 * and {id}-card.jpg (640x420). The licences require the credit line shown under each photo.
 * Never replace with photos from visitmorocco.com, regional tourism sites or social media (all rights reserved).
 */
export interface PhotoCredit { author: string; license: string; licenseUrl: string; source: string }

export const DESTINATION_PHOTOS: Record<string, PhotoCredit> = {
  "marrakech": { author: "Jorge Láscar", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Jemaa_el-Fnaa_(7346166250).jpg" },
  "fes": { author: "just_a_cheeseburger", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Chouara_Tannery,_Fes_(8947682350).jpg" },
  "rabat": { author: "P. Hughes", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:Morocco_-_Kasbah_of_the_Udayas.jpg" },
  "meknes": { author: "Steven Lek", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Bab_Mansour_Meknes_2018_1.jpg" },
  "casablanca": { author: "SpreeTom", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Sunrise_in_Casablanca_with_Hassan_II_Mosque.jpg" },
  "tangier": { author: "Diego Delso", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Faro_del_cabo_Espartel,_Marruecos,_2015-12-11,_DD_02.JPG" },
  "tetouan": { author: "Ideophagous", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Tetouan,_near_the_Medina_and_Qasba.jpg" },
  "essaouira": { author: "Adam Harangozó", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Port_of_Essaouira_02.jpg" },
  "el-jadida": { author: "Guilandre", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:La_Citerne_portugaise.jpg" },
  "agadir": { author: "AJSPARK4444", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Agadir_bay.jpg" },
  "al-hoceima": { author: "MustaphaKamel", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Alhoceima_Beach_Kimado_9.jpg" },
  "safi": { author: "ErnestK91", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Pottery_Marketplace_in_Safi.jpg" },
  "dakhla": { author: "Lärchenholz", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Kitesurfing_in_Dakhla,_Western_Sahara.JPG" },
  "oujda-saidia": { author: "Meryem BOURAS", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Saidia_marina_beach.jpg" },
  "chefchaouen": { author: "Badr Rachadi", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Chefchaouen-the-blue-city-of-morocco-with-the-mountain-view-in-the-backrgound.jpg" },
  "merzouga": { author: "Bjørn Christian Tørrissen", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Merzouga_Dunes_2011.jpg" },
  "taroudant": { author: "Bjørn Christian Tørrissen", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Taroudant_City_Walls_2011.jpg" },
  "ouzoud-azilal": { author: "Jakub Hałun", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:Ouzoud_Falls,_Morocco,_20250126_1357_7470.jpg" },
  "ifrane": { author: "Hiroki Ogawa", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0", source: "https://commons.wikimedia.org/wiki/File:Atlas_Cedar_Forest_Ifrane_Morocco_-_panoramio.jpg" },
  "ouarzazate": { author: "Petar Milošević", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Ksar_A%C3%AFt_Benhaddou,_Marocco_(%D8%A3%D9%8A%D8%AA_%D8%A8%D9%86_%D8%AD%D8%AF%D9%88%D8%8C_%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8,_%E2%B4%B0%E2%B5%A2%E2%B5%9C_%E2%B5%83%E2%B4%B0%E2%B4%B7%E2%B4%B7%E2%B5%93).jpg" },
  "imsouane": { author: "Mounir Neddi", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Imsouane_beach_Morocco_12.jpg" },
  "taghazout": { author: "AJSPARK4444", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Taghazout_2.jpg" },
  "asilah": { author: "Hindbouqartacha", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Asilah_View.jpg" },
  "tafraout": { author: "Julian Nyča", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Tafraoute_Ansicht.JPG" },
  "sidi-ifni-mirleft": { author: "Roy Egloff", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:MA.GN.Sidi_Ifni_Legzira_Beach_2018-08-13_739_16x9%2BR_8192x4608.jpg" },

};
