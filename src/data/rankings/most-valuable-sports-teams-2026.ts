import { RankingArticle } from "./types";

const SRC = "Forbes, The World's 50 Most Valuable Sports Teams 2026 (estimated enterprise value, US$)";
const FORBES_URL = "https://www.forbes.com.au/news/investing/worlds-50-most-valuable-sports-teams-2026/";

export const mostValuableSportsTeams2026: RankingArticle = {
  slug: "most-valuable-sports-teams-2026",

  metaTitle: "Most Valuable Sports Teams 2026: Cowboys No. 1 at $17B (Forbes) | Viszlyn",
  metaDescription:
    "The Dallas Cowboys are the world's most valuable sports team in 2026, at an estimated enterprise value of $17 billion, ahead of the Golden State Warriors and Los Angeles Rams, tied at $13.5 billion. Forbes' top 10, ranked.",
  ogTitle: "The 10 Most Valuable Sports Teams in the World in 2026",
  ogDescription:
    "Seven NFL teams, three NBA teams and no soccer club: Forbes' 2026 ranking of the world's most valuable sports teams, led by the $17 billion Dallas Cowboys.",
  twitterTitle: "Ranked: The World's Most Valuable Sports Teams (2026)",
  twitterDescription:
    "1. Dallas Cowboys $17B. =2. Warriors and Rams $13.5B. 4. Knicks $12.6B. 5. Lakers $12.5B. No soccer club makes the top 10. Forbes estimates.",

  eyebrow: "Money",
  title: "The 10 Most Valuable Sports Teams in the World in 2026",
  dek: "Seven of the 10 teams in Forbes' top 10 play in the NFL, and the other three in the NBA. No soccer club, baseball team or Formula 1 team makes it.",
  publishedDate: "December 20, 2026",
  lastUpdated: "December 20, 2026",
  dataPeriod: "Forbes valuations published December 18, 2026 (estimated enterprise values, US dollars)",
  heroImage: {
    src: "/heroes/most-valuable-sports-teams-2026-full.webp",
    ogSrc: "/heroes/most-valuable-sports-teams-2026-og.png",
    alt: "Ten columns on a football field, one per team, as tall as each team's estimated value: Dallas Cowboys $17B, Golden State Warriors and Los Angeles Rams $13.5B each, New York Knicks $12.6B, Los Angeles Lakers $12.5B, New York Giants $12B, New England Patriots $10.6B, San Francisco 49ers $10.5B, Miami Dolphins $10.4B, New York Jets $10.35B. NFL teams in green, NBA teams in orange.",
  },

  quickAnswer:
    "The Dallas Cowboys are the most valuable sports team in the world in 2026, worth an estimated $17 billion according to Forbes, up 31% in a year. The Golden State Warriors (NBA) and Los Angeles Rams (NFL) are tied for second at $13.5 billion each, followed by the New York Knicks ($12.6 billion) and Los Angeles Lakers ($12.5 billion). Seven of the top 10 are NFL teams and three are NBA teams.",
  introParagraph:
    "Forbes values sports teams every year and combines its latest Formula 1, MLB, NBA, NFL and soccer valuations into one global ranking of the 50 most valuable teams. The figures are Forbes' estimates of each team's enterprise value (equity plus net debt), not sale prices. Together, the top 50 are worth $458 billion, up 30% from $353 billion in 2025, and every team on the list is worth at least $6.4 billion. All 32 NFL teams make the top 50. Besides the Cowboys, a dozen other teams are now valued at $10 billion or more.",
  calloutBox: {
    label: "Where's soccer?",
    body: "No soccer club makes the top 10. The most valuable, Real Madrid, is tied for 18th at $9.5 billion. Only three soccer clubs make the top 50: Real Madrid, Barcelona and Manchester United. In 2013 and 2014, the world's three most valuable teams were all European soccer clubs.",
  },
  extraCallouts: [
    {
      label: "The Yankees slip",
      body: "The New York Yankees are tied for 27th at $8.5 billion, their first time outside the top 10 since Forbes began ranking teams across sports in 2009.",
    },
    {
      label: "Canadian teams",
      body: "No Canadian team makes Forbes' top 50 in 2026. The Toronto Raptors, the only Canadian team on last year's list, dropped out.",
    },
  ],

  chartTitle: "Estimated value, US$ billions (Forbes, December 2026)",
  chartSource: SRC,
  chartTapNote: "Forbes estimates of enterprise value (equity plus net debt), not sale prices. Tap any team for details.",
  entryValueLabel: "Estimated value:",
  chartItems: [
    { rank: 1, name: "Dallas Cowboys", value: "$17B", raw: 17 },
    { rank: 2, rankLabel: "=2", name: "Golden State Warriors", value: "$13.5B", raw: 13.5 },
    { rank: 2, rankLabel: "=2", name: "Los Angeles Rams", value: "$13.5B", raw: 13.5 },
    { rank: 4, name: "New York Knicks", value: "$12.6B", raw: 12.6 },
    { rank: 5, name: "Los Angeles Lakers", value: "$12.5B", raw: 12.5 },
    { rank: 6, name: "New York Giants", value: "$12B", raw: 12 },
    { rank: 7, name: "New England Patriots", value: "$10.6B", raw: 10.6 },
    { rank: 8, name: "San Francisco 49ers", value: "$10.5B", raw: 10.5 },
    { rank: 9, name: "Miami Dolphins", value: "$10.4B", raw: 10.4 },
    { rank: 10, name: "New York Jets", value: "$10.35B", raw: 10.35 },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "New York Jets",
      earnings: "$10.35 billion",
      category: "NFL",
      origin: "Owner: Johnson family",
      blurb: "The Jets are worth an estimated $10.35 billion, up 28% in a year, just enough to edge into the top 10.",
      standoutFact: "The Jets share MetLife Stadium with the New York Giants, who rank sixth.",
      sourceTag: SRC,
    },
    {
      rank: 9,
      name: "Miami Dolphins",
      earnings: "$10.4 billion",
      category: "NFL",
      origin: "Owner: Stephen Ross",
      blurb: "The Dolphins are worth an estimated $10.4 billion. Their 39% rise in a year is the biggest of any team in the top 10.",
      standoutFact: "Just behind the top 10 come three more NFL teams worth more than $10 billion: the Las Vegas Raiders ($10.3 billion), Philadelphia Eagles ($10.25 billion) and Atlanta Falcons ($10.1 billion).",
      sourceTag: SRC,
    },
    {
      rank: 8,
      name: "San Francisco 49ers",
      earnings: "$10.5 billion",
      category: "NFL",
      origin: "Owner: York family",
      blurb: "The 49ers are worth an estimated $10.5 billion, up 22% in a year.",
      standoutFact: "The 49ers are one of two Bay Area teams in the top 10, with the NBA's Golden State Warriors.",
      sourceTag: SRC,
    },
    {
      rank: 7,
      name: "New England Patriots",
      earnings: "$10.6 billion",
      category: "NFL",
      origin: "Owner: Robert Kraft",
      blurb: "The Patriots are worth an estimated $10.6 billion, up 18% in a year, the smallest rise in the top 10.",
      standoutFact: "The Patriots are one of seven NFL teams in the top 10; the other three teams are from the NBA.",
      sourceTag: SRC,
    },
    {
      rank: 6,
      name: "New York Giants",
      earnings: "$12 billion",
      category: "NFL",
      origin: "Owners: John Mara, Steven Tisch",
      blurb: "The Giants are worth an estimated $12 billion, up 19% in a year, but slip from fourth in 2025 to sixth as the Knicks and Lakers move ahead.",
      standoutFact: "New York has three teams in the top 10: the Knicks, Giants and Jets.",
      sourceTag: SRC,
    },
    {
      rank: 5,
      name: "Los Angeles Lakers",
      earnings: "$12.5 billion",
      category: "NBA",
      origin: "Owners: Mark Walter, Todd Boehly, Jerry Buss Family Trusts",
      blurb: "The Lakers are worth an estimated $12.5 billion, up 25% in a year, and stay fifth.",
      standoutFact: "Forbes reports the Lakers' pending sale at roughly $13 billion, above its own $12.5 billion estimate of the team's value.",
      sourceTag: SRC,
    },
    {
      rank: 4,
      name: "New York Knicks",
      earnings: "$12.6 billion",
      category: "NBA",
      origin: "Owner: MSG Knickerbockers Corp.",
      blurb: "The Knicks are worth an estimated $12.6 billion, up 29% in a year, and climb from sixth in 2025 to fourth, the highest of any New York team.",
      standoutFact: "The Knicks are the second-most valuable NBA team, behind only the Golden State Warriors.",
      sourceTag: SRC,
    },
    {
      rank: 2,
      rankLabel: "=2",
      name: "Los Angeles Rams",
      earnings: "$13.5 billion",
      category: "NFL",
      origin: "Owner: E. Stanley Kroenke",
      blurb: "The Rams are worth an estimated $13.5 billion, up 29% in a year, and move up from third to share second place with the Warriors.",
      standoutFact: "The Rams are the second-most valuable NFL team, behind the Cowboys.",
      sourceTag: SRC,
    },
    {
      rank: 2,
      rankLabel: "=2",
      name: "Golden State Warriors",
      earnings: "$13.5 billion",
      category: "NBA",
      origin: "Owners: Joe Lacob, Peter Guber",
      blurb: "The Warriors are the most valuable NBA team, worth an estimated $13.5 billion, up 23% in a year. They share second place with the Los Angeles Rams.",
      standoutFact: "The Warriors are the highest-ranked team outside the NFL.",
      sourceTag: SRC,
    },
    {
      rank: 1,
      name: "Dallas Cowboys",
      earnings: "$17 billion",
      category: "NFL",
      origin: "Owner: Jerry Jones",
      blurb: "The Cowboys are the world's most valuable sports team, worth an estimated $17 billion, up 31% from $13 billion in 2025. They are worth $3.5 billion more than the teams tied for second.",
      standoutFact: "Forbes estimates the Cowboys took in nearly $1.28 billion in revenue last season, the largest total it has ever measured for a sports team, and $677 million in operating income.",
      sourceTag: SRC,
    },
  ],

  keyTakeaway: {
    stat: "$17B",
    label: "The Dallas Cowboys' estimated value, the highest of any sports team",
    comparisonStat: "$458B",
    comparisonLabel: "Combined value of Forbes' 50 most valuable teams, up 30% in a year",
    note: "Seven of the top 10 are NFL teams and three are NBA teams. All values are Forbes estimates of enterprise value, not sale prices.",
  },

  sourceNote: {
    dataPeriod: "Forbes, The World's 50 Most Valuable Sports Teams 2026, published December 18, 2026",
    lastUpdated: "December 20, 2026",
    sources:
      "Forbes, \"The World's 50 Most Valuable Sports Teams 2026\" by Brett Knight and Justin Teitelbaum (December 18, 2026), read via the Forbes Australia edition; Forbes, \"The NFL's Most Valuable Teams 2026\" (September 2026) for the Cowboys' revenue and operating income.",
    methodology:
      "Forbes builds the ranking from its latest Formula 1, MLB, NBA, NFL and soccer franchise valuations. Values are enterprise values (equity plus net debt) in US dollars. They include the economics of each team's stadium but not the value of the stadium real estate itself, and exclude equity stakes in other sports-related assets and mixed-use real estate projects. Forbes compiles them from recent transactions, industry insiders, public documents and industry studies. Other valuers, such as Sportico, use different methods and reach different figures, so they are not mixed in here. One-year changes are Forbes' own.",
    sourceLinks: [
      { label: "Forbes: The World's 50 Most Valuable Sports Teams 2026", href: FORBES_URL },
    ],
  },

  faqItems: [
    {
      question: "What is the most valuable sports team in the world in 2026?",
      answer:
        "The Dallas Cowboys, at an estimated $17 billion, according to Forbes' 2026 ranking. The Golden State Warriors and Los Angeles Rams are tied for second at $13.5 billion.",
    },
    {
      question: "How much are the Dallas Cowboys worth?",
      answer:
        "Forbes estimates $17 billion, up 31% from $13 billion a year earlier. That is an estimate of enterprise value (equity plus net debt), not a sale price.",
    },
    {
      question: "What is the most valuable soccer team in the world?",
      answer:
        "Real Madrid, tied for 18th overall at an estimated $9.5 billion. No soccer club makes the top 10.",
    },
    {
      question: "What is the most valuable NBA team?",
      answer:
        "The Golden State Warriors, at an estimated $13.5 billion, tied for second overall with the NFL's Los Angeles Rams.",
    },
    {
      question: "Are these values what the teams would sell for?",
      answer:
        "Not exactly. They are Forbes' estimates of enterprise value: equity plus net debt, including stadium economics but not stadium real estate. Actual sale prices can be higher or lower.",
    },
    {
      question: "Where do the New York Yankees rank?",
      answer:
        "Tied for 27th at an estimated $8.5 billion, their first time outside the top 10 since Forbes began its global ranking in 2009.",
    },
    {
      question: "Is any Canadian team in the top 50?",
      answer:
        "No. The Toronto Raptors, the only Canadian team on the 2025 list, dropped out of Forbes' top 50 in 2026.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Highest-Paid Athletes in 2026", href: "/rankings/highest-paid-athletes-2026" },
    { title: "The 10 Richest People in the World in 2026", href: "/rankings/richest-people-2026" },
    { title: "The 10 Most Valuable Banks in the World (2026)", href: "/rankings/most-valuable-banks-2026" },
    { title: "The 10 Most Expensive Homes Ever Sold", href: "/rankings/most-expensive-homes-2026" },
  ],
};
