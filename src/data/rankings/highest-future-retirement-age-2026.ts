import { RankingArticle } from "./types";

const SRC = "OECD, Pensions at a Glance 2025 (future normal retirement age, men, entering work at 22 in 2024)";
const IMG = "/rankings/highest-future-retirement-age-2026";
const OECD_CH3 =
  "https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/future-retirement-ages_23752280.html";

export const highestFutureRetirementAge2026: RankingArticle = {
  slug: "highest-future-retirement-age-2026",

  metaTitle: "Retirement Age by Country: Where People Will Retire Latest (OECD 2025) | Viszlyn",
  metaDescription:
    "Future retirement age by country: Denmark 74, Estonia 71, Italy, the Netherlands and Sweden 70. Canada stays at 65. The OECD ranking for people starting work today.",
  ogTitle: "The Countries Where People Will Retire Latest",
  ogDescription:
    "Someone starting work in Denmark today faces a retirement age of 74 under current law. Canada stays at 65. The OECD's future retirement ages, ranked.",
  twitterTitle: "Ranked: Future Retirement Age by Country (OECD)",
  twitterDescription:
    "Denmark 74. Estonia 71. Italy, the Netherlands and Sweden 70. The OECD average rises from 64.7 to 66.4. Canada: 65, with no rise planned.",

  eyebrow: "Money",
  title: "The Countries Where People Will Retire Latest",
  dek: "The age at which today's young workers can get a full pension under current law, according to the OECD. Denmark tops the list at 74; Canada stays at 65.",
  publishedDate: "December 17, 2026",
  lastUpdated: "December 17, 2026",
  dataPeriod: "OECD Pensions at a Glance 2025: people entering the labour market at age 22 in 2024",
  heroImage: {
    src: "/heroes/highest-future-retirement-age-2026.webp",
    ogSrc: "/heroes/highest-future-retirement-age-2026-og.png",
    alt: "An age ruler from 61 to 75 with each OECD country's flag stacked at its future normal retirement age for men starting work at 22 in 2024: Denmark 74; Estonia 71; Italy, the Netherlands and Sweden 70; Slovakia 69; Finland, Portugal and the UK 68; eight countries at 67; Greece and Ireland 66; sixteen countries including Canada at 65; Colombia, Luxembourg and Slovenia 62. OECD average 66.4.",
  },

  quickAnswer:
    "Denmark will have the highest retirement age in the OECD: someone who starts working there at 22 in 2024 faces a normal retirement age of 74 under current law, because Denmark links its pension age to life expectancy. Estonia follows at 71, then Italy, the Netherlands and Sweden at 70. Canada's normal retirement age stays at 65, below the OECD average of 66.4 years for men.",
  introParagraph:
    "Retirement ages are going up across much of the developed world. The OECD's Pensions at a Glance 2025 report calculates the \"normal retirement age\" for someone who enters the labour market at 22 in 2024 and completes an uninterrupted full career. It is the age at which that person can receive all mandatory pension components without a reduction, applying each country's legislation as of September 2025. Those workers would retire around the late 2060s. This ranking uses that future age for men; in 32 of the 38 OECD countries, the age is the same for women.",
  calloutBox: {
    label: "Where Canada ranks",
    body: "In the OECD's comparison for people retiring in 2024, Canada's normal retirement age is 65 for both men and women. The OECD also projects no legislated increase for people entering the labour market in 2024. That puts Canada in a 16-way tie at No. 20 of 38 OECD countries, below the future OECD average of 66.4 years for men and 65.9 for women. The OECD also finds that Canada has the largest penalty for taking a pension early: 7.2% for each year before the normal age, against an OECD average of 4.4%.",
  },
  extraCallouts: [
    {
      label: "Today vs tomorrow",
      body: "For people retiring in 2024, the OECD average normal retirement age was 64.7 years for men and 63.9 for women. For those entering the labour market in 2024, it rises to 66.4 and 65.9. More than half of OECD countries will raise their normal retirement age under current legislation.",
    },
  ],

  chartTitle: "Future normal retirement age, men entering work at 22 in 2024",
  chartSource: SRC,
  chartTapNote: "Ages under current law, including legislated links to life expectancy. Tied countries share a rank. Tap any entry to jump to its details below.",
  entryValueLabel: "Future retirement age:",
  openEntries: 10,
  chartItems: [
    { rank: 1, name: "Denmark", value: "74", raw: 74 },
    { rank: 2, name: "Estonia", value: "71", raw: 71 },
    { rank: 3, rankLabel: "=3", name: "Italy", value: "70", raw: 70 },
    { rank: 3, rankLabel: "=3", name: "Netherlands", value: "70", raw: 70 },
    { rank: 3, rankLabel: "=3", name: "Sweden", value: "70", raw: 70 },
    { rank: 6, name: "Slovak Republic", value: "69", raw: 69 },
    { rank: 7, rankLabel: "=7", name: "Finland", value: "68", raw: 68 },
    { rank: 7, rankLabel: "=7", name: "Portugal", value: "68", raw: 68 },
    { rank: 7, rankLabel: "=7", name: "United Kingdom", value: "68", raw: 68 },
    { rank: 10, rankLabel: "=10", name: "8 countries tied (US, Germany, Australia and more)", value: "67", raw: 67 },
  ],

  detailedEntries: [
    {
      rank: 10,
      rankLabel: "=10",
      name: "Eight countries tied at 67",
      earnings: "67 years (men)",
      category: "Mixed",
      origin: "Australia, Belgium, Czechia, Germany, Iceland, Norway, United States, Israel",
      blurb: "Eight countries share a future normal retirement age of 67 for men: Australia, Belgium, Czechia, Germany, Iceland, Norway, the United States and Israel. In seven of them the age is the same for women; in Israel it is 65 for women.",
      standoutFact: "Norway is legislating a link to life expectancy that is not yet included in its 67, so its future age could rise further, the OECD notes.",
      sourceTag: SRC,
      image: { src: `${IMG}/germany.webp`, width: 1200, height: 750, alt: "Berlin's Mitte district along the River Spree, with the TV tower in the distance", author: "ArildV", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Berlin_Mitte_June_2023_01.jpg" },
    },
    {
      rank: 7,
      rankLabel: "=7",
      name: "United Kingdom",
      earnings: "68 years",
      category: "Europe",
      origin: "Men and women: 68",
      blurb: "Under current UK legislation, someone entering the labour market at 22 in 2024 would reach a normal retirement age of 68, for both men and women.",
      standoutFact: "The UK has the highest future retirement age among the G7 countries outside Italy.",
      sourceTag: SRC,
      image: { src: `${IMG}/united-kingdom.webp`, width: 1200, height: 446, alt: "London skyline along the River Thames at sunset", author: "Diliff", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:London_Thames_Sunset_panorama_-_Feb_2008.jpg" },
    },
    {
      rank: 7,
      rankLabel: "=7",
      name: "Portugal",
      earnings: "68 years",
      category: "Europe",
      origin: "Men and women: 68",
      blurb: "Portugal's future normal retirement age is 68 for both men and women. Its pension age rises with two-thirds of the gains in life expectancy.",
      standoutFact: "Portugal is one of nine OECD countries that link the retirement age to life expectancy.",
      sourceTag: SRC,
      image: { src: `${IMG}/portugal.webp`, width: 1200, height: 675, alt: "Alfama rooftops and the Tagus river in Lisbon", author: "Dale Cruse", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Alfama_Rooftops_and_Tagus_River_View,_Lisbon_(54733828355).jpg" },
    },
    {
      rank: 7,
      rankLabel: "=7",
      name: "Finland",
      earnings: "68 years",
      category: "Europe",
      origin: "Men and women: 68",
      blurb: "Finland's future normal retirement age is 68 for both men and women, based on a link that passes two-thirds of life-expectancy gains into the retirement age.",
      standoutFact: "Finland, the Netherlands, Portugal and Sweden all use the same two-thirds link to life expectancy.",
      sourceTag: SRC,
      image: { src: `${IMG}/finland.webp`, width: 1200, height: 731, alt: "Helsinki's South Harbour with the cathedral on the skyline", author: "Ввласенко", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ferry_terminal_South_Harbour._Helsinki,_Finland.jpg" },
    },
    {
      rank: 6,
      name: "Slovak Republic",
      earnings: "69 years",
      category: "Europe",
      origin: "Men and women: 69",
      blurb: "The Slovak Republic's future normal retirement age is 69 for both men and women. Its retirement age is fully linked to life expectancy.",
      standoutFact: "Slovakia is one of five OECD countries where all gains in life expectancy pass into the retirement age.",
      sourceTag: SRC,
      image: { src: `${IMG}/slovak-republic.webp`, width: 1200, height: 800, alt: "Bratislava skyline with the Danube, the New Bridge and Bratislava Castle", author: "Frettie", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Danube_in_Bratislava_skyline,_New_Bridge,_Bratislava_Castle_in_Bratislava,_Bratislava_I_District.jpg" },
    },
    {
      rank: 3,
      rankLabel: "=3",
      name: "Sweden",
      earnings: "70 years",
      category: "Europe",
      origin: "Men and women: 70",
      blurb: "Sweden's future normal retirement age is 70 for both men and women, based on a two-thirds link to life expectancy.",
      standoutFact: "Sweden, Italy and the Netherlands share third place at 70.",
      sourceTag: SRC,
      image: { src: `${IMG}/sweden.webp`, width: 1200, height: 604, alt: "Stockholm skyline across the water", author: "Tony Webster", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Stockholm_Skyline_(15189547020).jpg" },
    },
    {
      rank: 3,
      rankLabel: "=3",
      name: "Netherlands",
      earnings: "70 years",
      category: "Europe",
      origin: "Men and women: 70",
      blurb: "The Netherlands' future normal retirement age is 70 for both men and women. The country changed from a full link to life expectancy to a two-thirds link in 2019.",
      standoutFact: "Under the two-thirds link, the retirement age rises by two-thirds of any gain in life expectancy.",
      sourceTag: SRC,
      image: { src: `${IMG}/netherlands.webp`, width: 1200, height: 899, alt: "A canal bridge beside the Hortus Botanicus in Amsterdam", author: "Agnes Monkelbaan", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Hortus_Botanicus_Amsterdam._(actm.).jpg" },
    },
    {
      rank: 3,
      rankLabel: "=3",
      name: "Italy",
      earnings: "70 years",
      category: "Europe",
      origin: "Men and women: 70",
      blurb: "Italy's future normal retirement age is 70 for both men and women, assuming its full link to life expectancy is applied. The OECD notes the link was suspended from 2019 to 2026 and is due to be restored in 2027.",
      standoutFact: "Italy has the highest future retirement age of the G7 countries.",
      sourceTag: SRC,
      image: { src: `${IMG}/italy.webp`, width: 1200, height: 800, alt: "The Colosseum in Rome", author: "William John Gauthier", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Colosseum_(52188825103).jpg" },
    },
    {
      rank: 2,
      name: "Estonia",
      earnings: "71 years",
      category: "Europe",
      origin: "Men and women: 71",
      blurb: "Estonia's normal retirement age rises from 64.8 today to 71 for people starting work in 2024, because its retirement age is fully linked to life expectancy.",
      standoutFact: "That is an increase of more than six years, one of the largest in the OECD.",
      sourceTag: SRC,
      image: { src: `${IMG}/estonia.webp`, width: 1200, height: 801, alt: "Tallinn's old town at sunrise", author: "Hendrik Mändla", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Tallinna_vanalinn_päikesetõusu_ajal.jpg" },
    },
    {
      rank: 1,
      name: "Denmark",
      earnings: "74 years",
      category: "Europe",
      origin: "Men and women: 74",
      blurb: "Denmark's normal retirement age for people retiring in 2024 is 67. For someone entering the labour market at 22 in 2024, the OECD projects an age of 74, the highest in the OECD, assuming Denmark continues to pass all gains in life expectancy into its retirement age.",
      standoutFact: "74 is a projection: Danish law currently sets the retirement age at 70 from 2040, and there is debate about softening the link after that, the OECD notes.",
      sourceTag: SRC,
      image: { src: `${IMG}/denmark.webp`, width: 1200, height: 666, alt: "Colourful houses and boats along Nyhavn in Copenhagen", author: "Jakub Hałun", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Nyhavn,_Copenhagen,_20220618_1725_7350.jpg" },
    },
  ],

  keyTakeaway: {
    stat: "74",
    label: "Denmark's future normal retirement age, the highest in the OECD",
    comparisonStat: "65",
    comparisonLabel: "Canada's normal retirement age for people retiring in 2024 and for those entering work in 2024",
    note: "The countries at the top all link their pension age to life expectancy, so their future ages are projections that assume current law is applied. At the bottom, Colombia, Luxembourg and Slovenia stay at 62 for men. Six countries still have a lower age for women on this measure: Colombia, Poland, Hungary, Costa Rica, Türkiye and Israel.",
  },

  sourceNote: {
    dataPeriod: "OECD Pensions at a Glance 2025 (published November 27, 2025): people entering the labour market at age 22 in 2024",
    lastUpdated: "December 17, 2026",
    sources:
      "OECD, Pensions at a Glance 2025, Chapter 3: future normal retirement ages (Table 3.6 and Figure 3.8; OECD indicator FRPLF22), for all 38 OECD member countries. Canada's actual average retirement age in the FAQ comes from a different source: Statistics Canada, Labour Force Survey, Table 14-10-0060-01.",
    methodology:
      "The OECD defines the normal retirement age as the age at which a person who works full-time from age 22 can receive all pension components without penalty. The future age applies each country's legislation as of September 2025, including legislated links to life expectancy, to someone entering the labour market at 22 in 2024. Countries are ranked by the age for men; tied countries share a rank. These are not the ages at which people retire today.",
    sourceLinks: [
      { label: "OECD, Pensions at a Glance 2025: Future retirement ages (Chapter 3)", href: OECD_CH3 },
      { label: "OECD press release, November 2025", href: "https://www.oecd.org/en/about/news/press-releases/2025/11/rapidly-ageing-populations-will-continue-to-put-pressure-on-pension-systems.html" },
      { label: "OECD, Pensions at a Glance 2025: Current retirement ages", href: "https://www.oecd.org/en/publications/pensions-at-a-glance-2025_e40274c1-en/full-report/current-retirement-ages_0f63b747.html" },
      { label: "Statistics Canada, Table 14-10-0060-01: Retirement age by class of worker", href: "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410006001" },
    ],
  },

  faqItems: [
    {
      question: "Which country has the highest retirement age?",
      answer:
        "Denmark. For someone who starts working at 22 in 2024, Denmark's normal retirement age is 74 under current law, the highest in the OECD. Estonia is next at 71, then Italy, the Netherlands and Sweden at 70. Denmark's figure assumes its link to life expectancy keeps applying; Danish law currently sets the age at 70 from 2040.",
    },
    {
      question: "What is the retirement age in Canada?",
      answer:
        "Canada's normal retirement age is 65 for men and women, and the OECD shows no legislated increase for people starting work now. That puts Canada below the future OECD average of 66.4 years for men and 65.9 for women.",
    },
    {
      question: "At what age do Canadians actually retire?",
      answer:
        "This is a different measure from the OECD ranking. According to Statistics Canada's Labour Force Survey, the average age at which Canadians retired in 2025 was 65.4 (median 65.3), up from 63.9 in 2015. Public-sector employees retired at 62.6 on average, private-sector employees at 66.0 and the self-employed at 68.4.",
    },
    {
      question: "Why are retirement ages going up?",
      answer:
        "Mainly because people live longer and populations are ageing. Nine OECD countries link their retirement age to life expectancy: Denmark, Estonia, Greece, Italy and the Slovak Republic fully, and Finland, the Netherlands, Portugal and Sweden by two-thirds. More than half of OECD countries will raise their normal retirement age under current legislation.",
    },
    {
      question: "Which OECD countries have the lowest future retirement age?",
      answer:
        "Colombia, Luxembourg and Slovenia, at 62 for men. Colombia's age for women is 57. In Slovenia, for example, a full pension is available at 62 with 40 years of contributions, even though its statutory retirement age is rising to 67 by 2035.",
    },
    {
      question: "Is the retirement age the same for men and women?",
      answer:
        "In 32 of the 38 OECD countries, yes. Six still have a lower future age for women: Colombia (62 for men, 57 for women), Poland (65 and 60), Hungary (65 and 62), Costa Rica and Türkiye (65 and 63) and Israel (67 and 65).",
    },
  ],

  relatedLinks: [
    { title: "How Much CPP Will You Get at 60, 65 or 70 in 2027?", href: "/rankings/cpp-amount-by-age-2027" },
    { title: "The 10 Best Countries to Retire In (2026)", href: "/rankings/best-countries-to-retire-2026" },
    { title: "The 15 Countries Where People Live the Longest", href: "/rankings/longest-life-expectancy-countries-2026" },
    { title: "The 10 Highest Average Salaries by Country (2026)", href: "/rankings/highest-average-salaries-by-country-2026" },
    { title: "The 10 Highest National Minimum Wages Among Countries Reviewed in 2026", href: "/rankings/highest-minimum-wage-by-country-2026" },
  ],
};
