import { RankingArticle } from "./types";

// The 10 countries that produced the most silver from mines in 2025 (estimated), in metric tons.
// Source: USGS Mineral Commodity Summaries 2026, silver chapter (world table: "World Mine Production and Reserves").
// MCS 2026 is at ver. 1.3 (May 2026); none of the revisions changed the silver chapter.
// All 2025 values are USGS estimates (column "2025e"); USGS rounds country figures and the world total.
// Argentina and India tie at No. 10 (800 t each), so the top 10 has 11 countries.
// Shares, changes and the top-10 total are Viszlyn calculations using the printed world total (26,000 t).

const IMG = "/rankings/silver-production-by-country-2026";
const SRC = "USGS Mineral Commodity Summaries 2026 (silver), 2025 estimates";
const BYSA4 = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const SENTINEL = {
  author: "Satellite image: contains modified Copernicus Sentinel data 2025, processed by Viszlyn",
  license: "Copernicus Sentinel data legal notice (free and open)",
  licenseUrl: "https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice",
  sourceUrl: "https://planetarycomputer.microsoft.com/dataset/sentinel-2-l2a",
};
const c = (name: string, flagCode: string) => [{ name, flagCode }];

export const silverProductionByCountry2026: RankingArticle = {
  slug: "silver-production-by-country-2026",

  metaTitle: "The 10 Countries That Produce the Most Silver (2026) | Viszlyn",
  metaDescription:
    "Mexico mined an estimated 6,300 tonnes of silver in 2025, almost a quarter of the world total and more than Peru (3,600) and China (3,400). India ties at No. 10. The top silver producers, from USGS data.",
  ogTitle: "The 10 Countries That Produce the Most Silver",
  ogDescription:
    "Mexico leads with an estimated 6,300 tonnes of silver mined in 2025, then Peru (3,600) and China (3,400). India and Argentina tie at No. 10.",
  twitterTitle: "The 10 Countries That Produce the Most Silver",
  twitterDescription:
    "Which countries mine the most silver? Mexico is far ahead of Peru and China. See the full top 10, from USGS data.",

  eyebrow: "World",
  title: "The 10 Countries That Produce the Most Silver",
  dek: "Mexico mines almost a quarter of the world's silver, nearly as much as Peru and China combined. India ties Argentina at No. 10, and Canada is No. 13.",
  publishedDate: "December 12, 2026",
  lastUpdated: "December 12, 2026",
  dataPeriod: "2025 silver mine production (estimated), USGS Mineral Commodity Summaries 2026",
  heroImage: {
    src: "/heroes/silver-production-by-country-2026-full.webp",
    ogSrc: "/heroes/silver-production-by-country-2026-og.png",
    alt: "Stacks of silver coins sized by tonnes of silver mined in 2025 (estimated): Mexico 6,300, Peru 3,600, China 3,400, Bolivia 1,500, Chile 1,400, Poland 1,300, Russia 1,200, United States 1,100, Australia 1,000, and Argentina and India 800 each.",
  },

  quickAnswer:
    "Mexico produces the most silver in the world. Its mines produced an estimated 6,300 tonnes in 2025, according to the U.S. Geological Survey (USGS), almost a quarter of the world's 26,000 tonnes. Peru (3,600 tonnes) and China (3,400) are next, followed by Bolivia, Chile, Poland, Russia, the United States and Australia. Argentina and India tie at No. 10 with 800 tonnes each.",
  introParagraph:
    "World silver mine production rose slightly in 2025, to an estimated 26,000 tonnes from 25,300 tonnes in 2024, according to the USGS. The 11 countries in the top 10 positions (Argentina and India tie at No. 10) produced 22,400 tonnes of it, or 86.2% (a Viszlyn calculation). Most silver is not mined on its own: USGS says it comes mainly as a byproduct of lead-zinc, copper and gold mines. It was also a strong year for prices. The average silver price was an estimated $38 per troy ounce in 2025, 34% higher than in 2024, and it reached a high of $53.60 on November 13. All figures are mine production in metric tons (tonnes) of silver content, and all 2025 figures are USGS estimates.",
  calloutBox: {
    label: "India at No. 10, Canada at No. 13",
    body: "India's mines produced an estimated 800 tonnes of silver in 2025, up 100 tonnes (14.3%) from 2024, enough to tie Argentina at No. 10. Canada is No. 13, tied with Sweden, with 400 tonnes, up 34 tonnes from 2024 (Viszlyn calculations). Canada matters more as a supplier to the United States: from 2021 to 2024 it provided 18% of US silver imports, second only to Mexico's 47%, according to USGS.",
  },

  chartTitle: "Silver Mine Production by Country, 2025 (estimated)",
  chartSource: "USGS Mineral Commodity Summaries 2026, silver chapter (metric tons, 2025 estimates)",
  chartTapNote: "Tap any country to jump to its details below.",
  entryValueLabel: "Silver mined in 2025 (est.):",
  openEntries: 11,
  chartItems: [
    { rank: 1, name: "Mexico", value: "6,300 t", raw: 6300, countries: c("Mexico", "mx") },
    { rank: 2, name: "Peru", value: "3,600 t", raw: 3600, countries: c("Peru", "pe") },
    { rank: 3, name: "China", value: "3,400 t", raw: 3400, countries: c("China", "cn") },
    { rank: 4, name: "Bolivia", value: "1,500 t", raw: 1500, countries: c("Bolivia", "bo") },
    { rank: 5, name: "Chile", value: "1,400 t", raw: 1400, countries: c("Chile", "cl") },
    { rank: 6, name: "Poland", value: "1,300 t", raw: 1300, countries: c("Poland", "pl") },
    { rank: 7, name: "Russia", value: "1,200 t", raw: 1200, countries: c("Russia", "ru") },
    { rank: 8, name: "United States", value: "1,100 t", raw: 1100, countries: c("United States", "us") },
    { rank: 9, name: "Australia", value: "1,000 t", raw: 1000, countries: c("Australia", "au") },
    { rank: 10, rankLabel: "=10", name: "Argentina", value: "800 t", raw: 800, countries: c("Argentina", "ar") },
    { rank: 10, rankLabel: "=10", name: "India", value: "800 t", raw: 800, countries: c("India", "in") },
  ],

  detailedEntries: [
    {
      rank: 10, rankLabel: "=10", name: "India", earnings: "800 tonnes", category: "Asia",
      origin: "2024: 700 t · Reserves: 8,000 t · Share of world (2025): 3.1%",
      countries: c("India", "in"),
      blurb: "Tied with Argentina at No. 10. India produced an estimated 800 tonnes in 2025, up 100 tonnes (14.3%) from 2024: the second-largest percentage increase in the top 10, after Chile.",
      standoutFact: "India's silver reserves are 8,000 tonnes, larger than Argentina's 6,500 tonnes, according to USGS.",
      sourceTag: SRC,
      image: { src: `${IMG}/india-rampura-agucha.webp`, width: 1200, height: 800, alt: "Satellite view of the Rampura Agucha open-pit mine in Bhilwara district, Rajasthan, India", caption: "Rampura Agucha lead-zinc-silver mine, Rajasthan, seen from space (Sentinel-2, 12 November 2025).", ...SENTINEL },
    },
    {
      rank: 10, rankLabel: "=10", name: "Argentina", earnings: "800 tonnes", category: "South America",
      origin: "2024: 774 t · Reserves: 6,500 t · Share of world (2025): 3.1%",
      countries: c("Argentina", "ar"),
      blurb: "Tied with India at No. 10, with an estimated 800 tonnes in 2025, up 26 tonnes from 2024.",
      standoutFact: "Argentina has the smallest silver reserves of any country in this top 10: 6,500 tonnes.",
      sourceTag: SRC,
      image: { src: `${IMG}/argentina-pirquitas.webp`, width: 1200, height: 800, alt: "Satellite view of the Pirquitas mine in the high desert of Jujuy province, Argentina", caption: "Pirquitas silver mine, Jujuy, seen from space (Sentinel-2, 12 August 2025).", ...SENTINEL },
    },
    {
      rank: 9, name: "Australia", earnings: "1,000 tonnes", category: "Oceania",
      origin: "2024: 1,050 t · Reserves: 91,000 t · Share of world (2025): 3.8%",
      countries: c("Australia", "au"),
      blurb: "Australia produced an estimated 1,000 tonnes in 2025, down 50 tonnes from 2024.",
      standoutFact: "Australia's silver reserves are 91,000 tonnes in the USGS table. USGS notes that, of these, reserves compliant with the Joint Ore Reserves Committee (JORC) Code or an equivalent standard were 22,000 tonnes.",
      sourceTag: SRC,
      image: { src: `${IMG}/australia-broken-hill-delprat.webp`, width: 1200, height: 678, alt: "Headframe and buildings of the former Delprat mine on the Line of Lode in Broken Hill, New South Wales", caption: "Former Delprat silver-lead-zinc mine, Broken Hill.", author: "Bahnfrend", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Former_Delprat_mine,_Line_of_Lode,_Broken_Hill,_2017_(01).jpg" },
    },
    {
      rank: 8, name: "United States", earnings: "1,100 tonnes", category: "North America",
      origin: "2024: 1,050 t · Reserves: 23,000 t · Share of world (2025): 4.2%",
      countries: c("United States", "us"),
      blurb: "US mines produced about 1,100 tonnes in 2025, worth an estimated $1.4 billion. Alaska was the leading silver-producing state, followed by Nevada.",
      standoutFact: "Silver was produced at 4 silver mines and as a byproduct or coproduct at 31 other mining operations, in 12 states. In 2025, the US added silver to its list of critical minerals.",
      sourceTag: SRC,
      image: { src: `${IMG}/usa-hecla-burke.webp`, width: 1200, height: 900, alt: "Old brick building and headframe of the Hecla mine at Burke, Idaho, in a forested valley", caption: "Hecla silver mine, Burke, Idaho.", author: "Drown Soda", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Hecla_Mine,_Burke,_Idaho.jpg" },
    },
    {
      rank: 7, name: "Russia", earnings: "1,200 tonnes", category: "Europe and Asia",
      origin: "2024: 1,280 t · Reserves: 92,000 t · Share of world (2025): 4.6%",
      countries: c("Russia", "ru"),
      blurb: "Russia produced an estimated 1,200 tonnes in 2025, down 80 tonnes (6.3%) from 2024.",
      standoutFact: "Russia's silver reserves of 92,000 tonnes are the second-largest in the USGS table, after Peru's.",
      sourceTag: SRC,
      image: { src: `${IMG}/russia-dukat.webp`, width: 1200, height: 800, alt: "Satellite view of the Dukat mine area in Magadan Oblast, in Russia's Far East", caption: "Dukat silver mine, Magadan region, seen from space (Sentinel-2, 7 September 2025).", ...SENTINEL },
    },
    {
      rank: 6, name: "Poland", earnings: "1,300 tonnes", category: "Europe",
      origin: "2024: 1,320 t · Reserves: 59,000 t · Share of world (2025): 5.0%",
      countries: c("Poland", "pl"),
      blurb: "The only European Union country in the top 10. Poland produced an estimated 1,300 tonnes in 2025, down 20 tonnes from 2024.",
      standoutFact: "Poland holds 59,000 tonnes of silver reserves, more than Mexico, Bolivia or Chile. USGS revised Poland's reserves for this edition, based on government reports.",
      sourceTag: SRC,
      image: { src: `${IMG}/poland-polkowice.webp`, width: 1200, height: 800, alt: "Mine shaft tower and headframe at Polkowice, Lower Silesia, Poland, under a cloudy sky", caption: "Polkowice copper-silver mine shaft, Lower Silesia.", author: "Andrzej Otrębski", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Polkowice_szyb_2.jpg" },
    },
    {
      rank: 5, name: "Chile", earnings: "1,400 tonnes", category: "South America",
      origin: "2024: 1,200 t (est.) · Reserves: 33,000 t · Share of world (2025): 5.4%",
      countries: c("Chile", "cl"),
      blurb: "Chile produced an estimated 1,400 tonnes in 2025, up 200 tonnes (16.7%) from 2024: the largest percentage increase in the top 10.",
      standoutFact: "Chile supplied 5% of US silver imports from 2021 to 2024, according to USGS.",
      sourceTag: SRC,
      image: { src: `${IMG}/chile-chuquicamata.webp`, width: 1200, height: 598, alt: "The terraced walls of the Chuquicamata open-pit copper mine near Calama, Chile", caption: "Chuquicamata copper mine, where silver is a byproduct.", author: "Diego Delso", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Mina_de_Chuquicamata,_Calama,_Chile,_2016-02-01,_DD_110-112_PAN.JPG" },
    },
    {
      rank: 4, name: "Bolivia", earnings: "1,500 tonnes", category: "South America",
      origin: "2024: 1,490 t · Reserves: 22,000 t · Share of world (2025): 5.8%",
      countries: c("Bolivia", "bo"),
      blurb: "Bolivia produced an estimated 1,500 tonnes in 2025, up 10 tonnes from 2024, putting it just ahead of Chile.",
      standoutFact: "Bolivia's 22,000 tonnes of silver reserves are the smallest among the top five producers, according to USGS.",
      sourceTag: SRC,
      image: { src: `${IMG}/bolivia-cerro-rico-potosi.webp`, width: 1200, height: 800, alt: "Cerro Rico mountain rising above the city of Potosí, Bolivia, under a blue sky", caption: "Cerro Rico above Potosí.", author: "Viko Cazas", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Cerro_rico.jpg" },
    },
    {
      rank: 3, name: "China", earnings: "3,400 tonnes", category: "Asia",
      origin: "2024: 3,430 t · Reserves: 67,000 t · Share of world (2025): 13.1%",
      countries: c("China", "cn"),
      blurb: "China produced an estimated 3,400 tonnes in 2025, down 30 tonnes from 2024, and 200 tonnes behind Peru.",
      standoutFact: "China's silver reserves are 67,000 tonnes, the fourth-largest in the USGS table after Peru, Russia and Australia.",
      sourceTag: SRC,
      image: { src: `${IMG}/china-yinshan-dexing.webp`, width: 1200, height: 559, alt: "The terraced open pit of the Yinshan mine at Dexing, Jiangxi, China, surrounded by green hills", caption: "Yinshan lead-zinc-silver mine, Dexing, Jiangxi.", author: "Zhangzhugang", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Dexing_Yinshan_Qianxinkuang_2018.07.04_16-29-53.jpg" },
    },
    {
      rank: 2, name: "Peru", earnings: "3,600 tonnes", category: "South America",
      origin: "2024: 3,510 t · Reserves: 110,000 t · Share of world (2025): 13.8%",
      countries: c("Peru", "pe"),
      blurb: "Peru produced an estimated 3,600 tonnes in 2025, up 90 tonnes from 2024.",
      standoutFact: "Peru has the largest silver reserves in the USGS table: 110,000 tonnes, almost three times Mexico's.",
      sourceTag: SRC,
      image: { src: `${IMG}/peru-antamina.webp`, width: 1200, height: 900, alt: "Open pits and the tailings dam of the Antamina mine in the Andes of Ancash, Peru", caption: "Antamina copper-zinc mine, where silver is a byproduct.", author: "Chillka de Huari", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Tajos_abiertos_y_presa_de_relaves_de_Antamina.jpg" },
    },
    {
      rank: 1, name: "Mexico", earnings: "6,300 tonnes", category: "North America",
      origin: "2024: 5,780 t · Reserves: 37,000 t · Share of world (2025): 24.2%",
      countries: c("Mexico", "mx"),
      blurb: "The world's largest silver producer by far, with an estimated 6,300 tonnes in 2025. That is up 520 tonnes (9.0%) from 2024, and 2,700 tonnes more than No. 2, Peru.",
      standoutFact: "Mexico is also the largest source of US silver imports: 47% of the total from 2021 to 2024, according to USGS.",
      sourceTag: SRC,
      image: { src: `${IMG}/mexico-penasquito.webp`, width: 1200, height: 631, alt: "Aerial view of the Peñasquito mine in Zacatecas, Mexico", caption: "Peñasquito gold-silver mine, Zacatecas.", author: "Arturoramos", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Aerial_View_of_Pe%C3%B1asquito_Mine.jpg" },
    },
  ],

  keyTakeaway: {
    stat: "6,300 t",
    label: "Silver mined in Mexico in 2025 (est.), almost a quarter of the world total",
    comparisonStat: "86.2%",
    comparisonLabel: "of world silver mine production came from these 11 countries (22,400 of 26,000 tonnes)",
    note: "Shares are Viszlyn calculations from USGS's rounded figures. Argentina and India tie at No. 10.",
  },

  sourceNote: {
    dataPeriod: "Silver mine production in 2025 (estimated) and 2024; reserves as published in February 2026",
    lastUpdated: "December 12, 2026",
    sources: "U.S. Geological Survey (USGS), Mineral Commodity Summaries 2026, silver chapter, and its data release",
    methodology:
      "Figures are silver mine production in metric tons (tonnes) of silver content, as printed in the \"World Mine Production and Reserves\" table of the USGS Mineral Commodity Summaries 2026 silver chapter. All 2025 figures are USGS estimates; the 2024 figures for Canada, Chile and Kazakhstan are also estimates. Only countries that USGS lists individually are ranked; the rest are grouped as \"Other countries\" (2,100 tonnes in 2025). USGS rounds country figures and labels the world total (26,000 tonnes) as rounded, so the listed rows do not add up exactly to the total. Argentina and India share No. 10 with 800 tonnes each, so the top 10 includes 11 countries. Shares of world production, changes since 2024 and the combined production of the 11 countries in the top 10 positions are Viszlyn calculations based on the printed figures; USGS's own estimate of the US increase is 4%, slightly different from the 4.8% calculated from the rounded figures. Reserves are silver in the ground that can be mined economically, as defined by USGS (see Appendix C of the report). The Russia, Argentina and India entries use Sentinel-2 satellite images processed by Viszlyn (scene dates in each caption) rather than mine photographs. Mineral Commodity Summaries 2026 was later updated to version 1.3 (May 2026); none of the updates changed the silver chapter.",
    sourceLinks: [
      { label: "USGS Mineral Commodity Summaries 2026: Silver (PDF)", href: "https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-silver.pdf" },
      { label: "USGS Mineral Commodity Summaries 2026 (full report)", href: "https://pubs.usgs.gov/publication/mcs2026" },
      { label: "USGS data release for Mineral Commodity Summaries 2026", href: "https://doi.org/10.5066/P1WKQ63T" },
    ],
  },

  faqItems: [
    {
      question: "Which country produces the most silver?",
      answer: "Mexico. Its mines produced an estimated 6,300 tonnes of silver in 2025, according to the USGS, almost a quarter of the world total. Peru (3,600 tonnes) and China (3,400 tonnes) are next.",
    },
    {
      question: "How much silver does India produce?",
      answer: "An estimated 800 tonnes in 2025, up from 700 tonnes in 2024. That ties India with Argentina at No. 10 in the world, with 3.1% of global mine production (a Viszlyn calculation).",
    },
    {
      question: "How much silver does Canada produce?",
      answer: "An estimated 400 tonnes in 2025, up from 366 tonnes in 2024. Canada ranks No. 13, tied with Sweden. It supplied 18% of US silver imports from 2021 to 2024.",
    },
    {
      question: "How much silver was mined in the world in 2025?",
      answer: "About 26,000 tonnes, according to USGS estimates, up from 25,300 tonnes in 2024.",
    },
    {
      question: "Which country has the most silver reserves?",
      answer: "Peru, with 110,000 tonnes, followed by Russia (92,000 tonnes) and Australia (91,000 tonnes), according to USGS. Reserves are silver still in the ground that can be mined economically.",
    },
    {
      question: "What was the price of silver in 2025?",
      answer: "USGS estimates the average silver price was $38 per troy ounce in 2025, 34% higher than in 2024. It started the year at $29.35, its low for the year, and reached a high of $53.60 on November 13.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Countries That Produce the Most Gold", href: "/rankings/gold-production-by-country-2026" },
    { title: "The 10 Countries With the Largest Gold Reserves in 2026", href: "/rankings/largest-gold-reserves-2026" },
  ],
};
