import { RankingArticle } from "./types";

const P = "/rankings/biggest-stock-market-crashes-2026";
const PD = "Public domain";

export const biggestStockMarketCrashes2026: RankingArticle = {
  slug: "biggest-stock-market-crashes-2026",

  metaTitle: "The 10 Biggest Stock Market Crashes in History (Dow, One Day) | Viszlyn",
  metaDescription:
    "The worst day in Dow history wasn't in 1929, 2008 or 2020. Black Monday, October 19, 1987, wiped out 22.61% in one day. See the 10 biggest one-day stock market crashes.",
  ogTitle: "The 10 Biggest One-Day Stock Market Crashes",
  ogDescription:
    "Black Monday 1987: −22.61% in a single day, almost twice the worst days of 1929 and 2020. The Dow's 10 biggest one-day falls.",
  twitterTitle: "The Dow's 10 Worst Days Ever",
  twitterDescription:
    "No. 1 isn't 1929, 2008 or 2020. It's Black Monday 1987: −22.61% in one day. The 10 biggest one-day crashes, ranked.",

  eyebrow: "Money",
  title: "The 10 Biggest One-Day Stock Market Crashes in History",
  dek: "Ranked by the Dow's biggest one-day percentage falls. The worst day ever wasn't in 1929, 2008 or 2020: it was Black Monday, October 19, 1987, when the Dow lost 22.61% in a single session.",
  publishedDate: "November 28, 2026",
  lastUpdated: "November 28, 2026",
  dataPeriod: "Dow Jones Industrial Average closing prices, October 1928 to November 2026",
  heroImage: {
    src: "/heroes/biggest-stock-market-crashes-2026.webp",
    ogSrc: "/heroes/biggest-stock-market-crashes-2026-og.png",
    alt: "Ten red bars plunging down from a zero line, one for each of the Dow's biggest one-day percentage falls: Black Monday 1987 at −22.61% is almost twice as long as the next, March 16, 2020 at −12.93%, followed by October 28 and 29, 1929, March 12, 2020, November 6, 1929, August 12, 1932, October 26, 1987, October 15, 2008 and July 21, 1933.",
  },

  quickAnswer:
    "The biggest one-day stock market crash in history was Black Monday, October 19, 1987, when the Dow Jones Industrial Average fell 22.61%, from 2,246.74 to 1,738.74. That is almost twice the next-worst day, March 16, 2020 (−12.93%), at the start of the COVID-19 pandemic. The worst days of the 1929 crash, October 28 and 29, rank third and fourth. In Canada, the S&P/TSX Composite fell 12.34% on March 12, 2020, its biggest one-day decline since May 1940, according to the Globe and Mail.",
  introParagraph:
    "Stock market crashes are usually remembered by their year, 1929, 2008, 2020, but the single worst day is not the one most people guess. This ranking measures the 10 biggest one-day percentage falls of the Dow Jones Industrial Average, comparing each day's closing level with the previous trading day's close. It starts on October 1, 1928, when the Dow expanded to 30 stocks. The companies in it have changed many times since, but the ranking uses the 30-stock index throughout. Percentages matter more than points: a 2,000-point fall today is a much smaller share of a much bigger index than a 38-point fall in 1929.",
  calloutBox: {
    label: "The 1914 \"crash\" that never happened",
    body: "Some lists put December 12, 1914 at No. 1, with a fall of 24.39%. It never happened. The New York Stock Exchange closed in July 1914 when World War I broke out and reopened on December 12. In 1916, the Dow was rebuilt from 12 to 20 stocks and recalculated back to December 1914, so that day's \"fall\" compares a July close on the old 12-stock index with a December close on the new 20-stock one. On the index actually in use that day, the Dow rose 4.40% when trading resumed.",
  },

  chartTitle: "Biggest one-day falls of the Dow Jones Industrial Average (% change from the previous close)",
  chartSource: "S&P Dow Jones Indices data (via FRED and the Wall Street Journal); Federal Reserve History",
  chartTapNote: "Tap any day to see what caused it.",
  entryValueLabel: "One-day fall:",
  chartItems: [
    { rank: 1, name: "Black Monday · Oct 19, 1987", value: "−22.61%", raw: 22.61 },
    { rank: 2, name: "COVID-19 crash · Mar 16, 2020", value: "−12.93%", raw: 12.93 },
    { rank: 3, name: "Black Monday 1929 · Oct 28, 1929", value: "−12.82%", raw: 12.82 },
    { rank: 4, name: "Black Tuesday · Oct 29, 1929", value: "−11.73%", raw: 11.73 },
    { rank: 5, name: "COVID-19 crash · Mar 12, 2020", value: "−9.99%", raw: 9.99 },
    { rank: 6, name: "1929 crash, second wave · Nov 6, 1929", value: "−9.92%", raw: 9.92 },
    { rank: 7, name: "Great Depression · Aug 12, 1932", value: "−8.40%", raw: 8.4 },
    { rank: 8, name: "Black Monday aftershock · Oct 26, 1987", value: "−8.04%", raw: 8.04 },
    { rank: 9, name: "Financial crisis · Oct 15, 2008", value: "−7.87%", raw: 7.87 },
    { rank: 10, name: "Great Depression · Jul 21, 1933", value: "−7.84%", raw: 7.84 },
  ],

  detailedEntries: [
    {
      rank: 10, name: "Great Depression · Jul 21, 1933", earnings: "−7.84%", category: "Great Depression",
      origin: "96.26 → 88.71 (−7.55 points)",
      blurb: "The Dow fell from 96.26 to 88.71. Viszlyn could not verify a single news trigger for the day from a reliable source, so none is given here.",
      standoutFact: "It came about a year after the Dow's Depression low of 41.22 in July 1932, by which point the index had more than doubled.",
      sourceTag: "S&P Dow Jones Indices data (via the Wall Street Journal)",
    },
    {
      rank: 9, name: "Financial crisis · Oct 15, 2008", earnings: "−7.87%", category: "Global financial crisis",
      origin: "9,310.99 → 8,577.91 (−733.08 points)",
      blurb: "A string of bleak economic reports, including the biggest drop in US retail sales in three years, hit stocks a month after Lehman Brothers collapsed. Fed Chairman Ben Bernanke warned that recovery would take time even once credit markets returned to normal.",
      standoutFact: "It was the worst day of the 2008 crisis in percentage terms, yet it only just makes this top 10.",
      sourceTag: "S&P Dow Jones Indices (via Fox Business); CNN Money",
    },
    {
      rank: 8, name: "Black Monday aftershock · Oct 26, 1987", earnings: "−8.04%", category: "1987 crash",
      origin: "1,950.76 → 1,793.93 (−156.83 points)",
      blurb: "One week after Black Monday, global selling returned: Hong Kong's market reopened after a week-long closure and lost a third of its value, and Tokyo and London also fell sharply.",
      standoutFact: "The value of all US stocks fell by $203 billion that day, according to the Associated Press.",
      sourceTag: "Associated Press (October 27, 1987)",
    },
    {
      rank: 7, name: "Great Depression · Aug 12, 1932", earnings: "−8.40%", category: "Great Depression",
      origin: "68.90 → 63.11 (−5.79 points)",
      blurb: "The biggest one-day fall of 1932 interrupted the steep rally that followed the Dow's bear-market low. No single news trigger could be verified from a reliable source, so none is given here.",
      standoutFact: "It came five weeks after the Dow's lowest close of the Great Depression: 41.22 on July 8, 1932, 89% below its 1929 peak.",
      sourceTag: "S&P Dow Jones Indices data (via the Wall Street Journal); Federal Reserve History",
    },
    {
      rank: 6, name: "1929 crash, second wave · Nov 6, 1929", earnings: "−9.92%", category: "1929 crash",
      origin: "257.68 → 232.13 (−25.55 points)",
      blurb: "A second wave of selling a week after Black Tuesday ended hopes that the crash was over.",
      standoutFact: "By mid-November 1929 the Dow had lost almost half its value from its September peak, and the slide continued until July 1932.",
      sourceTag: "Federal Reserve History",
      image: { src: `${P}/ticker-1922.webp`, width: 1200, height: 943, alt: "Rows of ticker machines at the New York Stock Exchange's central control station", author: "Library of Congress", license: PD, sourceUrl: "https://commons.wikimedia.org/wiki/File:Automatic_ticker_apparatus,_New_York_Stock_Exchange._Central_control_station_LCCN2013647237.jpg", caption: "The NYSE's automatic ticker control station, 1922." },
    },
    {
      rank: 5, name: "COVID-19 crash · Mar 12, 2020", earnings: "−9.99%", category: "COVID-19 crash",
      origin: "23,553.22 → 21,200.62 (−2,352.60 points)",
      blurb: "A ban on travel from Europe, announced by President Trump the night before, deepened panic about the coronavirus a day after the World Health Organization declared a pandemic.",
      standoutFact: "It was the Dow's worst day since 1987 and its biggest point fall ever at the time, a record broken four days later.",
      sourceTag: "S&P Dow Jones Indices (via FRED); NPR",
      image: { src: `${P}/nyse-2024.webp`, width: 1200, height: 1200, alt: "The New York Stock Exchange building's columned facade with an American flag", author: "Kidfly182", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:New_York_Stock_Exchange_June_2024_001.jpg", caption: "The New York Stock Exchange, 2024." },
    },
    {
      rank: 4, name: "Black Tuesday · Oct 29, 1929", earnings: "−11.73%", category: "1929 crash",
      origin: "260.64 → 230.07 (−30.57 points)",
      blurb: "Selling overwhelmed the market for a second straight day as the crash deepened.",
      standoutFact: "The Dow closed 39.6% below its September 3, 1929 peak of 381.17, less than two months after it (Viszlyn calculation).",
      sourceTag: "S&P Dow Jones Indices data (via the Wall Street Journal); Federal Reserve History",
      image: { src: `${P}/1929-wall-street.webp`, width: 1200, height: 944, alt: "Large crowds packing Wall Street in 1929", author: "Unknown author (Spaarnestad Photo)", license: PD, sourceUrl: "https://commons.wikimedia.org/wiki/File:Beurskrach_New_York,_Wall_Street,_1929,_SFA001006911.jpg", caption: "Crowds of investors on Wall Street during the 1929 crash." },
    },
    {
      rank: 3, name: "Black Monday 1929 · Oct 28, 1929", earnings: "−12.82%", category: "1929 crash",
      origin: "298.97 → 260.64 (−38.33 points)",
      blurb: "Panic selling resumed after Black Thursday, October 24, as investors who had bought on borrowed money faced margin calls and a bankers' effort to support prices failed.",
      standoutFact: "Some datasets show this day as −13.47% because they skip the Saturday half-day session on October 26, 1929; measured from the actual previous close, the fall was 12.82%. With the next day, the Dow lost about 23% in two sessions.",
      sourceTag: "S&P Dow Jones Indices data (via the Wall Street Journal); Federal Reserve History",
      image: { src: `${P}/1929-crowd-nyse.webp`, width: 1200, height: 945, alt: "A dense crowd gathered on the street outside the New York Stock Exchange", author: "Associated Press", license: PD, sourceUrl: "https://commons.wikimedia.org/wiki/File:Crowds_gathering_outside_New_York_Stock_Exchange.jpg", caption: "Crowds outside the New York Stock Exchange on Black Thursday, October 24, 1929." },
    },
    {
      rank: 2, name: "COVID-19 crash · Mar 16, 2020", earnings: "−12.93%", category: "COVID-19 crash",
      origin: "23,185.62 → 20,188.52 (−2,997.10 points)",
      blurb: "An emergency Sunday cut in interest rates to near zero by the Federal Reserve failed to calm fears that the coronavirus would push the economy into recession.",
      standoutFact: "It is the biggest one-day point fall in Dow history. A market-wide circuit breaker halted US stock trading as the market opened, when the S&P 500 fell more than its 7% limit.",
      sourceTag: "S&P Dow Jones Indices (via FRED); Associated Press; TechCrunch",
      image: { src: `${P}/2020-financial-district.webp`, width: 1200, height: 801, alt: "An almost empty street in New York's Financial District with one person walking", author: "Billie Grace Ward", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Solitude_(50073346382).jpg", caption: "An empty Financial District street in New York, March 29, 2020." },
    },
    {
      rank: 1, name: "Black Monday · Oct 19, 1987", earnings: "−22.61%", category: "1987 crash",
      origin: "2,246.74 → 1,738.74 (−508.00 points)",
      blurb: "A worldwide sell-off, sparked by a larger-than-expected US trade deficit and tension over the dollar, was amplified by \"portfolio insurance\" programs that sold automatically as prices fell. Federal Reserve History calls it the largest one-day stock market decline in history.",
      standoutFact: "The crash led regulators to introduce market-wide circuit breakers. The Dow regained 288 points, 57% of the fall, within two trading sessions.",
      sourceTag: "Federal Reserve History; S&P Dow Jones Indices data (via the Wall Street Journal)",
      image: { src: `${P}/1987-amsterdam-overview.webp`, width: 1200, height: 800, alt: "Wide view of the Amsterdam Stock Exchange trading hall and its price board in October 1987", author: "Bart Molendijk / Anefo", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Effectenbeurs_Amsterdam_na_koersval_overzicht,_Bestanddeelnr_934-1095.jpg", caption: "The Amsterdam Stock Exchange on October 21, 1987, two days after Black Monday spread around the world." },
    },
  ],

  keyTakeaway: {
    stat: "−22.61%",
    label: "the Dow's fall on Black Monday, October 19, 1987",
    comparisonStat: "−12.93%",
    comparisonLabel: "the next-worst day, March 16, 2020",
    note: "Black Monday's fall was almost twice as large as any other day's. The 1929 crash was worse overall: from its peak of 381.17 in September 1929 to its low of 41.22 in July 1932, the Dow lost 89% (Federal Reserve History), and it did not close above its 1929 peak again until November 1954.",
  },

  sourceNote: {
    dataPeriod: "Dow Jones Industrial Average closing prices, October 1, 1928 to November 2026 (FRED data checked November 28, 2026)",
    lastUpdated: "November 28, 2026",
    sources:
      "Closing levels: S&P Dow Jones Indices, the index provider, as published by the Wall Street Journal and, for 2016 onward, by the Federal Reserve Bank of St. Louis (FRED); 2008 figures cross-checked with Fox Business and CNN Money. Causes and context: Federal Reserve History essays on the 1929 and 1987 crashes, the Associated Press, NPR and CNN Money. TSX: the Globe and Mail and Baystreet.ca (2020); CBC, citing the Toronto Star (1987). The 1914 artifact: S&P Dow Jones Indices.",
    methodology:
      "Days are ranked by the percentage change in the Dow Jones Industrial Average's closing level from the previous trading day's close. Intraday moves are not counted: during the May 6, 2010 \"flash crash\", the Dow was down 9.16% at one point but closed down 3.20%. The ranking covers the 30-stock Dow, from October 1, 1928. Two earlier days would also make an all-time list, December 18, 1899 (−8.72%) and March 14, 1907 (−8.29%), but they were falls in a 12-stock average and are not included. December 12, 1914 is excluded because the reported \"fall\" is a data artifact, as S&P Dow Jones Indices itself explains (see above). Points falls are shown for reference but do not decide the order: the biggest point falls are mostly recent, because the index is so much higher, and the two March 2020 days (−2,997.10 and −2,352.60 points) are the only ones in both top 10s. Percentages were recomputed from the published closes.",
    sourceLinks: [
      { label: "Federal Reserve History: Stock Market Crash of 1987", href: "https://www.federalreservehistory.org/essays/stock-market-crash-of-1987" },
      { label: "Federal Reserve History: Stock Market Crash of 1929", href: "https://www.federalreservehistory.org/essays/stock-market-crash-of-1929" },
      { label: "S&P Dow Jones Indices: The Dow Turns 120 (PDF, explains the 1914 artifact)", href: "https://www.spglobal.com/spdji/en/documents/research/spdji-the-dow-turns-120.pdf" },
      { label: "TechCrunch: Trading halted as markets open (March 16, 2020)", href: "https://techcrunch.com/2020/03/16/stock-markets-halted-for-third-time-as-heavy-selling-trips-circuit-breakers-due-to-coronavirus-scare" },
      { label: "CBC: In 1987, a triple-digit-point drop was huge (TSE 300 on Black Monday)", href: "https://www.cbc.ca/1.5501630" },
      { label: "FRED: Dow Jones Industrial Average (DJIA)", href: "https://fred.stlouisfed.org/series/DJIA" },
      { label: "Fox Business: Biggest one-day declines for the Dow", href: "https://www.foxbusiness.com/markets/biggest-one-day-declines-for-the-dow-jones-industrial-average" },
      { label: "CNN Money: October 15, 2008", href: "https://money.cnn.com/galleries/2008/news/0812/gallery.8_days_to_remember/2.html" },
      { label: "NPR Illinois: Dow drops on Trump's coronavirus plan (March 12, 2020)", href: "https://www.nprillinois.org/politics/2020-03-12/dow-drops-1-600-points-stocks-in-meltdown-over-trumps-coronavirus-plan" },
      { label: "Notre Dame Observer archive: AP report, October 27, 1987 (PDF)", href: "https://archives.nd.edu/observer/v21/1987-10-27_v21_039.pdf" },
      { label: "Globe and Mail (via Republic of Mining): TSX's worst one-day plunge", href: "https://republicofmining.com/2020/03/12/toronto-stock-exchange-suffers-worst-one-day-plunge-in-eight-decades-globe-and-mail-march-12-2020/" },
      { label: "SEC testimony: the May 6, 2010 market plunge", href: "https://www.sec.gov/newsroom/speeches-statements/ts052010mls-examining-causes-lessons-may-6th-market-plunge" },
    ],
  },

  faqItems: [
    {
      question: "What was the biggest stock market crash in history?",
      answer:
        "In a single day, Black Monday, October 19, 1987, when the Dow fell 22.61%. Over a longer period, the crash that began in 1929 was the worst: the Dow fell 89% from September 1929 to July 1932.",
    },
    {
      question: "Was 2008 or 2020 worse than 1929?",
      answer:
        "Not overall. On single days, March 16, 2020 (−12.93%) was slightly worse than the worst day of 1929 (−12.82%), but the 2008 crisis's worst day was −7.87%. Neither crisis came close to the 89% total fall of 1929–32.",
    },
    {
      question: "What was the biggest drop in points?",
      answer:
        "March 16, 2020, when the Dow fell 2,997.10 points. Point falls get bigger as the index rises, which is why this ranking uses percentages.",
    },
    {
      question: "What was the TSX's worst day?",
      answer:
        "On March 12, 2020, the S&P/TSX Composite fell 12.34% (1,761.64 points) to 12,508.45. The Globe and Mail called it the biggest one-day decline since May 1940, in a longer historical series than the modern index, which began in 1977. On Black Monday 1987, the index, then called the TSE 300, fell 407 points, or 11.32%.",
    },
    {
      question: "Why are stock market crashes in the news now?",
      answer:
        "A crypto sell-off in November 2026 has revived interest: on November 20, Bitcoin fell below $60,000 for the first time since July, Reuters reported. Recent stock falls are far smaller than those on this list. The Dow's 1,833-point drop on November 5, 2026, one of its biggest ever in points, was a 3.44% fall.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Biggest IPOs of All Time", href: "/rankings/biggest-ipos-of-all-time-2026" },
    { title: "The 10 Most Valuable Companies in the World in 2026", href: "/rankings/worlds-most-valuable-companies-2026" },
    { title: "The 10 Most Valuable Private AI Companies in 2026", href: "/rankings/most-valuable-ai-companies-2026" },
  ],
};
