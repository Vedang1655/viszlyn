import { RankingArticle } from "./types";

// The 10 highest-grossing movies released in 2026, by worldwide gross, as of December 11, 2026.
// Source: Box Office Mojo only (2026 worldwide yearly list + each film's own pages), pulled Dec 11, 2026.
// Box Office Mojo collects studio-reported figures. "Domestic" = United States + Canada combined.
// Figures are the yearly-list (original release) figures; Spider-Man: Brand New Day is still in release.
// Chart labels are rounded to US$0.01 billion; exact figures are in each entry.

const BOM = "Box Office Mojo, 2026 worldwide box office (studio-reported), as of December 11, 2026";

export const highestGrossingMovies2026: RankingArticle = {
  slug: "highest-grossing-movies-2026",

  metaTitle: "The 10 Highest-Grossing Movies of 2026 (So Far) | Viszlyn",
  metaDescription:
    "Spider-Man: Brand New Day leads 2026 with US$2.53 billion worldwide, ahead of The Odyssey (US$1.81 billion) and Toy Story 5 (US$1.15 billion). The top 10 movies of 2026 by box office, from Box Office Mojo.",
  ogTitle: "The 10 Highest-Grossing Movies of 2026",
  ogDescription:
    "Spider-Man: Brand New Day has made US$2.53 billion worldwide, the most of any 2026 release. Five films have passed US$1 billion. See the full top 10.",
  twitterTitle: "The 10 Highest-Grossing Movies of 2026",
  twitterDescription:
    "Spider-Man: Brand New Day, The Odyssey and Toy Story 5 lead 2026's worldwide box office. See all 10, from Box Office Mojo.",

  eyebrow: "Business",
  title: "The 10 Highest-Grossing Movies of 2026 (So Far)",
  dek: "Five films released in 2026 have passed US$1 billion worldwide, led by Spider-Man: Brand New Day, which is still in cinemas. Here are the top 10 by worldwide box office.",
  publishedDate: "December 12, 2026",
  lastUpdated: "December 12, 2026",
  dataPeriod: "Films released in 2026; worldwide gross as reported by Box Office Mojo, as of December 11, 2026",
  heroImage: {
    src: "/heroes/highest-grossing-movies-2026-full.webp",
    ogSrc: "/heroes/highest-grossing-movies-2026-og.png",
    alt: "Film-frame tiles sized by worldwide gross of 2026 movies: Spider-Man: Brand New Day $2.53 billion, The Odyssey $1.81 billion, Toy Story 5 $1.15 billion, Michael $1.03 billion, The Super Mario Galaxy Movie $1.01 billion, The Devil Wears Prada 2 $0.69 billion, Project Hail Mary $0.69 billion, Pegasus 3 $0.66 billion, Minions & Monsters $0.53 billion and Obsession $0.52 billion.",
  },

  quickAnswer:
    "The highest-grossing movie of 2026 is Spider-Man: Brand New Day, with US$2,534,726,208 worldwide as of December 11, 2026, according to Box Office Mojo, and it is still in cinemas. The Odyssey is No. 2 with US$1,806,999,435, followed by Toy Story 5 (US$1,149,341,937), Michael (US$1,028,703,388) and The Super Mario Galaxy Movie (US$1,012,633,975).",
  introParagraph:
    "With three weeks of the year left, five films released in 2026 have passed US$1 billion at the worldwide box office. Together, the top 10 have grossed US$10,629,267,823 (a Viszlyn calculation). The list includes three animated films and one Mandarin-language film that made almost all of its money in China. Rankings use the worldwide gross that Box Office Mojo shows for each 2026 release. These are studio-reported figures, and films still showing in cinemas will keep adding to their totals.",
  calloutBox: {
    label: "Where does Canada fit in?",
    body: "Box office trackers count Canada together with the United States as the \"domestic\" market, so every domestic figure in this ranking includes Canadian ticket sales. Box Office Mojo does not publish a separate Canada-only total for these films. Project Hail Mary and Obsession earned the largest share at home: 50.2% of each film's worldwide gross came from the US and Canada.",
  },

  chartTitle: "Worldwide gross of 2026 releases (US$ billions), as of December 11, 2026",
  chartSource: "Box Office Mojo (studio-reported). Chart labels are rounded to US$0.01 billion; exact figures are in each entry",
  chartTapNote: "Tap any film to jump to its details below.",
  entryValueLabel: "Worldwide gross:",
  chartItems: [
    { rank: 1, name: "Spider-Man: Brand New Day", value: "$2.53B", raw: 2.534726208 },
    { rank: 2, name: "The Odyssey", value: "$1.81B", raw: 1.806999435 },
    { rank: 3, name: "Toy Story 5", value: "$1.15B", raw: 1.149341937 },
    { rank: 4, name: "Michael", value: "$1.03B", raw: 1.028703388 },
    { rank: 5, name: "The Super Mario Galaxy Movie", value: "$1.01B", raw: 1.012633975 },
    { rank: 6, name: "The Devil Wears Prada 2", value: "$0.69B", raw: 0.693492689 },
    { rank: 7, name: "Project Hail Mary", value: "$0.69B", raw: 0.685257354 },
    { rank: 8, name: "Pegasus 3", value: "$0.66B", raw: 0.662279307 },
    { rank: 9, name: "Minions & Monsters", value: "$0.53B", raw: 0.531203491 },
    { rank: 10, name: "Obsession", value: "$0.52B", raw: 0.524630039 },
  ],

  detailedEntries: [
    {
      rank: 10, name: "Obsession", earnings: "US$524,630,039", category: "Film · domestic release May 15, 2026",
      origin: "Domestic (US + Canada) US$263,451,715 (50.2%) · International US$261,178,324 (49.8%) · Focus Features",
      blurb: "Obsession made just over half of its worldwide gross in the US and Canada, the joint-highest domestic share in the top 10.",
      standoutFact: "It finished its domestic run on August 14, 2026, and stays just ahead of No. 11, The Hunger Games: Sunrise on the Reaping (US$514,769,274).",
      sourceTag: BOM,
    },
    {
      rank: 9, name: "Minions & Monsters", earnings: "US$531,203,491", category: "Animation · domestic release July 1, 2026",
      origin: "Domestic (US + Canada) US$183,171,260 (34.5%) · International US$348,032,231 (65.5%) · Universal Pictures",
      blurb: "One of three animated films in the top 10. About two-thirds of its gross came from outside the US and Canada.",
      standoutFact: "Its domestic run lasted from July 1 to September 11, 2026.",
      sourceTag: BOM,
    },
    {
      rank: 8, name: "Pegasus 3", earnings: "US$662,279,307", category: "Comedy / Sport / Mandarin-language · released February 17, 2026 (China)",
      origin: "Domestic (US + Canada) US$1,374,946 (0.2%) · International US$660,904,361 (99.8%) · CMC Pictures",
      blurb: "The highest-ranked non-English-language film of 2026. Almost all of its gross came from China: US$659,700,000, according to Box Office Mojo.",
      standoutFact: "It is the only film in the top 10 that made less than 1% of its gross in the US and Canada.",
      sourceTag: BOM,
    },
    {
      rank: 7, name: "Project Hail Mary", earnings: "US$685,257,354", category: "Adventure / Comedy / Sci-Fi · domestic release March 20, 2026",
      origin: "Domestic (US + Canada) US$344,050,007 (50.2%) · International US$341,207,347 (49.8%) · Amazon MGM Studios",
      blurb: "One of two films in the top 10 that made more in the US and Canada than in the rest of the world.",
      standoutFact: "It trails No. 6 by just US$8,235,335.",
      sourceTag: BOM,
    },
    {
      rank: 6, name: "The Devil Wears Prada 2", earnings: "US$693,492,689", category: "Comedy / Drama · domestic release May 1, 2026",
      origin: "Domestic (US + Canada) US$220,556,651 (31.8%) · International US$472,936,038 (68.2%) · Walt Disney Studios Motion Pictures",
      blurb: "More than two-thirds of its gross came from outside the US and Canada: the highest international share in the top 10 after Pegasus 3.",
      standoutFact: "Its domestic run lasted from May 1 to July 24, 2026.",
      sourceTag: BOM,
    },
    {
      rank: 5, name: "The Super Mario Galaxy Movie", earnings: "US$1,012,633,975", category: "Animation / Adventure / Comedy · released April 1, 2026",
      origin: "Domestic (US + Canada) US$429,814,610 (42.4%) · International US$582,819,365 (57.6%) · Universal Pictures",
      blurb: "The fifth and last film in the top 10 to pass US$1 billion, and the second-highest-grossing animated film of 2026.",
      standoutFact: "It opened in the US and Canada on April 1, 2026, the same day as its earliest release anywhere, and its last domestic daily figure is from July 2, 2026.",
      sourceTag: BOM,
    },
    {
      rank: 4, name: "Michael", earnings: "US$1,028,703,388", category: "Biography / Drama / Music · domestic release April 24, 2026",
      origin: "Domestic (US + Canada) US$372,303,388 (36.2%) · International US$656,400,000 (63.8%) · Lionsgate",
      blurb: "Michael passed US$1 billion worldwide, with almost two-thirds of its gross coming from outside the US and Canada.",
      standoutFact: "Its earliest release was in Ireland on April 21, 2026, three days before it opened in the US and Canada.",
      sourceTag: BOM,
    },
    {
      rank: 3, name: "Toy Story 5", earnings: "US$1,149,341,937", category: "Animation / Adventure / Comedy · domestic release June 19, 2026",
      origin: "Domestic (US + Canada) US$480,294,461 (41.8%) · International US$669,047,476 (58.2%) · Walt Disney Studios Motion Pictures",
      blurb: "The highest-grossing animated film of 2026.",
      standoutFact: "It is one of five 2026 releases to pass US$1 billion worldwide.",
      sourceTag: BOM,
    },
    {
      rank: 2, name: "The Odyssey", earnings: "US$1,806,999,435", category: "Adventure / Fantasy / Action Epic · domestic release July 17, 2026",
      origin: "Domestic (US + Canada) US$625,595,435 (34.6%) · International US$1,181,404,000 (65.4%) · Universal Pictures",
      blurb: "The Odyssey grossed more than US$1.8 billion worldwide, with US$1.18 billion of it from outside the US and Canada.",
      standoutFact: "Its last domestic daily figure on Box Office Mojo is from October 29, 2026, so its total is close to final.",
      sourceTag: BOM,
    },
    {
      rank: 1, name: "Spider-Man: Brand New Day", earnings: "US$2,534,726,208", category: "Superhero / Coming-of-Age · domestic release July 31, 2026",
      origin: "Domestic (US + Canada) US$965,633,936 (38.1%) · International US$1,569,092,272 (61.9%) · Sony Pictures Releasing",
      blurb: "The biggest film of 2026 by a wide margin: US$727,726,773 ahead of No. 2, The Odyssey (a Viszlyn calculation). It is the only film in the top 10 still showing in cinemas, so its total will keep growing.",
      standoutFact: "Its international gross alone (US$1,569,092,272) is larger than the worldwide gross of every other 2026 film except The Odyssey (a Viszlyn comparison).",
      sourceTag: BOM,
    },
  ],

  keyTakeaway: {
    stat: "$2.53B",
    label: "Worldwide gross of Spider-Man: Brand New Day, the biggest film of 2026 (still in cinemas)",
    comparisonStat: "5",
    comparisonLabel: "films released in 2026 have passed US$1 billion worldwide",
    note: "Figures are studio-reported, as shown by Box Office Mojo on December 11, 2026. The combined top-10 total is a Viszlyn calculation.",
  },

  sourceNote: {
    dataPeriod: "Films released in calendar year 2026; figures as of December 11, 2026",
    lastUpdated: "December 12, 2026",
    sources: "Box Office Mojo: 2026 worldwide box office list and each film's Box Office Mojo pages",
    methodology:
      "Films are ranked by the worldwide gross Box Office Mojo shows for each 2026 release on its 2026 worldwide box office list, as of December 11, 2026. Box Office Mojo collects figures reported by studios, and some international figures are rounded by the studios. \"Domestic\" means the United States and Canada combined. Release dates are the domestic (US and Canada) release dates, except where a film opened first in another market, as shown. For Spider-Man: Brand New Day, the ranking uses the original-release figure (US$2,534,726,208); its Box Office Mojo title page also shows an all-releases total of US$2,535,307,073, which adds a small re-release in December 2026. Box Office Mojo labels Obsession as a 2025 title on its film page, but lists it among 2026 releases with a May 2026 release, so it is included. Box Office Mojo does not record a country of origin; \"non-English-language\" and \"animated\" are based on the language and genre information on its film pages. Genre labels on each film are taken from Box Office Mojo's genre field or genre tags (up to three shown); Box Office Mojo lists no genres for Obsession, and Minions & Monsters is labelled animated from its Box Office Mojo page information. The combined top-10 total and the stated differences between films are Viszlyn calculations.",
    sourceLinks: [
      { label: "Box Office Mojo: 2026 Worldwide Box Office", href: "https://www.boxofficemojo.com/year/world/2026/" },
      { label: "Box Office Mojo: Spider-Man: Brand New Day", href: "https://www.boxofficemojo.com/releasegroup/gr3277935365/" },
      { label: "Box Office Mojo: The Odyssey", href: "https://www.boxofficemojo.com/releasegroup/gr359027461/" },
      { label: "Box Office Mojo: Toy Story 5", href: "https://www.boxofficemojo.com/releasegroup/gr594236165/" },
      { label: "Box Office Mojo: Michael", href: "https://www.boxofficemojo.com/releasegroup/gr3549843973/" },
      { label: "Box Office Mojo: The Super Mario Galaxy Movie", href: "https://www.boxofficemojo.com/releasegroup/gr513036805/" },
      { label: "Box Office Mojo: The Devil Wears Prada 2", href: "https://www.boxofficemojo.com/releasegroup/gr3934212869/" },
      { label: "Box Office Mojo: Project Hail Mary", href: "https://www.boxofficemojo.com/releasegroup/gr2625458949/" },
      { label: "Box Office Mojo: Pegasus 3", href: "https://www.boxofficemojo.com/releasegroup/gr3427357445/" },
      { label: "Box Office Mojo: Minions & Monsters", href: "https://www.boxofficemojo.com/releasegroup/gr3362673413/" },
      { label: "Box Office Mojo: Obsession", href: "https://www.boxofficemojo.com/releasegroup/gr4050998021/" },
    ],
  },

  faqItems: [
    {
      question: "What is the highest-grossing movie of 2026?",
      answer: "Spider-Man: Brand New Day, with US$2,534,726,208 worldwide as of December 11, 2026, according to Box Office Mojo. It is still in cinemas, so the figure will keep rising.",
    },
    {
      question: "How many 2026 movies have made US$1 billion?",
      answer: "Five, as of December 11, 2026: Spider-Man: Brand New Day, The Odyssey, Toy Story 5, Michael and The Super Mario Galaxy Movie.",
    },
    {
      question: "What is the highest-grossing Indian movie of 2026?",
      answer: "Ramayana, a Hindi-language film, with US$205,742,413 worldwide; it ranks No. 26 on Box Office Mojo's 2026 worldwide list. Box Office Mojo has no country-of-origin field, so \"Indian\" here is based on the film's language on its Box Office Mojo page. Two more Indian-language films follow: Dhurandhar: The Revenge (Hindi, No. 34) and Jailer 2 (Tamil, No. 64).",
    },
    {
      question: "What is the highest-grossing animated movie of 2026?",
      answer: "Toy Story 5, with US$1,149,341,937 worldwide. The Super Mario Galaxy Movie (US$1,012,633,975) and Minions & Monsters (US$531,203,491) are the other animated films in the top 10.",
    },
    {
      question: "Does the domestic box office include Canada?",
      answer: "Yes. Box Office Mojo's \"domestic\" figures cover the United States and Canada together. It does not show a separate Canada-only total for these films.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Biggest Entertainment Launches Ever", href: "/rankings/biggest-entertainment-launches-2026" },
    { title: "The 10 Best-Selling Video Games of All Time", href: "/rankings/best-selling-video-games-2026" },
  ],
};
