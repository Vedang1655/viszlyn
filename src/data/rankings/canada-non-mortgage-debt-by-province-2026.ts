import { RankingArticle } from "./types";

const SRC = "Equifax Canada, Market Pulse Quarterly Consumer Credit Trends, Q3 2026";
const IMG = "/rankings/canada-non-mortgage-debt-by-province-2026";
const EQ_URL =
  "https://www.equifax.ca/about-equifax/newsroom/-/intlpress/rising-interest-rates-could-put-nearly-1-in-4-mortgage-holders-at-risk-of-added-financial-stress-as-mortgage-delinquencies-reach-13-year-high";

export const canadaNonMortgageDebtByProvince2026: RankingArticle = {
  slug: "canada-non-mortgage-debt-by-province-2026",

  metaTitle: "Average Non-Mortgage Debt by Province in Canada (Q3 2026) | Viszlyn",
  metaDescription:
    "Average non-mortgage debt per consumer by province: Newfoundland and Labrador leads at $26,266, then Alberta and PEI. Ontario is $23,869; Canada $23,282 (Equifax, Q3 2026).",
  ogTitle: "Average Non-Mortgage Debt by Province in Canada (2026)",
  ogDescription:
    "Newfoundland and Labrador $26,266. Alberta $25,584. Ontario $23,869. Average debt excluding mortgages, by province, Q3 2026 (Equifax).",
  twitterTitle: "Ranked: Canada's Provinces by Average Non-Mortgage Debt",
  twitterDescription:
    "The Canadian average is $23,282 per consumer, excluding mortgages. Newfoundland and Labrador is highest, Manitoba lowest (Equifax, Q3 2026).",

  eyebrow: "Money",
  title: "Average Non-Mortgage Debt by Province in Canada (2026)",
  dek: "Average debt per consumer, excluding mortgages, in the third quarter of 2026. Newfoundland and Labrador is highest, Manitoba is lowest, and every province rose from a year earlier.",
  publishedDate: "December 15, 2026",
  lastUpdated: "December 15, 2026",
  dataPeriod: "Q3 2026 (Equifax Canada, released November 24, 2026)",

  heroImage: {
    src: "/heroes/canada-non-mortgage-debt-by-province-2026.webp",
    ogSrc: "/heroes/canada-non-mortgage-debt-by-province-2026-og.png",
    alt: "Map of Canada with each province shaded by average non-mortgage debt per consumer in Q3 2026: Newfoundland and Labrador $26,266, Alberta $25,584, Prince Edward Island $25,565, Saskatchewan $24,490, New Brunswick $24,140, British Columbia $24,019, Ontario $23,869, Nova Scotia $22,971, Quebec $20,579 and Manitoba $19,403; Canada average $23,282. Territories: no data. Source: Equifax Canada Market Pulse, Q3 2026.",
  },
  quickAnswer:
    "Newfoundland and Labrador has the highest average non-mortgage debt in Canada: $26,266 per consumer in the third quarter of 2026, according to Equifax Canada. Alberta ($25,584) and Prince Edward Island ($25,565) are close behind. Ontario is seventh at $23,869, slightly above the Canadian average of $23,282. Manitoba has the lowest, at $19,403. Average non-mortgage debt rose in every province from a year earlier, fastest in Quebec (up 4.42%).",
  introParagraph:
    "This ranking uses Equifax Canada's Q3 2026 Market Pulse report on consumer credit, released on November 24, 2026. The figures are average debt per consumer excluding mortgages, in Canadian dollars, as measured by Equifax from its credit data. Equifax publishes the 10 provinces but not the territories. Equifax notes that the data reflect revised average debt figures, so readers should keep that revision in mind when comparing them with figures from earlier releases. Alongside the averages, Equifax reports how much each province's average changed from Q3 2025 and the share of balances that are 90 days or more past due.",
  calloutBox: {
    label: "Ontario is the only province where balance-based delinquency rose",
    body: "Ontario was the only province where the balance-based 90+ day non-mortgage delinquency rate increased year over year: it rose 2.66% to 1.87%. The rate fell in every other province. Alberta has the highest rate, 2.40%, and Quebec the lowest, 1.09%. Nationally, the balance-based rate eased to 1.71%, but the rate measured by number of accounts rose 3.04% to 1.83%, which Equifax says suggests a greater proportion of accounts are falling behind.",
  },
  extraCallouts: [
    {
      label: "What these figures cover",
      body: "Equifax describes these averages as debt excluding mortgages per consumer. Its Q3 2026 release does not list which products are included or define who counts as a consumer, so this article uses Equifax's own wording. In the same report, total Canadian consumer debt, including mortgages, reached $2.74 trillion, up 4.68% from a year earlier.",
    },
  ],

  chartTitle: "Average non-mortgage debt per consumer, Q3 2026 (C$)",
  chartSource: SRC,
  chartTapNote: "Canada average: $23,282. Equifax does not publish the territories. Tap any province to jump to its details below.",
  entryValueLabel: "Average non-mortgage debt:",
  chartItems: [
    { rank: 1, name: "Newfoundland and Labrador", value: "$26,266", raw: 26266 },
    { rank: 2, name: "Alberta", value: "$25,584", raw: 25584 },
    { rank: 3, name: "Prince Edward Island", value: "$25,565", raw: 25565 },
    { rank: 4, name: "Saskatchewan", value: "$24,490", raw: 24490 },
    { rank: 5, name: "New Brunswick", value: "$24,140", raw: 24140 },
    { rank: 6, name: "British Columbia", value: "$24,019", raw: 24019 },
    { rank: 7, name: "Ontario", value: "$23,869", raw: 23869 },
    { rank: 8, name: "Nova Scotia", value: "$22,971", raw: 22971 },
    { rank: 9, name: "Quebec", value: "$20,579", raw: 20579 },
    { rank: 10, name: "Manitoba", value: "$19,403", raw: 19403 },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "Manitoba",
      earnings: "$19,403",
      category: "Prairies",
      origin: "Change from Q3 2025: +2.47% · 90+ day delinquency: 1.72%",
      blurb: "Manitoba has the lowest average non-mortgage debt of any province, $19,403 per consumer in Q3 2026.",
      standoutFact: "That is $3,879 below the Canadian average of $23,282.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Manitoba",
      image: { src: `${IMG}/manitoba.webp`, width: 1200, height: 801, alt: "Winnipeg skyline in winter", author: "Quintin Soloviev", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Winnipeg_skyline_snowy.jpg", caption: "Winnipeg, Manitoba." },
    },
    {
      rank: 9,
      name: "Quebec",
      earnings: "$20,579",
      category: "Central Canada",
      origin: "Change from Q3 2025: +4.42% · 90+ day delinquency: 1.09%",
      blurb: "Quebec's average non-mortgage debt is $20,579, the second-lowest of any province, but it grew the fastest, up 4.42% in a year.",
      standoutFact: "Quebec also has the lowest 90+ day delinquency rate of any province, 1.09%. Montreal has the lowest average of the cities Equifax reports, $18,291.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Quebec",
      image: { src: `${IMG}/quebec.webp`, width: 1200, height: 768, alt: "Château Frontenac illuminated at night in Quebec City", author: "Wilfredo Rodríguez (Wilfredor)", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Chateau_Frontenac_illuminated_at_night_in_Quebec_City.jpg", caption: "Château Frontenac, Quebec City." },
    },
    {
      rank: 8,
      name: "Nova Scotia",
      earnings: "$22,971",
      category: "Atlantic Canada",
      origin: "Change from Q3 2025: +3.42% · 90+ day delinquency: 1.58%",
      blurb: "Nova Scotia's average non-mortgage debt is $22,971 per consumer, just below the Canadian average.",
      standoutFact: "Its 3.42% rise was the second-fastest of any province, after Quebec. Halifax averages $22,795.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Nova_Scotia",
      image: { src: `${IMG}/nova-scotia.webp`, width: 1200, height: 900, alt: "Halifax skyline across the harbour", author: "TylerInChicago", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Halifax_Skyline_2018.jpg", caption: "Halifax, Nova Scotia." },
    },
    {
      rank: 7,
      name: "Ontario",
      earnings: "$23,869",
      category: "Central Canada",
      origin: "Change from Q3 2025: +2.64% · 90+ day delinquency: 1.87%",
      blurb: "Ontario's average non-mortgage debt is $23,869 per consumer, $587 above the Canadian average.",
      standoutFact: "Toronto's average, $22,512, is $1,357 below the Ontario figure. Ontario was the only province where balance-based delinquency rose from a year earlier.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Ontario",
      image: { src: `${IMG}/ontario.webp`, width: 1200, height: 533, alt: "Toronto skyline at sunset from Snake Island", author: "Jchmrt", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Sunset_Toronto_Skyline_Panorama_Crop_from_Snake_Island.jpg", caption: "Toronto, Ontario." },
    },
    {
      rank: 6,
      name: "British Columbia",
      earnings: "$24,019",
      category: "West Coast",
      origin: "Change from Q3 2025: +2.67% · 90+ day delinquency: 1.56%",
      blurb: "British Columbia's average non-mortgage debt is $24,019 per consumer in Q3 2026.",
      standoutFact: "Vancouver's average, $24,960, is higher than the provincial figure.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/British_Columbia",
      image: { src: `${IMG}/british-columbia.webp`, width: 1200, height: 349, alt: "False Creek and downtown Vancouver from above", author: "Northwest", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:False_Creek,_Vancouver_(2025).jpg", caption: "False Creek, Vancouver, British Columbia." },
    },
    {
      rank: 5,
      name: "New Brunswick",
      earnings: "$24,140",
      category: "Atlantic Canada",
      origin: "Change from Q3 2025: +3.36% · 90+ day delinquency: 1.56%",
      blurb: "New Brunswick's average non-mortgage debt is $24,140 per consumer, up 3.36% in a year.",
      standoutFact: "Its balance-based delinquency rate fell 10.07% from a year earlier, one of the biggest improvements among the provinces.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/New_Brunswick",
      image: { src: `${IMG}/new-brunswick.webp`, width: 1200, height: 574, alt: "Skyline of Saint John, New Brunswick", author: "GURENMARKV", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Skyline_of_Saint_John,_New_Brunswick_in_2015_(cropped).jpg", caption: "Saint John, New Brunswick." },
    },
    {
      rank: 4,
      name: "Saskatchewan",
      earnings: "$24,490",
      category: "Prairies",
      origin: "Change from Q3 2025: +1.47% · 90+ day delinquency: 1.65%",
      blurb: "Saskatchewan's average non-mortgage debt is $24,490 per consumer in Q3 2026.",
      standoutFact: "Its 1.47% rise was the second-slowest of any province, after Alberta.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Saskatchewan",
      image: { src: `${IMG}/saskatchewan.webp`, width: 1200, height: 900, alt: "Saskatoon skyline above the South Saskatchewan River", author: "Terminalglow", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Saskatoon_City_Scape_Skyline.jpg", caption: "Saskatoon, Saskatchewan." },
    },
    {
      rank: 3,
      name: "Prince Edward Island",
      earnings: "$25,565",
      category: "Atlantic Canada",
      origin: "Change from Q3 2025: +2.56% · 90+ day delinquency: 1.22%",
      blurb: "Prince Edward Island's average non-mortgage debt is $25,565 per consumer, just $19 behind Alberta.",
      standoutFact: "Despite the high average, PEI has the second-lowest delinquency rate of any province, 1.22%, after Quebec.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Prince_Edward_Island",
      image: { src: `${IMG}/prince-edward-island.webp`, width: 1200, height: 829, alt: "Aerial view of downtown Charlottetown and its waterfront", author: "Quintin Soloviev", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Charlottetown,_Prince_Edward_Island,_Canada.jpg", caption: "Charlottetown, Prince Edward Island." },
    },
    {
      rank: 2,
      name: "Alberta",
      earnings: "$25,584",
      category: "Prairies",
      origin: "Change from Q3 2025: +1.17% · 90+ day delinquency: 2.40%",
      blurb: "Alberta's average non-mortgage debt is $25,584 per consumer, and it has the highest delinquency rate of any province, 2.40%.",
      standoutFact: "Fort McMurray has the highest average of any city Equifax reports, $39,163, well above every province. Calgary averages $25,436 and Edmonton $24,619.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Alberta",
      image: { src: `${IMG}/alberta.webp`, width: 1200, height: 900, alt: "Calgary skyline from the north in autumn", author: "Ash-M-Bishop", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Calgary_Skyline_from_North_near_Kensington.jpg", caption: "Calgary, Alberta." },
    },
    {
      rank: 1,
      name: "Newfoundland and Labrador",
      earnings: "$26,266",
      category: "Atlantic Canada",
      origin: "Change from Q3 2025: +1.84% · 90+ day delinquency: 1.43%",
      blurb: "Newfoundland and Labrador has the highest average non-mortgage debt in Canada, $26,266 per consumer in Q3 2026.",
      standoutFact: "That is $2,984 above the Canadian average and $682 ahead of Alberta. St. John's averages $25,311.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Newfoundland_and_Labrador",
      image: { src: `${IMG}/newfoundland-and-labrador.webp`, width: 1200, height: 675, alt: "St. John's harbour seen from Signal Hill", author: "Ryan Hodnett", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:St._John%27s_Harbour_-_St._John%27s,_Newfoundland_2019-08-08.jpg", caption: "St. John's harbour, Newfoundland and Labrador." },
    },
  ],

  extraTable: {
    title: "Average non-mortgage debt in major cities",
    intro: "Equifax also reports nine major cities. Fort McMurray is far above every province, while Montreal is the lowest.",
    nameLabel: "City",
    valueLabel: "Average debt",
    secondaryLabel: "Change",
    rows: [
      { rank: "1", name: "Fort McMurray", value: "$39,163", secondary: "+1.66%" },
      { rank: "2", name: "Calgary", value: "$25,436", secondary: "+1.94%" },
      { rank: "3", name: "St. John's", value: "$25,311", secondary: "+1.84%" },
      { rank: "4", name: "Vancouver", value: "$24,960", secondary: "+3.33%" },
      { rank: "5", name: "Edmonton", value: "$24,619", secondary: "+1.19%" },
      { rank: "6", name: "Halifax", value: "$22,795", secondary: "+2.63%" },
      { rank: "7", name: "Toronto", value: "$22,512", secondary: "+3.11%" },
      { rank: "8", name: "Ottawa", value: "$20,489", secondary: "+2.09%" },
      { rank: "9", name: "Montreal", value: "$18,291", secondary: "+4.40%" },
    ],
    note: "Average debt excluding mortgages per consumer, Q3 2026, and change from Q3 2025. Equifax does not say whether city figures cover the city proper or the wider metro area.",
  },

  keyTakeaway: {
    stat: "$26,266",
    label: "Average non-mortgage debt per consumer in Newfoundland and Labrador, the highest of any province",
    comparisonStat: "$23,282",
    comparisonLabel: "The Canadian average, up 2.81% from a year earlier",
    note: "The provincial averages sit in a fairly narrow range, from $19,403 in Manitoba to $26,266 in Newfoundland and Labrador. Every province's average rose from Q3 2025. By age, consumers aged 46 to 55 carry the most, an average of $36,151. Higher debt does not always mean more late payments: Prince Edward Island ranks third for debt but has the second-lowest delinquency rate.",
  },

  sourceNote: {
    dataPeriod: "Q3 2026 (July to September 2026)",
    lastUpdated: "December 15, 2026",
    sources:
      "Equifax Canada, Market Pulse Quarterly Consumer Credit Trends and Insights, Q3 2026 (news release and province, city and age tables, November 24, 2026).",
    methodology:
      "Provinces are ranked by Equifax's average debt per consumer excluding mortgages in Q3 2026, in Canadian dollars, exactly as published. Equifax labels two provinces \"Newfoundland\" and \"PEI\"; they are named in full here. Changes are Equifax's year-over-year figures (Q3 2026 vs Q3 2025). Delinquency rates are Equifax's 90+ day rates measured by outstanding dollar balances unless stated otherwise. Equifax notes that the data reflect revised average debt figures. The territories are not published. Differences between figures (for example, the gap to the Canadian average) are Viszlyn calculations.",
    sourceLinks: [
      { label: "Equifax Canada: Q3 2026 Market Pulse news release (primary source)", href: EQ_URL },
      { label: "Equifax Canada: Q3 2026 Market Pulse Quarterly Consumer Credit Trends — report resource page", href: "https://www.equifax.ca/resource/-/asset/report/q3-2026-equifax-canada-market-pulse-quarterly-consumer-credit-trends/" },
    ],
  },

  faqItems: [
    {
      question: "Which province has the highest average non-mortgage debt?",
      answer:
        "Newfoundland and Labrador, at $26,266 per consumer in Q3 2026, according to Equifax Canada. Alberta ($25,584) and Prince Edward Island ($25,565) follow.",
    },
    {
      question: "What is the average non-mortgage debt in Ontario?",
      answer:
        "$23,869 per consumer in Q3 2026, up 2.64% from a year earlier. That ranks Ontario seventh of the 10 provinces and $587 above the Canadian average. In Toronto the average is $22,512.",
    },
    {
      question: "What is the average non-mortgage debt in Canada?",
      answer:
        "$23,282 per consumer in Q3 2026, up 2.81% from Q3 2025, according to Equifax Canada. Total consumer debt in Canada, including mortgages, reached $2.74 trillion.",
    },
    {
      question: "Which province has the lowest non-mortgage debt?",
      answer:
        "Manitoba, at $19,403 per consumer, followed by Quebec at $20,579. Quebec's average grew the fastest, up 4.42% in a year.",
    },
    {
      question: "Which age group has the most non-mortgage debt?",
      answer:
        "Canadians aged 46 to 55, with an average of $36,151 in Q3 2026. Consumers aged 18 to 25 had the least, $9,141.",
    },
  ],

  relatedLinks: [
    { title: "How Much TFSA Room Do You Have in 2027? By Birth Year", href: "/rankings/tfsa-contribution-room-2027-by-birth-year" },
    { title: "The Salary You Need to Buy a Home in Every Canadian Province", href: "/rankings/salary-needed-to-buy-a-home-canada-2026" },
    { title: "The Countries With the Most Government Debt Per Person in 2026", href: "/rankings/government-debt-per-person-2026" },
    { title: "The 10 Canadian Cities With the Highest Average Credit Scores in 2026", href: "/rankings/average-credit-score-canada-cities-2026" },
    { title: "The 10 Indian States With the Highest Debt (2025-26)", href: "/rankings/indian-states-highest-debt-2025-26" },
  ],
};
