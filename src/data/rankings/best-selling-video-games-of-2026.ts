import { RankingArticle } from "./types";

const SRC = "Circana, US year-to-date top 10 best-selling games, January 4 to October 31, 2026 (dollar sales)";
const DIR = "/rankings/best-selling-video-games-of-2026";

export const bestSellingVideoGamesOf2026: RankingArticle = {
  slug: "best-selling-video-games-of-2026",

  metaTitle: "Best-Selling Video Games in the US (2026 So Far): Top 10 | Viszlyn",
  metaDescription:
    "NBA 2K27 leads the US video game sales chart for 2026 so far, ahead of Resident Evil: Requiem and 007 First Light. See Circana's top 10 and publisher-reported sales and player milestones.",
  ogTitle: "The 10 Best-Selling Video Games in the US (2026 So Far)",
  ogDescription:
    "NBA 2K27 is No. 1, a 2012 Call of Duty is No. 6, and this year's new Call of Duty sits at No. 11. The US sales chart through October, before GTA VI.",
  twitterTitle: "Ranked: The Best-Selling Video Games of 2026 So Far",
  twitterDescription:
    "1. NBA 2K27. 2. Resident Evil: Requiem. 3. 007 First Light. The US top 10 for January to October 2026.",

  eyebrow: "Tech",
  title: "The 10 Best-Selling Video Games in the US (2026 So Far)",
  dek: "NBA 2K27 leads Circana's US video game sales chart for January to October 2026, ahead of Resident Evil: Requiem and 007 First Light. The ranking measures dollar sales, not copies, and ends before Grand Theft Auto VI launched in November.",
  publishedDate: "December 3, 2026",
  lastUpdated: "December 3, 2026",
  dataPeriod: "Circana US year-to-date chart, January 4 to October 31, 2026 (published November 19, 2026)",
  heroImage: {
    src: "/heroes/best-selling-video-games-of-2026.webp",
    ogSrc: "/heroes/best-selling-video-games-of-2026-og.png",
    alt: "A retro arcade high-score screen listing the best-selling video games of 2026 in the US so far: 1 NBA 2K27, 2 Resident Evil: Requiem, 3 007 First Light, 4 MLB The Show 26, 5 Crimson Desert, 6 Call of Duty: Black Ops II, 7 Forza Horizon 6, 8 Tomodachi Life, 9 Madden NFL 27, 10 LEGO Batman. A note says GTA VI launched after the chart closed.",
  },

  switcher: {
    text: "This is the 2026 list (US, so far). Looking for the best-selling games ever?",
    linkText: "See the all-time top 10",
    href: "/rankings/best-selling-video-games-2026",
  },
  quickAnswer:
    "NBA 2K27 is the best-selling video game of 2026 in the US so far, according to Circana's chart of dollar sales from January 4 to October 31, 2026. Resident Evil: Requiem is second and 007 First Light third. The chart does not include Grand Theft Auto VI, which came out on November 19, after the chart closed.",
  introParagraph:
    "This ranking follows Circana's year-to-date chart of the best-selling video games in the US. It measures dollar sales, not copies sold, combining physical game sales with full-game digital sales; mobile games and in-game purchases are excluded. Circana's chart also distinguishes between actual digital sales data and projected digital sales: some games include estimates where complete digital data is not available. Circana publishes the ranking order but not each game's sales total. Where publishers have announced worldwide sales or player milestones, we include them separately; those figures use different definitions and reporting periods, so they should not be compared with one another or with the US ranking.",
  calloutBox: {
    label: "What about Canada?",
    body: "There's no year-to-date chart for Canada, but Circana and the Entertainment Software Association of Canada publish a monthly Canadian top 10. Several of these games topped it: Resident Evil: Requiem was No. 1 in February and March, and Forza Horizon 6 was No. 1 in May and June. Canada's monthly charts are a useful comparison, but their coverage differs from the US rankings: digital sales are excluded for Nintendo games, and digital coverage can vary by publisher, so the Canadian and US charts aren't directly comparable.",
  },

  chartTitle: "Top 10 video games by US dollar sales, January 4 to October 31, 2026 (rank)",
  chartSource: "Circana, US year-to-date top 10, ranked by dollar sales",
  chartTapNote: "Tap any game to see its details and any publisher-reported sales or player milestones.",
  entryValueLabel: "US rank, 2026 so far:",
  chartItems: [
    { rank: 1, name: "NBA 2K27", value: "No. 1", raw: 10 },
    { rank: 2, name: "Resident Evil: Requiem", value: "No. 2", raw: 9 },
    { rank: 3, name: "007 First Light", value: "No. 3", raw: 8 },
    { rank: 4, name: "MLB: The Show 26", value: "No. 4", raw: 7 },
    { rank: 5, name: "Crimson Desert", value: "No. 5", raw: 6 },
    { rank: 6, name: "Call of Duty: Black Ops II", value: "No. 6", raw: 5 },
    { rank: 7, name: "Forza Horizon 6", value: "No. 7", raw: 4 },
    { rank: 8, name: "Tomodachi Life: Living the Dream", value: "No. 8", raw: 3 },
    { rank: 9, name: "Madden NFL 27", value: "No. 9", raw: 2 },
    { rank: 10, name: "LEGO Batman: Legacy of the Dark Knight", value: "No. 10", raw: 1 },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "LEGO Batman: Legacy of the Dark Knight",
      earnings: "No. 10 in the US",
      category: "Warner Bros. Games",
      origin: "Released May 22, 2026 · PS5, Xbox Series X/S, PC, Switch 2",
      blurb:
        "LEGO Batman: Legacy of the Dark Knight is No. 10, down one place from September's year-to-date chart.",
      standoutFact:
        "Warner Bros. has not announced any sales figures. The roughly 1.2 million first-week figure shared online is an analyst estimate (Alinea Analytics), not a publisher number.",
      sourceTag: SRC,
      image: { src: `${DIR}/lego-batman-lego-house-billund.webp`, width: 1200, height: 900, alt: "The brick-shaped terraces of LEGO House in Billund, Denmark", author: "Sintakso", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:LEGO_house_exterior_01.jpg", caption: "LEGO House, Billund, Denmark." },
    },
    {
      rank: 9,
      name: "Madden NFL 27",
      earnings: "No. 9 in the US",
      category: "Electronic Arts",
      origin: "Released Aug 13, 2026 · PS5, Xbox Series X/S, Switch 2, PC",
      blurb:
        "Madden NFL 27 is No. 9 for the year so far.",
      standoutFact:
        "It is the only game on the chart that climbed in October, from No. 12 to No. 9. EA has not announced any sales figures.",
      sourceTag: SRC,
    },
    {
      rank: 8,
      name: "Tomodachi Life: Living the Dream",
      earnings: "No. 8 in the US",
      category: "Nintendo",
      origin: "Released Apr 16, 2026 · Nintendo Switch",
      blurb:
        "Tomodachi Life: Living the Dream, a life simulator for the original Switch, is No. 8 in the US.",
      standoutFact:
        "Nintendo's financial results report 8.81 million units sold worldwide by September 30, 2026. Its US digital sales in this chart are Circana projections, because Nintendo doesn't share that data.",
      sourceTag: SRC,
      image: { src: `${DIR}/tomodachi-life-nintendo-hq-kyoto.webp`, width: 1200, height: 800, alt: "Nintendo's white headquarters building in Kyoto, Japan", author: "Insightwm", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Nintendo_Headquarters_in_Kyoto.jpg", caption: "Nintendo headquarters, Kyoto." },
    },
    {
      rank: 7,
      name: "Forza Horizon 6",
      earnings: "No. 7 in the US",
      category: "Microsoft",
      origin: "Released May 19, 2026 · Xbox Series X/S, PC",
      blurb:
        "Forza Horizon 6, set in Japan, is No. 7 for the year so far.",
      standoutFact:
        "Microsoft said it passed 6 million players within days of launch. That counts Game Pass players too, so it is not a sales figure. A PlayStation 5 version is due on January 26, 2027.",
      sourceTag: SRC,
      image: { src: `${DIR}/forza-horizon-6-microsoft-campus-redmond-aerial.webp`, width: 1200, height: 800, alt: "Aerial view of Microsoft's campus in Redmond, Washington", author: "Atomic Taco", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Microsoft_Redmond_Campus_redevelopment_aerial_view,_Sept._2021.jpg", caption: "Microsoft's campus, Redmond." },
    },
    {
      rank: 6,
      name: "Call of Duty: Black Ops II",
      earnings: "No. 6 in the US",
      category: "Microsoft",
      origin: "Re-released Jul 9, 2026 · PS4, PS5",
      blurb:
        "The 2012 shooter Call of Duty: Black Ops II returned on PlayStation 4 and PlayStation 5 in July, launching at US$39.99. Its re-release helped put it at No. 6 in Circana's 2026 US year-to-date ranking.",
      standoutFact:
        "It is the only Call of Duty in the year-to-date top 10. This year's new game, Modern Warfare 4, was the US No. 1 in October but is No. 11 for the year so far, according to Circana's Mat Piscatella.",
      sourceTag: SRC,
      image: { src: `${DIR}/call-of-duty-black-ops-2-activision-hq.webp`, width: 1200, height: 1001, alt: "Activision's headquarters building in Santa Monica, California", author: "Coolcaesar", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Activisionheadquarters.jpg", caption: "Activision headquarters, Santa Monica." },
    },
    {
      rank: 5,
      name: "Crimson Desert",
      earnings: "No. 5 in the US",
      category: "Pearl Abyss",
      origin: "Released Mar 19, 2026 · PS5, Xbox Series X/S, PC, Mac",
      blurb:
        "Crimson Desert, a brand-new series from South Korea's Pearl Abyss, is No. 5 in the US.",
      standoutFact:
        "Pearl Abyss said it sold through 2 million copies on its first day and more than 6 million worldwide by June 11, 2026.",
      sourceTag: SRC,
    },
    {
      rank: 4,
      name: "MLB: The Show 26",
      earnings: "No. 4 in the US",
      category: "Sony Interactive Entertainment / MLB",
      origin: "Released Mar 17, 2026 · PS5, Xbox Series X/S, Switch",
      blurb:
        "MLB: The Show 26 is No. 4 for the year so far. Circana lists it under \"multiple publishers\": Sony publishes the PlayStation version and Major League Baseball the Xbox and Switch versions.",
      standoutFact:
        "Sony has not announced any sales figures for it.",
      sourceTag: SRC,
      image: { src: `${DIR}/mlb-the-show-26-sie-hq-san-mateo.webp`, width: 1200, height: 480, alt: "The glass towers of Sony Interactive Entertainment's headquarters in San Mateo, California", author: "Coolcaesar", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Sony_Interactive_Entertainment_San_Mateo.jpg", caption: "Sony Interactive Entertainment headquarters, San Mateo (cropped)." },
    },
    {
      rank: 3,
      name: "007 First Light",
      earnings: "No. 3 in the US",
      category: "IO Interactive",
      origin: "Released May 27, 2026 · PS5, Xbox Series X/S, PC",
      blurb:
        "007 First Light, the Hitman studio's James Bond game, is No. 3 in the US.",
      standoutFact:
        "IO Interactive said it sold 1.5 million copies in its first 24 hours, the studio's fastest launch, and more than 4 million in its first three months.",
      sourceTag: SRC,
      image: { src: `${DIR}/007-first-light-pax-east-2026.webp`, width: 1200, height: 900, alt: "The PAX East 2026 games convention hall in Boston, seen from above", author: "SnowFire", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:PAX_East_March_28_2026_Convention_Hall.jpg", caption: "PAX East 2026 convention hall, Boston." },
    },
    {
      rank: 2,
      name: "Resident Evil: Requiem",
      earnings: "No. 2 in the US",
      category: "Capcom",
      origin: "Released Feb 27, 2026 · PS5, Xbox Series X/S, Switch 2, PC",
      blurb:
        "Resident Evil: Requiem is No. 2 for the year so far, and was Canada's No. 1 game in February and March.",
      standoutFact:
        "Capcom reported 8.5 million units sold worldwide by September 30, 2026.",
      sourceTag: SRC,
      image: { src: `${DIR}/resident-evil-requiem-capcom-hq-osaka.webp`, width: 1200, height: 1605, alt: "Capcom's headquarters building in Osaka, Japan", author: "Tokumeigakarinoaoshima", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:CAPCOM_CO.%2C_LTD._headquarters.jpg", caption: "Capcom headquarters, Osaka." },
    },
    {
      rank: 1,
      name: "NBA 2K27",
      earnings: "No. 1 in the US",
      category: "Take-Two Interactive",
      origin: "Released Sep 4, 2026 · PS5, Xbox Series X/S, Switch 2, PC",
      blurb:
        "NBA 2K27 is the best-selling game of 2026 in the US so far, even though it came out in September.",
      standoutFact:
        "Take-Two said it has sold more than 4 million copies worldwide, but also told investors that sales were below its own forecast.",
      sourceTag: SRC,
      image: { src: `${DIR}/nba-2k27-capital-one-arena.webp`, width: 1200, height: 800, alt: "A packed NBA arena seen from the upper deck, with the court lit below and championship banners hanging from the roof", author: "Daniel Lobo", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Capital_One_Arena_interior_2017-04-19.jpg", caption: "An NBA playoff game at Capital One Arena, Washington, D.C. (2017)." },
    },
  ],

  keyTakeaway: {
    stat: "No. 11",
    label: "Call of Duty: Modern Warfare 4's position for 2026 so far, despite being October's best-selling game",
    comparisonStat: "No. 6",
    comparisonLabel: "Call of Duty: Black Ops II, a 2012 game re-released for PlayStation in July 2026",
    note: "The chart closed on October 31, so it doesn't include Grand Theft Auto VI, released on November 19, or the November Switch 2 version of The Legend of Zelda: Ocarina of Time. Circana's November sales report is expected later in December, and this ranking will be updated once it is published.",
  },

  sourceNote: {
    dataPeriod: "Circana US year-to-date chart, January 4 to October 31, 2026, published November 19, 2026",
    lastUpdated: "December 3, 2026",
    sources:
      "Circana, YTD 2026 U.S. Top 10 Best-Selling Video Games (physical and full-game digital dollar sales), as published by Circana's Mat Piscatella and reported by GamesBeat on November 19, 2026; publishers' own sales announcements (Take-Two, Capcom, IO Interactive, Pearl Abyss, Nintendo, Microsoft); Circana and the Entertainment Software Association of Canada monthly Canadian charts, as reported by MobileSyrup",
    methodology:
      "Games are ranked in the order of Circana's US year-to-date chart for January 4 to October 31, 2026, which ranks games by dollar sales of physical copies and full-game digital downloads, excluding mobile games and digital add-on content. Circana marks titles that include actual digital point-of-sale data and titles that include projected digital sales; some games include both, so digital coverage is not identical across every title. On this chart, NBA 2K27, Resident Evil: Requiem and LEGO Batman include actual digital data; 007 First Light, Crimson Desert, Call of Duty: Black Ops II, Forza Horizon 6, Tomodachi Life and Madden NFL 27 include projections; MLB: The Show 26 includes both. Circana does not publish individual sales totals in this chart, so no US sales figures are shown. Publisher-reported worldwide milestones are additional context only: they cover different reporting periods and measures, including copies or units sold and player counts, and are not directly comparable with Circana's US dollar-sales ranking or with one another. Forza Horizon 6's milestone counts players, including Game Pass, and is not a sales figure. Analyst estimates are not used. The chart ends on October 31, before Grand Theft Auto VI launched on November 19, 2026. It is a US ranking, not a worldwide sales chart.",
    sourceLinks: [
      { label: "GamesBeat: Call of Duty topped October sales, but didn't make 2026's top sellers (Circana)", href: "https://gamesbeat.com/?p=339671" },
      { label: "Take-Two Q2 fiscal 2027 earnings call (NBA 2K27)", href: "https://www.fool.com/earnings/call-transcripts/2026/11/10/take-two-ttwo-q2-2027-earnings-call-transcript/" },
      { label: "Capcom Platinum Titles, as of September 30, 2026 (via Gematsu)", href: "https://www.gematsu.com/2026/11/capcom-platinum-titles-sales-update-as-of-september-30-2026" },
      { label: "Pearl Abyss: Crimson Desert surpasses 6 million copies sold", href: "https://mailchi.mp/pearlabyss/crimson-desert-surpasses-6-million-copies-sold-worldwide" },
      { label: "Nintendo financial results, November 2026 (via Nintendo Everything)", href: "https://nintendoeverything.com/nintendo-financial-results-november-2026-switch-2-at-26-35-million-switch-at-157-20-million-more/" },
      { label: "Windows Central: Forza Horizon 6 player milestone", href: "https://www.windowscentral.com/gaming/forza/forza-horizon-6-hits-a-massive-milestone-across-xbox-pc-and-game-pass-after-its-explosive-release" },
      { label: "IO Interactive: 007 First Light reaches 4 million copies sold (August 20, 2026)", href: "https://ioi.dk/007firstlightgame/news/2026/007-first-light-reaches-4-million-copies-sold" },
    ],
  },

  faqItems: [
    {
      question: "What is the best-selling video game of 2026?",
      answer:
        "In the US, NBA 2K27, according to Circana's chart of dollar sales from January 4 to October 31, 2026. Resident Evil: Requiem is second and 007 First Light third. Grand Theft Auto VI, released November 19, isn't counted yet.",
    },
    {
      question: "Is GTA 6 the best-selling game of 2026?",
      answer:
        "It isn't on this chart yet. Grand Theft Auto VI came out on November 19, 2026, after Circana's latest year-to-date chart closed on October 31. Circana's November sales report is expected later in December.",
    },
    {
      question: "Why isn't the new Call of Duty in the top 10?",
      answer:
        "Call of Duty: Modern Warfare 4 was the best-selling game in the US in October, but it launched late in the year and is No. 11 for 2026 so far, according to Circana's Mat Piscatella. A re-release of 2012's Black Ops II is No. 6.",
    },
    {
      question: "What are the best-selling games of 2026 in Canada?",
      answer:
        "There's no full-year chart for Canada. On the monthly Canadian charts, Resident Evil: Requiem was No. 1 in February and March, and Forza Horizon 6 was No. 1 in May and June.",
    },
    {
      question: "How many copies has Resident Evil: Requiem sold?",
      answer:
        "8.5 million units worldwide by September 30, 2026, according to Capcom.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Best-Selling Video Games of All Time", href: "/rankings/best-selling-video-games-2026" },
    { title: "The 10 Biggest Entertainment Launches Ever", href: "/rankings/biggest-entertainment-launches-2026" },
  ],
};
