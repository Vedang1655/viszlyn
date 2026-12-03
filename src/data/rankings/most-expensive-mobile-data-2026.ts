import { RankingArticle } from "./types";

const SRC = "Broadband Genie, Global Mobile Data Price League 2026 (median price of 1 GB, July 2026)";
const IMG = "/rankings/most-expensive-mobile-data-2026";

export const mostExpensiveMobileData2026: RankingArticle = {
  slug: "most-expensive-mobile-data-2026",

  metaTitle: "The 10 Most Expensive Places for Mobile Data (2026) | Viszlyn",
  metaDescription:
    "1 GB of mobile data costs a median $11.06 on Saba and $9.28 in Turkmenistan, but $0.85 in Canada and $0.06 in India. The 10 most expensive places for mobile data in 2026.",
  ogTitle: "The 10 Most Expensive Countries for Mobile Data (2026)",
  ogDescription:
    "Canada pays about 14 times India's price for 1 GB of mobile data, and about 1.4 times the US price. The world's most expensive mobile data, ranked.",
  twitterTitle: "Ranked: The Most Expensive Mobile Data in the World (2026)",
  twitterDescription:
    "Saba $11.06 per GB. Turkmenistan $9.28. Canada $0.85 (129th of 234). India $0.06. The 2026 mobile data price league.",

  eyebrow: "Tech",
  title: "The 10 Most Expensive Countries and Territories for Mobile Data (2026)",
  dek: "On the Caribbean island of Saba, 1 GB of mobile data costs a median $11.06. In Canada it is $0.85, about 14 times India's price and about 1.4 times what Americans pay.",
  publishedDate: "December 2, 2026",
  lastUpdated: "December 2, 2026",
  dataPeriod: "Broadband Genie, Global Mobile Data Price League 2026 (prices collected July 6-10, 2026; converted to US dollars on July 14, 2026)",
  heroImage: {
    src: "/heroes/most-expensive-mobile-data-2026.webp",
    ogSrc: "/heroes/most-expensive-mobile-data-2026-og.png",
    alt: "Bar chart of the median price of 1 GB of mobile data: Saba $11.06, Turkmenistan $9.28, Turks and Caicos $7.50, Kiribati $6.98, Macau $6.88, Rwanda $5.52, Greenland $5.34, Argentina $5.07, Bahamas $5.00 and Sint Eustatius $5.00, compared on the same scale with Canada $0.85, the US $0.60 and India $0.06.",
  },

  quickAnswer:
    "The most expensive place in the world for mobile data is Saba, a Caribbean island that is part of the Netherlands, where 1 GB costs a median $11.06. Turkmenistan is the most expensive sovereign country, at $9.28 per GB. In Canada, 1 GB costs a median $0.85 (129th of 234), compared with $0.60 in the United States and $0.06 in India. The cheapest is Syria, at $0.01.",
  introParagraph:
    "This ranking uses Broadband Genie's Global Mobile Data Price League 2026, which compared 3,446 SIM-only mobile plans in 234 countries, nations and territories between July 6 and 10, 2026, and converted every price to US dollars on July 14. For each place, the study calculates the price of 1 GB on each eligible plan and ranks the results by their median: the middle value when the prices are ordered from lowest to highest. This reduces the influence of unusually cheap or expensive plans. The publisher's page calls this the \"average\" cost, but its data file shows the figures are medians. Half of this top 10 are territories rather than independent countries, and several rest on only a handful of plans. These are nominal prices, not affordability scores: the study does not adjust for local incomes, purchasing power or how much people typically spend on mobile service.",
  calloutBox: {
    label: "How much does mobile data cost in Canada?",
    body: "A median of $0.85 per GB (C$1.20 in Canadian dollars), based on 19 SIM-only plans. That ranks Canada 129th of 234: more expensive than more than half of the countries and territories in the study, and above the median of all 234 published prices (about $0.75). Canadians pay about 1.4 times the US price ($0.60, 94th) and about 14 times India's ($0.06, 7th cheapest). The UK is much cheaper, at $0.27 (46th).",
  },

  chartTitle: "Median price of 1 GB of mobile data, July 2026 (US$)",
  chartSource: "Broadband Genie, Global Mobile Data Price League 2026",
  chartTapNote: "Tap any country or territory to see its details below.",
  entryValueLabel: "Median price of 1 GB:",
  chartItems: [
    { rank: 1, name: "Saba", value: "$11.06", raw: 11.06, countries: [{ name: "Saba", flagCode: "nl" }] },
    { rank: 2, name: "Turkmenistan", value: "$9.28", raw: 9.28, countries: [{ name: "Turkmenistan", flagCode: "tm" }] },
    { rank: 3, name: "Turks and Caicos Islands", value: "$7.50", raw: 7.5, countries: [{ name: "Turks and Caicos Islands", flagCode: "tc" }] },
    { rank: 4, name: "Kiribati", value: "$6.98", raw: 6.98, countries: [{ name: "Kiribati", flagCode: "ki" }] },
    { rank: 5, name: "Macau", value: "$6.88", raw: 6.88, countries: [{ name: "Macau", flagCode: "mo" }] },
    { rank: 6, name: "Rwanda", value: "$5.52", raw: 5.52, countries: [{ name: "Rwanda", flagCode: "rw" }] },
    { rank: 7, name: "Greenland", value: "$5.34", raw: 5.34, countries: [{ name: "Greenland", flagCode: "gl" }] },
    { rank: 8, name: "Argentina", value: "$5.07", raw: 5.07, countries: [{ name: "Argentina", flagCode: "ar" }] },
    { rank: 9, name: "Bahamas", value: "$5.00", raw: 5.0, countries: [{ name: "Bahamas", flagCode: "bs" }] },
    { rank: 10, name: "Sint Eustatius", value: "$5.00", raw: 5.0, countries: [{ name: "Sint Eustatius", flagCode: "nl" }] },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "Sint Eustatius",
      earnings: "$5.00 per GB",
      category: "Caribbean",
      origin: "A special municipality of the Netherlands · 3 plans sampled",
      blurb:
        "Sint Eustatius, a small Caribbean island that is part of the Netherlands, has a median price of $5.00 per GB. It is ranked 10th, just behind the Bahamas at the same published price.",
      standoutFact:
        "The figure rests on just 3 SIM-only plans, the joint-smallest sample in the top 10.",
      sourceTag: SRC,
      countries: [{ name: "Sint Eustatius", flagCode: "nl" }],
      image: { src: `${IMG}/sint-eustatius.webp`, width: 1200, height: 900, alt: "The Quill volcano rising above green fields on Sint Eustatius", author: "GIS Statia", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:A_view_on_the_Quill,_seen_from_the_Atlantic_side_of_the_island_of_Sint_Eustatius.jpg", caption: "The Quill, Sint Eustatius." },
    },
    {
      rank: 9,
      name: "Bahamas",
      earnings: "$5.00 per GB",
      category: "Caribbean",
      origin: "25 plans sampled, the most in the top 10",
      blurb:
        "The Bahamas has a median price of $5.00 per GB, the same published price as Sint Eustatius. Broadband Genie's table places the Bahamas one spot higher.",
      standoutFact:
        "Its price comes from 25 SIM-only plans, the largest sample of any country in the top 10.",
      sourceTag: SRC,
      countries: [{ name: "Bahamas", flagCode: "bs" }],
      image: { src: `${IMG}/bahamas.webp`, width: 1200, height: 675, alt: "Aerial view of cruise ships docked in Nassau harbour, Bahamas", author: "Jcofilms", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Nassau-Harbour-Cruise-Ships-Aerial-Bahamas.jpg", caption: "Nassau harbour, Bahamas." },
    },
    {
      rank: 8,
      name: "Argentina",
      earnings: "$5.07 per GB",
      category: "South America",
      origin: "13 plans sampled",
      blurb:
        "Argentina has a median price of $5.07 per GB, the highest of any country in South America.",
      standoutFact:
        "Argentina is the only South American country in the top 10.",
      sourceTag: SRC,
      countries: [{ name: "Argentina", flagCode: "ar" }],
      image: { src: `${IMG}/argentina.webp`, width: 1200, height: 900, alt: "The Obelisco monument in Buenos Aires under a blue sky, with flower beds in front", author: "Cyro A. Silva", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Obelisco_-_Buenos_Aires_(8556495538).jpg", caption: "The Obelisco, Buenos Aires, Argentina." },
    },
    {
      rank: 7,
      name: "Greenland",
      earnings: "$5.34 per GB",
      category: "North America",
      origin: "An autonomous territory of Denmark · 3 plans sampled",
      blurb:
        "Greenland has a median price of $5.34 per GB, more than six times Canada's $0.85.",
      standoutFact:
        "The figure rests on only 3 SIM-only plans, the joint-smallest sample in the top 10.",
      sourceTag: SRC,
      countries: [{ name: "Greenland", flagCode: "gl" }],
      image: { src: `${IMG}/greenland.webp`, width: 1200, height: 675, alt: "A huge iceberg in the Ilulissat Icefjord, Greenland", author: "Christoph Strässler", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Iceberg_in_the_Ilulissat_Icefjord,_Greenland_(54066377302).jpg", caption: "Iceberg in the Ilulissat Icefjord, Greenland." },
    },
    {
      rank: 6,
      name: "Rwanda",
      earnings: "$5.52 per GB",
      category: "Africa",
      origin: "12 plans sampled",
      blurb:
        "Rwanda has a median price of $5.52 per GB, the highest in Africa.",
      standoutFact:
        "Rwanda is the only African country in the top 10.",
      sourceTag: SRC,
      countries: [{ name: "Rwanda", flagCode: "rw" }],
      image: { src: `${IMG}/rwanda.webp`, width: 1200, height: 800, alt: "Kigali, Rwanda's capital, at dusk with city lights below a full moon", author: "Adrien K", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Kigali2018.jpg", caption: "Kigali, Rwanda." },
    },
    {
      rank: 5,
      name: "Macau",
      earnings: "$6.88 per GB",
      category: "Asia",
      origin: "A special administrative region of China · 18 plans sampled",
      blurb:
        "Macau has a median price of $6.88 per GB, the highest in East Asia.",
      standoutFact:
        "Its price comes from 18 SIM-only plans, one of the larger samples in the top 10.",
      sourceTag: SRC,
      countries: [{ name: "Macau", flagCode: "mo" }],
      image: { src: `${IMG}/macau.webp`, width: 1200, height: 801, alt: "Macau's skyline lit up at night and reflected in the water", author: "kewl", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Macau_-_Skyline.jpg", caption: "Macau skyline at night." },
    },
    {
      rank: 4,
      name: "Kiribati",
      earnings: "$6.98 per GB",
      category: "Oceania",
      origin: "15 plans sampled",
      blurb:
        "Kiribati, a Pacific island nation, has a median price of $6.98 per GB. In local currency, that is A$10.00 per GB: Kiribati uses the Australian dollar.",
      standoutFact:
        "Kiribati is the only Pacific country in the top 10.",
      sourceTag: SRC,
      countries: [{ name: "Kiribati", flagCode: "ki" }],
      image: { src: `${IMG}/kiribati.webp`, width: 1200, height: 797, alt: "Marakei Atoll in Kiribati seen from space", author: "NASA", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Marakei_Atoll.jpg", caption: "Marakei Atoll, Kiribati, seen from space (NASA)." },
    },
    {
      rank: 3,
      name: "Turks and Caicos Islands",
      earnings: "$7.50 per GB",
      category: "Caribbean",
      origin: "A British Overseas Territory · 4 plans sampled",
      blurb:
        "The Turks and Caicos Islands have a median price of $7.50 per GB.",
      standoutFact:
        "The figure rests on only 4 SIM-only plans.",
      sourceTag: SRC,
      countries: [{ name: "Turks and Caicos Islands", flagCode: "tc" }],
      image: { src: `${IMG}/turks-and-caicos.webp`, width: 1200, height: 900, alt: "An empty white-sand beach and turquoise sea at Grace Bay, Providenciales", author: "Csouthard", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Grace_Bay_-_panoramio.jpg", caption: "Grace Bay, Turks and Caicos Islands." },
    },
    {
      rank: 2,
      name: "Turkmenistan",
      earnings: "$9.28 per GB",
      category: "Central Asia",
      origin: "4 plans sampled",
      blurb:
        "Turkmenistan has the most expensive mobile data of any sovereign country in the world, at $9.28 per GB. In local currency, the median is 32.50 manat per GB.",
      standoutFact:
        "The figure rests on only 4 SIM-only plans.",
      sourceTag: SRC,
      countries: [{ name: "Turkmenistan", flagCode: "tm" }],
      image: { src: `${IMG}/turkmenistan.webp`, width: 1200, height: 800, alt: "White marble apartment blocks along a wide road in Ashgabat, Turkmenistan", author: "Juris Paiders", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ashgabat_from_Sofitel_IMG_5379_(26018619592).jpg", caption: "Ashgabat, Turkmenistan." },
    },
    {
      rank: 1,
      name: "Saba",
      earnings: "$11.06 per GB",
      category: "Caribbean",
      origin: "A special municipality of the Netherlands · 8 plans sampled",
      blurb:
        "Saba, a tiny Caribbean island that is part of the Netherlands, has the most expensive mobile data in the world: a median of $11.06 per GB.",
      standoutFact:
        "That is about 13 times Canada's published median price ($0.85) and more than 1,100 times Syria's ($0.01), the lowest in the study.",
      sourceTag: SRC,
      countries: [{ name: "Saba", flagCode: "nl" }],
      image: { src: `${IMG}/saba.webp`, width: 1200, height: 793, alt: "The village of Windwardside below Mount Scenery on Saba", author: "Mike Roberts", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:View_over_Windwardside_and_Mt_Scenery,_Saba.jpg", caption: "Windwardside and Mount Scenery, Saba." },
    },
  ],

  keyTakeaway: {
    stat: "$11.06",
    label: "Median price of 1 GB of mobile data on Saba, the most expensive in the world",
    comparisonStat: "$0.01",
    comparisonLabel: "The price in Syria, the cheapest of 234 countries and territories",
    note: "The five lowest prices in the publisher's order are Syria ($0.01), Israel ($0.02), Singapore ($0.03), Iran ($0.04) and Kyrgyzstan ($0.05). Italy follows in sixth, also showing $0.05 after rounding, and India is seventh at $0.06. Canada ($0.85) is just above the median of all 234 published prices, about $0.75 per GB (our calculation).",
  },

  sourceNote: {
    dataPeriod: "Global Mobile Data Price League 2026: prices collected July 6-10, 2026, converted to US dollars on July 14, 2026",
    lastUpdated: "December 2, 2026",
    sources:
      "Broadband Genie (broadband.co.uk), Global Mobile Data Price League 2026, study page and full downloadable dataset; cross-checked against ISPreview's coverage of the study (September 2026)",
    methodology:
      "Places are ranked by the median price of 1 GB of mobile data on SIM-only plans, in US dollars, as published by Broadband Genie: 3,446 plans in 234 countries, nations and territories, collected July 6-10, 2026 from network operators and comparison sites in each country, and converted to US dollars on July 14, 2026. Unlimited plans are measured at the provider's fair-usage cap. Plans are not identical: they can differ in included call minutes, network technology and fair-usage limits, so the ranking compares the calculated price per GB, not equivalent service quality or network performance. The figures are nominal prices and are not adjusted for incomes or purchasing power. The publisher labels the figure an average on its page, but its dataset gives medians, so we call it the median. Places with fewer than two eligible plans were excluded by the publisher. Some entries are based on only three or four plans. These small samples make the figures less representative of the wider market, so their exact positions should be treated with caution. The Bahamas and Sint Eustatius share the same published price ($5.00) and are shown in the publisher's order. Comparisons between countries (such as Canada at about 14 times India's price) are our own calculations from the published figures, which are rounded to the cent. The median of the 234 published prices (about $0.75) is our calculation from the dataset; the publisher does not give a global average for 2026. This edition is not comparable with older Cable.co.uk studies, which used a different method.",
    sourceLinks: [
      { label: "Broadband Genie: Global Mobile Data Price League 2026", href: "https://www.broadband.co.uk/mobile-data-price-league" },
      { label: "Broadband Genie: full 2026 dataset (Google Sheets)", href: "https://docs.google.com/spreadsheets/d/1fpPatKFmOV4Zl9HIOcvGDGLo93kGU7bXb2rWHgyTtmQ" },
      { label: "ISPreview: Study ranks UK 46th globally for the average cost of mobile broadband data (September 2026)", href: "https://www.ispreview.co.uk/index.php/2026/09/study-ranks-uk-46th-globally-for-the-average-cost-of-mobile-broadband-data.html" },
    ],
  },

  faqItems: [
    {
      question: "Which country has the most expensive mobile data?",
      answer:
        "Saba, a Caribbean island that is part of the Netherlands, has the highest median price, at $11.06 per GB. Among independent countries, Turkmenistan is the most expensive, at $9.28 per GB.",
    },
    {
      question: "Is mobile data expensive in Canada?",
      answer:
        "Compared with most of the world, yes, but it is far from the top. Canada's median price is $0.85 per GB, 129th of 234 countries and territories. That is about 1.4 times the US price ($0.60) and about 14 times India's ($0.06).",
    },
    {
      question: "Which country has the cheapest mobile data?",
      answer:
        "Syria, at a median of $0.01 per GB, followed by Israel ($0.02), Singapore ($0.03), Iran ($0.04) and Kyrgyzstan ($0.05). India is 7th cheapest, at $0.06.",
    },
    {
      question: "How much does 1 GB of mobile data cost in India?",
      answer:
        "A median of $0.06 per GB, based on 21 plans, which makes India the 7th cheapest of 234 countries and territories.",
    },
    {
      question: "Does this ranking show where mobile data is least affordable?",
      answer:
        "No. It compares the nominal price of 1 GB across available SIM-only plans. It does not adjust for income, purchasing power or household spending, so a low price does not necessarily mean mobile data is affordable for everyone in that country.",
    },
    {
      question: "Why are so many small islands on this list?",
      answer:
        "Small places have few mobile networks and high costs per customer, and the study counts territories as well as countries. Several of these entries are based on only 3 or 4 plans, so their figures are less reliable than those for big countries.",
    },
  ],

  relatedLinks: [
    { title: "The Most Expensive Countries for Netflix: 25 Countries Compared (2026)", href: "/rankings/most-expensive-netflix-countries-2026" },
    { title: "The 10 Countries Where a Big Mac Costs the Most in 2026", href: "/rankings/big-mac-index-most-expensive-countries-2026" },
    { title: "The iPhone 18 Pro Price in 10 Countries, Ranked", href: "/rankings/iphone-18-pro-price-by-country-2026" },
    { title: "The 10 Costliest Cities in the World in 2026", href: "/rankings/costliest-cities-world-2026" },
    { title: "The 10 Best Countries to Live In (2026)", href: "/rankings/best-countries-to-live-in-2026" },
  ],
};
