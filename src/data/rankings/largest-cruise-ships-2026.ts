import { RankingArticle } from "./types";

// The 10 largest cruise ships in service as of December 2026, by gross tonnage (GT).
// GT is the classification-society register figure (DNV for Royal Caribbean, Bureau Veritas
// for MSC), cross-checked against the lines' fact sheets. Where the two differ, the register
// figure is used and the difference is explained. Flags are the ships' flag states (registry).

const IMG = "/rankings/largest-cruise-ships-2026";
const BS = [{ name: "Bahamas (flag of registry)", flagCode: "bs" }];
const MT = [{ name: "Malta (flag of registry)", flagCode: "mt" }];
const RC = "Royal Caribbean International";
const SRC = "Classification-society register tonnage; Royal Caribbean fact sheet";
const CC0 = { license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" };
const BYSA4 = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };

export const largestCruiseShips2026: RankingArticle = {
  slug: "largest-cruise-ships-2026",

  metaTitle: "The 10 Largest Cruise Ships in the World (2026) | Viszlyn",
  metaDescription:
    "The largest cruise ships in the world in 2026, ranked by gross tonnage. Three Icon-class ships tie for No. 1 at 248,663 GT, and Royal Caribbean operates 9 of the top 10.",
  ogTitle: "The 10 Largest Cruise Ships in the World (2026)",
  ogDescription:
    "Three ships tie for the world's biggest cruise ship at 248,663 gross tons, about 5.4 times Titanic's gross register tonnage. Royal Caribbean operates nine of the top 10.",
  twitterTitle: "The 10 Largest Cruise Ships in the World (2026)",
  twitterDescription:
    "Icon, Star and Legend of the Seas tie at 248,663 GT. Royal Caribbean operates 9 of the 10 biggest cruise ships afloat.",

  eyebrow: "World",
  title: "The 10 Largest Cruise Ships in the World (2026)",
  dek: "Ranked by gross tonnage, the 10 biggest cruise ships sailing today. Three identical Icon-class sisters share No. 1, and one cruise line operates nine of the ten.",
  publishedDate: "December 7, 2026",
  lastUpdated: "December 7, 2026",
  dataPeriod: "Ships in service as of December 2026",
  heroImage: {
    src: "/heroes/largest-cruise-ships-2026.webp",
    ogSrc: "/heroes/largest-cruise-ships-2026-og.png",
    alt: "A ranking graphic of the 10 largest cruise ships in service in 2026, drawn as ship silhouettes sized by gross tonnage: Icon of the Seas, Star of the Seas and Legend of the Seas tied at 248,663 GT; Utopia of the Seas 236,473; Wonder of the Seas 235,600; Symphony of the Seas 228,081; Harmony of the Seas 226,963; Oasis of the Seas 226,838; Allure of the Seas 226,637; MSC World America 216,638.",
  },

  quickAnswer:
    "The largest cruise ships in the world in 2026 are Royal Caribbean's three Icon-class ships, Icon of the Seas, Star of the Seas and Legend of the Seas, tied at 248,663 gross tons each. Royal Caribbean International operates nine of the 10 largest cruise ships; the only other line in the top 10 is MSC Cruises, with MSC World America (216,638 GT). Tonnage here is registered gross tonnage; some of the lines' own published figures differ (see methodology).",
  introParagraph:
    "Cruise ships are measured by gross tonnage (GT), a measure of a ship's total enclosed volume, not its weight. This ranking covers ships already in service in December 2026, using the registered gross tonnage recorded by each ship's classification society. Three identical Icon-class sisters share the top spot, six Oasis-class ships fill most of the rest, and a single MSC ship takes No. 10. At 248,663 GT, the biggest are roughly 5.4 times Titanic's gross register tonnage, though the two are measured with different systems, so that comparison is only approximate.",
  calloutBox: {
    label: "One cruise line, nine ships",
    body: "Royal Caribbean International operates nine of the 10 largest cruise ships in service: all three Icon-class ships and all six Oasis-class ships. MSC Cruises operates the remaining ship, MSC World America. Every Royal Caribbean ship on this list is registered in the Bahamas; MSC World America is registered in Malta.",
  },

  chartTitle: "The 10 Largest Cruise Ships in Service (2026), Gross Tonnage",
  chartSource: "Classification society registers (DNV, Bureau Veritas) and cruise line fact sheets; ships in service as of December 2026",
  chartTapNote: "Tap any ship to jump to its details below.",
  entryValueLabel: "Gross tonnage:",
  chartItems: [
    { rank: 1, rankLabel: "=1", name: "Icon of the Seas", value: "248,663 GT", raw: 248663, countries: BS },
    { rank: 1, rankLabel: "=1", name: "Star of the Seas", value: "248,663 GT", raw: 248663, countries: BS },
    { rank: 1, rankLabel: "=1", name: "Legend of the Seas", value: "248,663 GT", raw: 248663, countries: BS },
    { rank: 4, name: "Utopia of the Seas", value: "236,473 GT", raw: 236473, countries: BS },
    { rank: 5, name: "Wonder of the Seas", value: "235,600 GT", raw: 235600, countries: BS },
    { rank: 6, name: "Symphony of the Seas", value: "228,081 GT", raw: 228081, countries: BS },
    { rank: 7, name: "Harmony of the Seas", value: "226,963 GT", raw: 226963, countries: BS },
    { rank: 8, name: "Oasis of the Seas", value: "226,838 GT", raw: 226838, countries: BS },
    { rank: 9, name: "Allure of the Seas", value: "226,637 GT", raw: 226637, countries: BS },
    { rank: 10, name: "MSC World America", value: "216,638 GT", raw: 216638, countries: MT },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "MSC World America",
      earnings: "216,638 GT",
      category: "MSC Cruises · World class · 2025",
      origin: "Flag: Malta",
      countries: MT,
      blurb:
        "The only ship in the top 10 not operated by Royal Caribbean. She is 333.3 m long, with 2,614 cabins, room for up to 6,764 guests and a crew of 2,138.",
      standoutFact:
        "MSC's first ship designed for the North American market, christened by Drew Barrymore at MSC's new Miami cruise terminal.",
      sourceTag: "MSC Cruises; The Maritime Executive",
      image: { src: `${IMG}/msc-world-america.webp`, width: 1200, height: 800, alt: "MSC World America cruise ship at sea", author: "JPD115", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:MSC_World_America.jpg" },
    },
    {
      rank: 9,
      name: "Allure of the Seas",
      earnings: "226,637 GT",
      category: "Royal Caribbean · Oasis class · 2010",
      origin: "Flag: Bahamas",
      countries: BS,
      blurb:
        "The second Oasis-class ship. She measured 225,282 GT when built; her current register figure, recorded after a 2025 refit, is 226,637 GT. 362 m long, 5,484 guests at double occupancy (6,780 maximum).",
      standoutFact:
        "Her godmother was a fictional character: Princess Fiona from Shrek.",
      sourceTag: SRC,
      image: { src: `${IMG}/allure-of-the-seas.webp`, width: 1200, height: 619, alt: "Allure of the Seas cruise ship at sea", author: "Jorge in Brazil", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Allure_of_the_Seas_(ship,_2009)_001.jpg" },
    },
    {
      rank: 8,
      name: "Oasis of the Seas",
      earnings: "226,838 GT",
      category: "Royal Caribbean · Oasis class · 2009",
      origin: "Flag: Bahamas",
      countries: BS,
      blurb:
        "The ship that started the Oasis class in 2009. 361.8 m long, 5,606 guests at double occupancy (6,699 maximum).",
      standoutFact:
        "Her register tonnage rose from 225,282 GT at launch to 226,838 GT, recorded after a 2019 refit.",
      sourceTag: SRC,
      image: { src: `${IMG}/oasis-of-the-seas.webp`, width: 1200, height: 675, alt: "Oasis of the Seas departing Port Canaveral", author: "Jack Adamenko", ...CC0, sourceUrl: "https://commons.wikimedia.org/wiki/File:Oasis_of_the_Seas_Departs_Port_Canaveral_(September_2026).jpg" },
    },
    {
      rank: 7,
      name: "Harmony of the Seas",
      earnings: "226,963 GT",
      category: "Royal Caribbean · Oasis class · 2016",
      origin: "Flag: Bahamas",
      countries: BS,
      blurb:
        "The third Oasis-class ship. 362.12 m long, 5,479 guests at double occupancy (6,780 maximum).",
      standoutFact:
        "She debuted the Perfect Storm trio of water slides and the 10-deck Ultimate Abyss dry slide.",
      sourceTag: SRC,
      image: { src: `${IMG}/harmony-of-the-seas.webp`, width: 1200, height: 900, alt: "Harmony of the Seas departing Port Canaveral", author: "Jack Adamenko", ...CC0, sourceUrl: "https://commons.wikimedia.org/wiki/File:Harmony_of_the_Seas_Departs_Port_Canaveral_(September_2026).jpg" },
    },
    {
      rank: 6,
      name: "Symphony of the Seas",
      earnings: "228,081 GT",
      category: "Royal Caribbean · Oasis class · 2018",
      origin: "Flag: Bahamas",
      countries: BS,
      blurb:
        "The fourth Oasis-class ship. 361.8 m long, 5,518 guests at double occupancy (6,680 maximum).",
      standoutFact:
        "The first cruise ship sponsored by a 'Godfamily': actors Carlos and Alexa PenaVega and their son Ocean.",
      sourceTag: SRC,
      image: { src: `${IMG}/symphony-of-the-seas.webp`, width: 1200, height: 509, alt: "Symphony of the Seas docked in Nassau", author: "Yoeth Gallopers", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Symphony_of_the_Seas_Nassau_(cropped).jpg" },
    },
    {
      rank: 5,
      name: "Wonder of the Seas",
      earnings: "235,600 GT",
      category: "Royal Caribbean · Oasis class · 2022",
      origin: "Flag: Bahamas",
      countries: BS,
      blurb:
        "The fifth Oasis-class ship. 362.04 m long, 5,734 guests at double occupancy (7,084 maximum). The DNV register records 235,600 GT; Royal Caribbean's own fact sheet states 236,857 GT, which would put her one place higher, at No. 4.",
      standoutFact:
        "She was the world's largest cruise ship from her 2022 debut until Icon of the Seas arrived in 2024.",
      sourceTag: SRC,
      image: { src: `${IMG}/wonder-of-the-seas.webp`, width: 1200, height: 655, alt: "Wonder of the Seas cruise ship at sea", author: "Master0Garfield", ...CC0, sourceUrl: "https://commons.wikimedia.org/wiki/File:Wonder_of_the_Seas_Jan_30_2025.jpg" },
    },
    {
      rank: 4,
      name: "Utopia of the Seas",
      earnings: "236,473 GT",
      category: "Royal Caribbean · Oasis class · 2024",
      origin: "Flag: Bahamas",
      countries: BS,
      blurb:
        "The sixth and newest Oasis-class ship, and the biggest of the class on register figures. 362.12 m long, 5,668 guests at double occupancy (6,788 maximum).",
      standoutFact:
        "The first Oasis-class ship powered by LNG, and the largest ship sailing only short three- and four-night cruises.",
      sourceTag: SRC,
      image: { src: `${IMG}/utopia-of-the-seas.webp`, width: 1200, height: 900, alt: "Utopia of the Seas departing Port Canaveral", author: "Iancrwebb", ...CC0, sourceUrl: "https://commons.wikimedia.org/wiki/File:Utopia_of_the_Seas_departing_Port_Canaveral,_Florida.jpg" },
    },
    {
      rank: 1,
      rankLabel: "=1",
      name: "Legend of the Seas",
      earnings: "248,663 GT",
      category: "Royal Caribbean · Icon class · 2026",
      origin: "Flag: Bahamas",
      countries: BS,
      blurb:
        "The third Icon-class ship and the newest on this list, delivered in June 2026 with her first sailing on July 4, 2026. 364.84 m long, 5,610 guests at double occupancy (7,600 maximum).",
      standoutFact:
        "The first Icon-class ship to sail in Europe, starting with a Mediterranean season in 2026.",
      sourceTag: SRC,
      image: { src: `${IMG}/legend-of-the-seas.webp`, width: 1200, height: 675, alt: "Legend of the Seas at the shipyard after delivery", author: "BlueChase1333", ...CC0, sourceUrl: "https://commons.wikimedia.org/wiki/File:Legend_of_the_Seas_(cropped).png" },
    },
    {
      rank: 1,
      rankLabel: "=1",
      name: "Star of the Seas",
      earnings: "248,663 GT",
      category: "Royal Caribbean · Icon class · 2025",
      origin: "Flag: Bahamas",
      countries: BS,
      blurb:
        "The second Icon-class ship, in service since August 2025. 364.83 m long, 5,610 guests at double occupancy (7,600 maximum).",
      standoutFact:
        "Her theatre stages 'Back to the Future: The Musical', the first time the show has been performed at sea.",
      sourceTag: SRC,
      image: { src: `${IMG}/star-of-the-seas.webp`, width: 1200, height: 813, alt: "Star of the Seas docked in Cádiz", author: "Zarateman", ...CC0, sourceUrl: "https://commons.wikimedia.org/wiki/File:C%C3%A1diz_-_Crucero_Star_of_the_Seas,_atracado_en_el_puerto_de_C%C3%A1diz_(25_julio_2025)_01.jpg" },
    },
    {
      rank: 1,
      rankLabel: "=1",
      name: "Icon of the Seas",
      earnings: "248,663 GT",
      category: "Royal Caribbean · Icon class · 2024",
      origin: "Flag: Bahamas",
      countries: BS,
      blurb:
        "The ship that started the Icon class in January 2024 and took the title of world's largest cruise ship from Wonder of the Seas. 364.75 m long, 5,610 guests at double occupancy (7,600 maximum), with a crew of 2,350.",
      standoutFact:
        "Royal Caribbean's first LNG-powered ship, and her godfather is footballer Lionel Messi.",
      sourceTag: SRC,
      image: { src: `${IMG}/icon-of-the-seas.webp`, width: 1200, height: 676, alt: "Icon of the Seas cruise ship at sea", author: "Corey Seeman", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Icon_of_the_Seas_Puerto_Rico_2025_(cropped).jpg" },
    },
  ],

  keyTakeaway: {
    stat: "248,663 GT",
    label: "the size of each of the three Icon-class ships that share No. 1",
    comparisonStat: "9 of 10",
    comparisonLabel: "of the largest cruise ships in service are operated by Royal Caribbean International",
    note: "Titanic measured 46,328 gross register tons, so today's biggest ships are roughly 5.4 times her size. Gross register tonnage is an older measure than modern gross tonnage, so this is an approximate comparison, not an exact one.",
  },

  sourceNote: {
    dataPeriod: "Ships in service as of December 2026",
    lastUpdated: "December 7, 2026",
    sources:
      "Classification-society register tonnage (DNV, Bureau Veritas) as compiled in the public list of the largest cruise ships; Royal Caribbean Group fleet table; Royal Caribbean fact sheets and MSC Cruises ship specifications (length, guests, crew); delivery and naming coverage from Royal Caribbean, MSC Cruises, The Maritime Executive and Cruise & Ferry",
    methodology:
      "Ships are ranked by gross tonnage (GT), a measure of a ship's enclosed volume, not its weight. Only ships already delivered and sailing with passengers as of December 2026 are included; ships under construction are left out. Tonnage is the registered figure recorded by each ship's classification society (DNV for Royal Caribbean, Bureau Veritas for MSC), as compiled in the public list of the largest cruise ships, which cites those registers. Cruise lines' own published figures can differ because of the measurement or reporting basis used. Royal Caribbean Group's fleet table rounds several older ships (for example Symphony 230,000, Harmony 225,250, Oasis and Allure 222,900) and lists Wonder of the Seas at 236,857 GT, which would put her one place higher, at No. 4. Royal Caribbean's ship guide also lists Legend of the Seas at 250,800 GT, while its fleet table gives 248,663 GT, the same as her sisters; this ranking uses 248,663 GT. Allure and Oasis of the Seas were re-measured after refits, so their current register tonnage is higher than when they were built. Ships with identical tonnage share a rank. Passenger figures are as published by each line. Flags show each ship's country of registry, not the cruise line's home country. The Titanic comparison is approximate because Titanic was measured in gross register tons, an older system.",
    sourceLinks: [
      { label: "List of the world's largest cruise ships (register tonnage, with DNV and Bureau Veritas citations)", href: "https://www.wikiwand.com/en/List_of_the_world%27s_largest_cruise_ships" },
      { label: "Royal Caribbean Group: key statistics and fleet table", href: "https://www.rclinvestor.com/financial-info/key-statistics" },
      { label: "Royal Caribbean: Legend of the Seas delivery (June 10, 2026)", href: "https://travelprnews.com/legend-of-the-seas-joins-royal-caribbean-fleet-as-icon-class-expansion-continues-through-long-term-meyer-turku-partnership/travel-press-release/2026/06/10/" },
      { label: "The Maritime Executive: MSC Cruises inaugurates MSC World America", href: "https://maritime-executive.com/article/msc-cruises-inaugurates-msc-world-america-expanding-u-s-presence" },
      { label: "Cruise & Ferry: MSC World Asia delivered (November 25, 2026)", href: "https://www.cruiseandferry.net/articles/chantiers-de-latlantique-delivers-msc-world-asia" },
      { label: "MSC Cruises: MSC World America ship page", href: "https://www.msccruises.com/int/our-cruises/ships/msc-world-america" },
    ],
  },

  faqItems: [
    {
      question: "What is the largest cruise ship in the world in 2026?",
      answer: "Three ships share the title: Royal Caribbean's Icon of the Seas, Star of the Seas and Legend of the Seas, each 248,663 gross tons. They are sister ships of the same Icon-class design.",
    },
    {
      question: "Which cruise line has the biggest ships?",
      answer: "Royal Caribbean International. It operates nine of the 10 largest cruise ships in service: three Icon-class and six Oasis-class ships. MSC Cruises operates the other, MSC World America (216,638 GT).",
    },
    {
      question: "How much bigger is Icon of the Seas than Titanic?",
      answer: "Roughly 5.4 times bigger: 248,663 gross tons against Titanic's 46,328 gross register tons. The two use different measuring systems, so the comparison is approximate.",
    },
    {
      question: "How many people can the largest cruise ship carry?",
      answer: "Each Icon-class ship carries 5,610 guests at double occupancy and up to 7,600 at maximum capacity, with a crew of about 2,350.",
    },
    {
      question: "What does gross tonnage mean?",
      answer: "Gross tonnage (GT) measures the total enclosed volume of a ship, not its weight. It is the standard way to compare the size of cruise ships.",
    },
    {
      question: "Will the list change soon?",
      answer: "Yes. Royal Caribbean's fourth Icon-class ship, Hero of the Seas, is due in August 2027 (Royal Caribbean lists her at 250,800 GT), which would push MSC World America out of the top 10. A fifth Icon-class ship is due in 2028. Just outside the list today are MSC World Europa and MSC World Asia (215,863 GT each; World Asia was delivered on November 25, 2026 and began passenger sailings in early December) and Disney Adventure (208,108 GT).",
    },
  ],

  relatedLinks: [
    { title: "The World's 10 Longest Nonstop Flights in 2026", href: "/rankings/longest-flights-world-2026" },
    { title: "The 10 Busiest Airports in the World in 2026", href: "/rankings/busiest-airports-world-2026" },
    { title: "The 20 Tallest Buildings in the World in 2026", href: "/rankings/tallest-buildings-world-2026" },
  ],
};
