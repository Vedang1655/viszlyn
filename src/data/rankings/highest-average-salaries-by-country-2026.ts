import { RankingArticle } from "./types";

// ============================================================================
// REVIEW COPY — built 2026-12-05 from the same-day OECD research set
// (~/workspace/viszlyn/data/highest-average-salaries-by-country-2026.csv +
// notes). Source: OECD "Average annual wages" dataset
// (OECD.ELS.SAE:DSD_EARNINGS@AV_AN_WAGE v1.0, updated Nov 25, 2026).
// Series: average annual wages per full-time equivalent dependent employee,
// gross, mean — US dollars, PPP-converted, constant 2025 prices, year 2025.
// Values are shown rounded to whole dollars, as the OECD Data Explorer
// displays them; the API's full-precision figures are in the research CSV
// and are quoted where a gap is calculated from them. Iceland has NO 2025
// value (2024: $79,051, No. 4 that year) — the ranking is of the 33
// countries with 2025 data, and the article says so. India is not in this
// dataset at all. Photos: Wikimedia Commons, credited in each entry.
// ============================================================================

const SRC = "OECD, Average annual wages (2025)";
const IMG = "/rankings/highest-average-salaries-by-country-2026";

export const highestAverageSalariesByCountry2026: RankingArticle = {
  slug: "highest-average-salaries-by-country-2026",

  metaTitle: "The 10 Highest Average Salaries by Country (2026) | Viszlyn",
  metaDescription:
    "Luxembourg has the highest average wage in the OECD at $98,530 (2025, US$ PPP), ahead of Switzerland and the United States. Canada ranks 12th at $67,901. See the top 10 among 33 countries with 2025 data.",
  ogTitle: "The 10 Highest Average Salaries by Country (2026)",
  ogDescription:
    "Luxembourg $98,530. Switzerland $92,285. United States $86,977. The highest average wages in the OECD for 2025, in US dollars adjusted for price levels (PPP). Canada is 12th at $67,901.",
  twitterTitle: "Ranked: The Highest Average Salaries by Country (2026)",
  twitterDescription:
    "Luxembourg has the OECD's highest average wage at $98,530 (2025, PPP). The US is third at $86,977 and Canada 12th at $67,901. The top 10 of 33 countries with 2025 OECD data.",

  eyebrow: "Money",
  title: "The 10 Highest Average Salaries by Country (2026)",
  dek: "Luxembourg has the highest average salary in the OECD: $98,530 a year in 2025, in US dollars adjusted for price levels. Switzerland and the United States follow, eight of the top 10 are European, and Canada ranks 12th of the 33 countries with 2025 data, at $67,901.",
  publishedDate: "December 5, 2026",
  lastUpdated: "December 5, 2026",
  dataPeriod: "Average annual wages, 2025 (OECD dataset updated November 25, 2026)",
  heroImage: {
    src: "/heroes/highest-average-salaries-by-country-2026.webp",
    ogSrc: "/heroes/highest-average-salaries-by-country-2026-og.png",
    alt: "A ranking graphic of the highest average salaries by country in 2025 (OECD, US dollars at purchasing power parities, per full-time equivalent employee): 1 Luxembourg $98,530, 2 Switzerland $92,285, 3 United States $86,977, 4 Netherlands $80,136, 5 Belgium $80,009, 6 Austria $78,301, 7 Denmark $78,090, 8 Germany $76,285, 9 Norway $73,462, 10 Australia $72,018. A side panel shows Canada at No. 12 of 33 with $67,901, between Ireland ($70,113) and the United Kingdom ($66,299), above the OECD average of $64,803, and notes that Iceland, No. 4 in 2024 on $79,051, has no 2025 figure yet.",
  },

  quickAnswer:
    "Luxembourg has the highest average salary of the 33 OECD countries with 2025 data: $98,530 a year, in US dollars converted at purchasing power parities (PPP), per full-time equivalent employee. Switzerland is second ($92,285) and the United States third ($86,977). Canada ranks 12th at $67,901 — above the OECD average of $64,803. Figures are gross (before tax), from the OECD's Average annual wages dataset for 2025.",
  introParagraph:
    "These are the OECD's average annual wages for 2025. The figures measure gross wages per full-time-equivalent dependent employee, using each country's national-accounts wage bill and adjusting for differences in working hours. They are converted into US dollars using purchasing power parities (PPPs), which adjust for differences in price levels between countries, and expressed in constant 2025 prices. It is a mean, not a median — high earners pull it up. One regular top finisher is missing: Iceland ranked fourth in 2024 on $79,051 but has published no 2025 figure, so this top 10 covers the 33 countries that have. Eight of the 10 are in Europe; the United States and Australia are the exceptions.",
  calloutBox: {
    label: "Where does Canada rank?",
    body: "Canada is 12th of the 33 countries with 2025 data, at $67,901 (C$85,588 in Canadian dollars) — about $3,098 above the OECD average of $64,803 (our calculation). Ireland is one place ahead ($70,113) and the United Kingdom one behind ($66,299). Canada's average rose 0.2% in real terms from 2024 (our calculation from the OECD figures).",
  },

  chartTitle: "Average annual wage, US$ PPP (2025, per full-time equivalent employee)",
  chartSource: "OECD, Average annual wages dataset (updated November 25, 2026)",
  chartTapNote: "Tap any country to jump to its details below.",
  entryValueLabel: "Average wage (2025):",
  chartItems: [
    { rank: 1, name: "Luxembourg", value: "$98,530", raw: 98530, countries: [{ name: "Luxembourg", flagCode: "lu" }] },
    { rank: 2, name: "Switzerland", value: "$92,285", raw: 92285, countries: [{ name: "Switzerland", flagCode: "ch" }] },
    { rank: 3, name: "United States", value: "$86,977", raw: 86977, countries: [{ name: "United States", flagCode: "us" }] },
    { rank: 4, name: "Netherlands", value: "$80,136", raw: 80136, countries: [{ name: "Netherlands", flagCode: "nl" }] },
    { rank: 5, name: "Belgium", value: "$80,009", raw: 80009, countries: [{ name: "Belgium", flagCode: "be" }] },
    { rank: 6, name: "Austria", value: "$78,301", raw: 78301, countries: [{ name: "Austria", flagCode: "at" }] },
    { rank: 7, name: "Denmark", value: "$78,090", raw: 78090, countries: [{ name: "Denmark", flagCode: "dk" }] },
    { rank: 8, name: "Germany", value: "$76,285", raw: 76285, countries: [{ name: "Germany", flagCode: "de" }] },
    { rank: 9, name: "Norway", value: "$73,462", raw: 73462, countries: [{ name: "Norway", flagCode: "no" }] },
    { rank: 10, name: "Australia", value: "$72,018", raw: 72018, countries: [{ name: "Australia", flagCode: "au" }] },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "Australia",
      earnings: "$72,018 average wage",
      category: "Oceania",
      origin: "A$105,478 in Australian dollars (2025)",
      blurb:
        "Australia takes the last top-10 spot and is the only Southern Hemisphere country in it. Its average wage rose 1.1% in real terms in 2025 (our calculation from the OECD figures).",
      standoutFact:
        "The boundary is soft: Ireland (No. 11) is close behind at $70,113, and Norway (No. 9) is only 2.0% ahead of Australia — a data revision could reshuffle the bottom of this table.",
      sourceTag: SRC,
      countries: [{ name: "Australia", flagCode: "au" }],
      image: { src: `${IMG}/australia.webp`, width: 1200, height: 547, alt: "Sydney Harbour Bridge seen from Circular Quay at night", author: "JJ Harrison", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Sydney_Harbour_Bridge_from_Circular_Quay.jpg", caption: "Sydney Harbour Bridge, Australia." },
    },
    {
      rank: 9,
      name: "Norway",
      earnings: "$73,462 average wage",
      category: "Europe",
      origin: "NOK 734,712 in Norwegian kroner (2025)",
      blurb:
        "Norway's average wage of $73,462 is 13% above the OECD average of $64,803 (our calculation). In real terms it rose 1.6% in 2025 (our calculation).",
      standoutFact:
        "Norway and Denmark put two Scandinavian countries in the top 10; Sweden (No. 16, $61,443) and Finland (No. 15, $63,053) sit further down the same table.",
      sourceTag: SRC,
      countries: [{ name: "Norway", flagCode: "no" }],
      image: { src: `${IMG}/norway.webp`, width: 1200, height: 320, alt: "The Bryggen waterfront warehouses in Bergen, Norway", author: "Petr Šmerkl", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Bryggen_panorama.JPG", caption: "Bryggen, Bergen, Norway." },
    },
    {
      rank: 8,
      name: "Germany",
      earnings: "$76,285 average wage",
      category: "Europe",
      origin: "€54,840 in euros (2025)",
      blurb:
        "Germany's average wage is €54,840 before conversion. At $76,285 on the PPP basis, it sits 18% above the OECD average (our calculation).",
      standoutFact:
        "Germany's average wage rose 1.9% in real terms in 2025 — the fastest rise of any country in this top 10 (our calculation from the OECD figures).",
      sourceTag: SRC,
      countries: [{ name: "Germany", flagCode: "de" }],
      image: { src: `${IMG}/germany.webp`, width: 1200, height: 802, alt: "The Brandenburg Gate in Berlin in the morning", author: "Thomas Wolf", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_morgens.jpg", caption: "The Brandenburg Gate, Berlin, Germany." },
    },
    {
      rank: 7,
      name: "Denmark",
      earnings: "$78,090 average wage",
      category: "Europe",
      origin: "DKK 540,516 in Danish kroner (2025)",
      blurb:
        "Denmark's average wage is DKK 540,516 in its own currency. Converted at purchasing power parities, it comes to $78,090 — seventh in the OECD.",
      standoutFact:
        "Denmark and Austria are the second-closest pair in the top 10: $78,090 against $78,301, about $211 a year apart on the unrounded OECD figures (our calculation).",
      sourceTag: SRC,
      countries: [{ name: "Denmark", flagCode: "dk" }],
      image: { src: `${IMG}/denmark.webp`, width: 1200, height: 650, alt: "The colourful harbour houses of Nyhavn in Copenhagen", author: "Jakub Hałun", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Nyhavn,_Copenhagen,_20220618_1728_7354.jpg", caption: "Nyhavn, Copenhagen, Denmark." },
    },
    {
      rank: 6,
      name: "Austria",
      earnings: "$78,301 average wage",
      category: "Europe",
      origin: "€58,754 in euros (2025)",
      blurb:
        "Austria's average wage is €58,754 — higher in euros than Germany's €54,840, and higher after the PPP conversion too: $78,301 against Germany's $76,285.",
      standoutFact:
        "Austria's average rose just 0.8% in real terms in 2025 (our calculation) — slower than Germany's 1.9%, so the gap between the two neighbours narrowed.",
      sourceTag: SRC,
      countries: [{ name: "Austria", flagCode: "at" }],
      image: { src: `${IMG}/austria.webp`, width: 1200, height: 258, alt: "Schönbrunn Palace in Vienna, seen across its gardens", author: "Plamen Agov", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Schonbrunn_Palace_-_Vienna.jpg", caption: "Schönbrunn Palace, Vienna, Austria." },
    },
    {
      rank: 5,
      name: "Belgium",
      earnings: "$80,009 average wage",
      category: "Europe",
      origin: "€61,747 in euros (2025)",
      blurb:
        "Belgium is one of only five countries above $80,000. Its average wage rose 1.8% in real terms in 2025 (our calculation from the OECD figures).",
      standoutFact:
        "In euros, Belgium's average (€61,747) is actually higher than the Netherlands' (€61,492). The order flips only after the PPP adjustment for price levels — a reminder that the conversion method can decide a rank.",
      sourceTag: SRC,
      countries: [{ name: "Belgium", flagCode: "be" }],
      image: { src: `${IMG}/belgium.webp`, width: 1200, height: 803, alt: "The guildhalls of the Grand-Place in Brussels at night", author: "Diego Delso", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Edificios_en_la_Grand-Place,_Bruselas,_B%C3%A9lgica,_2021-12-15,_DD_184-186_HDR.jpg", caption: "The Grand-Place, Brussels, Belgium." },
    },
    {
      rank: 4,
      name: "Netherlands",
      earnings: "$80,136 average wage",
      category: "Europe",
      origin: "€61,492 in euros (2025)",
      blurb:
        "The Netherlands edges Belgium for fourth place. The Netherlands also has a large part-time workforce: the OECD adjusts its wage measure to a full-time-equivalent basis using usual working hours, so this figure is not simply the average annual pay divided by the number of people employed.",
      standoutFact:
        "Fourth and fifth are effectively tied: $80,136 against $80,009 — about $128 a year apart on the unrounded OECD figures (our calculation). A routine data revision could swap them.",
      sourceTag: SRC,
      countries: [{ name: "Netherlands", flagCode: "nl" }],
      image: { src: `${IMG}/netherlands.webp`, width: 1200, height: 900, alt: "The Prinsengracht canal in Amsterdam at dusk", author: "Aforaseem", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Prinsengracht_Amsterdam.jpg", caption: "The Prinsengracht, Amsterdam, Netherlands." },
    },
    {
      rank: 3,
      name: "United States",
      earnings: "$86,977 average wage",
      category: "North America",
      origin: "US$86,977 — no conversion needed (2025)",
      blurb:
        "The United States is the highest-placed large economy: $86,977, with no currency conversion involved. Only two much smaller countries — Luxembourg and Switzerland — average more.",
      standoutFact:
        "The US average is 34% above the OECD average of $64,803 (our calculation) — and the US figure is a mean across all dependent employees, so it sits well above what the median American worker earns.",
      sourceTag: SRC,
      countries: [{ name: "United States", flagCode: "us" }],
      image: { src: `${IMG}/united-states.webp`, width: 1200, height: 332, alt: "The Manhattan skyline at night, seen from Weehawken, New Jersey", author: "Dmitry Avdeev", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Manhattan_from_Weehawken,_NJ.jpg", caption: "Manhattan, New York, United States." },
    },
    {
      rank: 2,
      name: "Switzerland",
      earnings: "$92,285 average wage",
      category: "Europe",
      origin: "CHF 98,334 in Swiss francs (2025)",
      blurb:
        "In its own currency, Switzerland's average wage is CHF 98,334 — a bigger number than Luxembourg's euro figure. The PPP conversion trims it to $92,285 because it adjusts for Switzerland's high price level.",
      standoutFact:
        "Switzerland's average was almost flat in real terms in 2025, up 0.1% (our calculation) — the slowest movement in this top 10.",
      sourceTag: SRC,
      countries: [{ name: "Switzerland", flagCode: "ch" }],
      image: { src: `${IMG}/switzerland.webp`, width: 1200, height: 798, alt: "The old town of Bern, Switzerland, from the southeast", author: "August Geyler", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Altstadt_Bern_(S%C3%BCdostseite).jpg", caption: "The old town of Bern, Switzerland." },
    },
    {
      rank: 1,
      name: "Luxembourg",
      earnings: "$98,530 average wage",
      category: "Europe",
      origin: "€86,017 in euros (2025)",
      blurb:
        "Luxembourg's average wage of $98,530 (€86,017) is 6.8% clear of Switzerland and 52% above the OECD average (our calculations). It rose 1.1% in real terms in 2025.",
      standoutFact:
        "Luxembourg's figures include cross-border commuters who work in the country but live in Belgium, France or Germany. The OECD measure is based on employment in Luxembourg, not only on the earnings of people who live there.",
      sourceTag: SRC,
      countries: [{ name: "Luxembourg", flagCode: "lu" }],
      image: { src: `${IMG}/luxembourg.webp`, width: 1200, height: 420, alt: "The Alzette valley and old town of Luxembourg City", author: "Krzysztof Golik", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Valley_of_Alzette_river_in_Luxembourg_City_02.jpg", caption: "The Alzette valley, Luxembourg City." },
    },
  ],

  keyTakeaway: {
    stat: "$98,530",
    label: "Luxembourg's average annual wage in 2025 (US$, PPP) — the highest of the 33 OECD countries with 2025 data",
    comparisonStat: "$64,803",
    comparisonLabel: "The OECD average for 2025 — Canada ($67,901, No. 12) sits above it; Mexico ($24,463) is the lowest of the 33",
    note: "Eight of the top 10 are European; the United States (No. 3) and Australia (No. 10) are the exceptions. Two pairs are near-ties — the Netherlands and Belgium are 0.16% apart, Austria and Denmark 0.27% apart (our calculations from the unrounded figures) — and the top-10 boundary is soft, with Ireland (No. 11, $70,113) close behind Australia. Iceland, No. 4 in 2024 on $79,051, has no 2025 figure and so cannot appear here; on a later data release it would likely take a top-10 place and push one of these countries out.",
  },

  sourceNote: {
    dataPeriod: "Average annual wages for 2025; OECD dataset updated November 25, 2026",
    lastUpdated: "December 5, 2026",
    sources:
      "OECD, Average annual wages dataset (OECD.ELS.SAE: DSD_EARNINGS@AV_AN_WAGE), full country pull via the OECD SDMX API, cross-checked against the OECD Data Explorer table for the same selection",
    methodology:
      "Figures are the OECD's average annual wages per full-time equivalent dependent employee: the national-accounts total wage bill divided by the average number of employees, converted to full-time equivalents using usual weekly hours. They are gross (before tax and employee contributions), they are a mean rather than a median, and they exclude the self-employed. Amounts are in US dollars converted at 2025 purchasing power parities (PPPs) for private consumption, in constant 2025 prices — the only US-dollar series the OECD publishes in this dataset; there is no market-exchange-rate series, so none is shown. Values are displayed rounded to the nearest dollar, as the OECD Data Explorer displays them; gaps and percentage changes marked 'our calculation' are computed from the OECD's unrounded figures. The ranking covers the 33 countries with a 2025 value in this series. Iceland (2024: $79,051), Chile, Colombia, Costa Rica and Türkiye have no 2025 value; Bulgaria, Croatia and Romania appear in national currency only. National-currency amounts shown in individual entries are the OECD's 2025 figures in local currency from the same dataset (current prices); they are not converted at market exchange rates into the US-dollar ranking values. India is not covered by this dataset in any year. Luxembourg's figures include the cross-border workers who commute into the country. The OECD revises these figures between releases, and the closest pairs in this table (Netherlands–Belgium, Austria–Denmark) are the most likely to change order.",
    sourceLinks: [
      { label: "OECD Data Explorer: Average annual wages, 2025 selection (PPP, constant prices)", href: "https://data-explorer.oecd.org/vis?df%5Bag%5D=OECD.ELS.SAE&df%5Bds%5D=DisseminateFinalDMZ&df%5Bid%5D=DSD_EARNINGS%40AV_AN_WAGE&df%5Bvs%5D=1.0&dq=..USD_PPP..Q..&pd=2025%2C2025&to%5BTIME_PERIOD%5D=false&vw=tb" },
      { label: "OECD Data Explorer: Average annual wages, full historical series", href: "https://data-explorer.oecd.org/vis?df%5Bag%5D=OECD.ELS.SAE&df%5Bds%5D=DisseminateFinalDMZ&df%5Bid%5D=DSD_EARNINGS%40AV_AN_WAGE&df%5Bvs%5D=1.0&dq=..USD_PPP..Q..&pd=2000%2C&to%5BTIME_PERIOD%5D=false" },
    ],
  },

  faqItems: [
    {
      question: "Which country has the highest average salary?",
      answer: "Luxembourg, at $98,530 a year in 2025 (US dollars, PPP-converted), per full-time equivalent employee — 6.8% ahead of Switzerland ($92,285). The ranking covers the 33 OECD countries with 2025 data in the OECD's Average annual wages dataset. Luxembourg's figures include the cross-border commuters who work in the country but live in Belgium, France or Germany.",
    },
    {
      question: "What is the average salary in Canada?",
      answer: "Canada's average annual wage was $67,901 in 2025 (C$85,588), ranking 12th of the 33 countries with 2025 OECD data — above the OECD average of $64,803, one place behind Ireland ($70,113) and one ahead of the United Kingdom ($66,299). The figure is gross, before tax, per full-time equivalent employee.",
    },
    {
      question: "Is the average salary the same as what a typical worker earns?",
      answer: "No. These figures are a mean — the total wage bill divided by full-time-equivalent employees — so high earners pull the average up, and the median worker in every country here earns less than the figure shown. The amounts are also gross (before tax), cover dependent employees only (not the self-employed), and are adjusted to full-time-equivalent hours, so part-time work does not lower them.",
    },
    {
      question: "Why is Iceland not in the top 10?",
      answer: "Iceland has not published a 2025 figure in this dataset — its series stops at 2024, when its average wage was $79,051 and it ranked fourth of the countries reporting that year. On that level it would belong in this top 10, so treat the list as the top 10 of the 33 countries with 2025 data, not of all OECD countries.",
    },
    {
      question: "Why are the salaries converted at PPP instead of market exchange rates?",
      answer: "Because that is the only US-dollar series the OECD publishes in the Average annual wages dataset — and because PPP conversion adjusts for price levels, so a dollar of wages is compared by what it buys in each country rather than by the market exchange rate on one day. On market rates, high-price countries such as Switzerland would rank even higher and lower-price countries would fall further behind.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Most Valuable Banks in the World (2026)", href: "/rankings/most-valuable-banks-2026" },
    { title: "The 10 Highest National Minimum Wages Among Countries Reviewed in 2026", href: "/rankings/highest-minimum-wage-by-country-2026" },
    { title: "The 20 Countries with the Highest GDP Per Capita in 2026", href: "/rankings/richest-countries-gdp-per-capita-2026" },
    { title: "The 10 Countries With the Best Tax Systems in the OECD in 2026", href: "/rankings/countries-best-tax-systems-2026" },
  ],
};
