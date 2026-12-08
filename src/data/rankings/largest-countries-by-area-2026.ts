import { RankingArticle } from "./types";

// The 10 largest countries by total area (land + inland water), km².
// Total area: UN Demographic Yearbook 2025, Table 3 (one source for all ten, as reported by each
// country's statistical office). Land area: World Bank AG.LND.TOTL.K2 (2024). Population: World Bank
// SP.POP.TOTL (2025). Density and comparisons are Viszlyn calculations from those figures.
// Derived "water area" (UN total minus World Bank land) is NOT shown: the two sources draw the
// land/water line differently, which gives misleading results (e.g. Australia 0.05%).

const IMG = "/rankings/largest-countries-by-area-2026";
const UN = "UN Demographic Yearbook 2025 (total area); World Bank (land area, population)";
const BYSA4 = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const BYSA25 = { license: "CC BY-SA 2.5", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/" };
const c = (name: string, flagCode: string) => [{ name, flagCode }];

export const largestCountriesByArea2026: RankingArticle = {
  slug: "largest-countries-by-area-2026",

  metaTitle: "The 10 Largest Countries in the World by Area (2026) | Viszlyn",
  metaDescription:
    "Russia is the largest country in the world at 17,098,246 km², followed by Canada and the United States. The 10 largest countries by total area, with land area, population and true-size comparisons.",
  ogTitle: "The 10 Largest Countries in the World by Area",
  ogDescription:
    "Russia is almost twice the size of No. 2 Canada. Together, the 10 largest countries hold about 54% of the world's land outside Antarctica, measured on land alone.",
  twitterTitle: "The 10 Largest Countries in the World by Area",
  twitterDescription:
    "Russia, Canada, the US, China and Brazil lead. See all 10, drawn to true scale, with the twist in the US vs China order.",

  eyebrow: "World",
  title: "The 10 Largest Countries in the World by Area",
  dek: "Ranked by published total-area figures, including land and water. Russia is in a league of its own, while the order of No. 2 to No. 4 changes on a land-only basis.",
  publishedDate: "December 7, 2026",
  lastUpdated: "December 7, 2026",
  dataPeriod: "UN Demographic Yearbook 2025 (area); World Bank 2024–2025 (land, population)",
  heroImage: {
    src: "/heroes/largest-countries-by-area-2026.webp",
    ogSrc: "/heroes/largest-countries-by-area-2026-og.png",
    alt: "The 10 largest countries by area drawn as squares to true scale, each square's area matching the country's area: Russia 17.1 million km², Canada 9.98 million, United States 9.83 million, China 9.6 million, Brazil 8.51 million, Australia 7.69 million, India 3.29 million, Argentina 2.80 million, Kazakhstan 2.72 million and Algeria 2.38 million.",
  },

  quickAnswer:
    "The largest country in the world is Russia, at 17,098,246 km² of total area, almost twice the size of No. 2 Canada (9,984,670 km²). The United States (9,833,517 km²) is third and China (9,600,000 km²) fourth, according to the UN Demographic Yearbook. Brazil, Australia, India, Argentina, Kazakhstan and Algeria complete the top 10.",
  introParagraph:
    "Flat world maps make northern countries look far bigger than they are, so this ranking uses published national area figures instead. All ten come from one table in the UN Demographic Yearbook, but each country supplies its own figure and they don't all treat water the same way. The United States' 9,833,517 km² includes inland, coastal, Great Lakes and territorial waters, while China's 9.6 million km² is reported as its land area, with its sea area listed separately. That is why the US ranks ahead of China on published totals but behind it on land alone. The ten published totals add up to 73,909,215 km². On land alone, the ten countries cover 70,538,947 km², about 54.2% of the world's land outside Antarctica.",
  calloutBox: {
    label: "Land only? The order changes",
    body: "Count land alone (World Bank, 2024) and China moves up to No. 2 (9,388,210 km²), the United States stays No. 3 (9,147,420 km²) and Canada drops to No. 4 (8,788,700 km²), because so much of Canada is lakes. The other seven keep their places.",
  },

  chartTitle: "The 10 Largest Countries by Total Area (km²)",
  chartSource: "UN Demographic Yearbook 2025, Table 3 (surface area as reported by each country)",
  chartTapNote: "Tap any country to jump to its details below.",
  entryValueLabel: "Total area:",
  chartItems: [
    { rank: 1, name: "Russia", value: "17,098,246 km²", raw: 17098246, countries: c("Russia", "ru") },
    { rank: 2, name: "Canada", value: "9,984,670 km²", raw: 9984670, countries: c("Canada", "ca") },
    { rank: 3, name: "United States", value: "9,833,517 km²", raw: 9833517, countries: c("United States", "us") },
    { rank: 4, name: "China", value: "9,600,000 km²", raw: 9600000, countries: c("China", "cn") },
    { rank: 5, name: "Brazil", value: "8,510,417 km²", raw: 8510417, countries: c("Brazil", "br") },
    { rank: 6, name: "Australia", value: "7,692,024 km²", raw: 7692024, countries: c("Australia", "au") },
    { rank: 7, name: "India", value: "3,287,263 km²", raw: 3287263, countries: c("India", "in") },
    { rank: 8, name: "Argentina", value: "2,796,427 km²", raw: 2796427, countries: c("Argentina", "ar") },
    { rank: 9, name: "Kazakhstan", value: "2,724,910 km²", raw: 2724910, countries: c("Kazakhstan", "kz") },
    { rank: 10, name: "Algeria", value: "2,381,741 km²", raw: 2381741, countries: c("Algeria", "dz") },
  ],

  detailedEntries: [
    {
      rank: 10, name: "Algeria", earnings: "2,381,741 km²", category: "Africa", origin: "Land: 2,381,740 km² · Population: 47.4 million",
      countries: c("Algeria", "dz"),
      blurb: "The largest country in Africa, with about 19.9 people per square kilometre of land.",
      standoutFact: "The Sahara covers most of the country. Russia could hold about 7.2 Algerias.",
      sourceTag: UN,
      image: { src: `${IMG}/algeria.webp`, width: 1200, height: 675, alt: "Sand dunes of the Sahara Desert in Algeria from above", author: "Fiontain", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Algeria_Sahara_Desert_Photo_From_Drone_5.jpg" },
    },
    {
      rank: 9, name: "Kazakhstan", earnings: "2,724,910 km²", category: "Asia", origin: "Land: 2,699,700 km² · Population: 20.8 million",
      countries: c("Kazakhstan", "kz"),
      blurb: "Spread across Central Asia's steppe, with about 7.7 people per square kilometre of land.",
      standoutFact: "The largest landlocked country in the world.",
      sourceTag: UN,
      image: { src: `${IMG}/kazakhstan.webp`, width: 1200, height: 674, alt: "Charyn Canyon in Kazakhstan", author: "Bgag", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Charyn_Canyon,_Kazakhstan_01.jpg" },
    },
    {
      rank: 8, name: "Argentina", earnings: "2,796,427 km²", category: "South America", origin: "Land: 2,736,690 km² · Population: 45.9 million",
      countries: c("Argentina", "ar"),
      blurb: "Argentina's UN figure includes the islands it reports and excludes its Antarctic claim. Another commonly published figure is 2,780,400 km²; Argentina is No. 8 either way.",
      standoutFact: "Aconcagua (6,961 m) in the Argentine Andes is the highest mountain on Earth outside Asia.",
      sourceTag: UN,
      image: { src: `${IMG}/argentina.webp`, width: 1200, height: 800, alt: "Perito Moreno Glacier in Patagonia, Argentina", author: "Luca Galuzzi (Lucag)", ...BYSA25, sourceUrl: "https://commons.wikimedia.org/wiki/File:Perito_Moreno_Glacier_Patagonia_Argentina_Luca_Galuzzi_2005.JPG" },
    },
    {
      rank: 7, name: "India", earnings: "3,287,263 km²", category: "Asia", origin: "Land: 2,973,190 km² · Population: 1.46 billion",
      countries: c("India", "in"),
      blurb: "By far the most crowded country in the top 10, with about 492 people per square kilometre of land. The area is India's official total.",
      standoutFact: "It stretches from the Himalaya to the Thar Desert. Russia is about 5.2 times India's size.",
      sourceTag: UN,
      image: { src: `${IMG}/india.webp`, width: 1200, height: 800, alt: "Pangong Tso lake in Ladakh, India", author: "Neek-Theri", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Pangong_Tso_Lake_1.jpg" },
    },
    {
      rank: 6, name: "Australia", earnings: "7,692,024 km²", category: "Oceania", origin: "Land: 7,688,287 km² · Population: 27.6 million",
      countries: c("Australia", "au"),
      blurb: "The least crowded country in the top 10, with about 3.6 people per square kilometre of land.",
      standoutFact: "The only country that is also a continent. Canada is about 30% bigger, even though the two often look similar on world maps.",
      sourceTag: UN,
      image: { src: `${IMG}/australia.webp`, width: 1200, height: 796, alt: "Uluru at sunset in Australia", author: "Brett Stanley", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Uluru_sunset_glow.jpg" },
    },
    {
      rank: 5, name: "Brazil", earnings: "8,510,417 km²", category: "South America", origin: "Land: 8,358,140 km² · Population: 212.8 million",
      countries: c("Brazil", "br"),
      blurb: "The largest country in South America and the southern hemisphere. Russia is almost exactly two Brazils.",
      standoutFact: "About 60% of the Amazon rainforest lies in Brazil.",
      sourceTag: UN,
      image: { src: `${IMG}/brazil.webp`, width: 1200, height: 291, alt: "Iguazu Falls seen from the Brazilian side", author: "Geographer", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Iguazu_Falls_Brazilian_Side_2019.jpg" },
    },
    {
      rank: 4, name: "China", earnings: "9,600,000 km²", category: "Asia", origin: "Land: 9,388,210 km² · Population: 1.41 billion",
      countries: c("China", "cn"),
      blurb: "China reports about 9,600,000 km² of land and separately reports around 3 million km² of sea area under its jurisdiction. Hong Kong and Macao appear as separate entries in the UN table. On land alone it is No. 2 in the world, with about 150 people per square kilometre of land.",
      standoutFact: "Its terrain runs from Mount Everest (8,849 m, on the border with Nepal) to the Turpan Depression, 154 m below sea level.",
      sourceTag: UN,
      image: { src: `${IMG}/china.webp`, width: 1200, height: 599, alt: "Sandstone pillars of Zhangjiajie, China", author: "chensiyuan", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:1_tianzishan_wulingyuan_zhangjiajie_2012.jpg" },
    },
    {
      rank: 3, name: "United States", earnings: "9,833,517 km²", category: "North America", origin: "Land: 9,147,420 km² · Population: 341.8 million",
      countries: c("United States", "us"),
      blurb: "The US Census Bureau total counts more than land and lakes: it also includes coastal waters, the Great Lakes and territorial waters. China's 9.6 million km² is reported as land area, with its sea area listed separately, so the two are not a like-for-like comparison. On land alone, China ranks second, ahead of the United States.",
      standoutFact: "It holds both North America's highest point, Denali (6,190 m), and its lowest, Badwater Basin in Death Valley (86 m below sea level).",
      sourceTag: UN,
      image: { src: `${IMG}/united-states.webp`, width: 1200, height: 800, alt: "The Grand Canyon in Arizona", author: "Luca Galuzzi (Lucag)", ...BYSA25, sourceUrl: "https://commons.wikimedia.org/wiki/File:USA_09847_Grand_Canyon_Luca_Galuzzi_2007.jpg" },
    },
    {
      rank: 2, name: "Canada", earnings: "9,984,670 km²", category: "North America", origin: "Land: 8,788,700 km² · Population: 41.7 million",
      countries: c("Canada", "ca"),
      blurb: "After Australia, the least crowded country in the top 10, with about 4.7 people per square kilometre of land. So much of Canada is lakes that on land alone it falls to No. 4.",
      standoutFact: "Canada has more lakes than any other country, including Great Bear Lake (31,328 km²), the largest lake entirely inside Canada.",
      sourceTag: UN,
      image: { src: `${IMG}/canada.webp`, width: 1200, height: 900, alt: "Moraine Lake in Banff National Park, Canada", author: "Gorgo", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Moraine_Lake_17092005.jpg" },
    },
    {
      rank: 1, name: "Russia", earnings: "17,098,246 km²", category: "Europe and Asia", origin: "Land: 16,376,870 km² · Population: 143.5 million",
      countries: c("Russia", "ru"),
      blurb: "Almost twice the size of Canada, spanning Europe and Asia. The UN Yearbook's footnote on Russia's population data says the figures supplied by Russia include Crimea and Sevastopol, which the UN identifies as Ukrainian territory temporarily occupied by Russia. That footnote applies to the population data, not to the area figure used in this ranking.",
      standoutFact: "Lake Baikal in Siberia is the world's deepest lake (1,642 m) and holds about a fifth of the world's fresh surface water. The UK would fit inside Russia about 70 times.",
      sourceTag: UN,
      image: { src: `${IMG}/russia.webp`, width: 1200, height: 675, alt: "Olkhon Gate Strait on Lake Baikal, Russia", author: "Vyacheslav Argenberg", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Baikal,_Olkhon_Gate_Strait,_Lake_Baikal,_Russia.jpg" },
    },
  ],

  keyTakeaway: {
    stat: "17,098,246 km²",
    label: "Russia's total area, about 1.7 times No. 2 Canada",
    comparisonStat: "54.2%",
    comparisonLabel: "of the world's land outside Antarctica is in these 10 countries, measured on land alone (70,538,947 km²)",
    note: "The ten published total-area figures add up to 73,909,215 km², including water. The land share uses World Bank land-area figures so that land is compared with land.",
  },

  sourceNote: {
    dataPeriod: "UN Demographic Yearbook 2025 (area); World Bank 2024 (land area) and 2025 (population)",
    lastUpdated: "December 7, 2026",
    sources:
      "UN Statistics Division, Demographic Yearbook 2025, Table 3 (surface area) and Table 1 (world land area); World Bank World Development Indicators: Land area (AG.LND.TOTL.K2, 2024) and Population (SP.POP.TOTL, 2025)",
    methodology:
      "Countries are ranked by their published surface area in the UN Demographic Yearbook 2025, Table 3 (the figures are unchanged from the 2023 and 2024 editions). The UN table is labelled surface area, but its country figures are supplied by national authorities and are not perfectly harmonised in how they treat water. The US figure (9,833,517 km²) is the US Census Bureau total, whose water component includes inland, coastal, Great Lakes and territorial waters; China's published 9.6 million km² is its land area, with its sea area reported separately. The ranking is therefore a comparison of national reported figures, not a perfectly standardised measurement. For the land-only comparison, the article uses the World Bank's Land area indicator (AG.LND.TOTL.K2, 2024). The World Bank's separate Surface area indicator is not used for the main ranking because it includes some coastal waterways and gives very different totals, especially for Canada (15,634,410 km²). Population is the World Bank's 2025 Population, total (SP.POP.TOTL). Population density is a Viszlyn calculation: 2025 population divided by 2024 land area, per square kilometre of land. The share of world land compares the ten countries' land areas (70,538,947 km²) with the UN's world land area outside Antarctica (130,094,000 km²). The UN Yearbook's presentation does not imply any position on the legal status of territories or the delimitation of borders; figures for disputed areas follow each country's own reporting. Argentina's figure includes continental areas and islands and excludes its Antarctic claim. Greenland (2,166,086 km²) is excluded because it is part of the Kingdom of Denmark, not a sovereign country.",
    sourceLinks: [
      { label: "UN Demographic Yearbook 2025, Table 3: population and surface area", href: "https://unstats.un.org/unsd/demographic-social/products/dyb/documents/DYB2025/table03.pdf" },
      { label: "UN Demographic Yearbook 2025, Table 1: world land area", href: "https://unstats.un.org/unsd/demographic-social/products/dyb/documents/DYB2025/table01.pdf" },
      { label: "US Census Bureau: State area measurements (land and water categories)", href: "https://www.census.gov/geographies/reference-files/2010/geo/state-area.html" },
      { label: "World Bank: Land area (sq. km)", href: "https://data.worldbank.org/indicator/AG.LND.TOTL.K2" },
      { label: "World Bank: Population, total", href: "https://data.worldbank.org/indicator/SP.POP.TOTL" },
    ],
  },

  faqItems: [
    {
      question: "What is the largest country in the world?",
      answer: "Russia, with a total area of 17,098,246 km², almost twice the size of Canada, the second-largest country (9,984,670 km²).",
    },
    {
      question: "Is the United States bigger than China?",
      answer: "On published totals, yes: 9,833,517 km² against 9,600,000 km² (UN Demographic Yearbook). But the US total also counts coastal waters, the Great Lakes and territorial waters, while China's 9.6 million km² is reported as land area. On land alone, China is bigger: 9,388,210 km² against 9,147,420 km².",
    },
    {
      question: "What is the largest country by land area?",
      answer: "Russia (16,376,870 km² of land), followed by China (9,388,210 km²), the United States (9,147,420 km²) and Canada (8,788,700 km²), according to World Bank data for 2024.",
    },
    {
      question: "How many times does India fit into Russia?",
      answer: "About 5.2 times: Russia's 17,098,246 km² divided by India's 3,287,263 km².",
    },
    {
      question: "Why do Canada and Russia look so big on maps?",
      answer: "Most flat world maps, such as the Mercator projection, stretch areas near the poles. Countries far from the equator look much larger than they really are, which is why this ranking uses official areas instead.",
    },
    {
      question: "How much of the world's land do the 10 largest countries cover?",
      answer: "Their land areas add up to 70,538,947 km², about 54.2% of the world's land outside Antarctica (UN figure of 130,094,000 km²). Their published total areas, which include water, add up to 73,909,215 km².",
    },
  ],

  relatedLinks: [
    { title: "The 10 Countries With the Most Lakes", href: "/rankings/countries-with-most-lakes-2026" },
    { title: "The 10 Highest Mountains in the World", href: "/rankings/highest-mountains-world-2026" },
    { title: "The 15 Most Populous Countries in the World in 2026", href: "/rankings/most-populous-countries-2026" },
  ],
};
