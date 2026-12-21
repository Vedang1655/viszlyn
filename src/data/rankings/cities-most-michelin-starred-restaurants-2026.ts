import { RankingArticle } from "./types";

const SRC = "MICHELIN Guide, latest city editions (Viszlyn count where Michelin publishes no city total)";
const IMG = "/rankings/cities-most-michelin-starred-restaurants-2026";
const TOKYO_URL = "https://www.michelin.com/en/publications/products-and-services/the-michelin-guide-tokyo-2026";
const PARIS_URL = "https://guide.michelin.com/us/en/article/travel/michelin-starred-restaurants-paris";
const KYOTO_OSAKA_URL = "https://guide.michelin.com/qa/en/article/michelin-guide-ceremony/michelin-guide-kyoto-osaka-2026-stars-reveal";
const LONDON_URL = "https://guide.michelin.com/ca/en/article/michelin-guide-ceremony/every-michelin-star-restaurant-in-london-full-list";
const HK_URL = "https://www.michelin.com/en/publications/products-and-services/the-michelin-guide-hong-kong-macau-18th-edition";
const NY_URL = "https://guide.michelin.com/us/en/article/michelin-guide-ceremony/michelin-starred-restaurant-in-northeast-cities-2026";
const SHANGHAI_URL = "https://www.michelin.com/en/publications/products-and-services/michelin-guide-shanghai-jiangsu-zhejiang";
const TAIPEI_URL = "https://guide.michelin.com/ca/en/taipei-region/restaurants/all-starred";
const BANGKOK_URL = "https://guide.michelin.com/ca/en/bangkok-region/restaurants/all-starred";

