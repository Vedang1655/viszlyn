import { RankingArticle } from "./types";

const SRC = "Statistics Canada, Table 20-10-0025-01, Q3 2026 (ZEV share: Viszlyn calculation)";
const IMG = "/rankings/canada-ev-share-by-province-2026";
const TABLE_URL = "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=2010002501";
const DAILY_URL = "https://www150.statcan.gc.ca/n1/daily-quotidien/261217/dq261217e-eng.htm";

export const canadaEvShareByProvince2026: RankingArticle = {
  slug: "canada-ev-share-by-province-2026",

  metaTitle: "EV Share by Province in Canada (Q3 2026): BC 24.9%, Quebec 21.4% | Viszlyn",
  metaDescription:
    "Zero-emission vehicles made up 24.9% of new registrations in British Columbia in Q3 2026, ahead of Quebec (21.4%) and Ontario (11.0%). Canada: 13.7%. Provinces ranked, from Statistics Canada data.",
  ogTitle: "Where Canadians Are Going Electric: EV Share by Province",
  ogDescription:
    "Nearly 1 in 4 new vehicles registered in British Columbia in Q3 2026 was zero-emission. Quebec is second, Ontario third. Canada's provinces ranked.",
  twitterTitle: "Ranked: EV Share of New Vehicles by Province (Q3 2026)",
  twitterDescription:
    "BC 24.9%. Quebec 21.4%. Ontario 11.0%. Canada 13.7%. Zero-emission share of new vehicle registrations, Q3 2026, Statistics Canada.",

  eyebrow: "Environment",
  title: "Where Canadians Are Going Electric: Zero-Emission Vehicle Share by Province (Q3 2026)",
  dek: "Almost one in seven new vehicles registered in Canada this summer was zero-emission. In British Columbia it was one in four.",
  publishedDate: "December 19, 2026",
  lastUpdated: "December 19, 2026",
  dataPeriod: "Third quarter of 2026 (July to September); Statistics Canada release of December 17, 2026",
  heroImage: {
    src: "/heroes/canada-ev-share-by-province-2026.webp",
    ogSrc: "/heroes/canada-ev-share-by-province-2026-og.png",
    alt: "Ten batteries, one per province, charged to each province's zero-emission share of new vehicle registrations in Q3 2026: British Columbia 24.9%, Quebec 21.4%, Ontario 11.0%, Manitoba 7.4%, Prince Edward Island 7.3%, Nova Scotia 5.7%, New Brunswick 5.3%, Saskatchewan 3.1%. Alberta and Newfoundland and Labrador have no data. Canada overall: 13.7%.",
  },

  quickAnswer:
    "British Columbia has the highest share of electric vehicles among new registrations in Canada: 24.9% of new vehicles registered there in the third quarter of 2026 were zero-emission vehicles (battery-electric or plug-in hybrid). Quebec is second at 21.4% and Ontario third at 11.0%. Across Canada, the share was 13.7%, according to Statistics Canada. Shares by province are Viszlyn calculations from Statistics Canada's counts.",
  introParagraph:
    "Statistics Canada counts every new motor vehicle registered in each province and territory, by fuel type. In the third quarter of 2026 (July to September), Canadians registered 505,453 new vehicles, of which 69,164 were zero-emission vehicles (ZEVs): 54,807 battery-electric and 14,357 plug-in hybrids. That is 13.7% of the total and 46.5% more ZEVs than a year earlier. Statistics Canada does not count regular hybrids as zero-emission. This ranking divides each province's ZEV registrations by its total new registrations. Ranking provinces by share, rather than by the number of ZEVs registered, makes the comparison relative to the size of each province's new-vehicle market. Alberta and Newfoundland and Labrador are not ranked because Statistics Canada does not publish their provincial figures under its data-sharing arrangements. Their registrations are still included in the Canada-wide total.",
  calloutBox: {
    label: "British Columbia overtakes Quebec",
    body: "A year earlier, in the third quarter of 2025, Quebec had the higher share (18.5%, against 15.6% in British Columbia). In the third quarter of 2026, British Columbia's ZEV registrations grew 65.8% and its share jumped to 24.9%, putting it ahead of Quebec (21.4%). Quebec still registered the most ZEVs in number: 27,216, against 13,691 in British Columbia. Shares and the 2025 comparison are Viszlyn calculations from Statistics Canada's revised figures.",
  },
  extraCallouts: [
    {
      label: "Battery-electric up, plug-in hybrids down",
      body: "Across Canada, battery-electric registrations rose 91.3% from a year earlier, while plug-in hybrid registrations fell 22.7%, Statistics Canada reports. Of the new ZEVs registered in the quarter, 53.7% were assembled in Asia, 27.5% in North America and 18.8% in Europe.",
    },
  ],

  chartTitle: "Zero-emission share of new vehicle registrations, Q3 2026",
  chartSource: SRC,
  chartTapNote: "Battery-electric plus plug-in hybrid, as a share of all new registrations. Alberta and Newfoundland and Labrador: no provincial data. Tap a province for details.",
  entryValueLabel: "ZEV share of new registrations:",
  chartItems: [
    { rank: 1, name: "British Columbia", value: "24.9%", raw: 24.9 },
    { rank: 2, name: "Quebec", value: "21.4%", raw: 21.4 },
    { rank: 3, name: "Ontario", value: "11.0%", raw: 11.0 },
    { rank: 4, name: "Manitoba", value: "7.4%", raw: 7.4 },
    { rank: 5, name: "Prince Edward Island", value: "7.3%", raw: 7.3 },
    { rank: 6, name: "Nova Scotia", value: "5.7%", raw: 5.7 },
    { rank: 7, name: "New Brunswick", value: "5.3%", raw: 5.3 },
    { rank: 8, name: "Saskatchewan", value: "3.1%", raw: 3.1 },
  ],

  detailedEntries: [
    {
      rank: 8,
      name: "Saskatchewan",
      earnings: "3.1%",
      category: "Prairies",
      origin: "484 ZEVs of 15,496 new vehicles",
      blurb: "Saskatchewan has the lowest ZEV share of the eight provinces with data: 484 of 15,496 new vehicles registered in the quarter, or 3.1%. That is up from 2.2% a year earlier.",
      standoutFact: "Diesel vehicles (1,303) outnumbered ZEVs in Saskatchewan by more than two to one.",
      sourceTag: SRC,
      image: { src: `${IMG}/saskatchewan.webp`, width: 1200, height: 721, alt: "Aerial view of downtown Regina, Saskatchewan", author: "Quintin Soloviev", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Regina,_Saskatchewan.jpg" },
    },
    {
      rank: 7,
      name: "New Brunswick",
      earnings: "5.3%",
      category: "Atlantic",
      origin: "623 ZEVs of 11,808 new vehicles",
      blurb: "In New Brunswick, 623 of 11,808 new vehicles were zero-emission, a 5.3% share, up from 4.1% a year earlier.",
      standoutFact: "Regular hybrids (1,763) outnumbered ZEVs in New Brunswick by almost three to one.",
      sourceTag: SRC,
      image: { src: `${IMG}/new-brunswick.webp`, width: 1200, height: 801, alt: "Aerial view of Fredericton and the Saint John River, New Brunswick", author: "Quintin Soloviev", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Fredericton,_New_Brunswick_aerial_view_(cropped).jpg" },
    },
    {
      rank: 6,
      name: "Nova Scotia",
      earnings: "5.7%",
      category: "Atlantic",
      origin: "911 ZEVs of 15,942 new vehicles",
      blurb: "Nova Scotia registered 911 zero-emission vehicles out of 15,942 new vehicles, a 5.7% share, up from 4.1% a year earlier.",
      standoutFact: "Nova Scotia's ZEV registrations rose 43.2% from the same quarter of 2025 (Viszlyn calculation).",
      sourceTag: SRC,
      image: { src: `${IMG}/nova-scotia.webp`, width: 1200, height: 616, alt: "Halifax skyline across the harbour at sunset", author: "Tony Webster", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Halifax_Harbour_Sunset_Skyline,_Nova_Scotia_(24237034620).jpg" },
    },
    {
      rank: 5,
      name: "Prince Edward Island",
      earnings: "7.3%",
      category: "Atlantic",
      origin: "146 ZEVs of 2,008 new vehicles",
      blurb: "Prince Edward Island registered 146 zero-emission vehicles out of 2,008 new vehicles, a 7.3% share and the highest in Atlantic Canada among provinces with data.",
      standoutFact: "PEI's share rose from 5.0% a year earlier.",
      sourceTag: SRC,
      image: { src: `${IMG}/prince-edward-island.webp`, width: 1200, height: 720, alt: "Aerial view of Charlottetown, Prince Edward Island", author: "Quintin Soloviev", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Charlottetown,_PEI_skyline.jpg" },
    },
    {
      rank: 4,
      name: "Manitoba",
      earnings: "7.4%",
      category: "Prairies",
      origin: "1,147 ZEVs of 15,591 new vehicles",
      blurb: "Manitoba registered 1,147 zero-emission vehicles out of 15,591 new vehicles, a 7.4% share, up from 4.8% a year earlier. It has the highest share among the Prairie provinces with data.",
      standoutFact: "Manitoba's ZEV registrations rose 65.8% from a year earlier (Viszlyn calculation), the same rate as British Columbia's.",
      sourceTag: SRC,
      image: { src: `${IMG}/manitoba.webp`, width: 1200, height: 720, alt: "Downtown Winnipeg and the Red River, Manitoba", author: "Quintin Soloviev", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Winnipeg,_Manitoba.jpg" },
    },
    {
      rank: 3,
      name: "Ontario",
      earnings: "11.0%",
      category: "Central Canada",
      origin: "21,035 ZEVs of 190,362 new vehicles",
      blurb: "Ontario, Canada's largest vehicle market, registered 21,035 zero-emission vehicles out of 190,362 new vehicles, an 11.0% share, still below the national 13.7%. A year earlier its share was 6.4%.",
      standoutFact: "Ontario had the fastest ZEV growth of any province: up 76.9% from a year earlier, Statistics Canada reports.",
      sourceTag: SRC,
      image: { src: `${IMG}/ontario.webp`, width: 1200, height: 720, alt: "Toronto skyline from Lake Ontario", author: "Dillan Payne", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Toronto_Skyline_from_Snake_Island,_September_11_2026_(01).jpg" },
    },
    {
      rank: 2,
      name: "Quebec",
      earnings: "21.4%",
      category: "Central Canada",
      origin: "27,216 ZEVs of 127,082 new vehicles",
      blurb: "Quebec registered 27,216 zero-emission vehicles, more than any other province, out of 127,082 new vehicles: a 21.4% share, up from 18.5% a year earlier.",
      standoutFact: "Quebec alone accounted for 39.3% of all new ZEVs registered in Canada in the quarter (Viszlyn calculation).",
      sourceTag: SRC,
      image: { src: `${IMG}/quebec.webp`, width: 1200, height: 720, alt: "Montreal's downtown skyline seen from Mount Royal, Quebec", author: "Quintin Soloviev", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Montreal,_Quebec_skyline.jpg" },
    },
    {
      rank: 1,
      name: "British Columbia",
      earnings: "24.9%",
      category: "West Coast",
      origin: "13,691 ZEVs of 54,934 new vehicles",
      blurb: "British Columbia has the highest ZEV share in Canada: 13,691 of 54,934 new vehicles registered in the quarter were zero-emission, or 24.9%, about one in four. A year earlier, its share was 15.6%.",
      standoutFact: "Battery-electric vehicles alone made up 19.8% of new registrations in British Columbia (Viszlyn calculation).",
      sourceTag: SRC,
      image: { src: `${IMG}/british-columbia.webp`, width: 1200, height: 720, alt: "Aerial view of downtown Vancouver and False Creek, British Columbia", author: "Quintin Soloviev", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Skyline_of_Vancouver,_Canada.jpg" },
    },
  ],

  keyTakeaway: {
    stat: "24.9%",
    label: "British Columbia's ZEV share of new vehicle registrations, the highest in Canada (Q3 2026)",
    comparisonStat: "13.7%",
    comparisonLabel: "Canada overall, up from 9.7% in Q3 2025",
    note: "Only British Columbia and Quebec are above the national share. Among the territories, Yukon's share was 4.9% (23 ZEVs), the Northwest Territories 1.4% (8) and Nunavut 0% (no ZEVs among 159 new vehicles). Shares are Viszlyn calculations from Statistics Canada's counts.",
  },

  sourceNote: {
    dataPeriod: "Third quarter of 2026 (July to September), compared with the third quarter of 2025",
    lastUpdated: "December 19, 2026",
    sources:
      "Statistics Canada, Table 20-10-0025-01, New motor vehicle registrations, quarterly, by geographic level (released December 17, 2026), and The Daily, New motor vehicle registrations, third quarter 2026.",
    methodology:
      "Statistics Canada defines zero-emission vehicles (ZEVs) as battery-electric and plug-in hybrid electric vehicles; regular hybrids are not included. Each province's share is its ZEV registrations divided by all its new motor vehicle registrations in the quarter (a Viszlyn calculation, rounded to one decimal). Year-earlier comparisons use the revised third-quarter 2025 figures in the current table, which differ from the original 2025 release. Alberta and Newfoundland and Labrador are not published at provincial level because of data-sharing limits but are included in the Canada total, so provincial counts do not add up to Canada.",
    sourceLinks: [
      { label: "Statistics Canada, Table 20-10-0025-01: New motor vehicle registrations, quarterly", href: TABLE_URL },
      { label: "The Daily: New motor vehicle registrations, third quarter 2026", href: DAILY_URL },
    ],
  },

  faqItems: [
    {
      question: "Which province has the most electric vehicles in Canada?",
      answer:
        "By share of new vehicles, British Columbia: 24.9% of new vehicles registered there in the third quarter of 2026 were zero-emission. By number, Quebec registered the most new ZEVs (27,216), followed by Ontario (21,035) and British Columbia (13,691).",
    },
    {
      question: "What percentage of new vehicles in Canada are electric?",
      answer:
        "13.7% in the third quarter of 2026: 69,164 of 505,453 new motor vehicles registered were zero-emission (battery-electric or plug-in hybrid), according to Statistics Canada. That is nearly one in seven.",
    },
    {
      question: "What is Ontario's EV share?",
      answer:
        "11.0% in the third quarter of 2026: 21,035 of 190,362 new vehicles registered in Ontario were zero-emission. Ontario's ZEV registrations grew 76.9% from a year earlier, the fastest of any province.",
    },
    {
      question: "Why are Alberta and Newfoundland and Labrador missing?",
      answer:
        "Statistics Canada does not publish provincial figures for Alberta and Newfoundland and Labrador because of contractual limits in its data-sharing agreement. Their vehicles are still counted in the Canada total.",
    },
    {
      question: "Do hybrids count as electric vehicles here?",
      answer:
        "No. Statistics Canada's zero-emission vehicles are battery-electric and plug-in hybrid electric vehicles only. Regular hybrids, which cannot run on electricity alone from a plug, are counted separately: 83,630 were registered in Canada in the quarter.",
    },
    {
      question: "Are EV registrations going up in Canada?",
      answer:
        "Yes. New ZEV registrations rose 46.5% from the third quarter of 2025, driven by battery-electric vehicles (+91.3%), while plug-in hybrids fell 22.7%, according to Statistics Canada.",
    },
  ],

  relatedLinks: [
    { title: "The World's 10 Biggest Car-Producing Countries in 2025", href: "/rankings/biggest-car-producing-countries-2026" },
    { title: "The 10 Biggest Greenhouse Gas Emitting Countries in 2025", href: "/rankings/biggest-emitting-countries-2026" },
    { title: "Greenhouse Gas Emissions Per Person: The 10 Highest Among Major Emitters", href: "/rankings/emissions-per-person-major-emitters-2026" },
    { title: "The 10 Most Expensive New Cars of the 2020s", href: "/rankings/most-expensive-new-cars-2026" },
  ],
};
