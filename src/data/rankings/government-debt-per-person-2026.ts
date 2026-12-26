import { RankingArticle } from "./types";

const SRC = "IMF World Economic Outlook, October 2026 (per-person figure: Viszlyn calculation)";
const IMG = "/rankings/government-debt-per-person-2026";

export const governmentDebtPerPerson2026: RankingArticle = {
  slug: "government-debt-per-person-2026",

  metaTitle: "Government Debt Per Person by Country 2026: Top 10 (IMF) | Viszlyn",
  metaDescription:
    "Government debt per person by country in 2026: Singapore $181,566, the US $120,729 and Canada No. 5 at $69,481. The top 10, plus India's rank, from IMF data.",
  ogTitle: "The Countries With the Most Government Debt Per Person in 2026",
  ogDescription:
    "Singapore $181,566. United States $120,729. Canada No. 5 at $69,481. Government debt per person in 2026, from the IMF's October 2026 data.",
  twitterTitle: "Ranked: Government Debt Per Person by Country, 2026",
  twitterDescription:
    "The world average is about $15,031 per person. Singapore, the US, Belgium, Japan and Canada top the list (IMF, October 2026).",

  eyebrow: "Money",
  title: "The Countries With the Most Government Debt Per Person in 2026",
  dek: "Government debt divided by population, from the IMF's October 2026 figures. Singapore leads, the United States is second, and Canada ranks fifth.",
  publishedDate: "December 14, 2026",
  lastUpdated: "December 14, 2026",
  dataPeriod: "2026 projections, IMF World Economic Outlook (October 2026)",
  heroImage: {
    src: "/heroes/government-debt-per-person-2026-full.webp",
    ogSrc: "/heroes/government-debt-per-person-2026-og.png",
    alt: "Circles sized by government debt per person in 2026 (circle area matches the amount): Singapore $181,566, United States $120,729, Belgium $71,123, Japan $70,587, Canada $69,481, Italy $63,277, United Kingdom $62,331, France $60,966, Iceland $58,677 and Austria $55,222. Source: IMF World Economic Outlook, October 2026; Viszlyn calculation.",
  },

  quickAnswer:
    "Singapore has the most government debt per person in 2026: its projected gross government debt works out to about $181,566 per resident, based on the IMF's October 2026 World Economic Outlook. The United States is second at $120,729, followed by Belgium ($71,123), Japan ($70,587) and Canada ($69,481). Italy, the United Kingdom, France, Iceland and Austria complete the top 10. Across the whole world, government debt works out to about $15,031 per person. India ranks 119th of 187 economies at $2,285 per person. All figures are in US dollars.",
  introParagraph:
    "This ranking divides each economy's general government gross debt by its population. The IMF publishes debt as a share of GDP, GDP in US dollars and population, all as 2026 projections in its October 2026 World Economic Outlook. Viszlyn multiplied the debt ratio by GDP and divided by population. General government includes central, state or provincial, and local governments. This is gross debt, so it does not subtract the financial assets that governments hold. Rich countries tend to rank high, because a debt ratio applied to a large GDP per person gives a large figure per person. The ranking covers all 187 economies with all three IMF figures for 2026.",
  calloutBox: {
    label: "Where Canada and India rank",
    body: "Canada ranks fifth, with general government debt of about $69,481 per person in 2026, or 115.6% of GDP. The IMF's general government figure includes federal, provincial, territorial and local government debt, not just Ottawa's. Canada is $1,106 per person behind Japan and $6,204 ahead of Italy. India ranks 119th of 187 economies at $2,285 per person. Its debt ratio of 83.1% of GDP is higher than Austria's, but India's lower GDP per person keeps the per-person figure small. Ranks and gaps are Viszlyn calculations from the IMF figures.",
  },
  extraCallouts: [
    {
      label: "Why Singapore is No. 1",
      body: "Singapore's gross government debt is projected at 166.4% of GDP in 2026. Its Ministry of Finance says the majority of government borrowing is for non-spending purposes, including securities issued to the Central Provident Fund, the national pension scheme. Proceeds from these borrowings are invested rather than used for government spending. The Ministry says the government's financial assets are well in excess of its debt. This ranking uses gross debt, so it counts the liabilities without subtracting those assets.",
    },
  ],

  chartTitle: "General government gross debt per person, 2026 (US$)",
  chartSource: SRC,
  chartTapNote: "Debt per person = debt (% of GDP) × GDP (US$) ÷ population, all IMF 2026 projections (Viszlyn calculation). Tap any country to jump to its details below.",
  entryValueLabel: "Debt per person, 2026:",
  chartItems: [
    { rank: 1, name: "Singapore", value: "$181,566", raw: 181566 },
    { rank: 2, name: "United States", value: "$120,729", raw: 120729 },
    { rank: 3, name: "Belgium", value: "$71,123", raw: 71123 },
    { rank: 4, name: "Japan", value: "$70,587", raw: 70587 },
    { rank: 5, name: "Canada", value: "$69,481", raw: 69481 },
    { rank: 6, name: "Italy", value: "$63,277", raw: 63277 },
    { rank: 7, name: "United Kingdom", value: "$62,331", raw: 62331 },
    { rank: 8, name: "France", value: "$60,966", raw: 60966 },
    { rank: 9, name: "Iceland", value: "$58,677", raw: 58677 },
    { rank: 10, name: "Austria", value: "$55,222", raw: 55222 },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "Austria",
      earnings: "$55,222 per person",
      category: "Europe",
      origin: "Debt: 82.4% of GDP · Population: 9.2 million",
      blurb: "Austria's general government debt is projected at 82.4% of GDP in 2026, or about $55,222 for each of its 9.2 million residents.",
      standoutFact: "Spain has a higher debt ratio (97.6%) but ranks 19th per person, at $40,753, because its GDP per person is lower.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Economy_of_Austria",
      image: { src: `${IMG}/austria.webp`, width: 1200, height: 748, alt: "Vienna skyline across the Danube river", author: "Sohom Datta", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Vienna_skyline_across_the_Danube_river.jpg", caption: "Vienna, Austria, across the Danube." },
    },
    {
      rank: 9,
      name: "Iceland",
      earnings: "$58,677 per person",
      category: "Europe",
      origin: "Debt: 54.6% of GDP · Population: 0.4 million",
      blurb: "Iceland's debt ratio of 54.6% is the lowest in the top 10, but its high GDP per person puts it ninth per person.",
      standoutFact: "With about 398,000 people, Iceland is the only economy in the top 10 with fewer than 1 million residents.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Economy_of_Iceland",
      image: { src: `${IMG}/iceland.webp`, width: 1200, height: 801, alt: "View over Reykjavík from Hallgrímskirkja", author: "Jakub Hałun", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:View_of_Reykjav%C3%ADk_from_Hallgr%C3%ADmskirkja,_20230507_1229_5733.jpg", caption: "Reykjavík, Iceland." },
    },
    {
      rank: 8,
      name: "France",
      earnings: "$60,966 per person",
      category: "Europe",
      origin: "Debt: 118.5% of GDP · Population: 69.1 million",
      blurb: "France's general government debt is projected at 118.5% of GDP in 2026, or about $60,966 per person.",
      standoutFact: "France and the United Kingdom have almost the same population, and France's figure is $1,365 per person lower.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Economy_of_France",
      image: { src: `${IMG}/france.webp`, width: 1200, height: 800, alt: "Paris skyline with the Eiffel Tower at sunset", author: "Pedro Kümmel", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Eiffel_Tower_sunset_skyline_(Unsplash).jpg", caption: "Paris, France." },
    },
    {
      rank: 7,
      name: "United Kingdom",
      earnings: "$62,331 per person",
      category: "Europe",
      origin: "Debt: 102.0% of GDP · Population: 69.9 million",
      blurb: "The UK's general government debt is projected at 102.0% of GDP in 2026, about $62,331 per person.",
      standoutFact: "Six of the seven G7 countries are in the top 10. Germany is the exception, ranking 18th at $42,442 per person (64.6% of GDP).",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Economy_of_the_United_Kingdom",
      image: { src: `${IMG}/united-kingdom.webp`, width: 1200, height: 590, alt: "London skyline from Waterloo Bridge at dusk", author: "Diliff", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:London_Skyline_from_Waterloo_Bridge,_London,_UK_-_Diliff.jpg", caption: "London, United Kingdom, from Waterloo Bridge." },
    },
    {
      rank: 6,
      name: "Italy",
      earnings: "$63,277 per person",
      category: "Europe",
      origin: "Debt: 137.9% of GDP · Population: 58.9 million",
      blurb: "Italy's general government debt is projected at 137.9% of GDP in 2026, about $63,277 per person.",
      standoutFact: "Italy has the second-highest debt ratio in the top 10, after Japan.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Economy_of_Italy",
      image: { src: `${IMG}/italy.webp`, width: 1200, height: 800, alt: "The Colosseum in Rome", author: "William John Gauthier", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Colosseum_(52188825103).jpg", caption: "The Colosseum, Rome, Italy." },
    },
    {
      rank: 5,
      name: "Canada",
      earnings: "$69,481 per person",
      category: "North America",
      origin: "Debt: 115.6% of GDP · Population: 41.4 million",
      blurb: "Canada's general government debt, covering federal, provincial, territorial and local governments, is projected at 115.6% of GDP in 2026, about $69,481 per person.",
      standoutFact: "Canada is $1,106 per person behind Japan, even though Japan's debt ratio (199.4%) is much higher.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Economy_of_Canada",
      image: { src: `${IMG}/canada.webp`, width: 1200, height: 533, alt: "Toronto skyline at sunset from Snake Island", author: "Jchmrt", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Sunset_Toronto_Skyline_Panorama_Crop_from_Snake_Island.jpg", caption: "Toronto, Canada." },
    },
    {
      rank: 4,
      name: "Japan",
      earnings: "$70,587 per person",
      category: "Asia",
      origin: "Debt: 199.4% of GDP · Population: 122.7 million",
      blurb: "Japan has the highest debt ratio in the top 10, projected at 199.4% of GDP in 2026, or about $70,587 per person.",
      standoutFact: "Japan's government owes about $8.66 trillion in total, the third-largest amount after the United States and China (Viszlyn calculation).",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Economy_of_Japan",
      image: { src: `${IMG}/japan.webp`, width: 1200, height: 800, alt: "Tokyo skyline seen from Tokyo Skytree", author: "Ruthsic", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Tokyo_skyline_seen_from_Tokyo_Skytree.jpg", caption: "Tokyo, Japan, from Tokyo Skytree." },
    },
    {
      rank: 3,
      name: "Belgium",
      earnings: "$71,123 per person",
      category: "Europe",
      origin: "Debt: 109.8% of GDP · Population: 11.9 million",
      blurb: "Belgium's general government debt is projected at 109.8% of GDP in 2026, about $71,123 per person.",
      standoutFact: "Belgium is just $536 per person ahead of Japan, despite a debt ratio about 90 percentage points lower.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Economy_of_Belgium",
      image: { src: `${IMG}/belgium.webp`, width: 1200, height: 900, alt: "Brussels rooftops and the Town Hall spire at dusk", author: "Cayla (Wikivoyage)", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Brussels_skyline_gp.jpg", caption: "Brussels, Belgium." },
    },
    {
      rank: 2,
      name: "United States",
      earnings: "$120,729 per person",
      category: "North America",
      origin: "Debt: 126.8% of GDP · Population: 342.8 million",
      blurb: "US general government debt, including state and local governments, is projected at 126.8% of GDP in 2026, about $120,729 per person.",
      standoutFact: "In total, that is about $41.4 trillion, the most of any country and nearly twice China's $22.5 trillion (Viszlyn calculation).",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Economy_of_the_United_States",
      image: { src: `${IMG}/united-states.webp`, width: 1200, height: 600, alt: "Lower Manhattan skyline from Jersey City at night", author: "King of Hearts", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Lower_Manhattan_from_Jersey_City_September_2020_panorama.jpg", caption: "Lower Manhattan, New York, from Jersey City." },
    },
    {
      rank: 1,
      name: "Singapore",
      earnings: "$181,566 per person",
      category: "Asia",
      origin: "Debt: 166.4% of GDP · Population: 6.1 million",
      blurb: "Singapore's gross government debt is projected at 166.4% of GDP in 2026, about $181,566 per person, roughly 1.5 times the US figure.",
      standoutFact: "Singapore's Ministry of Finance says the majority of government borrowing is for non-spending purposes, and that the government's financial assets are well in excess of its debt.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Economy_of_Singapore",
      image: { src: `${IMG}/singapore.webp`, width: 1200, height: 675, alt: "Singapore's Central Business District skyline with Esplanade Bridge in the evening", author: "Basile Morin", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Skyline_of_the_Central_Business_District_of_Singapore_with_Esplanade_Bridge_in_the_evening.jpg", caption: "Singapore's Central Business District." },
    },
  ],

  keyTakeaway: {
    stat: "$181,566",
    label: "Singapore's gross government debt per person in 2026, the highest in the world",
    comparisonStat: "$15,031",
    comparisonLabel: "Government debt per person for the world as a whole (Viszlyn calculation from IMF world totals)",
    note: "The top 10 is made up of rich economies: six G7 countries plus Singapore, Belgium, Iceland and Austria. A high debt ratio alone does not put a country near the top. Sudan has the highest ratio in the October 2026 data, 334.4% of GDP, but ranks 123rd per person at $1,995 because its GDP per person is low. India's 83.1% ratio works out to $2,285 per person (119th). Figures are gross debt and do not subtract government assets.",
  },

  sourceNote: {
    dataPeriod: "2026 projections, IMF World Economic Outlook, October 2026",
    lastUpdated: "December 14, 2026",
    sources:
      "International Monetary Fund, World Economic Outlook (October 2026), via the IMF DataMapper: general government gross debt (% of GDP), GDP in current US dollars and population, all 2026. Singapore's borrowing purposes: Singapore Ministry of Finance.",
    methodology:
      "Debt per person (US$) = general government gross debt (% of GDP) ÷ 100 × GDP (US$ billions) ÷ population (millions) × 1,000. This is a Viszlyn calculation; the IMF does not publish debt per person. All three inputs are IMF projections for 2026 from the October 2026 World Economic Outlook, and the debt ratio is published to one decimal place, so per-person figures are approximate. General government covers central, state/provincial and local government. For cross-country comparability, the IMF adjusts the gross debt reported for Canada and the United States (as well as Australia and Hong Kong SAR) to exclude unfunded pension liabilities of government employees' defined-benefit pension plans. The IMF reports fiscal data for some economies, including Singapore and India, on a fiscal-year basis; the 2026 labels follow the IMF's reporting conventions. Gross debt does not subtract financial assets. Population is total population, including children. The ranking covers 187 economies with all three figures; Afghanistan, Ecuador, Eritrea, Lebanon, Senegal, Somalia, Syria, Venezuela, West Bank and Gaza, and Yemen are excluded because at least one 2026 figure is missing. The world figure uses the IMF's world aggregates (94.6% of GDP, GDP of $128,003.776 billion, population of 8,055.955 million). The IMF lists Taiwan as \"Taiwan Province of China\"; economies are named as in the IMF data.",
    sourceLinks: [
      { label: "IMF World Economic Outlook, October 2026 (primary source)", href: "https://www.imf.org/en/publications/weo/issues/2026/10/13/world-economic-outlook-october-2026" },
      { label: "IMF DataMapper: General government gross debt, % of GDP", href: "https://www.imf.org/external/datamapper/GGXWDG_NGDP@WEO" },
      { label: "IMF DataMapper: GDP, current prices (US$ billions)", href: "https://www.imf.org/external/datamapper/NGDPD@WEO" },
      { label: "IMF DataMapper: Population (millions)", href: "https://www.imf.org/external/datamapper/LP@WEO" },
      { label: "IMF Fiscal Monitor (April 2026), Methodological and Statistical Appendix", href: "https://www.imf.org/-/media/files/publications/fiscal-monitor/2026/april/english/msa.pdf" },
      { label: "Singapore Ministry of Finance: Our assets and liabilities", href: "https://www.mof.gov.sg/policies/reserves/our-assets-and-liabilities/" },
    ],
  },

  faqItems: [
    {
      question: "Which country has the most government debt per person?",
      answer:
        "Singapore, at about $181,566 per person in 2026, based on IMF figures. The United States is second at $120,729. Singapore's government says the majority of its borrowing is for non-spending purposes and that its financial assets exceed its debt. Gross debt alone therefore does not show Singapore's net asset position.",
    },
    {
      question: "How much government debt per person does Canada have?",
      answer:
        "About US$69,481 per person in 2026, fifth-highest in the world. That is based on the IMF's projection of Canada's general government gross debt at 115.6% of GDP, which includes federal, provincial, territorial and local governments.",
    },
    {
      question: "What is India's government debt per person?",
      answer:
        "About $2,285 per person in 2026, which ranks India 119th of 187 economies. India's general government debt is projected at 83.1% of GDP, but its GDP per person is much lower than in the countries at the top.",
    },
    {
      question: "What is US government debt per person?",
      answer:
        "US general government debt works out to about $120,729 per person in 2026, using the IMF's projection of 126.8% of GDP. This is the country's total general government gross debt divided by its population, not an amount personally owed by each American. It includes federal, state and local government debt.",
    },
    {
      question: "Why are poorer countries with high debt ratios not at the top?",
      answer:
        "Debt per person depends on both the debt ratio and the size of the economy per person. Sudan has the highest debt ratio in the October 2026 data, 334.4% of GDP, but ranks 123rd per person at about $1,995 because its GDP per person is low.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Countries with the Highest Government Debt Relative to GDP in 2026", href: "/rankings/highest-national-debt-to-gdp-2026" },
    { title: "The 25 Largest Economies in the World in 2026", href: "/rankings/largest-economies-world-2026" },
    { title: "The 20 Countries with the Highest GDP Per Capita in 2026", href: "/rankings/richest-countries-gdp-per-capita-2026" },
    { title: "The 10 Fastest-Growing Economies in 2026", href: "/rankings/fastest-growing-economies-2026" },
    { title: "The 10 Indian States With the Highest Debt (2025-26)", href: "/rankings/indian-states-highest-debt-2025-26" },
  ],
};
