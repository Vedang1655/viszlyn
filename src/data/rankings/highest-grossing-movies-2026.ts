import { RankingArticle } from "./types";

// The 10 highest-grossing movies released in 2026, by worldwide gross, as of December 30, 2026.
// Source: Box Office Mojo only (2026 worldwide yearly list + each film's own pages), pulled Dec 30, 2026, 9:58 a.m. ET.
// Box Office Mojo collects studio-reported figures. "Domestic" = United States + Canada combined.
// All totals come from the yearly list, in one pull. Avengers: Doomsday and The Hunger Games are still in cinemas.
// Chart labels are rounded to US$0.01 billion; exact figures are in each entry.

const BOM = "Box Office Mojo, 2026 worldwide box office (studio-reported), as of December 30, 2026";

export const highestGrossingMovies2026: RankingArticle = {
  slug: "highest-grossing-movies-2026",

  metaTitle: "The 10 Highest-Grossing Movies of 2026 (So Far) | Viszlyn",
  metaDescription:
    "Spider-Man: Brand New Day leads 2026 with US$2.54 billion worldwide, ahead of The Odyssey (US$1.81 billion) and Avengers: Doomsday (US$1.59 billion). The top 10 movies of 2026, from Box Office Mojo.",
  ogTitle: "The 10 Highest-Grossing Movies of 2026",
  ogDescription:
    "Spider-Man: Brand New Day has made US$2.54 billion worldwide. Avengers: Doomsday is already No. 3. Six films have passed US$1 billion. See the full top 10.",
  twitterTitle: "The 10 Highest-Grossing Movies of 2026",
  twitterDescription:
    "Spider-Man: Brand New Day, The Odyssey and Avengers: Doomsday lead 2026's worldwide box office. See all 10, from Box Office Mojo.",

  eyebrow: "Business",
  title: "The 10 Highest-Grossing Movies of 2026 (So Far)",
  dek: "Six films released in 2026 have passed US$1 billion worldwide, led by Spider-Man: Brand New Day. Avengers: Doomsday is already No. 3 and still in cinemas.",
  publishedDate: "December 12, 2026",
  lastUpdated: "December 30, 2026",
  dataPeriod: "Films released in 2026; worldwide gross as reported by Box Office Mojo, as of December 30, 2026",
  heroImage: {
    src: "/heroes/highest-grossing-movies-2026-full.webp",
    ogSrc: "/heroes/highest-grossing-movies-2026-og.png",
    alt: "Film-frame tiles sized by worldwide gross of 2026 movies: Spider-Man: Brand New Day $2.54 billion, The Odyssey $1.81 billion, Avengers: Doomsday $1.59 billion, Toy Story 5 $1.15 billion, Michael $1.03 billion, The Super Mario Galaxy Movie $1.01 billion, The Devil Wears Prada 2 $0.69 billion, Project Hail Mary $0.69 billion, Pegasus 3 $0.66 billion and The Hunger Games: Sunrise on the Reaping $0.60 billion.",
  },

  quickAnswer:
    "Spider-Man: Brand New Day is the highest-grossing movie of 2026, with US$2.54 billion worldwide as of December 30, 2026. The Odyssey is No. 2 with US$1.81 billion, and Avengers: Doomsday is No. 3 with US$1.59 billion.",
  keyNote:
    "Avengers: Doomsday opened in mid-December and is still in cinemas, so its total will keep rising.",
  introParagraph:
    "Six films released in 2026 have passed US$1 billion at the worldwide box office. Together, the top 10 have grossed US$11,774,487,314 (a Viszlyn calculation). The list includes two animated films and one Mandarin-language film that made almost all of its money in China. Films are ranked by the worldwide gross Box Office Mojo shows for each 2026 release. These are studio-reported figures, and films still in cinemas will keep adding to their totals.",
  calloutBox: {
    label: "Where does Canada fit in?",
    body: "Box office trackers count Canada together with the United States as the \"domestic\" market, so every domestic figure in this ranking includes Canadian ticket sales. Box Office Mojo does not publish a separate Canada-only total for these films. The Hunger Games: Sunrise on the Reaping earned the largest share at home: 52.6% of its worldwide gross came from the US and Canada.",
  },

  chartTitle: "Worldwide gross of 2026 releases (US$ billions), as of December 30, 2026",
  chartSource: "Box Office Mojo (studio-reported). Chart labels are rounded to US$0.01 billion; exact figures are in each entry",
  chartTapNote: "Tap any film to jump to its details below.",
  entryValueLabel: "Worldwide gross:",
  chartItems: [
    { rank: 1, name: "Spider-Man: Brand New Day", value: "$2.54B", raw: 2.540481468 },
    { rank: 2, name: "The Odyssey", value: "$1.81B", raw: 1.812772097 },
    { rank: 3, name: "Avengers: Doomsday", value: "$1.59B", raw: 1.591808266 },
    { rank: 4, name: "Toy Story 5", value: "$1.15B", raw: 1.149382073 },
    { rank: 5, name: "Michael", value: "$1.03B", raw: 1.028703388 },
    { rank: 6, name: "The Super Mario Galaxy Movie", value: "$1.01B", raw: 1.012633975 },
    { rank: 7, name: "The Devil Wears Prada 2", value: "$0.69B", raw: 0.693492689 },
    { rank: 8, name: "Project Hail Mary", value: "$0.69B", raw: 0.685581051 },
    { rank: 9, name: "Pegasus 3", value: "$0.66B", raw: 0.662279307 },
    { rank: 10, name: "The Hunger Games: Sunrise on the Reaping", value: "$0.60B", raw: 0.597353000 },
  ],

  detailedEntries: [
    {
      rank: 10, name: "The Hunger Games: Sunrise on the Reaping", earnings: "US$597,353,000", category: "Action / Adventure / Fantasy · domestic release November 20, 2026",
      origin: "Domestic (US + Canada) US$314,053,000 (52.6%) · International US$283,300,000 (47.4%) · Lionsgate",
      blurb: "New to the top 10 since our December 11 update. It made more than half of its gross in the US and Canada, the highest domestic share on this list.",
      standoutFact: "Its total includes estimated numbers and may be revised. It is US$66,020,427 ahead of No. 11, Minions & Monsters (US$531,332,573).",
      sourceTag: BOM,
    },
    {
      rank: 9, name: "Pegasus 3", earnings: "US$662,279,307", category: "Comedy / Sport / Mandarin-language · released February 17, 2026 (China)",
      origin: "Domestic (US + Canada) US$1,374,946 (0.2%) · International US$660,904,361 (99.8%) · CMC Pictures",
      blurb: "The highest-ranked non-English-language film of 2026. Almost all of its gross came from China: US$659,700,000, according to Box Office Mojo.",
      standoutFact: "It is the only film in the top 10 that made less than 1% of its gross in the US and Canada.",
      sourceTag: BOM,
    },
    {
      rank: 8, name: "Project Hail Mary", earnings: "US$685,581,051", category: "Adventure / Comedy / Sci-Fi · domestic release March 20, 2026",
      origin: "Domestic (US + Canada) US$344,050,007 (50.2%) · International US$341,531,044 (49.8%) · Amazon MGM Studios",
      blurb: "One of two films in the top 10 that made more in the US and Canada than in the rest of the world.",
      standoutFact: "It trails No. 7, The Devil Wears Prada 2, by just US$7,911,638.",
      sourceTag: BOM,
    },
    {
      rank: 7, name: "The Devil Wears Prada 2", earnings: "US$693,492,689", category: "Comedy / Drama · domestic release May 1, 2026",
      origin: "Domestic (US + Canada) US$220,556,651 (31.8%) · International US$472,936,038 (68.2%) · Walt Disney Studios Motion Pictures",
      blurb: "More than two-thirds of its gross came from outside the US and Canada: the highest international share in the top 10 after Pegasus 3.",
      standoutFact: "Its domestic run lasted from May 1 to July 24, 2026.",
      sourceTag: BOM,
    },
    {
      rank: 6, name: "The Super Mario Galaxy Movie", earnings: "US$1,012,633,975", category: "Animation / Adventure / Comedy · released April 1, 2026",
      origin: "Domestic (US + Canada) US$429,814,610 (42.4%) · International US$582,819,365 (57.6%) · Universal Pictures",
      blurb: "The sixth and last film in the top 10 above US$1 billion, and the second-highest-grossing animated film of 2026.",
      standoutFact: "It opened in the US and Canada on April 1, 2026, the same day as its earliest release anywhere, and its last domestic daily figure is from July 2, 2026.",
      sourceTag: BOM,
    },
    {
      rank: 5, name: "Michael", earnings: "US$1,028,703,388", category: "Biography / Drama / Music · domestic release April 24, 2026",
      origin: "Domestic (US + Canada) US$372,303,388 (36.2%) · International US$656,400,000 (63.8%) · Lionsgate",
      blurb: "Michael passed US$1 billion worldwide, with almost two-thirds of its gross coming from outside the US and Canada.",
      standoutFact: "Its earliest release was in Ireland on April 21, 2026, three days before it opened in the US and Canada.",
      sourceTag: BOM,
    },
    {
      rank: 4, name: "Toy Story 5", earnings: "US$1,149,382,073", category: "Animation / Adventure / Comedy · domestic release June 19, 2026",
      origin: "Domestic (US + Canada) US$480,294,461 (41.8%) · International US$669,087,612 (58.2%) · Walt Disney Studios Motion Pictures",
      blurb: "The highest-grossing animated film of 2026.",
      standoutFact: "It is one of six 2026 releases to pass US$1 billion worldwide.",
      sourceTag: BOM,
    },
    {
      rank: 3, name: "Avengers: Doomsday", earnings: "US$1,591,808,266", category: "Action / Adventure / Sci-Fi · domestic release December 18, 2026",
      origin: "Domestic (US + Canada) US$658,408,266 (41.4%) · International US$933,400,000 (58.6%) · Walt Disney Studios Motion Pictures",
      blurb: "New to the list. It passed US$1.5 billion in its first two weeks and was still No. 1 in the US and Canada on the December 25-27 weekend, with US$117,622,359.",
      standoutFact: "It is US$220,963,831 behind No. 2, The Odyssey (a Viszlyn calculation), and it is still in cinemas. It opened in China and some other markets on December 16, two days before the US and Canada.",
      sourceTag: BOM,
    },
    {
      rank: 2, name: "The Odyssey", earnings: "US$1,812,772,097", category: "Adventure / Fantasy / Action Epic · domestic release July 17, 2026",
      origin: "Domestic (US + Canada) US$629,758,310 (34.7%) · International US$1,183,013,787 (65.3%) · Universal Pictures",
      blurb: "The Odyssey has grossed more than US$1.8 billion worldwide, including US$1.18 billion from outside the US and Canada.",
      standoutFact: "About two-thirds of its gross came from outside the US and Canada.",
      sourceTag: BOM,
    },
    {
      rank: 1, name: "Spider-Man: Brand New Day", earnings: "US$2,540,481,468", category: "Superhero / Coming-of-Age · domestic release July 31, 2026",
      origin: "Domestic (US + Canada) US$968,026,969 (38.1%) · International US$1,572,454,499 (61.9%) · Sony Pictures Releasing",
      blurb: "The biggest film of 2026 by a wide margin: US$727,709,371 ahead of No. 2, The Odyssey (a Viszlyn calculation). Box Office Mojo shows no daily figure for the US and Canada after December 24, 2026.",
      standoutFact: "Its international gross alone (US$1,572,454,499) is larger than the worldwide gross of every other 2026 film except The Odyssey and Avengers: Doomsday (a Viszlyn comparison).",
      sourceTag: BOM,
    },
  ],

  keyTakeaway: {
    stat: "$2.54B",
    label: "Worldwide gross of Spider-Man: Brand New Day, the biggest film of 2026",
    comparisonStat: "6",
    comparisonLabel: "films released in 2026 have passed US$1 billion worldwide",
    note: "Figures are studio-reported, as shown by Box Office Mojo on December 30, 2026. The combined top-10 total is a Viszlyn calculation.",
  },

  sourceNote: {
    dataPeriod: "Films released in calendar year 2026; figures as of December 30, 2026",
    lastUpdated: "December 30, 2026",
    sources: "Box Office Mojo: 2026 worldwide box office list and each film's Box Office Mojo pages",
    methodology:
      "Films are ranked by the worldwide gross Box Office Mojo shows for each 2026 release on its 2026 worldwide box office list, as of December 30, 2026. All ten totals were taken at the same time. Box Office Mojo collects figures reported by studios, and some international figures are rounded by the studios. \"Domestic\" means the United States and Canada combined. Release dates are the domestic (US and Canada) release dates, except where a film opened first in another market, as shown. For Spider-Man: Brand New Day, the ranking uses the figure on the 2026 list (US$2,540,481,468); its release page shows a slightly higher all-releases total of US$2,541,122,580. The Hunger Games: Sunrise on the Reaping was marked as estimated on Box Office Mojo's December 25-27 weekend chart, so its total includes estimated numbers. Box Office Mojo does not record a country of origin; \"non-English-language\" and \"animated\" are based on the language and genre information on its film pages. Genre labels on each film are taken from Box Office Mojo's genre field or genre tags (up to three shown). The combined top-10 total and the stated differences between films are Viszlyn calculations.",
    sourceLinks: [
      { label: "Box Office Mojo: 2026 Worldwide Box Office", href: "https://www.boxofficemojo.com/year/world/2026/" },
      { label: "Box Office Mojo: Spider-Man: Brand New Day", href: "https://www.boxofficemojo.com/releasegroup/gr3277935365/" },
      { label: "Box Office Mojo: The Odyssey", href: "https://www.boxofficemojo.com/releasegroup/gr359027461/" },
      { label: "Box Office Mojo: Avengers: Doomsday", href: "https://www.boxofficemojo.com/title/tt21357150/" },
      { label: "Box Office Mojo: Toy Story 5", href: "https://www.boxofficemojo.com/releasegroup/gr594236165/" },
      { label: "Box Office Mojo: Michael", href: "https://www.boxofficemojo.com/releasegroup/gr3549843973/" },
      { label: "Box Office Mojo: The Super Mario Galaxy Movie", href: "https://www.boxofficemojo.com/releasegroup/gr513036805/" },
      { label: "Box Office Mojo: The Devil Wears Prada 2", href: "https://www.boxofficemojo.com/releasegroup/gr3934212869/" },
      { label: "Box Office Mojo: Project Hail Mary", href: "https://www.boxofficemojo.com/releasegroup/gr2625458949/" },
      { label: "Box Office Mojo: Pegasus 3", href: "https://www.boxofficemojo.com/releasegroup/gr3427357445/" },
      { label: "Box Office Mojo: The Hunger Games: Sunrise on the Reaping", href: "https://www.boxofficemojo.com/release/rl2490269697/" },
      { label: "Box Office Mojo: US and Canada weekend, December 25-27, 2026", href: "https://www.boxofficemojo.com/weekend/2026W52/" },
    ],
  },

  faqItems: [
    {
      question: "What is the highest-grossing movie of 2026?",
      answer: "Spider-Man: Brand New Day, with US$2,540,481,468 worldwide as of December 30, 2026, according to Box Office Mojo.",
    },
    {
      question: "How much has Avengers: Doomsday made?",
      answer: "US$1,591,808,266 worldwide as of December 30, 2026: US$658,408,266 in the US and Canada and US$933,400,000 in the rest of the world. It is the No. 3 film of 2026 and still in cinemas, so the total will keep rising.",
    },
    {
      question: "How many 2026 movies have made US$1 billion?",
      answer: "Six, as of December 30, 2026: Spider-Man: Brand New Day, The Odyssey, Avengers: Doomsday, Toy Story 5, Michael and The Super Mario Galaxy Movie.",
    },
    {
      question: "What is the highest-grossing Indian movie of 2026?",
      answer: "Ramayana, a Hindi-language film, with US$210,422,100 worldwide, according to Box Office Mojo in late December 2026. Box Office Mojo has no country-of-origin field, so \"Indian\" here is based on the film's language.",
    },
    {
      question: "What is the highest-grossing animated movie of 2026?",
      answer: "Toy Story 5, with US$1,149,382,073 worldwide. The Super Mario Galaxy Movie (US$1,012,633,975) is the other animated film in the top 10. Minions & Monsters (US$531,332,573) is now No. 11.",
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
