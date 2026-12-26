import { RankingArticle } from "./types";

const SRC = "IMF World Economic Outlook, October 2026";

export const highestNationalDebtToGdp2026: RankingArticle = {
  slug: "highest-national-debt-to-gdp-2026",

  metaTitle: "Highest Government Debt-to-GDP Ratios (2026) | Viszlyn",
  metaDescription:
    "Sudan's government debt is projected at 334.4% of GDP in 2026, ahead of Japan (199.4%) and Singapore (166.4%). See the top 10, plus Canada's rank, in the IMF's October 2026 data.",
  ogTitle: "The 10 Countries with the Highest Government Debt Relative to GDP (2026)",
  ogDescription:
    "Sudan's government debt is projected at 334.4% of GDP in 2026, then Japan and Singapore. The top 10 debt-to-GDP ratios in the IMF's October 2026 data.",
  twitterTitle: "Ranked: Countries with the Highest Debt-to-GDP Ratio in 2026",
  twitterDescription:
    "Sudan leads at 334.4% of GDP, then Japan and Singapore. The US is eighth at 126.8% and Canada 12th at 115.6% (IMF, October 2026).",

  eyebrow: "Money",
  title: "The 10 Countries with the Highest Government Debt Relative to GDP in 2026",
  dek: "Ranked by general government gross debt as a share of GDP, using the IMF's October 2026 projections. See who leads, why Singapore's number needs context, and where the US and Canada land.",
  publishedDate: "October 12, 2026",
  lastUpdated: "December 15, 2026",
  dataPeriod: "IMF World Economic Outlook, October 2026 edition: 2026 projections",

  quickAnswer:
    "Sudan has the highest government debt relative to the size of its economy, projected at 334.4% of GDP in 2026 in the IMF's October 2026 data. Japan is second at 199.4% and Singapore third at 166.4%. The United States is eighth at 126.8%, and Canada ranks 12th at 115.6%, just outside the top 10.",
  introParagraph:
    "This ranking uses the International Monetary Fund's measure of general government gross debt as a percentage of GDP, which adds up what all levels of government owe and compares it with a year of economic output. The figures are the IMF's 2026 projections from its October 2026 World Economic Outlook, read from the IMF DataMapper, and all 187 economies with a 2026 figure in that dataset were compared. A high ratio does not by itself mean a country is in trouble: it depends on who holds the debt, what interest it pays and what assets the government holds. The ratio is not the amount of debt in dollars, and the figures are projections that the IMF revises twice a year. This article was updated in December 2026 from the IMF's April 2026 edition to its October 2026 edition, which changed several positions.",
  calloutBox: {
    label: "Where Canada and India rank",
    body: "Canada's general government gross debt is projected at 115.6% of GDP in 2026, 12th of 187 economies, just behind France (118.5%) and Bhutan (116.2%). The IMF's measure covers federal, provincial, territorial and local government, and for comparability it excludes unfunded pension liabilities of government employees' defined-benefit pension plans. India ranks 35th at 83.1% of GDP. The world as a whole is at 94.6%.",
  },
  extraCallouts: [
    {
      label: "Why are Venezuela, Lebanon and Senegal not on this list?",
      body: "This ranking only includes economies for which the IMF's October 2026 edition gives a 2026 debt figure. It shows none for Afghanistan, Ecuador, Eritrea, Lebanon, Senegal, Somalia, Syria, Venezuela, West Bank and Gaza, or Yemen, so they are not ranked. Senegal was seventh in the IMF's April 2026 edition, at 132.3%. Gross debt also ignores assets: Singapore's government says it has no net debt once its assets are counted. Treat the order as a snapshot of one IMF edition.",
    },
  ],

  chartTitle: "Government Gross Debt · % of GDP, 2026 projection",
  chartSource: "IMF World Economic Outlook, October 2026 (DataMapper)",
  chartTapNote: "Tap any country to jump to its full breakdown below.",
  chartItems: [
    { rank: 1, name: "Sudan", value: "334.4%", raw: 334.4 },
    { rank: 2, name: "Japan", value: "199.4%", raw: 199.4 },
    { rank: 3, name: "Singapore", value: "166.4%", raw: 166.4 },
    { rank: 4, name: "Bahrain", value: "162.8%", raw: 162.8 },
    { rank: 5, name: "Italy", value: "137.9%", raw: 137.9 },
    { rank: 6, name: "Greece", value: "136.0%", raw: 136.0 },
    { rank: 7, name: "Maldives", value: "130.7%", raw: 130.7 },
    { rank: 8, name: "United States", value: "126.8%", raw: 126.8 },
    { rank: 9, name: "Libya", value: "125.2%", raw: 125.2 },
    { rank: 10, name: "France", value: "118.5%", raw: 118.5 },
  ],

  entryValueLabel: "Government debt (% of GDP, 2026):",

  detailedEntries: [
    {
      rank: 10,
      name: "France",
      earnings: "118.5%",
      category: "Europe",
      origin: "Debt per person: about $60,966",
      revenueSources: "Just ahead of Bhutan and Canada",
      blurb:
        "The IMF projects France's general government gross debt at 118.5% of GDP in 2026, enough for the last place in the top 10.",
      standoutFact:
        "France is just 2.3 percentage points ahead of Bhutan (116.2%) and 2.9 points ahead of Canada (115.6%).",
      sourceTag: SRC,
    },
    {
      rank: 9,
      name: "Libya",
      earnings: "125.2%",
      category: "Africa",
      origin: "Debt per person: about $9,462",
      revenueSources: "Second-highest in Africa, after Sudan",
      blurb:
        "The IMF projects Libya's government debt at 125.2% of GDP in 2026.",
      standoutFact:
        "Libya has the second-highest ratio of any African economy in the IMF data, behind only Sudan.",
      sourceTag: SRC,
    },
    {
      rank: 8,
      name: "United States",
      earnings: "126.8%",
      category: "North America",
      origin: "Debt per person: about $120,729",
      revenueSources: "About twice Germany's ratio",
      blurb:
        "The IMF projects US general government gross debt at 126.8% of GDP in 2026. This measure includes federal, state and local government debt.",
      standoutFact:
        "The US ratio is about twice Germany's 64.6%, and above China's 104.4% and the United Kingdom's 102.0%.",
      sourceTag: SRC,
    },
    {
      rank: 7,
      name: "Maldives",
      earnings: "130.7%",
      category: "South Asia",
      origin: "Debt per person: about $25,477",
      revenueSources: "Highest in South Asia",
      blurb:
        "The IMF projects the Maldives' government debt at 130.7% of GDP in 2026.",
      standoutFact:
        "The Maldives has the highest debt ratio in South Asia, ahead of Bhutan (116.2%) and Sri Lanka (95.2%).",
      sourceTag: SRC,
    },
    {
      rank: 6,
      name: "Greece",
      earnings: "136.0%",
      category: "Europe",
      origin: "Debt per person: about $40,001",
      revenueSources: "Second-highest in the euro area",
      blurb:
        "The IMF projects Greece's government debt at 136.0% of GDP in 2026.",
      standoutFact:
        "Greece is just 1.9 percentage points behind Italy, so the two can swap places when the IMF revises its figures.",
      sourceTag: SRC,
    },
    {
      rank: 5,
      name: "Italy",
      earnings: "137.9%",
      category: "Europe",
      origin: "Debt per person: about $63,277",
      revenueSources: "Highest debt ratio in the euro area",
      blurb:
        "The IMF projects Italy's government debt at 137.9% of GDP in 2026, the highest in the euro area.",
      standoutFact:
        "Four G7 countries are in the top 10: Japan, Italy, the United States and France. Canada is 12th.",
      sourceTag: SRC,
    },
    {
      rank: 4,
      name: "Bahrain",
      earnings: "162.8%",
      category: "Middle East",
      origin: "Debt per person: about $45,821",
      revenueSources: "Highest among the Gulf states",
      blurb:
        "The IMF projects Bahrain's government debt at 162.8% of GDP in 2026.",
      standoutFact:
        "Bahrain's ratio is far above its Gulf neighbours: Qatar is at 46.4%, Saudi Arabia 35.4%, the United Arab Emirates 32.8%, Oman 31.1% and Kuwait 26.6%.",
      sourceTag: SRC,
    },
    {
      rank: 3,
      name: "Singapore",
      earnings: "166.4%",
      category: "Asia",
      origin: "Debt per person: about $181,566",
      revenueSources: "Gross debt; the government says it has no net debt",
      blurb:
        "The IMF projects Singapore's gross government debt at 166.4% of GDP in 2026, a measure that does not subtract the government's assets. Singapore's Ministry of Finance says most government borrowing is for non-spending purposes: the proceeds are invested or used to develop the domestic bond market and meet Central Provident Fund savings needs. A smaller portion can finance nationally significant infrastructure.",
      standoutFact:
        "Because Singapore's financial assets exceed its liabilities, its government says it has no net debt, so its third place reflects gross debt only.",
      sourceTag: "IMF World Economic Outlook, October 2026; Singapore Ministry of Finance",
    },
    {
      rank: 2,
      name: "Japan",
      earnings: "199.4%",
      category: "Asia",
      origin: "Debt per person: about $70,587",
      revenueSources: "About 3.1 times Germany's ratio",
      blurb:
        "The IMF projects Japan's general government gross debt at 199.4% of GDP in 2026, the highest of any advanced economy.",
      standoutFact:
        "Japan's ratio is about 3.1 times Germany's (64.6%) and about 1.6 times the United States'.",
      sourceTag: SRC,
    },
    {
      rank: 1,
      name: "Sudan",
      earnings: "334.4%",
      category: "Africa",
      origin: "Debt per person: about $1,995",
      revenueSources: "More than 1.6 times Japan's ratio",
      blurb:
        "The IMF projects Sudan's government debt at 334.4% of GDP in 2026, by far the highest ratio in its data.",
      standoutFact:
        "Sudan's figure swings sharply between IMF editions: the April 2026 edition put its 2026 ratio at 169.1%. Its economy is small, so debt per person is only about $1,995.",
      sourceTag: SRC,
    },
  ],

  keyTakeaway: {
    stat: "334.4%",
    label: "Sudan's government gross debt as a share of GDP in 2026, per the IMF",
    comparisonStat: "94.6%",
    comparisonLabel: "Government debt as a share of GDP for the world as a whole",
    note: "Sudan's ratio is more than 1.6 times Japan's, but because its economy is small, its debt per person is low. Just outside the top 10 are Bhutan (116.2%), Canada (115.6%) and Ukraine (111.8%). China ranks 17th at 104.4%, the United Kingdom 18th at 102.0% and India 35th at 83.1%. Because these are IMF projections for one edition, countries close together, such as Italy and Greece, can swap places when the numbers are revised.",
  },

  sourceNote: {
    dataPeriod: "IMF World Economic Outlook, October 2026 edition; 2026 projections",
    lastUpdated: "December 15, 2026",
    sources:
      "International Monetary Fund, World Economic Outlook (October 2026), general government gross debt, percent of GDP, via the IMF DataMapper; Singapore Ministry of Finance for the explanation of Singapore's borrowing",
    methodology:
      "Economies are ranked by general government gross debt as a percentage of GDP for 2026, taken from the IMF DataMapper's October 2026 World Economic Outlook series (GGXWDG_NGDP). All 187 economies with a 2026 value were compared. Economies with no 2026 value in this edition (Afghanistan, Ecuador, Eritrea, Lebanon, Senegal, Somalia, Syria, Venezuela, West Bank and Gaza, and Yemen) are not ranked. Figures for 2026 are IMF projections, not final outturns, and the IMF revises them in each edition, so rankings can differ from earlier editions or from national statistics; this article previously used the April 2026 edition. For cross-country comparability, the IMF adjusts the gross debt reported for Canada and the United States (as well as Australia and Hong Kong SAR) to exclude unfunded pension liabilities of government employees' defined-benefit pension plans. Gross debt does not subtract government assets, and the ratio compares debt with one year of GDP rather than with tax revenue or the amount owed in dollars. Debt per person is a Viszlyn calculation from the same IMF edition (debt ratio × GDP in US dollars ÷ population). Ranks and comparisons are Viszlyn calculations from the same series.",
    sourceLinks: [
      { label: "IMF World Economic Outlook, October 2026 (primary source)", href: "https://www.imf.org/en/publications/weo/issues/2026/10/13/world-economic-outlook-october-2026" },
      { label: "IMF DataMapper: general government gross debt, % of GDP", href: "https://www.imf.org/external/datamapper/GGXWDG_NGDP@WEO" },
      { label: "IMF Fiscal Monitor (April 2026), Methodological and Statistical Appendix", href: "https://www.imf.org/-/media/files/publications/fiscal-monitor/2026/april/english/msa.pdf" },
      { label: "Singapore Ministry of Finance: Overview of Singapore Government Borrowings (June 2026)", href: "https://isomer-user-content.by.gov.sg/153/85f9feed-d55d-47d1-a881-9286607ab92d/Overview%20of%20Singapore%20Government%20Borrowings%20(2026).pdf" },
    ],
  },

  faqItems: [
    {
      question: "Which country has the highest debt-to-GDP ratio in 2026?",
      answer:
        "Sudan, at a projected 334.4% of GDP in the IMF's October 2026 data. Japan (199.4%) and Singapore (166.4%) follow. Economies with no 2026 figure in that edition, such as Venezuela and Lebanon, are not ranked.",
    },
    {
      question: "What is Canada's debt-to-GDP ratio?",
      answer:
        "The IMF projects Canada's general government gross debt at 115.6% of GDP in 2026, 12th of 187 economies. That figure covers federal, provincial, territorial and local governments, so it is not the same as figures for the federal government's debt alone.",
    },
    {
      question: "What is the United States' debt-to-GDP ratio?",
      answer:
        "The IMF projects US general government gross debt at 126.8% of GDP in 2026, eighth in this ranking. That measure includes federal, state and local governments, so it is higher than the figure for federal debt alone.",
    },
    {
      question: "Is a high debt-to-GDP ratio a sign of a crisis?",
      answer:
        "Not by itself. What matters is who holds the debt, what interest the government pays, the currency it is borrowed in and the assets the government owns. Japan and Singapore have high ratios, while some countries with lower ratios face more pressure from borrowing costs.",
    },
    {
      question: "Why is Singapore's debt ratio so high?",
      answer:
        "Because the IMF measure counts gross debt and does not subtract assets. Singapore's Ministry of Finance says most of its borrowing is for non-spending purposes, such as developing the bond market and meeting Central Provident Fund savings needs, with the proceeds invested. A smaller portion can fund nationally significant infrastructure, and the government says it has no net debt because its financial assets exceed its liabilities.",
    },
    {
      question: "How do the UK, China, Germany and India compare?",
      answer:
        "In the IMF's October 2026 data, China is at 104.4% (17th), the United Kingdom at 102.0% (18th), India at 83.1% (35th) and Germany at 64.6%. All four are below the United States' 126.8%.",
    },
    {
      question: "Does debt-to-GDP show how much a country owes?",
      answer:
        "No. It compares government debt with a year of economic output, so it is a ratio rather than a dollar amount. A large economy can owe far more in dollars than a small one even with a lower ratio. For a per-person view, see our ranking of government debt per person.",
    },
  ],

  relatedLinks: [
    { title: "The Countries With the Most Government Debt Per Person in 2026", href: "/rankings/government-debt-per-person-2026" },
    { title: "The 25 Largest Economies in the World in 2026", href: "/rankings/largest-economies-world-2026" },
    { title: "The 10 Fastest-Growing Economies in 2026", href: "/rankings/fastest-growing-economies-2026" },
    { title: "The 20 Countries with the Highest GDP Per Capita in 2026", href: "/rankings/richest-countries-gdp-per-capita-2026" },
    { title: "The 10 Indian States With the Highest Debt (2025-26)", href: "/rankings/indian-states-highest-debt-2025-26" },
  ],
};
