import { RankingArticle } from "./types";

// Nvidia revenue by geographic area, exactly as filed with the SEC.
// FY2026 (ended Jan 25, 2026): Form 10-K. Latest quarter: Q2 FY2027 (ended Jul 26, 2026), Form 10-Q.
// Basis: location of customers' HEADQUARTERS (Nvidia's own definition since Q3 FY2026; prior years recast).
// Shares and changes are Viszlyn calculations from the filed US$ millions.

const K10 = "Nvidia Form 10-K, fiscal year ended January 25, 2026";
const Q10 = "Nvidia Form 10-Q, quarter ended July 26, 2026";

export const nvidiaRevenueByCountry2026: RankingArticle = {
  slug: "nvidia-revenue-by-country-2026",

  metaTitle: "Where Nvidia Makes Its Money: Revenue by Country (2026) | Viszlyn",
  metaDescription:
    "Nvidia earned $215.9 billion in fiscal 2026. 69% came from customers headquartered in the US, 20% Taiwan, 9% China including Hong Kong. China revenue fell 21% while total revenue rose 65%.",
  ogTitle: "Where Nvidia Makes Its Money: Revenue by Country",
  ogDescription:
    "US-headquartered customers brought in $149.6 billion of Nvidia's $215.9 billion in fiscal 2026. China's share halved, from 19% to 9%.",
  twitterTitle: "Where Nvidia Makes Its Money (2026)",
  twitterDescription:
    "US 69%, Taiwan 20%, China 9%: Nvidia's fiscal 2026 revenue by customer headquarters, straight from its SEC filings.",

  eyebrow: "Tech",
  title: "Where Nvidia Makes Its Money: Revenue by Country (2026)",
  dek: "Nvidia's own SEC filings show where its customers are headquartered. Most of its $215.9 billion comes from US companies, and China's share has halved in a year.",
  publishedDate: "December 7, 2026",
  lastUpdated: "December 7, 2026",
  dataPeriod: "Fiscal year 2026 (ended January 25, 2026); latest quarter ended July 26, 2026",
  heroImage: {
    src: "/heroes/nvidia-revenue-by-country-2026.webp",
    ogSrc: "/heroes/nvidia-revenue-by-country-2026-og.png",
    alt: "A computer chip divided into blocks sized by Nvidia's fiscal 2026 revenue by customer headquarters: United States $149.6 billion (69.3%), Taiwan $42.3 billion (19.6%), China including Hong Kong $19.7 billion (9.1%) and Other $4.3 billion (2.0%). A side panel shows China's share falling from 19.2% in fiscal 2025 to 9.1% in fiscal 2026.",
  },

  quickAnswer:
    "Most of Nvidia's revenue comes from customers headquartered in the United States: $149.6 billion of its $215.9 billion total in fiscal 2026 (the year ended January 25, 2026), or 69%. Taiwan-headquartered customers brought in $42.3 billion (20%), China including Hong Kong $19.7 billion (9%) and all other locations $4.3 billion (2%), according to Nvidia's annual report.",
  introParagraph:
    "Nvidia sorts its revenue by where its direct customers have their headquarters, such as cloud providers, server makers and distributors. That is not always where the chips end up: Nvidia estimates that 76% of its data-center revenue from Taiwan-headquartered customers in fiscal 2026 was for end customers in the United States and Europe. With US export rules on AI chips to China under close scrutiny in Washington, the figures below come straight from Nvidia's SEC filings.",
  calloutBox: {
    label: "Headquarters, not destination",
    body: "Nvidia's own wording: \"Revenue by geographic area is based upon the location of the customers' headquarters. The end customer and shipping location may be different from our customers' headquarters location.\" Nvidia switched to this method in late 2025 and restated earlier years to match.",
  },

  chartTitle: "Nvidia Revenue by Customer Headquarters, Fiscal 2026 (US$)",
  chartSource: "Nvidia Form 10-K, fiscal year ended January 25, 2026 (shares are Viszlyn calculations)",
  chartTapNote: "Tap any location to jump to its details below.",
  entryValueLabel: "Fiscal 2026 revenue:",
  chartItems: [
    { rank: 1, name: "United States", value: "$149.6B (69.3%)", raw: 149617, countries: [{ name: "United States", flagCode: "us" }] },
    { rank: 2, name: "Taiwan", value: "$42.3B (19.6%)", raw: 42345, countries: [{ name: "Taiwan", flagCode: "tw" }] },
    { rank: 3, name: "China (incl. Hong Kong)", value: "$19.7B (9.1%)", raw: 19677, countries: [{ name: "China", flagCode: "cn" }] },
    { rank: 4, name: "Other", value: "$4.3B (2.0%)", raw: 4299 },
  ],

  detailedEntries: [
    {
      rank: 4,
      name: "Other",
      earnings: "$4,299 million (2.0%)",
      category: "All other locations",
      origin: "Fiscal 2025: $4,367 million (3.3%)",
      blurb: "Every customer headquartered outside the United States, Taiwan and China is grouped into one line. Together they made up just 2% of revenue in fiscal 2026, slightly less in dollars than the year before.",
      standoutFact: "Nvidia does not break this group down by country in its annual report.",
      sourceTag: K10,
    },
    {
      rank: 3,
      name: "China (including Hong Kong)",
      earnings: "$19,677 million (9.1%)",
      category: "Down 21.4% from fiscal 2025",
      origin: "Fiscal 2025: $25,048 million (19.2%)",
      countries: [{ name: "China", flagCode: "cn" }],
      blurb: "The only major location where revenue fell, while Nvidia's total grew 65%. In April 2025 the US government began requiring a licence to export Nvidia's H20 chips to China, and Nvidia took a $4.5 billion charge for H20 inventory and purchase commitments.",
      standoutFact: "Nvidia's annual report says that as of the end of fiscal 2026 it was \"effectively foreclosed\" from competing in China's data-center computing market.",
      sourceTag: K10,
    },
    {
      rank: 2,
      name: "Taiwan",
      earnings: "$42,345 million (19.6%)",
      category: "Up 79.4% from fiscal 2025",
      origin: "Fiscal 2025: $23,600 million (18.1%)",
      countries: [{ name: "Taiwan", flagCode: "tw" }],
      blurb: "Revenue from Taiwan-headquartered customers, many of which build servers and systems for others. Nvidia estimates that 76% of its fiscal 2026 data-center revenue from these customers was for end customers in the United States and Europe.",
      standoutFact: "In the latest reported quarter (ended July 26, 2026), Taiwan revenue tripled from a year earlier to $26,985 million, 28% of the total.",
      sourceTag: `${K10}; ${Q10}`,
    },
    {
      rank: 1,
      name: "United States",
      earnings: "$149,617 million (69.3%)",
      category: "Up 93.1% from fiscal 2025",
      origin: "Fiscal 2025: $77,482 million (59.4%)",
      countries: [{ name: "United States", flagCode: "us" }],
      blurb: "Customers headquartered in the United States, Nvidia's home market, nearly doubled their spending in a year and now account for more than two-thirds of its revenue.",
      standoutFact: "US-headquartered customers alone spent more with Nvidia in fiscal 2026 ($149.6 billion) than all its customers combined in fiscal 2025 ($130.5 billion).",
      sourceTag: K10,
    },
  ],

  keyTakeaway: {
    stat: "69.3%",
    label: "of Nvidia's fiscal 2026 revenue came from customers headquartered in the United States",
    comparisonStat: "19.2% → 9.1%",
    comparisonLabel: "China's (including Hong Kong) share of Nvidia's revenue, fiscal 2025 to fiscal 2026",
    note: "Revenue is assigned by where Nvidia's direct customers are headquartered, not where chips are shipped or used.",
  },

  sourceNote: {
    dataPeriod: "Fiscal year 2026 (ended January 25, 2026) and the quarter ended July 26, 2026",
    lastUpdated: "December 7, 2026",
    sources: "Nvidia Form 10-K for the fiscal year ended January 25, 2026 (filed February 25, 2026) and Form 10-Q for the quarter ended July 26, 2026 (filed August 26, 2026), from SEC EDGAR",
    methodology:
      "All revenue figures are exactly as Nvidia filed them with the US Securities and Exchange Commission, in US$ millions. Nvidia reports four geographic lines: United States, Taiwan, China (including Hong Kong) and Other. Since the third quarter of fiscal 2026, it assigns revenue by the location of its direct customers' headquarters (previously billing location) and has restated earlier years on the same basis, so these figures differ from older published billing-location numbers. The end customer and shipping location may differ from the customer's headquarters. Percentages and year-on-year changes are Viszlyn calculations from the filed figures. Nvidia's fiscal year ends on the last Sunday in January, so fiscal 2026 ran to January 25, 2026. The most recent quarterly report available on December 7, 2026 covers the quarter ended July 26, 2026; the report for the quarter ended October 25, 2026 had not yet been filed.",
    sourceLinks: [
      { label: "Nvidia Form 10-K, fiscal year 2026 (SEC EDGAR)", href: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm" },
      { label: "Nvidia Form 10-Q, quarter ended July 26, 2026 (SEC EDGAR)", href: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm" },
      { label: "Nvidia: financial results for fourth quarter and fiscal 2026", href: "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-fourth-quarter-and-fiscal-2026" },
    ],
  },

  faqItems: [
    {
      question: "Where does most of Nvidia's revenue come from?",
      answer: "From customers headquartered in the United States: $149.6 billion, or 69%, of Nvidia's $215.9 billion revenue in fiscal 2026 (the year ended January 25, 2026).",
    },
    {
      question: "How much revenue does Nvidia make in China?",
      answer: "$19.7 billion in fiscal 2026 from customers headquartered in China including Hong Kong, 9.1% of the total. That was down from $25.0 billion (19.2%) a year earlier, after the US government began requiring export licences for Nvidia's H20 chips in April 2025.",
    },
    {
      question: "Why is Taiwan Nvidia's second-biggest market?",
      answer: "Many of the companies that build servers and systems with Nvidia chips are headquartered in Taiwan. Nvidia counts revenue by customer headquarters, and it estimates that 76% of its fiscal 2026 data-center revenue from Taiwan-headquartered customers was for end customers in the United States and Europe.",
    },
    {
      question: "How much of Nvidia's revenue comes from data centers?",
      answer: "$193.7 billion of its $215.9 billion in fiscal 2026, about 90%. In the quarter ended July 26, 2026, data-center revenue was $89.0 billion of $96.2 billion.",
    },
    {
      question: "What are Nvidia's latest quarterly figures by country?",
      answer: "In the quarter ended July 26, 2026: United States $60.1 billion (62%), Taiwan $27.0 billion (28%), China including Hong Kong $7.9 billion (8%) and Other $1.3 billion (1%), out of $96.2 billion in total.",
    },
  ],

  relatedLinks: [
    { title: "The World's 10 Biggest Chip Companies by Revenue in 2026", href: "/rankings/biggest-chip-companies-2026" },
    { title: "The 10 Longest-Serving Tech CEOs in 2026", href: "/rankings/longest-serving-tech-ceos-2026" },
    { title: "World GDP Ranking 2026: Top 25 Largest Economies", href: "/rankings/largest-economies-world-2026" },
  ],
};
