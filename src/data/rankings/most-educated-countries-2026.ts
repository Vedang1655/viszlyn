import { RankingArticle } from "./types";

const SRC = "OECD, Education at a Glance 2026, Table A1.1 (2025 data)";
const IMG = "/rankings/most-educated-countries-2026";

export const mostEducatedCountries2026: RankingArticle = {
  slug: "most-educated-countries-2026",

  metaTitle: "The 10 Most Educated Countries in the World (2026) | Viszlyn",
  metaDescription:
    "Canada is the most educated country in the world: 63.9% of adults aged 25 to 64 have a college or university qualification, according to the OECD. See the top 10, and why college diplomas matter.",
  ogTitle: "The 10 Most Educated Countries in the World (2026)",
  ogDescription:
    "Canada is No. 1, with 63.9% of adults holding a tertiary qualification. But more than a third of that comes from college diplomas. The OECD top 10, broken down by degree level.",
  twitterTitle: "Ranked: The World's 10 Most Educated Countries (2026)",
  twitterDescription:
    "Canada 63.9%, Ireland 58.7%, South Korea 58.2%, Japan 57.9%. The share of adults with a college or university qualification, by OECD data.",

  eyebrow: "World",
  title: "The 10 Most Educated Countries in the World (2026)",
  dek: "Canada has the highest share of adults with a college or university qualification of any country in the OECD's data, at 63.9%. Its lead rests on college diplomas: 24.6% of Canadian adults have a short college program as their highest qualification, the largest share of any country.",
  publishedDate: "November 30, 2026",
  lastUpdated: "November 30, 2026",
  dataPeriod: "OECD Education at a Glance 2026, 2025 data",
  heroImage: {
    src: "/heroes/most-educated-countries-2026.webp",
    ogSrc: "/heroes/most-educated-countries-2026-og.png",
    alt: "The 10 most educated countries drawn as rolled diplomas, length by the share of 25-64 year-olds with tertiary education and split into college, bachelor's and master's or doctorate: Canada 63.9%, Ireland 58.7%, South Korea 58.2%, Japan 57.9%, Luxembourg 54.8%, United Kingdom 54.8%, Australia 54.4%, United States 52.2%, Israel 51.2% and Sweden 50.8%. Source: OECD Education at a Glance 2026.",
  },

  quickAnswer:
    "Canada is the most educated country in the world by share of adults with tertiary education: 63.9% of 25 to 64 year-olds have a college or university qualification, according to the OECD's Education at a Glance 2026 (2025 data). Ireland is second at 58.7%, South Korea third at 58.2% and Japan fourth at 57.9%. The OECD average is 42.6%.",
  introParagraph:
    "This ranking uses the share of adults aged 25 to 64 whose highest completed qualification is tertiary education, from the OECD's Education at a Glance 2026 report. The OECD counts four levels as tertiary: short-cycle programs (such as Canadian college diplomas and Japanese junior college), bachelor's degrees, master's degrees and doctorates. The mix matters, so each entry below shows how a country's total breaks down. This is a measure of qualifications completed, not of how good a country's schools are or how well its students score on tests.",
  calloutBox: {
    label: "Why is Canada No. 1?",
    body: "Colleges. 24.6% of Canadian adults have a short-cycle tertiary qualification, such as a college diploma, as their highest level: the largest share of any country in the OECD's table and more than a third of Canada's 63.9% total. Another 25.0% hold a bachelor's degree and 14.3% a master's or doctorate. Counting bachelor's degrees and above only, 39.4% of Canadian adults have a university degree. Among young adults (25 to 34), Canada's share rises to 67.7%.",
  },

  chartTitle: "Share of 25-64 year-olds with tertiary education, 2025 (%)",
  chartSource: "OECD, Education at a Glance 2026, Table A1.1",
  chartTapNote: "Tap any country to see how its total breaks down.",
  entryValueLabel: "Adults with tertiary education:",
  chartItems: [
    { rank: 1, name: "Canada", value: "63.9%", raw: 63.9, countries: [{ name: "Canada", flagCode: "ca" }] },
    { rank: 2, name: "Ireland", value: "58.7%", raw: 58.7, countries: [{ name: "Ireland", flagCode: "ie" }] },
    { rank: 3, name: "South Korea", value: "58.2%", raw: 58.2, countries: [{ name: "South Korea", flagCode: "kr" }] },
    { rank: 4, name: "Japan", value: "57.9%", raw: 57.9, countries: [{ name: "Japan", flagCode: "jp" }] },
    { rank: 5, rankLabel: "=5", name: "Luxembourg", value: "54.8%", raw: 54.8, countries: [{ name: "Luxembourg", flagCode: "lu" }] },
    { rank: 6, rankLabel: "=5", name: "United Kingdom", value: "54.8%", raw: 54.8, countries: [{ name: "United Kingdom", flagCode: "gb" }] },
    { rank: 7, name: "Australia", value: "54.4%", raw: 54.4, countries: [{ name: "Australia", flagCode: "au" }] },
    { rank: 8, name: "United States", value: "52.2%", raw: 52.2, countries: [{ name: "United States", flagCode: "us" }] },
    { rank: 9, name: "Israel", value: "51.2%", raw: 51.2, countries: [{ name: "Israel", flagCode: "il" }] },
    { rank: 10, name: "Sweden", value: "50.8%", raw: 50.8, countries: [{ name: "Sweden", flagCode: "se" }] },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "Sweden",
      earnings: "50.8%",
      category: "Europe",
      origin: "College 9.9% · Bachelor's 20.8% · Master's and doctorate 20.1%",
      blurb:
        "Just over half of Swedish adults have a tertiary qualification. Among 25 to 34 year-olds the share is 53.6%.",
      standoutFact:
        "20.1% of Swedish adults hold a master's or doctorate, the second-highest share in the top 10 after Luxembourg.",
      sourceTag: SRC,
      countries: [{ name: "Sweden", flagCode: "se" }],
      image: { src: `${IMG}/sweden.webp`, width: 1200, height: 800, alt: "The main building of Uppsala University, Sweden", author: "Selixshiraii", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Uppsala_University_House.jpg", caption: "Uppsala University, Sweden." },
    },
    {
      rank: 9,
      name: "Israel",
      earnings: "51.2%",
      category: "Middle East",
      origin: "College 10.6% · Bachelor's 25.3% · Master's and doctorate 15.4%",
      blurb:
        "51.2% of Israeli adults have a tertiary qualification, well above the OECD average of 42.6%.",
      standoutFact:
        "Israel is the only country in the top 10 where young adults are less likely to have a tertiary qualification than adults overall: 46.1% of 25 to 34 year-olds, against 51.2% of 25 to 64 year-olds.",
      sourceTag: SRC + "; Table A1.2",
      countries: [{ name: "Israel", flagCode: "il" }],
      image: { src: `${IMG}/israel.webp`, width: 1200, height: 899, alt: "Aerial view of the Tel Aviv University campus", author: "Chezki Mozes", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Tel_Aviv_University_1.jpg", caption: "Tel Aviv University, Israel." },
    },
    {
      rank: 8,
      name: "United States",
      earnings: "52.2%",
      category: "North America",
      origin: "College 11.1% · Bachelor's 25.8% · Master's and doctorate 15.3%",
      blurb:
        "52.2% of American adults have a tertiary qualification, 11.7 points behind Canada.",
      standoutFact:
        "Apart from Israel, the US has the smallest gain between generations in the top 10: 52.8% of 25 to 34 year-olds have a tertiary qualification, only 0.6 points more than adults overall.",
      sourceTag: SRC + "; Table A1.2",
      countries: [{ name: "United States", flagCode: "us" }],
      image: { src: `${IMG}/usa.webp`, width: 1200, height: 772, alt: "Widener Library at Harvard University, Cambridge, Massachusetts", author: "Kenneth C. Zirkel", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Widener_Library,_Harvard_University.jpg", caption: "Widener Library, Harvard University." },
    },
    {
      rank: 7,
      name: "Australia",
      earnings: "54.4%",
      category: "Oceania",
      origin: "College 11.4% · Bachelor's 31.3% · Master's and doctorate 11.6%",
      blurb:
        "54.4% of Australian adults have a tertiary qualification, and 58.2% of 25 to 34 year-olds.",
      standoutFact:
        "31.3% of Australian adults have a bachelor's degree as their highest qualification, the third-highest share in the top 10 after South Korea and Ireland (Japan's 37.0% also includes master's degrees and doctorates).",
      sourceTag: SRC,
      countries: [{ name: "Australia", flagCode: "au" }],
      image: { src: `${IMG}/australia.webp`, width: 1200, height: 510, alt: "The sandstone Main Quadrangle of the University of Sydney", author: "Jason Tong", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Main_Quadrangle,_University_of_Sydney_(cropped).jpg", caption: "The Main Quadrangle, University of Sydney." },
    },
    {
      rank: 6,
      rankLabel: "=5",
      name: "United Kingdom",
      earnings: "54.8%",
      category: "Europe",
      origin: "College 8.8% · Bachelor's 28.1% · Master's and doctorate 17.8%",
      blurb:
        "54.8% of UK adults have a tertiary qualification, the same as Luxembourg when rounded to one decimal place.",
      standoutFact:
        "Younger Britons pull the figure up: 61.2% of 25 to 34 year-olds have a tertiary qualification, 6.4 points above the rate for all adults.",
      sourceTag: SRC + "; Table A1.2",
      countries: [{ name: "United Kingdom", flagCode: "gb" }],
      image: { src: `${IMG}/uk.webp`, width: 1200, height: 668, alt: "Aerial view of the Radcliffe Camera and the surrounding colleges, University of Oxford", author: "Julian Herzog", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Radcliffe_Camera_Oxford_2018_02.jpg", caption: "The Radcliffe Camera, University of Oxford." },
    },
    {
      rank: 5,
      rankLabel: "=5",
      name: "Luxembourg",
      earnings: "54.8%",
      category: "Europe",
      origin: "College 6.2% · Bachelor's 15.2% · Master's 30.3% · Doctorate 3.1%",
      blurb:
        "54.8% of adults in Luxembourg have a tertiary qualification, tied with the United Kingdom at one decimal place.",
      standoutFact:
        "30.3% of adults in Luxembourg hold a master's degree, the highest share of any country in the OECD's table, and its 3.1% with a doctorate is the highest in the top 10.",
      sourceTag: SRC,
      countries: [{ name: "Luxembourg", flagCode: "lu" }],
      image: { src: `${IMG}/luxembourg.webp`, width: 1200, height: 801, alt: "The Maison du Savoir plaza at the University of Luxembourg's Belval campus", author: "Zinneke", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Place_de_l%27Universit%C3%A9_Belval_2018-08_--2.jpg", caption: "University of Luxembourg, Belval campus." },
    },
    {
      rank: 4,
      name: "Japan",
      earnings: "57.9%",
      category: "Asia",
      origin: "College 21.0% · Bachelor's or higher 37.0%",
      blurb:
        "57.9% of Japanese adults have a tertiary qualification. The OECD reports Japan's master's degrees and doctorates together with bachelor's degrees, so only two levels are shown.",
      standoutFact:
        "Like Canada, Japan relies heavily on shorter programs: 21.0% of adults have a junior college or similar short-cycle qualification, the second-highest share after Canada.",
      sourceTag: SRC,
      countries: [{ name: "Japan", flagCode: "jp" }],
      image: { src: `${IMG}/japan.webp`, width: 1200, height: 840, alt: "Yasuda Auditorium, the clock-tower building of the University of Tokyo", author: "Kakidai", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Yasuda_Auditorium_-_Tokyo_University.jpg", caption: "Yasuda Auditorium, University of Tokyo." },
    },
    {
      rank: 3,
      name: "South Korea",
      earnings: "58.2%",
      category: "Asia",
      origin: "College 15.3% · Bachelor's 37.7% · Master's and doctorate 5.2%",
      blurb:
        "58.2% of South Korean adults have a tertiary qualification. It has the highest share of adults with a bachelor's degree as their top qualification in the top 10 (37.7%).",
      standoutFact:
        "South Korea leads the OECD for young adults: 71.1% of 25 to 34 year-olds have a tertiary qualification, the highest share of any country.",
      sourceTag: SRC + "; Table A1.2",
      countries: [{ name: "South Korea", flagCode: "kr" }],
      image: { src: `${IMG}/korea.webp`, width: 1200, height: 676, alt: "The sunken glass Ewha Campus Complex at Ewha Womans University, Seoul", author: "Ken Eckert", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ewha_Campus_Complex.jpg", caption: "Ewha Campus Complex, Ewha Womans University, Seoul." },
    },
    {
      rank: 2,
      name: "Ireland",
      earnings: "58.7%",
      category: "Europe",
      origin: "College 2.2% · Bachelor's 37.0% · Master's 17.6% · Doctorate 1.9%",
      blurb:
        "58.7% of Irish adults have a tertiary qualification, and 66.8% of 25 to 34 year-olds.",
      standoutFact:
        "Ireland is Canada's opposite: almost all of its total comes from university degrees. Only 2.2% of Irish adults have a short-cycle qualification as their highest level, compared with 24.6% in Canada.",
      sourceTag: SRC + "; Table A1.2",
      countries: [{ name: "Ireland", flagCode: "ie" }],
      image: { src: `${IMG}/ireland.webp`, width: 1200, height: 800, alt: "Parliament Square at Trinity College Dublin", author: "J.-H. Janßen", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Dublin_Trinity_College_Parliament_Square_02.JPG", caption: "Parliament Square, Trinity College Dublin." },
    },
    {
      rank: 1,
      name: "Canada",
      earnings: "63.9%",
      category: "North America",
      origin: "College 24.6% · Bachelor's 25.0% · Master's and doctorate 14.3%",
      blurb:
        "63.9% of Canadian adults have a college or university qualification, the highest share in the OECD's data and 21.3 points above the OECD average of 42.6%.",
      standoutFact:
        "24.6% of Canadian adults have a college diploma or other short-cycle qualification as their highest level, the largest share of any country. That is more than a third of Canada's total.",
      sourceTag: SRC + "; OECD Canada country note",
      countries: [{ name: "Canada", flagCode: "ca" }],
      image: { src: `${IMG}/canada.webp`, width: 1200, height: 674, alt: "University College at the University of Toronto, with the downtown Toronto skyline behind", author: "GoginkLobabi", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Toronto_University_College_1.jpg", caption: "University College, University of Toronto." },
    },
  ],

  keyTakeaway: {
    stat: "63.9%",
    label: "Share of Canadian adults (25 to 64) with a college or university qualification, the highest in the OECD's data",
    comparisonStat: "42.6%",
    comparisonLabel: "OECD average",
    note: "The order changes for young adults. Among 25 to 34 year-olds, South Korea leads with 71.1%, followed by Canada (67.7%), Ireland (66.8%) and Japan (66.0%). The OECD also finds that around 18% of adults with low measured skills hold tertiary qualifications, a reminder that this ranking counts qualifications, not skills.",
  },

  sourceNote: {
    dataPeriod: "OECD Education at a Glance 2026 (published 2026), 2025 data for every country in the top 10",
    lastUpdated: "November 30, 2026",
    sources:
      "OECD, Education at a Glance 2026, Indicator A1 \"To what level have adults studied?\": Table A1.1 (25-64 year-olds by level) and Table A1.2 (25-34 year-olds); OECD Education at a Glance 2026 country note for Canada",
    methodology:
      "Countries are ranked by the share of 25 to 64 year-olds whose highest completed qualification is tertiary education (ISCED 2011 levels 5 to 8), from Table A1.1 of the OECD's Education at a Glance 2026, using 2025 data. Figures are shown to one decimal place from the OECD's data tables; the report itself prints whole numbers. Luxembourg and the United Kingdom both round to 54.8% and are shown as joint 5th (unrounded, Luxembourg is 0.02 points ahead). The breakdown by level shows each country's highest qualification; components may differ from the total by 0.1 point because of rounding. The OECD reports Canada's and South Korea's doctorates within master's, and Japan's master's and doctorates within bachelor's. Canada's bachelor's-or-higher share (39.4%) is our sum of the OECD's bachelor's and master's columns. The 25 to 34 figures come from Table A1.2 of the same edition (for Japan, Table A1.3 gives a slightly different total, 67.5%, because some of its level data are missing; we use Table A1.2 for every country). The ranking covers OECD member and partner countries with data; no partner country comes close to the top 10 (the highest, Bulgaria, is at 35.7%). India's figure (15.9%) uses an older classification and is not compared here. This ranking measures qualifications completed, not education quality or test scores.",
    sourceLinks: [
      { label: "OECD: Education at a Glance 2026, Indicator A1: To what level have adults studied?", href: "https://www.oecd.org/en/publications/education-at-a-glance-2026_b4968bbc-en/full-report/to-what-level-have-adults-studied_b5466dac.html" },
      { label: "OECD: Education at a Glance 2026, Chapter A data tables (Excel)", href: "https://stat.link/tcxh4j" },
      { label: "OECD: Education at a Glance 2026, Canada country note", href: "https://www.oecd.org/en/publications/education-at-a-glance-2026_c0e523a9-en/canada_ffe30439-en.html" },
    ],
  },

  faqItems: [
    {
      question: "What is the most educated country in the world?",
      answer:
        "Canada, by share of adults with tertiary education. 63.9% of Canadians aged 25 to 64 have a college or university qualification, according to the OECD's Education at a Glance 2026 (2025 data). Ireland is second at 58.7%.",
    },
    {
      question: "Why is Canada ranked so high?",
      answer:
        "Mostly because of its colleges. 24.6% of Canadian adults have a college diploma or similar short-cycle qualification as their highest level, more than any other country. Counting only bachelor's degrees and above, 39.4% of Canadian adults have a university degree.",
    },
    {
      question: "Which country has the most educated young people?",
      answer:
        "South Korea. 71.1% of South Koreans aged 25 to 34 have a tertiary qualification, the highest share in the OECD's data. Canada follows at 67.7% and Ireland at 66.8%.",
    },
    {
      question: "Where does the United States rank?",
      answer:
        "Eighth, with 52.2% of adults aged 25 to 64 holding a tertiary qualification, above the OECD average of 42.6% but 11.7 points behind Canada.",
    },
    {
      question: "Does this ranking measure the quality of education?",
      answer:
        "No. It counts how many adults have completed a college or university qualification. It does not measure what people learned, how good the schools are, or test results such as PISA.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Countries With the Most International Students (2026)", href: "/rankings/countries-most-international-students-2026" },
    { title: "The 10 Best Countries to Retire In (2026)", href: "/rankings/best-countries-to-retire-2026" },
    { title: "The 10 Best Countries to Live In (2026)", href: "/rankings/best-countries-to-live-in-2026" },
    { title: "The 15 Countries Where People Live the Longest", href: "/rankings/longest-life-expectancy-countries-2026" },
    { title: "The 20 Countries with the Highest GDP Per Capita in 2026", href: "/rankings/richest-countries-gdp-per-capita-2026" },
  ],
};
