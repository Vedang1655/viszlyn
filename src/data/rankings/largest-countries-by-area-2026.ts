import { RankingArticle } from "./types";

// The 10 largest countries by total area (land + inland water), km².
// Total area: UN Demographic Yearbook 2023, Table 3 (one source for all ten, as reported by each
// country's statistical office). Land area: World Bank AG.LND.TOTL.K2 (2024). Population: World Bank
// SP.POP.TOTL (2025). Density and comparisons are Viszlyn calculations from those figures.
// Derived "water area" (UN total minus World Bank land) is NOT shown: the two sources draw the
// land/water line differently, which gives misleading results (e.g. Australia 0.05%).

const IMG = "/rankings/largest-countries-by-area-2026";
const UN = "UN Demographic Yearbook 2023 (total area); World Bank (land area, population)";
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
    "Russia is almost twice the size of No. 2 Canada. Together, the 10 largest countries cover about 57% of the world's land outside Antarctica.",
  twitterTitle: "The 10 Largest Countries in the World by Area",
  twitterDescription:
    "Russia, Canada, the US, China and Brazil lead. See all 10, drawn to true scale, with the twist in the US vs China order.",

  eyebrow: "World",
  title: "The 10 Largest Countries in the World by Area",
  dek: "Ranked by total area, land plus lakes and rivers. Russia is in a league of its own, and the order of No. 2 to No. 4 depends on how water is counted.",
  publishedDate: "December 7, 2026",
  lastUpdated: "December 7, 2026",
  dataPeriod: "UN Demographic Yearbook 2023 (area); World Bank 2024–2025 (land, population)",
  heroImage: {
    src: "/heroes/largest-countries-by-area-2026.webp",
    ogSrc: "/heroes/largest-countries-by-area-2026-og.png",
    alt: "The 10 largest countries by area drawn as squares to true scale, each square's area matching the country's area: Russia 17.1 million km², Canada 9.98 million, United States 9.83 million, China 9.6 million, Brazil 8.51 million, Australia 7.69 million, India 3.29 million, Argentina 2.80 million, Kazakhstan 2.72 million and Algeria 2.38 million.",
  },

  quickAnswer:
    "The largest country in the world is Russia, at 17,098,246 km² of total area, almost twice the size of No. 2 Canada (9,984,670 km²). The United States (9,833,517 km²) is third and China (9,600,000 km²) fourth, according to the UN Demographic Yearbook. Brazil, Australia, India, Argentina, Kazakhstan and Algeria complete the top 10.",
  introParagraph:
    "Flat world maps make northern countries look far bigger than they are, so this ranking uses the official areas instead. Total area counts land plus inland water such as lakes and rivers. All ten figures come from one table, the UN Demographic Yearbook, where each country's statistics office reports its own area. Together, the 10 largest countries cover 73,909,215 km², about 57% of the world's land outside Antarctica.",
  calloutBox: {
    label: "Land only? The order changes",
    body: "Count land alone (World Bank, 2024) and China moves up to No. 2 (9,388,210 km²), the United States stays No. 3 (9,147,420 km²) and Canada drops to No. 4 (8,788,700 km²), because so much of Canada is lakes. The other seven keep their places.",
  },

  chartTitle: "The 10 Largest Countries by Total Area (km²)",
  chartSource: "UN Demographic Yearbook 2023, Table 3 (surface area as reported by each country)",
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
      blurb: "The largest country in Africa. About 19.9 people live on each square kilometre.",
      standoutFact: "About nine-tenths of Algeria lies within the Sahara Desert. Russia could hold about 7.2 Algerias.",
      sourceTag: UN,
      image: { src: `${IMG}/algeria.webp`, width: 1200, height: 675, alt: "Sand dunes of the Sahara Desert in Algeria from above", author: "Fiontain", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Algeria_Sahara_Desert_Photo_From_Drone_5.jpg" },
    },
    {
      rank: 9, name: "Kazakhstan", earnings: "2,724,910 km²", category: "Asia", origin: "Land: 2,699,700 km² · Population: 20.8 million",
      countries: c("Kazakhstan", "kz"),
      blurb: "Spread across Central Asia's steppe, with about 7.6 people per square kilometre.",
      standoutFact: "The largest landlocked country in the world.",
      sourceTag: UN,
      image: { src: `${IMG}/kazakhstan.webp`, width: 1200, height: 674, alt: "Charyn Canyon in Kazakhstan", author: "Bgag", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Charyn_Canyon,_Kazakhstan_01.jpg" },
    },
    {
      rank: 8, name: "Argentina", earnings: "2,796,427 km²", category: "South America", origin: "Land: 2,736,690 km² · Population: 45.9 million",
      countries: c("Argentina", "ar"),
      blurb: "Argentina's UN figure includes the islands it reports and excludes its Antarctic claim. Its mainland figure, used by many other lists, is 2,780,400 km²; it is No. 8 either way.",
      standoutFact: "Aconcagua (6,961 m) in the Argentine Andes is the highest mountain on Earth outside Asia.",
      sourceTag: UN,
      image: { src: `${IMG}/argentina.webp`, width: 1200, height: 800, alt: "Perito Moreno Glacier in Patagonia, Argentina", author: "Luca Galuzzi (Lucag)", ...BYSA25, sourceUrl: "https://commons.wikimedia.org/wiki/File:Perito_Moreno_Glacier_Patagonia_Argentina_Luca_Galuzzi_2005.JPG" },
    },
    {
      rank: 7, name: "India", earnings: "3,287,263 km²", category: "Asia", origin: "Land: 2,973,190 km² · Population: 1.46 billion",
      countries: c("India", "in"),
      blurb: "By far the most crowded country in the top 10, with about 445 people per square kilometre. The figure is India's official total.",
      standoutFact: "It stretches from the Himalaya to the Thar Desert. Russia is about 5.2 times India's size.",
      sourceTag: UN,
      image: { src: `${IMG}/india.webp`, width: 1200, height: 800, alt: "Pangong Tso lake in Ladakh, India", author: "Neek-Theri", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Pangong_Tso_Lake_1.jpg" },
    },
    {
      rank: 6, name: "Australia", earnings: "7,692,024 km²", category: "Oceania", origin: "Land: 7,688,287 km² · Population: 27.6 million",
      countries: c("Australia", "au"),
      blurb: "The least crowded country in the top 10, with about 3.6 people per square kilometre.",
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
      blurb: "China reports a round 9,600,000 km² to the UN, excluding Hong Kong, Macao and Taiwan. On land alone it is No. 2 in the world.",
      standoutFact: "Its terrain runs from Mount Everest (8,849 m, on the border with Nepal) to the Turpan Depression, 154 m below sea level.",
      sourceTag: UN,
      image: { src: `${IMG}/china.webp`, width: 1200, height: 599, alt: "Sandstone pillars of Zhangjiajie, China", author: "chensiyuan", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:1_tianzishan_wulingyuan_zhangjiajie_2012.jpg" },
    },
    {
      rank: 3, name: "United States", earnings: "9,833,517 km²", category: "North America", origin: "Land: 9,147,420 km² · Population: 341.8 million",
      countries: c("United States", "us"),
      blurb: "The US total includes its coastal and territorial waters, while China's does not. Leave those waters out and the US would rank behind China; the UN, World Bank and CIA headline figures all put the US third.",
      standoutFact: "It holds both North America's highest point, Denali (6,190 m), and its lowest, Badwater Basin in Death Valley (86 m below sea level).",
      sourceTag: UN,
      image: { src: `${IMG}/united-states.webp`, width: 1200, height: 800, alt: "The Grand Canyon in Arizona", author: "Luca Galuzzi (Lucag)", ...BYSA25, sourceUrl: "https://commons.wikimedia.org/wiki/File:USA_09847_Grand_Canyon_Luca_Galuzzi_2007.jpg" },
    },
    {
      rank: 2, name: "Canada", earnings: "9,984,670 km²", category: "North America", origin: "Land: 8,788,700 km² · Population: 41.7 million",
      countries: c("Canada", "ca"),
      blurb: "After Australia, the least crowded country in the top 10, with about 4.2 people per square kilometre. So much of Canada is lakes that on land alone it falls to No. 4.",
      standoutFact: "Canada has more lakes than any other country, including Great Bear Lake (31,328 km²), the largest lake entirely inside Canada.",
      sourceTag: UN,
      image: { src: `${IMG}/canada.webp`, width: 1200, height: 900, alt: "Moraine Lake in Banff National Park, Canada", author: "Gorgo", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Moraine_Lake_17092005.jpg" },
    },
    {
      rank: 1, name: "Russia", earnings: "17,098,246 km²", category: "Europe and Asia", origin: "Land: 16,376,870 km² · Population: 143.5 million",
      countries: c("Russia", "ru"),
      blurb: "Almost twice the size of Canada, spanning Europe and Asia. Russia's reported total includes Crimea, which the UN General Assembly recognises as part of Ukraine.",
      standoutFact: "Lake Baikal in Siberia is the world's deepest lake (1,642 m) and holds about a fifth of the world's fresh surface water. The UK would fit inside Russia about 70 times.",
      sourceTag: UN,
      image: { src: `${IMG}/russia.webp`, width: 1200, height: 675, alt: "Olkhon Gate Strait on Lake Baikal, Russia", author: "Vyacheslav Argenberg", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Baikal,_Olkhon_Gate_Strait,_Lake_Baikal,_Russia.jpg" },
    },
  ],

  keyTakeaway: {
    stat: "17,098,246 km²",
    label: "Russia's total area, about 1.7 times No. 2 Canada",
    comparisonStat: "About 57%",
    comparisonLabel: "of the world's land outside Antarctica is in these 10 countries (73,909,215 km²)",
    note: "Including Antarctica in the world total (about 148.9 million km²), the 10 largest countries cover about half of Earth's land (49.6%).",
  },

  sourceNote: {
    dataPeriod: "UN Demographic Yearbook 2023 (area); World Bank 2024 (land area) and 2025 (population)",
    lastUpdated: "December 7, 2026",
    sources:
      "UN Statistics Division, Demographic Yearbook 2023, Table 3 (surface area) and Table 1 (world land area); World Bank World Development Indicators: Land area (AG.LND.TOTL.K2, 2024) and Population (SP.POP.TOTL, 2025)",
    methodology:
      "Countries are ranked by total area (land plus inland water such as lakes and rivers), using one table for all ten: the UN Demographic Yearbook 2023, which prints the area each country's statistics office reports. We did not use the World Bank's 'surface area' series for the ranking because it also counts some coastal waterways; for Canada it gives 15,634,410 km², far above the 9,984,670 km² published by the UN, Statistics Canada and the CIA. The top 10 and their order are the same under either source. Land areas are from the World Bank (FAO data, 2024). The United States total includes coastal and territorial waters while China's does not, so on comparable bases China would rank third; all three main sources (UN, World Bank, CIA) put the United States third on their published totals. Figures are as reported by each country, following the UN's footnotes: India's total is its official figure for its claimed boundaries; Russia's includes Crimea; China's excludes Hong Kong, Macao and Taiwan; Argentina's includes the islands it reports and excludes Antarctica. Greenland (2,166,086 km²) is a territory of Denmark, not a country, so it is not ranked. Shares of world land use the Yearbook's world land total of 130,094,000 km², which excludes Antarctica. Population density and size comparisons are Viszlyn calculations.",
    sourceLinks: [
      { label: "UN Demographic Yearbook 2023, Table 3: population and surface area", href: "https://unstats.un.org/unsd/demographic-social/products/dyb/documents/dyb2023/Table03.pdf" },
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
      answer: "On published totals, yes: 9,833,517 km² against 9,600,000 km² (UN Demographic Yearbook). But the US total includes coastal and territorial waters and China's does not. On land alone, China is bigger: 9,388,210 km² against 9,147,420 km².",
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
      answer: "Together they cover 73,909,215 km², about 57% of the world's land outside Antarctica (UN figure of 130,094,000 km²), or about half of all land if Antarctica is included.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Countries With the Most Lakes", href: "/rankings/countries-with-most-lakes-2026" },
    { title: "The 10 Highest Mountains in the World", href: "/rankings/highest-mountains-world-2026" },
    { title: "The 15 Most Populous Countries in the World in 2026", href: "/rankings/most-populous-countries-2026" },
  ],
};