export const citiesMostMichelinStarredRestaurants2026: RankingArticle = {
  slug: "cities-most-michelin-starred-restaurants-2026",

  metaTitle: "Cities With the Most Michelin-Starred Restaurants (2026): Tokyo 160, Paris 127 | Viszlyn",
  metaDescription:
    "Tokyo has 160 Michelin-starred restaurants, more than any other city. Paris (127), Kyoto (98), London (88) and Osaka (81) follow. The top 10 cities ranked from the latest MICHELIN Guide editions.",
  ogTitle: "The Cities With the Most Michelin-Starred Restaurants",
  ogDescription:
    "Tokyo 160. Paris 127. Kyoto 98. London 88. Three of the top five are in Japan. The world's top 10 cities for Michelin stars, 2026.",
  twitterTitle: "Ranked: Cities With the Most Michelin-Starred Restaurants (2026)",
  twitterDescription:
    "Tokyo 160, Paris 127, Kyoto 98, London 88, Osaka 81, Hong Kong 77, New York 73, Shanghai 51, Taipei 47, Bangkok 46.",

  eyebrow: "World",
  title: "The 10 Cities With the Most Michelin-Starred Restaurants (2026)",
  dek: "Tokyo still leads the world, and three of the top five cities are in Japan. Here is where the stars cluster, from the latest MICHELIN Guide for each city.",
  publishedDate: "December 20, 2026",
  lastUpdated: "December 20, 2026",
  dataPeriod: "Latest MICHELIN Guide edition for each city, September 2025 to December 2026; Taipei and Bangkok counted December 20, 2026",
  heroImage: {
    src: "/heroes/cities-most-michelin-starred-restaurants-2026.webp",
    ogSrc: "/heroes/cities-most-michelin-starred-restaurants-2026-og.png",
    alt: "Ten dinner plates sized by each city's number of Michelin-starred restaurants: Tokyo 160, Paris 127, Kyoto 98, London 88, Osaka 81, Hong Kong 77, New York 73, Shanghai 51, Taipei 47 and Bangkok 46.",
  },

  quickAnswer:
    "Tokyo has the most Michelin-starred restaurants of any city: 160 in the MICHELIN Guide Tokyo 2026 (12 with three stars, 26 with two and 122 with one). Paris is second with 127 and Kyoto third with 98, followed by London (88), Osaka (81), Hong Kong (77), New York (73), Shanghai (51), Taipei (47) and Bangkok (46). The count is restaurants holding at least one MICHELIN Star, not the total number of stars.",
  introParagraph:
    "The MICHELIN Guide awards one, two or three stars to restaurants its anonymous inspectors rate for the quality of the cooking. Each city's selection is revealed once a year, on different dates, so this ranking uses the latest edition for each city: Tokyo's from September 2025, New York's from December 2026, and others in between. It counts restaurants with at least one star; Bib Gourmand restaurants, Green Star-only restaurants and other recommended restaurants are not counted. A restaurant with three stars counts once, the same as a restaurant with one. Where Michelin announces a figure for the city, that figure is used. For Paris, Michelin's list mixes the city with its suburbs, so Viszlyn counted the restaurants with a Paris address. For Taipei and Bangkok, Michelin publishes only national totals for Taiwan and Thailand, so the figures are the number of starred restaurants in Michelin's own city listing on December 20, 2026.",
  calloutBox: {
    label: "Japan's three cities",
    body: "Three of the top five cities are in Japan. Tokyo, Kyoto and Osaka together have 339 Michelin-starred restaurants (Viszlyn calculation), more than Paris and London combined (215). Kyoto, a much smaller city than London, has 98 starred restaurants to London's 88.",
  },
  extraCallouts: [
    {
      label: "Canada and India",
      body: "Toronto has 13 Michelin-starred restaurants inside the city in the 2026 MICHELIN Guide Toronto & Region, all with one star; the region's only two-star restaurant, Restaurant Pearl Morissette, is in Niagara. Vancouver has 11, including AnnaLena, the city's first two-star restaurant. No restaurant in Canada holds three stars. The MICHELIN Guide does not yet rate restaurants in India, though it does award MICHELIN Keys to Indian hotels, and Indian restaurants abroad, such as Gymkhana in London, hold stars.",
    },
  ],

  chartTitle: "Restaurants with at least one MICHELIN Star, by city (2026)",
  chartSource: SRC,
  chartTapNote: "Restaurants with one, two or three stars, counted once each. Tap a city for its star breakdown.",
  entryValueLabel: "Michelin-starred restaurants:",
  chartItems: [
    { rank: 1, name: "Tokyo", value: "160", raw: 160, countries: [{ name: "Japan", flagCode: "jp" }] },
    { rank: 2, name: "Paris", value: "127", raw: 127, countries: [{ name: "France", flagCode: "fr" }] },
    { rank: 3, name: "Kyoto", value: "98", raw: 98, countries: [{ name: "Japan", flagCode: "jp" }] },
    { rank: 4, name: "London", value: "88", raw: 88, countries: [{ name: "United Kingdom", flagCode: "gb" }] },
    { rank: 5, name: "Osaka", value: "81", raw: 81, countries: [{ name: "Japan", flagCode: "jp" }] },
    { rank: 6, name: "Hong Kong", value: "77", raw: 77, countries: [{ name: "Hong Kong", flagCode: "hk" }] },
    { rank: 7, name: "New York", value: "73", raw: 73, countries: [{ name: "United States", flagCode: "us" }] },
    { rank: 8, name: "Shanghai", value: "51", raw: 51, countries: [{ name: "China", flagCode: "cn" }] },
    { rank: 9, name: "Taipei", value: "47", raw: 47, countries: [{ name: "Taiwan", flagCode: "tw" }] },
    { rank: 10, name: "Bangkok", value: "46", raw: 46, countries: [{ name: "Thailand", flagCode: "th" }] },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "Bangkok",
      earnings: "46",
      category: "Thailand",
      countries: [{ name: "Thailand", flagCode: "th" }],
      origin: "MICHELIN Guide Thailand 2027 (November 10, 2026)",
      blurb: "Bangkok has 46 starred restaurants in Michelin's Bangkok listing, including both of Thailand's three-star restaurants, Sorn and Sühring. The MICHELIN Guide Thailand 2027 counts 53 starred restaurants across the country.",
      standoutFact: "Michelin lists a few more starred restaurants in provinces next to Bangkok, such as Nonthaburi; they are not counted here.",
      sourceTag: "MICHELIN Guide, Bangkok listing (counted December 20, 2026)",
      image: { src: `${IMG}/bangkok.webp`, width: 1200, height: 754, alt: "Wat Arun, the Temple of Dawn, on the Chao Phraya River in Bangkok at dusk", author: "Fernando Garcia", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Wat_Arun_Temple_Of_Dawn_(121412175).jpeg" },
    },
    {
      rank: 9,
      name: "Taipei",
      earnings: "47",
      category: "Taiwan",
      countries: [{ name: "Taiwan", flagCode: "tw" }],
      origin: "2 three-star, 9 two-star, 36 one-star · MICHELIN Guide Taiwan 2026 (July 21, 2026)",
      blurb: "Taipei has 47 of the 61 starred restaurants in the MICHELIN Guide Taiwan 2026, including all nine of Taiwan's two-star restaurants and two of its three three-star restaurants, Le Palais and Taïrroir.",
      standoutFact: "Taiwan's third three-star restaurant, JL Studio, is in Taichung.",
      sourceTag: "MICHELIN Guide, Taipei listing (counted December 20, 2026)",
      image: { src: `${IMG}/taipei.webp`, width: 1200, height: 800, alt: "Taipei skyline at dusk with the Taipei 101 tower", author: "HC Lin", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Night_skyline_of_Taipei_20190421.jpg" },
    },
    {
      rank: 8,
      name: "Shanghai",
      earnings: "51",
      category: "China",
      countries: [{ name: "China", flagCode: "cn" }],
      origin: "1 three-star, 12 two-star, 38 one-star · MICHELIN Guide Shanghai, Jiangsu & Zhejiang 2026 (April 9, 2026)",
      blurb: "Shanghai has 51 starred restaurants. Taian Table is the city's only three-star restaurant, and three restaurants were promoted to two stars in 2026.",
      standoutFact: "The 2026 edition was the first to combine Shanghai with the provinces of Jiangsu and Zhejiang, 77 starred restaurants in all.",
      sourceTag: "MICHELIN Guide Shanghai, Jiangsu & Zhejiang 2026",
      image: { src: `${IMG}/shanghai.webp`, width: 1200, height: 391, alt: "The Pudong skyline across the Huangpu River from the Bund in Shanghai at night", author: "David Zhang from Canada", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:A_night_at_the_Bund_in_Shanghai.jpg" },
    },
    {
      rank: 7,
      name: "New York",
      earnings: "73",
      category: "United States",
      countries: [{ name: "United States", flagCode: "us" }],
      origin: "6 three-star, 15 two-star, 52 one-star · MICHELIN Guide Northeast Cities 2026 (December 14, 2026)",
      blurb: "Michelin's New York list has 73 starred restaurants. It includes two restaurants in Westchester County: Blue Hill at Stone Barns in Tarrytown, promoted to three stars in December 2026, and La Bastide in North Salem. The five boroughs alone have 71.",
      standoutFact: "Six of the Northeast guide's seven three-star restaurants are in Michelin's New York list; the seventh, Smyth, is in Chicago.",
      sourceTag: "MICHELIN Guide Northeast Cities 2026",
      image: { src: `${IMG}/new-york.webp`, width: 1200, height: 400, alt: "Brooklyn Bridge and the Lower Manhattan skyline seen from Brooklyn", author: "Christian David", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Brooklyn_Bridge_and_the_Lower_Manhattan_skyline_from_Pebble_Beach,_New_York.jpg" },
    },
    {
      rank: 6,
      name: "Hong Kong",
      earnings: "77",
      category: "Hong Kong",
      countries: [{ name: "Hong Kong", flagCode: "hk" }],
      origin: "7 three-star, 13 two-star, 57 one-star · MICHELIN Guide Hong Kong & Macau 2026 (March 19, 2026)",
      blurb: "Hong Kong has 77 starred restaurants, including seven with three stars. Two Hong Kong restaurants were promoted to two stars in 2026.",
      standoutFact: "Neighbouring Macau, in the same guide, has 21 more starred restaurants.",
      sourceTag: "MICHELIN Guide Hong Kong & Macau 2026",
      image: { src: `${IMG}/hong-kong.webp`, width: 1200, height: 800, alt: "A red-sailed junk boat in Victoria Harbour with the Hong Kong skyline behind", author: "Arne Müseler", license: "CC BY-SA 3.0 de", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", sourceUrl: "https://commons.wikimedia.org/wiki/File:Duck_ling_ship_hong_kong.jpg" },
    },
    {
      rank: 5,
      name: "Osaka",
      earnings: "81",
      category: "Japan",
      countries: [{ name: "Japan", flagCode: "jp" }],
      origin: "3 three-star, 12 two-star, 66 one-star · MICHELIN Guide Kyoto Osaka 2026 (April 23, 2026)",
      blurb: "Osaka, Japan's third-largest city, has 81 starred restaurants in Michelin's Osaka count, including three with three stars. Its figure includes a few restaurants in neighbouring towns that Michelin groups with the city.",
      standoutFact: "Osaka has three three-star restaurants, half as many as Kyoto.",
      sourceTag: "MICHELIN Guide Kyoto Osaka 2026",
      image: { src: `${IMG}/osaka.webp`, width: 1200, height: 800, alt: "Osaka city skyline seen from Osaka Castle", author: "Balon Greyjoy", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", sourceUrl: "https://commons.wikimedia.org/wiki/File:20190121_Skyline_from_Osaka_Castle-1.jpg" },
    },
    {
      rank: 4,
      name: "London",
      earnings: "88",
      category: "United Kingdom",
      countries: [{ name: "United Kingdom", flagCode: "gb" }],
      origin: "MICHELIN Guide Great Britain & Ireland 2026 (February 9, 2026)",
      blurb: "London has 88 Michelin-starred restaurants after the 2026 ceremony, the most of any city outside Asia except Paris. That is more than a third of the 230 starred restaurants in the whole of Great Britain and Ireland.",
      standoutFact: "Both restaurants newly promoted to two stars in Britain and Ireland in 2026, Bonheur by Matt Abé and Row on 5, are in London.",
      sourceTag: "MICHELIN Guide Great Britain & Ireland 2026",
      image: { src: `${IMG}/london.webp`, width: 1200, height: 629, alt: "The City of London skyline seen from across the River Thames", author: "Diliff", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:City_of_London_skyline_from_London_City_Hall_-_Oct_2008.jpg" },
    },
    {
      rank: 3,
      name: "Kyoto",
      earnings: "98",
      category: "Japan",
      countries: [{ name: "Japan", flagCode: "jp" }],
      origin: "6 three-star, 19 two-star, 73 one-star · MICHELIN Guide Kyoto Osaka 2026 (April 23, 2026)",
      blurb: "Kyoto, Japan's old imperial capital, has 98 starred restaurants, including six with three stars. In 2026 Miyamaso became Kyoto's first new three-star restaurant in six years.",
      standoutFact: "Kyoto has more starred restaurants than London, a city several times its size.",
      sourceTag: "MICHELIN Guide Kyoto Osaka 2026",
      image: { src: `${IMG}/kyoto.webp`, width: 1200, height: 800, alt: "Yasaka-dori street in Kyoto in early morning, with lanterns and the Yasaka Pagoda", author: "Basile Morin", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Yasaka-dori_early_morning_with_street_lanterns_and_the_Tower_of_Yasaka_(Hokan-ji_Temple),_Kyoto,_Japan.jpg" },
    },
    {
      rank: 2,
      name: "Paris",
      earnings: "127",
      category: "France",
      countries: [{ name: "France", flagCode: "fr" }],
      origin: "9 three-star, 20 two-star, 98 one-star · MICHELIN Guide France 2026 (March 16, 2026)",
      blurb: "Paris has 127 starred restaurants with a Paris address, the most of any city outside Japan. Nine hold three stars, including Plénitude, Arpège and Le Cinq. Michelin lists more starred restaurants in the surrounding Île-de-France region; they are not counted here.",
      standoutFact: "Four restaurants in Paris and its outskirts were promoted to two stars in 2026: Hakuba, Virtus, Alliance and Le Corot.",
      sourceTag: "MICHELIN Guide France 2026 (Viszlyn count of Paris addresses)",
      image: { src: `${IMG}/paris.webp`, width: 1200, height: 803, alt: "The Champ-de-Mars gardens in Paris seen from the Eiffel Tower", author: "Flightlog", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Champ-de-Mars_from_the_Eiffel_Tower_1,_Paris_23_August_2013.jpg" },
    },
    {
      rank: 1,
      name: "Tokyo",
      earnings: "160",
      category: "Japan",
      countries: [{ name: "Japan", flagCode: "jp" }],
      origin: "12 three-star, 26 two-star, 122 one-star · MICHELIN Guide Tokyo 2026 (September 25, 2025)",
      blurb: "Tokyo has 160 Michelin-starred restaurants, more than any other city in the world, including 12 with three stars. The 2026 guide recommends 526 restaurants in all.",
      standoutFact: "Myojaku was promoted to three stars in the 2026 edition, and 14 restaurants were newly added at one star.",
      sourceTag: "MICHELIN Guide Tokyo 2026",
      image: { src: `${IMG}/tokyo.webp`, width: 1200, height: 675, alt: "Tokyo skyline over Minato City with Tokyo Tower in the distance", author: "David Kernan", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Minato_City,_Tokyo,_Japan.jpg" },
    },
  ],

  keyTakeaway: {
    stat: "160",
    label: "Michelin-starred restaurants in Tokyo, the most of any city (MICHELIN Guide Tokyo 2026)",
    comparisonStat: "339",
    comparisonLabel: "Starred restaurants in Tokyo, Kyoto and Osaka together (Viszlyn calculation)",
    note: "Counts are restaurants with at least one star, not the number of stars. Each city's figure comes from its latest MICHELIN Guide edition, so dates differ by city.",
  },

  sourceNote: {
    dataPeriod: "Latest MICHELIN Guide edition for each city (September 25, 2025 to December 14, 2026); Taipei and Bangkok listings counted December 20, 2026",
    lastUpdated: "December 20, 2026",
    sources:
      "MICHELIN Guide and Michelin press releases for Tokyo 2026, France 2026, Kyoto Osaka 2026, Great Britain & Ireland 2026, Hong Kong & Macau 2026, Northeast Cities 2026, Shanghai, Jiangsu & Zhejiang 2026, Taiwan 2026 and Thailand 2027; MICHELIN Guide city listings for Taipei and Bangkok.",
    methodology:
      "A city's figure is the number of restaurants holding one, two or three MICHELIN Stars; each restaurant counts once. Bib Gourmand, Green Star-only and other recommended restaurants are excluded. Tokyo, Kyoto, Osaka, London, Hong Kong and Shanghai use the city totals Michelin announced with its latest edition. Osaka's figure follows Michelin's grouping, which includes a few restaurants just outside the city. New York uses Michelin's New York list in the Northeast Cities 2026 guide, which includes two restaurants in Westchester County. Paris is a Viszlyn count of the restaurants with a Paris address in Michelin's 2026 list of starred restaurants in Paris and Île-de-France. Michelin does not publish city totals for Taipei or Bangkok, so their figures are the number of starred restaurants shown in Michelin's own city listings on December 20, 2026. Restaurants can close or lose stars between editions, and editions are published on different dates, so figures are a snapshot. The Japan total of 339 is a Viszlyn calculation.",
    sourceLinks: [
      { label: "Michelin: The MICHELIN Guide Tokyo 2026", href: TOKYO_URL },
      { label: "MICHELIN Guide: All the MICHELIN-Star restaurants in Paris, 2026", href: PARIS_URL },
      { label: "MICHELIN Guide: Kyoto Osaka 2026 selection", href: KYOTO_OSAKA_URL },
      { label: "MICHELIN Guide: Every MICHELIN-Star restaurant in London", href: LONDON_URL },
      { label: "Michelin: The MICHELIN Guide Hong Kong & Macau 2026", href: HK_URL },
      { label: "MICHELIN Guide: MICHELIN-Starred restaurants in the Northeast, 2026", href: NY_URL },
      { label: "Michelin: MICHELIN Guide Shanghai, Jiangsu & Zhejiang 2026", href: SHANGHAI_URL },
      { label: "MICHELIN Guide: Taipei, all starred restaurants", href: TAIPEI_URL },
      { label: "MICHELIN Guide: Bangkok, all starred restaurants", href: BANGKOK_URL },
    ],
  },

  faqItems: [
    {
      question: "Which city has the most Michelin stars?",
      answer:
        "Tokyo. It has 160 restaurants with at least one MICHELIN Star in the 2026 guide: 12 with three stars, 26 with two and 122 with one. Tokyo has led the world on this measure for years.",
    },
    {
      question: "How many Michelin-starred restaurants does Paris have?",
      answer:
        "127 restaurants with a Paris address hold at least one star in the MICHELIN Guide France 2026: 9 with three stars, 20 with two and 98 with one. More starred restaurants are in the surrounding Île-de-France region.",
    },
    {
      question: "Does Toronto have Michelin-starred restaurants?",
      answer:
        "Yes. Toronto has 13 one-star restaurants inside the city in the MICHELIN Guide Toronto & Region 2026. The region's only two-star restaurant, Restaurant Pearl Morissette, is in Niagara. Vancouver has 11 starred restaurants, including two-star AnnaLena. No Canadian restaurant has three stars.",
    },
    {
      question: "Are there Michelin-starred restaurants in India?",
      answer:
        "No. The MICHELIN Guide does not rate restaurants in India yet, so no restaurant in India holds a MICHELIN Star. Michelin does award MICHELIN Keys to Indian hotels, and Indian restaurants abroad, such as Gymkhana in London, hold stars.",
    },
    {
      question: "How many Michelin-starred restaurants does Japan have in the top 10 cities?",
      answer:
        "Three Japanese cities are in the top five: Tokyo (160), Kyoto (98) and Osaka (81), 339 starred restaurants in all (Viszlyn calculation). Japan is also the only country with three cities in the top 10.",
    },
    {
      question: "Is this the number of stars or the number of restaurants?",
      answer:
        "The number of restaurants. A three-star restaurant counts once, the same as a one-star restaurant. Counting stars instead would give extra weight to cities with many two- and three-star restaurants.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Countries With the Best Work-Life Balance (OECD Better Life Index)", href: "/rankings/best-work-life-balance-countries-oecd" },
    { title: "The 10 Most Globally Connected Cities in the World (2026)", href: "/rankings/most-influential-cities-world-2026" },
    { title: "The 15 Countries Where People Live the Longest", href: "/rankings/longest-life-expectancy-countries-2026" },
  ],
};
