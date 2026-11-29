import { RankingArticle } from "./types";

const SRC = "Viszlyn calculation: Nov 27, 2026 close × shares outstanding (latest filing), ECB rates";
const IMG = "/rankings/most-valuable-banks-2026";

export const mostValuableBanks2026: RankingArticle = {
  slug: "most-valuable-banks-2026",

  metaTitle: "The 10 Most Valuable Banks in the World (2026) | Viszlyn",
  metaDescription:
    "JPMorgan Chase is the world's most valuable bank, worth $857.7 billion on Nov 27, 2026, almost double ICBC. See the top 10 by market value, including Royal Bank of Canada at No. 9.",
  ogTitle: "The 10 Most Valuable Banks in the World (2026)",
  ogDescription:
    "JPMorgan is worth slightly more than Bank of America, Morgan Stanley and Wells Fargo combined. Four Chinese banks make the top 10, and RBC is No. 9.",
  twitterTitle: "Ranked: The World's 10 Most Valuable Banks (2026)",
  twitterDescription:
    "JPMorgan $857.7B. ICBC $453.3B. Agricultural Bank of China $402.6B. Royal Bank of Canada is No. 9. Every bank valued on the same day.",

  eyebrow: "Money",
  title: "The 10 Most Valuable Banks in the World (2026)",
  dek: "JPMorgan Chase is worth $857.7 billion, almost twice as much as the next-largest bank. Four Chinese state-controlled banks occupy four of the top six places, while Royal Bank of Canada is the only Canadian bank in the top 10.",
  publishedDate: "November 29, 2026",
  lastUpdated: "November 29, 2026",
  dataPeriod: "Market value at the close on Friday, November 27, 2026",
  heroImage: {
    src: "/heroes/most-valuable-banks-2026.webp",
    ogSrc: "/heroes/most-valuable-banks-2026-og.png",
    alt: "The 10 most valuable banks drawn as columns of a bank building, height by market value on Nov 27, 2026: JPMorgan Chase $857.7B, ICBC $453.3B, Agricultural Bank of China $402.6B, China Construction Bank $350.6B, Bank of America $338.6B, Bank of China $328.4B, HSBC $285.0B, Morgan Stanley $267.1B, Royal Bank of Canada $260.4B and Wells Fargo $247.0B.",
  },

  quickAnswer:
    "JPMorgan Chase is the world's most valuable bank, with a market value of $857.7 billion at the close on November 27, 2026. China's ICBC is second at $453.3 billion and Agricultural Bank of China third at $402.6 billion. Royal Bank of Canada is ninth at $260.4 billion, the only Canadian bank in the top 10.",
  introParagraph:
    "Market value, or market capitalisation, is the stock market's value of a company's outstanding shares: its share price multiplied by the number of shares outstanding. Public rankings of banks by market capitalisation are available, but their figures can differ because providers use different share-count, listing and currency-conversion methods. We calculated each bank's value using its closing share prices on Friday, November 27, 2026, the latest available share counts from its own filings and the European Central Bank's reference exchange rates for that day. This ranks banks by market value, not by size: the largest bank by assets is a different institution.",
  calloutBox: {
    label: "Where do Canada's big banks rank?",
    body: "Royal Bank of Canada is No. 9 at $260.4 billion (C$371.0 billion). The other four of Canada's big five are outside the top 10: TD is worth $190.6 billion, Bank of Montreal $110.1 billion, Scotiabank $103.8 billion and CIBC $94.1 billion. Together the big five are worth $759.0 billion, still less than JPMorgan Chase on its own.",
  },

  chartTitle: "Market value, US$ billions (close of November 27, 2026)",
  chartSource: "Viszlyn calculation from company filings, exchange closing prices and ECB exchange rates",
  chartTapNote: "Tap any bank to jump to its full breakdown below.",
  entryValueLabel: "Market value:",
  chartItems: [
    { rank: 1, name: "JPMorgan Chase", value: "$857.7B", raw: 857.7, countries: [{ name: "United States", flagCode: "us" }] },
    { rank: 2, name: "ICBC", value: "$453.3B", raw: 453.3, countries: [{ name: "China", flagCode: "cn" }] },
    { rank: 3, name: "Agricultural Bank of China", value: "$402.6B", raw: 402.6, countries: [{ name: "China", flagCode: "cn" }] },
    { rank: 4, name: "China Construction Bank", value: "$350.6B", raw: 350.6, countries: [{ name: "China", flagCode: "cn" }] },
    { rank: 5, name: "Bank of America", value: "$338.6B", raw: 338.6, countries: [{ name: "United States", flagCode: "us" }] },
    { rank: 6, name: "Bank of China", value: "$328.4B", raw: 328.4, countries: [{ name: "China", flagCode: "cn" }] },
    { rank: 7, name: "HSBC", value: "$285.0B", raw: 285.0, countries: [{ name: "United Kingdom", flagCode: "gb" }] },
    { rank: 8, name: "Morgan Stanley", value: "$267.1B", raw: 267.1, countries: [{ name: "United States", flagCode: "us" }] },
    { rank: 9, name: "Royal Bank of Canada", value: "$260.4B", raw: 260.4, countries: [{ name: "Canada", flagCode: "ca" }] },
    { rank: 10, name: "Wells Fargo", value: "$247.0B", raw: 247.0, countries: [{ name: "United States", flagCode: "us" }] },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "Wells Fargo",
      earnings: "$247.0B",
      category: "United States",
      origin: "San Francisco · 3.00 billion shares at $82.28",
      blurb:
        "Wells Fargo is worth $247.0 billion, the fourth American bank in the top 10. It reported Q3 2026 net income of $5.95 billion, up from $5.6 billion a year earlier.",
      standoutFact:
        "Wells Fargo had total assets of $2.25 trillion at September 30, 2026, the third-largest balance sheet among the American banks in this top 10, after JPMorgan Chase and Bank of America.",
      sourceTag: "Wells Fargo Q3 2026 Form 10-Q; " + SRC,
      countries: [{ name: "United States", flagCode: "us" }],
      image: { src: `${IMG}/wells-fargo.webp`, width: 1200, height: 734, alt: "The Transamerica Pyramid and San Francisco's financial district seen from Columbus Avenue", author: "Bernard Spragg. NZ", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Transamerica_Pyramid_San_Francisco_(37716097544).jpg", caption: "San Francisco's financial district, home of Wells Fargo's headquarters (the tower shown is the Transamerica Pyramid)." },
    },
    {
      rank: 9,
      name: "Royal Bank of Canada",
      earnings: "$260.4B",
      category: "Canada",
      origin: "Toronto · C$371.0 billion in Canadian dollars",
      blurb:
        "Royal Bank of Canada is worth $260.4 billion, making it Canada's most valuable bank and the only Canadian bank in the top 10. It reported record fiscal Q3 2026 net income of C$6.02 billion, up 11%.",
      standoutFact:
        "RBC is only $6.7 billion behind Morgan Stanley, so the order of Nos. 8 and 9 can change from one trading day to the next.",
      sourceTag: "RBC Q3 2026 results; " + SRC,
      countries: [{ name: "Canada", flagCode: "ca" }],
      image: { src: `${IMG}/rbc.webp`, width: 1200, height: 659, alt: "The gold-glass towers of Royal Bank Plaza in Toronto", author: "Danielle Scott", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Royal_Bank_Plaza_Toronto.jpg", caption: "Royal Bank Plaza, Toronto." },
    },
    {
      rank: 8,
      name: "Morgan Stanley",
      earnings: "$267.1B",
      category: "United States",
      origin: "New York · 1.56 billion shares at $170.88",
      blurb:
        "Morgan Stanley is worth $267.1 billion. It is best known for investment banking and wealth management, but it is a bank holding company regulated by the US Federal Reserve, so it counts here.",
      standoutFact:
        "Its Wealth Management business added $232 billion of net new client assets in the third quarter of 2026 alone.",
      sourceTag: "Morgan Stanley Q3 2026 Form 10-Q; " + SRC,
      countries: [{ name: "United States", flagCode: "us" }],
      image: { src: `${IMG}/morgan-stanley.webp`, width: 675, height: 1200, alt: "The Morgan Stanley Building at 1585 Broadway, New York, in daylight", author: "Ajay Suresh", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:1585_Broadway_-_Morgan_Stanley_Building_(55283615766).jpg", caption: "1585 Broadway, New York." },
    },
    {
      rank: 7,
      name: "HSBC",
      earnings: "$285.0B",
      category: "United Kingdom",
      origin: "London · 17.1 billion shares at £12.688",
      blurb:
        "HSBC is worth $285.0 billion, the most valuable bank based outside the United States and China. It is headquartered in London, where its main listing is, but earns much of its profit in Hong Kong.",
      standoutFact:
        "HSBC reported third-quarter 2026 profit before tax of $9.6 billion, up 32% year on year, including favourable one-off items. It also said it intended to initiate a further share buyback of up to $1 billion.",
      sourceTag: "HSBC Q3 2026 earnings release; " + SRC,
      countries: [{ name: "United Kingdom", flagCode: "gb" }],
      image: { src: `${IMG}/hsbc.webp`, width: 1200, height: 900, alt: "The exposed steel structure of the HSBC Main Building in Central, Hong Kong", author: "鄒延", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:HSBC_Main_Building,_Hong_Kong,_Central.jpg", caption: "The HSBC Main Building, Hong Kong." },
    },
    {
      rank: 6,
      name: "Bank of China",
      earnings: "$328.4B",
      category: "China",
      origin: "Beijing · A shares $262.8B + H shares $65.6B",
      blurb:
        "Bank of China is worth $328.4 billion. Profit attributable to shareholders was RMB 187.5 billion in the first nine months of 2026, up 5.53%.",
      standoutFact:
        "The Chinese state investment company Central Huijin owns 58.59% of the bank.",
      sourceTag: "Bank of China Q3 2026 report; HKEX monthly return; " + SRC,
      countries: [{ name: "China", flagCode: "cn" }],
      image: { src: `${IMG}/bank-of-china.webp`, width: 1200, height: 695, alt: "The angular glass Bank of China Tower in Hong Kong seen from below", author: "Bernard Spragg. NZ", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Bank_of_China_Hong_Kong._(9532283389).jpg", caption: "The Bank of China Tower, Hong Kong." },
    },
    {
      rank: 5,
      name: "Bank of America",
      earnings: "$338.6B",
      category: "United States",
      origin: "Charlotte · 6.90 billion shares at $49.07",
      blurb:
        "Bank of America is worth $338.6 billion, the second most valuable bank in the United States after JPMorgan Chase.",
      standoutFact:
        "It bought back $6.0 billion of its own shares in the third quarter of 2026 alone, which shrinks the share count used in this calculation over time.",
      sourceTag: "Bank of America Q3 2026 Form 10-Q and earnings release; " + SRC,
      countries: [{ name: "United States", flagCode: "us" }],
      image: { src: `${IMG}/bank-of-america.webp`, width: 1072, height: 1200, alt: "The Bank of America Corporate Center tower in Charlotte, North Carolina", author: "Ken Lund", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Bank_of_America_Corporate_Center,_Charlotte,_North_Carolina_(5811071198).jpg", caption: "Bank of America Corporate Center, Charlotte." },
    },
    {
      rank: 4,
      name: "China Construction Bank",
      earnings: "$350.6B",
      category: "China",
      origin: "Beijing · A shares $39.5B + H shares $311.1B",
      blurb:
        "China Construction Bank is worth $350.6 billion. About 92% of its shares trade in Hong Kong, where they are much cheaper than its Shanghai-listed shares.",
      standoutFact:
        "If we valued every CCB share at its higher Shanghai-listed price, its market value would rise to about $487.9 billion, an overstatement of roughly $137 billion that would put it No. 2. We instead value A shares and H shares at their own market prices.",
      sourceTag: "CCB Q3 2026 report; HKEX monthly return; " + SRC,
      countries: [{ name: "China", flagCode: "cn" }],
      image: { src: `${IMG}/ccb.webp`, width: 900, height: 1200, alt: "China Construction Bank's headquarters building in Beijing", author: "Max12Max", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:China_Construction_Bank_Headquarter,_Beijing.jpg", caption: "China Construction Bank headquarters, Beijing." },
    },
    {
      rank: 3,
      name: "Agricultural Bank of China",
      earnings: "$402.6B",
      category: "China",
      origin: "Beijing · A shares $377.1B + H shares $25.5B",
      blurb:
        "Agricultural Bank of China is worth $402.6 billion. Its profit attributable to shareholders was RMB 236.5 billion in the first nine months of 2026, up 7.10%.",
      standoutFact:
        "It is also the world's second-largest bank by total assets, behind ICBC, in S&P Global's 2026 ranking.",
      sourceTag: "ABC Q3 2026 report; HKEX monthly return; S&P Global Market Intelligence; " + SRC,
      countries: [{ name: "China", flagCode: "cn" }],
      image: { src: `${IMG}/abc.webp`, width: 1200, height: 800, alt: "Agricultural Bank of China's headquarters building in Beijing", author: "維基小霸王", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:%E4%B8%AD%E5%9B%BD%E5%86%9C%E4%B8%9A%E9%93%B6%E8%A1%8C_%E8%A5%BF%E4%BE%A7.jpg", caption: "Agricultural Bank of China headquarters, Beijing." },
    },
    {
      rank: 2,
      name: "ICBC",
      earnings: "$453.3B",
      category: "China",
      origin: "Beijing · A shares $368.7B + H shares $84.6B",
      blurb:
        "The Industrial and Commercial Bank of China is worth $453.3 billion, the most valuable bank outside the United States.",
      standoutFact:
        "ICBC is the biggest bank in the world by total assets ($7.65 trillion at the end of 2025, according to S&P Global), yet it is worth only about half as much as JPMorgan Chase.",
      sourceTag: "HKEX monthly return; S&P Global Market Intelligence; " + SRC,
      countries: [{ name: "China", flagCode: "cn" }],
      image: { src: `${IMG}/icbc.webp`, width: 1200, height: 846, alt: "ICBC's headquarters building on Chang'an Avenue, Beijing", author: "Boubloub", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:ICBC_ChanganAVe.jpg", caption: "ICBC headquarters, Beijing." },
    },
    {
      rank: 1,
      name: "JPMorgan Chase",
      earnings: "$857.7B",
      category: "United States",
      origin: "New York · 2.66 billion shares at $322.96",
      blurb:
        "JPMorgan Chase is the world's most valuable bank at $857.7 billion. It earned $15.3 billion in the third quarter of 2026, and its total assets reached $5.09 trillion at September 30.",
      standoutFact:
        "JPMorgan is worth more than Bank of America, Morgan Stanley and Wells Fargo combined ($852.7 billion), and almost twice as much as ICBC.",
      sourceTag: "JPMorgan Chase Q3 2026 Form 10-Q; " + SRC,
      countries: [{ name: "United States", flagCode: "us" }],
      image: { src: `${IMG}/jpmorgan.webp`, width: 540, height: 1200, alt: "The glass facade of JPMorgan Chase's headquarters at 270 Park Avenue, New York, seen from below", author: "Kidfly182", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:270_Park_Avenue_2025.jpg", caption: "270 Park Avenue, New York, JPMorgan Chase's headquarters." },
    },
  ],

  keyTakeaway: {
    stat: "$857.7B",
    label: "JPMorgan Chase's market value, the most valuable bank in the world",
    comparisonStat: "$7.65T",
    comparisonLabel: "ICBC's total assets, the biggest bank by size but No. 2 by value",
    note: "Biggest and most valuable are different lists. By assets, the four largest banks in the world are all Chinese and JPMorgan is fifth (S&P Global, 2026). By market value, JPMorgan is far ahead. Morgan Stanley and RBC, at Nos. 8 and 9, are only $6.7 billion apart, so the lower half of this top 10 can reshuffle from day to day.",
  },

  sourceNote: {
    dataPeriod: "Closing prices on Friday, November 27, 2026; share counts from each bank's latest filing (September 30 to November 27, 2026)",
    lastUpdated: "November 29, 2026",
    sources:
      "Company quarterly reports and SEC Forms 10-Q (JPMorgan Chase, Bank of America, Morgan Stanley, Wells Fargo); HKEX monthly returns for the month ended October 31, 2026 (ICBC, Agricultural Bank of China, China Construction Bank, Bank of China); HSBC London Stock Exchange announcement of November 27, 2026 (share count); TMX Money (Canadian banks' share counts and prices). Closing prices: Finnhub (US banks), StockAnalysis.com (Chinese A and H shares), ADVFN (HSBC, London), TMX Money (Canadian banks), each cross-checked against a second market-data provider; European Central Bank reference rates for November 27, 2026; S&P Global Market Intelligence, The world's largest banks by assets, 2026",
    methodology:
      "Market value = closing share price on November 27, 2026 × shares outstanding in the bank's latest filing, converted to US dollars at the European Central Bank's reference rates for that day (per US$1: 6.6544 yuan, 7.8282 Hong Kong dollars, 1.4245 Canadian dollars, 0.7621 pounds). For Chinese banks listed in both Shanghai (A shares) and Hong Kong (H shares), each share class is valued at its own price and the two are added together. Banks are commercial or universal banks and bank holding companies; payment networks (Visa, Mastercard), insurers, asset managers, fintech companies and Berkshire Hathaway are excluded. Morgan Stanley and Goldman Sachs are included because both are bank holding companies regulated by the US Federal Reserve; among the banks we screened, Mitsubishi UFJ ($225.3 billion) would be No. 10 without them. To build the top 10 we screened the largest listed banks in North America, China, Europe, Japan, Australia and India using public market-value rankings, then calculated values ourselves for the 22 closest candidates; no other bank we screened came near the $247.0 billion cut-off. Share counts are as of each filing date, before any later buybacks, and exclude proposed new shares that had not been issued by November 27 (including planned A-share issues by ICBC and Agricultural Bank of China). Market values change every trading day; Morgan Stanley and RBC are $6.7 billion apart and can swap places on any day.",
    sourceLinks: [
      { label: "JPMorgan Chase: Form 10-Q for Q3 2026 (SEC)", href: "https://www.sec.gov/Archives/edgar/data/0000019617/000162828026069523/jpm-20260930.htm" },
      { label: "ICBC: monthly return of equity issuer, October 2026", href: "https://v.icbc.com.cn/userfiles/resources/icbcltd/download/2026/MonthlyReturn20261102.pdf" },
      { label: "Agricultural Bank of China: HKEX monthly return, October 2026", href: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1105/2026110501002.pdf" },
      { label: "China Construction Bank: HKEX monthly return, October 2026", href: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1102/2026110202134.pdf" },
      { label: "Bank of China: HKEX monthly return, October 2026", href: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1102/2026110201862.pdf" },
      { label: "Bank of America: Form 10-Q for Q3 2026", href: "https://investor.bankofamerica.com/regulatory-and-other-filings/select-sec-filings/content/0000070858-26-000548/bac-20260930.htm" },
      { label: "Bank of China: Q3 2026 report (Central Huijin shareholding)", href: "https://pic.bankofchina.com/bocappd/report/202610/P020261030610925221666.pdf" },
      { label: "Agricultural Bank of China: Q3 2026 report", href: "http://www.abchina.com/en/investor-relations/performance-reports/quarterly-reports/qurep/202610/W020261030573198036817.pdf" },
      { label: "China Construction Bank: Q3 2026 report", href: "https://www.ccb.com/eng/attachDir/2026/10/2026103017360842922.pdf" },
      { label: "HSBC: Q3 2026 earnings release", href: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1027/2026102700184.pdf" },
      { label: "HSBC: transaction in own shares, November 27, 2026 (share count, LSE)", href: "http://www.rns-pdf.londonstockexchange.com/rns/0594F_1-2026-11-27.pdf" },
      { label: "Morgan Stanley: Form 10-Q for Q3 2026", href: "https://www.morganstanley.com/content/dam/msdotcom/en/about-us-ir/shareholder/10q0926.pdf" },
      { label: "Royal Bank of Canada: quarterly results", href: "https://www.rbc.com/investor-relations/quarterly-results.html" },
      { label: "TMX Money: Royal Bank of Canada (RY)", href: "https://money.tmx.com/en/quote/RY" },
      { label: "TMX Money: Toronto-Dominion Bank (TD)", href: "https://money.tmx.com/en/quote/TD" },
      { label: "TMX Money: Bank of Montreal (BMO)", href: "https://money.tmx.com/en/quote/BMO" },
      { label: "TMX Money: Scotiabank (BNS)", href: "https://money.tmx.com/en/quote/BNS" },
      { label: "TMX Money: CIBC (CM)", href: "https://money.tmx.com/en/quote/CM" },
      { label: "ADVFN: HSBC (HSBA) London price history", href: "https://www.advfn.com/stock-market/london/HSBA/historical/more-historical-data" },
      { label: "StockAnalysis.com: China Construction Bank (0939.HK) price history", href: "https://stockanalysis.com/quote/hkg/0939/history/" },
      { label: "Wells Fargo: Form 10-Q for Q3 2026", href: "https://www.wellsfargo.com/assets/pdf/about/investor-relations/sec-filings/2026/third-quarter-10q.pdf" },
      { label: "European Central Bank: euro reference exchange rates", href: "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-hist.xml" },
      { label: "S&P Global Market Intelligence: The world's largest banks by assets, 2026", href: "https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/04/the-worlds-largest-banks-by-assets-2026" },
    ],
  },

  faqItems: [
    {
      question: "What is the most valuable bank in the world?",
      answer:
        "JPMorgan Chase, with a market value of $857.7 billion at the close on November 27, 2026. That is almost twice ICBC's $453.3 billion, the second most valuable bank.",
    },
    {
      question: "What is the biggest bank in the world?",
      answer:
        "By total assets, the Industrial and Commercial Bank of China (ICBC), with $7.65 trillion at the end of 2025 according to S&P Global Market Intelligence. By market value, JPMorgan Chase is the biggest.",
    },
    {
      question: "What is the most valuable bank in Canada?",
      answer:
        "Royal Bank of Canada, worth $260.4 billion (C$371.0 billion) on November 27, 2026, which makes it No. 9 in the world. TD is second in Canada at $190.6 billion.",
    },
    {
      question: "Why value Chinese banks' A shares and H shares separately?",
      answer:
        "Most of China Construction Bank's shares trade in Hong Kong (H shares) at a much lower price than its Shanghai-listed A shares. Valuing every CCB share at the Shanghai price would give about $487.9 billion, roughly $137 billion more than valuing each share class at its own price. We use each class's own price, which puts CCB fourth.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Most Valuable Companies in the World in 2026", href: "/rankings/worlds-most-valuable-companies-2026" },
    { title: "The 10 Biggest IPOs of All Time", href: "/rankings/biggest-ipos-of-all-time-2026" },
    { title: "The 10 Biggest One-Day Stock Market Crashes in History", href: "/rankings/biggest-stock-market-crashes-2026" },
    { title: "The 10 Best Countries to Retire In (2026)", href: "/rankings/best-countries-to-retire-2026" },
  ],
};
