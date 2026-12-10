import { RankingArticle } from "./types";

// The 10 countries that produced the most gold from mines in 2025 (estimated), in metric tons.
// Source: USGS Mineral Commodity Summaries 2026, gold chapter (world table: "World Mine Production and Reserves").
// MCS 2026 is at ver. 1.3 (May 2026); none of the revisions changed the gold chapter.
// All 2025 values are USGS estimates (column "2025e"); USGS rounds country figures and the world total.
// Shares, changes and the top-10 total are Viszlyn calculations using the printed world total (3,300 t).

const IMG = "/rankings/gold-production-by-country-2026";
const SRC = "USGS Mineral Commodity Summaries 2026 (gold), 2025 estimates";
const BYSA4 = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const c = (name: string, flagCode: string) => [{ name, flagCode }];

export const goldProductionByCountry2026: RankingArticle = {
  slug: "gold-production-by-country-2026",

  metaTitle: "The 10 Countries That Produce the Most Gold (2026) | Viszlyn",
  metaDescription:
    "China mined an estimated 380 tonnes of gold in 2025, more than any other country, followed by Russia (310) and Australia (280). Canada is No. 4 with 200 tonnes. The top 10 gold producers, from USGS data.",
  ogTitle: "The 10 Countries That Produce the Most Gold",
  ogDescription:
    "China leads with an estimated 380 tonnes of gold mined in 2025, then Russia (310), Australia (280) and Canada (200). See the full top 10.",
  twitterTitle: "The 10 Countries That Produce the Most Gold",
  twitterDescription:
    "Which countries mine the most gold? China, Russia, Australia and Canada lead the world. See all 10, from USGS data.",

  eyebrow: "World",
  title: "The 10 Countries That Produce the Most Gold",
  dek: "China, Russia and Australia mine the most gold in the world, and Canada is No. 4. Together, the top 10 produced about three-fifths of the world's newly mined gold in 2025.",
  publishedDate: "December 10, 2026",
  lastUpdated: "December 10, 2026",
  dataPeriod: "2025 gold mine production (estimated), USGS Mineral Commodity Summaries 2026",
  heroImage: {
    src: "/heroes/gold-production-by-country-2026-full.webp",
    ogSrc: "/heroes/gold-production-by-country-2026-og.png",
    alt: "Gold ingots sized by tonnes of gold mined in 2025 (estimated): China 380, Russia 310, Australia 280, Canada 200, United States 160, Ghana 150, Mexico 140, Kazakhstan and Uzbekistan 130 each, and Peru 110.",
  },

  quickAnswer:
    "China produces the most gold in the world. Its mines produced an estimated 380 tonnes in 2025, according to the U.S. Geological Survey (USGS). Russia (310 tonnes), Australia (280) and Canada (200) come next, followed by the United States (160). Ghana, Mexico, Kazakhstan, Uzbekistan and Peru complete the top 10.",
  introParagraph:
    "Every year, the USGS estimates how much gold each major producing country takes out of the ground. In 2025, world gold mine production was an estimated 3,300 tonnes, up from 3,280 tonnes in 2024. The 10 countries below produced 1,990 tonnes of that, or 60.3% (a Viszlyn calculation). No country dominates: the No. 1, China, accounts for 11.5% of world output. The year was also a record for prices. USGS estimates the gold price rose 38% in 2025, to a new record high for the year. All figures are mine production in metric tons (tonnes) of gold content, and all 2025 figures are USGS estimates.",
  calloutBox: {
    label: "Canada: No. 4, with 200 tonnes",
    body: "Canada's mines produced an estimated 200 tonnes of gold in 2025, the same as in 2024 and 6.1% of the world total (a Viszlyn calculation). Canada is also the largest source of gold for the United States: from 2021 to 2024, Canada supplied 27% of US gold imports, including 99% of imported ores and concentrates and 46% of imported bullion, according to USGS.",
  },

  chartTitle: "Gold Mine Production by Country, 2025 (estimated)",
  chartSource: "USGS Mineral Commodity Summaries 2026, gold chapter (metric tons, 2025 estimates)",
  chartTapNote: "Tap any country to jump to its details below.",
  entryValueLabel: "Gold mined in 2025 (est.):",
  chartItems: [
    { rank: 1, name: "China", value: "380 t", raw: 380, countries: c("China", "cn") },
    { rank: 2, name: "Russia", value: "310 t", raw: 310, countries: c("Russia", "ru") },
    { rank: 3, name: "Australia", value: "280 t", raw: 280, countries: c("Australia", "au") },
    { rank: 4, name: "Canada", value: "200 t", raw: 200, countries: c("Canada", "ca") },
    { rank: 5, name: "United States", value: "160 t", raw: 160, countries: c("United States", "us") },
    { rank: 6, name: "Ghana", value: "150 t", raw: 150, countries: c("Ghana", "gh") },
    { rank: 7, name: "Mexico", value: "140 t", raw: 140, countries: c("Mexico", "mx") },
    { rank: 8, rankLabel: "=8", name: "Kazakhstan", value: "130 t", raw: 130, countries: c("Kazakhstan", "kz") },
    { rank: 8, rankLabel: "=8", name: "Uzbekistan", value: "130 t", raw: 130, countries: c("Uzbekistan", "uz") },
    { rank: 10, name: "Peru", value: "110 t", raw: 110, countries: c("Peru", "pe") },
  ],

  detailedEntries: [
    {
      rank: 10, name: "Peru", earnings: "110 tonnes", category: "South America",
      origin: "2024: 108 t · Reserves: 2,200 t · Share of world (2025): 3.3%",
      countries: c("Peru", "pe"),
      blurb: "South America's only country in the top 10. Peru produced an estimated 110 tonnes in 2025, up 2 tonnes from 108 in 2024.",
      standoutFact: "USGS revised Peru's gold reserves for this edition, based on company and government reports. They now stand at 2,200 tonnes, the same as Uzbekistan's.",
      sourceTag: SRC,
      image: { src: `${IMG}/peru-yanacocha.webp`, width: 1200, height: 800, alt: "The terraced open pit of the Yanacocha gold mine in Cajamarca, Peru", author: "Golda Fuentes", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Yanacocha_Mine.jpg" },
    },
    {
      rank: 8, rankLabel: "=8", name: "Uzbekistan", earnings: "130 tonnes", category: "Asia",
      origin: "2024: 129 t · Reserves: 2,200 t · Share of world (2025): 3.9%",
      countries: c("Uzbekistan", "uz"),
      blurb: "Tied with neighbouring Kazakhstan at No. 8. Uzbekistan produced an estimated 130 tonnes in 2025, up 1 tonne from 2024.",
      standoutFact: "Two Central Asian neighbours share the No. 8 spot. Together they mined an estimated 260 tonnes in 2025, more than Canada's 200 (a Viszlyn calculation).",
      sourceTag: SRC,
      image: { src: `${IMG}/uzbekistan-muruntau.webp`, width: 1200, height: 714, alt: "Satellite view of the Muruntau gold mine in the Kyzylkum Desert, Uzbekistan", author: "NASA/METI/AIST/Japan Space Systems, and U.S./Japan ASTER Science Team", license: "Public domain", licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Muruntau_Mine,_Uzbekistan_(ASTER).jpg" },
    },
    {
      rank: 8, rankLabel: "=8", name: "Kazakhstan", earnings: "130 tonnes", category: "Asia",
      origin: "2024: 130 t (est.) · Reserves: 2,300 t · Share of world (2025): 3.9%",
      countries: c("Kazakhstan", "kz"),
      blurb: "Tied with Uzbekistan at No. 8, with an estimated 130 tonnes in both 2024 and 2025.",
      standoutFact: "Kazakhstan's gold reserves (2,300 tonnes) are slightly larger than Uzbekistan's (2,200 tonnes), according to USGS.",
      sourceTag: SRC,
      image: { src: `${IMG}/kazakhstan-vasilkovskoye.webp`, width: 1200, height: 800, alt: "Satellite view of the Vasilkovskoye open-pit gold mine north of Kokshetau, Kazakhstan, with its processing plant and tailings ponds", caption: "Vasilkovskoye gold mine, north of Kokshetau, seen from space (Sentinel-2, 20 July 2025).", author: "Contains modified Copernicus Sentinel data 2025, processed by Viszlyn", license: "Copernicus Sentinel data legal notice (free and open)", licenseUrl: "https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice", sourceUrl: "https://planetarycomputer.microsoft.com/dataset/sentinel-2-l2a" },
    },
    {
      rank: 7, name: "Mexico", earnings: "140 tonnes", category: "North America",
      origin: "2024: 140 t · Reserves: 1,400 t · Share of world (2025): 4.2%",
      countries: c("Mexico", "mx"),
      blurb: "Mexico produced an estimated 140 tonnes in 2025, unchanged from 2024. It is the second-largest source of US gold imports after Canada.",
      standoutFact: "Mexico supplied 37% of the doré (semi-refined gold bars) and 20% of all gold imported by the United States from 2021 to 2024, according to USGS.",
      sourceTag: SRC,
      image: { src: `${IMG}/mexico-penasquito.webp`, width: 1200, height: 631, alt: "Aerial view of the Peñasquito mine in Zacatecas, Mexico", author: "Arturoramos", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Aerial_View_of_Pe%C3%B1asquito_Mine.jpg" },
    },
    {
      rank: 6, name: "Ghana", earnings: "150 tonnes", category: "Africa",
      origin: "2024: 149 t · Reserves: 1,000 t · Share of world (2025): 4.5%",
      countries: c("Ghana", "gh"),
      blurb: "Africa's largest gold producer in this ranking. Ghana mined an estimated 150 tonnes in 2025, ahead of South Africa's 90.",
      standoutFact: "Ghana has the smallest gold reserves in the top 10 (1,000 tonnes), while South Africa, which mines less, holds 5,000 tonnes.",
      sourceTag: SRC,
      image: { src: `${IMG}/ghana-damang.webp`, width: 1200, height: 675, alt: "The open pit of the Damang gold mine in Ghana", author: "Enock4seth", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Damang_Gold_Mine_01.jpg" },
    },
    {
      rank: 5, name: "United States", earnings: "160 tonnes", category: "North America",
      origin: "2024: 163 t · Reserves: 3,000 t · Share of world (2025): 4.8%",
      countries: c("United States", "us"),
      blurb: "US mines produced an estimated 160 tonnes in 2025, worth an estimated $17 billion, 32% more than in 2024 because of higher prices. Nevada produced about 64% of it and Alaska about 22%.",
      standoutFact: "Gold was mined at more than 40 lode mines in 12 states, plus several large placer mines in Alaska. The top 25 operations produced about 94% of US mined gold.",
      sourceTag: SRC,
      image: { src: `${IMG}/usa-round-mountain.webp`, width: 1200, height: 900, alt: "Aerial view of the terraced open pit of the Round Mountain gold mine in Nevada", author: "Uncle Kick-Kick (Patrick Huber)", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Round_Mountain_gold_mine,_aerial.jpg" },
    },
    {
      rank: 4, name: "Canada", earnings: "200 tonnes", category: "North America",
      origin: "2024: 200 t (est.) · Reserves: 3,200 t · Share of world (2025): 6.1%",
      countries: c("Canada", "ca"),
      blurb: "Canada produced an estimated 200 tonnes in 2025, unchanged from 2024, and 40 tonnes more than the United States.",
      standoutFact: "Canada was the largest source of US gold imports from 2021 to 2024, with 27% of the total and 46% of imported bullion. Its gold reserves (3,200 tonnes) equal China's.",
      sourceTag: SRC,
      image: { src: `${IMG}/canada-malartic.webp`, width: 1200, height: 800, alt: "The town of Malartic, Quebec, with the Canadian Malartic open-pit gold mine behind it", author: "Quintin Soloviev", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Malartic,_Quebec.jpg" },
    },
    {
      rank: 3, name: "Australia", earnings: "280 tonnes", category: "Oceania",
      origin: "2024: 284 t · Reserves: 13,000 t · Share of world (2025): 8.5%",
      countries: c("Australia", "au"),
      blurb: "Australia produced an estimated 280 tonnes in 2025, down 4 tonnes from 2024.",
      standoutFact: "Australia has the largest gold reserves in the USGS table: 13,000 tonnes. USGS notes that, of these, reserves compliant with the Joint Ore Reserves Committee (JORC) Code or an equivalent standard were 4,500 tonnes.",
      sourceTag: SRC,
      image: { src: `${IMG}/australia-super-pit.webp`, width: 1200, height: 540, alt: "The Super Pit open-pit gold mine in Kalgoorlie, Western Australia", author: "Chuq", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Kalgoorlie_Super_Pit,_October_2023_01.jpg" },
    },
    {
      rank: 2, name: "Russia", earnings: "310 tonnes", category: "Europe and Asia",
      origin: "2024: 310 t (est.) · Reserves: 12,000 t · Share of world (2025): 9.4%",
      countries: c("Russia", "ru"),
      blurb: "Russia produced an estimated 310 tonnes in 2025, the same as USGS's estimate for 2024.",
      standoutFact: "Russia's gold reserves of 12,000 tonnes are second only to Australia's in the USGS table, and almost four times China's.",
      sourceTag: SRC,
      image: { src: `${IMG}/russia-kupol.webp`, width: 1200, height: 600, alt: "The Kupol gold deposit in Chukotka, in Russia's Far East", author: "AlGaman", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B5%D1%81%D1%82%D0%BE%D1%80%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5_%D0%9A%D1%83%D0%BF%D0%BE%D0%BB,_%D1%81%D0%B5%D0%B2%D0%B5%D1%80%D0%BD%D1%8B%D0%B9_%D1%84%D0%BB%D0%B0%D0%BD%D0%B3.jpg" },
    },
    {
      rank: 1, name: "China", earnings: "380 tonnes", category: "Asia",
      origin: "2024: 377 t · Reserves: 3,200 t · Share of world (2025): 11.5%",
      countries: c("China", "cn"),
      blurb: "The world's largest gold producer, with an estimated 380 tonnes in 2025, up 3 tonnes from 2024 and 70 tonnes more than Russia.",
      standoutFact: "China mines more gold than Australia or Russia, but its reserves (3,200 tonnes) are only about a quarter of theirs (13,000 and 12,000 tonnes).",
      sourceTag: SRC,
      image: { src: `${IMG}/china-changshanhao.webp`, width: 1200, height: 800, alt: "Satellite view of the Changshanhao open-pit gold mine in Inner Mongolia, China, with its waste dumps, plant and heap-leach pads", caption: "Changshanhao gold mine, Inner Mongolia, seen from space (Sentinel-2, 7 September 2025).", author: "Contains modified Copernicus Sentinel data 2025, processed by Viszlyn", license: "Copernicus Sentinel data legal notice (free and open)", licenseUrl: "https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice", sourceUrl: "https://planetarycomputer.microsoft.com/dataset/sentinel-2-l2a" },
    },
  ],

  keyTakeaway: {
    stat: "380 t",
    label: "Gold mined in China in 2025 (est.), the most of any country",
    comparisonStat: "60.3%",
    comparisonLabel: "of world gold mine production came from these 10 countries (1,990 of 3,300 tonnes)",
    note: "USGS says the top five (China, Russia, Australia, Canada and the United States) accounted for 41% of estimated global production in 2025. Shares are Viszlyn calculations from USGS's rounded figures.",
  },

  sourceNote: {
    dataPeriod: "Gold mine production in 2025 (estimated) and 2024; reserves as published in February 2026",
    lastUpdated: "December 10, 2026",
    sources: "U.S. Geological Survey (USGS), Mineral Commodity Summaries 2026, gold chapter, and its data release",
    methodology:
      "Figures are gold mine production in metric tons (tonnes) of gold content, as printed in the \"World Mine Production and Reserves\" table of the USGS Mineral Commodity Summaries 2026 gold chapter. All 2025 figures are USGS estimates; the 2024 figures for Brazil, Canada, Indonesia, Kazakhstan and Russia are also estimates. Only countries that USGS lists individually are ranked; the rest are grouped by USGS as \"Other countries\" (1,000 tonnes in 2025). USGS rounds country figures and labels the world total (3,300 tonnes) as rounded, so the listed rows do not add up exactly to the total. Kazakhstan and Uzbekistan share No. 8 with 130 tonnes each. Shares of world production, changes since 2024 and the top-10 total are Viszlyn calculations based on the printed figures. Reserves are gold in the ground that can be mined economically, as defined by USGS (see Appendix C of the report); they are not the gold held by central banks. Mineral Commodity Summaries 2026 was later updated to version 1.3 (May 2026); none of the updates changed the gold chapter.",
    sourceLinks: [
      { label: "USGS Mineral Commodity Summaries 2026: Gold (PDF)", href: "https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-gold.pdf" },
      { label: "USGS Mineral Commodity Summaries 2026 (full report)", href: "https://pubs.usgs.gov/publication/mcs2026" },
      { label: "USGS data release for Mineral Commodity Summaries 2026", href: "https://doi.org/10.5066/P1WKQ63T" },
    ],
  },

  faqItems: [
    {
      question: "Which country produces the most gold?",
      answer: "China. Its mines produced an estimated 380 tonnes of gold in 2025, according to the USGS, followed by Russia (310 tonnes) and Australia (280 tonnes).",
    },
    {
      question: "How much gold does Canada produce?",
      answer: "An estimated 200 tonnes in 2025, the same as in 2024. That makes Canada the No. 4 gold producer in the world, with 6.1% of global mine production (a Viszlyn calculation).",
    },
    {
      question: "How much gold was mined in the world in 2025?",
      answer: "About 3,300 tonnes, according to USGS estimates, up from 3,280 tonnes in 2024.",
    },
    {
      question: "Does India produce much gold?",
      answer: "India is not one of the countries the USGS lists individually for gold mine production. Its output is part of the \"Other countries\" group, which together mined about 1,000 tonnes in 2025.",
    },
    {
      question: "Which country has the most gold in the ground?",
      answer: "Australia, with 13,000 tonnes of gold reserves, followed by Russia with 12,000 tonnes, according to USGS. This is mineable gold in the ground, not gold held in central bank vaults. For those holdings, see our ranking of the largest gold reserves.",
    },
    {
      question: "Why did the value of gold mining rise so much in 2025?",
      answer: "Mostly because of prices. USGS estimates the gold price rose 38% in 2025 to a new annual record, while world mine production rose only slightly, from 3,280 to 3,300 tonnes.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Countries With the Largest Gold Reserves in 2026", href: "/rankings/largest-gold-reserves-2026" },
    { title: "The World's 10 Biggest Oil Producers in 2025", href: "/rankings/biggest-oil-producers-2026" },
  ],
};
