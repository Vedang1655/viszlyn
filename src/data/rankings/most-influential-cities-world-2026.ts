import { RankingArticle } from "./types";

const SRC = "Kearney, 2026 Global Cities Report: Global Cities Index (158 cities)";
const IMG = "/rankings/most-influential-cities-world-2026";
const REPORT_URL = "https://www.kearney.com/service/national-transformations-institute/gcr/2026";

export const mostInfluentialCitiesWorld2026: RankingArticle = {
  slug: "most-influential-cities-world-2026",

  metaTitle: "Most Globally Connected Cities 2026: Kearney Top 10 (Toronto 12th) | Viszlyn",
  metaDescription:
    "New York tops Kearney's 2026 Global Cities Index, ahead of London, Paris, Tokyo and Singapore. Toronto ranks 12th of 158 cities; Mumbai is India's highest-ranked city at 58th.",
  ogTitle: "The 10 Most Globally Connected Cities in the World (2026)",
  ogDescription:
    "New York, London, Paris, Tokyo, Singapore: the top five of Kearney's Global Cities Index haven't moved. Asia-Pacific now holds five of the top 10. Toronto is 12th.",
  twitterTitle: "Ranked: The World's Most Globally Connected Cities (2026)",
  twitterDescription:
    "1. New York 2. London 3. Paris 4. Tokyo 5. Singapore. Madrid enters the top 10; Toronto is 12th of 158 in Kearney's 2026 Global Cities Index.",

  eyebrow: "World",
  title: "The 10 Most Globally Connected Cities in the World (2026)",
  dek: "Which cities matter most to the rest of the world? Kearney's Global Cities Index ranks 158 of them on business, talent, information, culture and politics. New York leads for the 10th year in a row.",
  publishedDate: "December 19, 2026",
  lastUpdated: "December 19, 2026",
  dataPeriod: "Kearney 2026 Global Cities Report (16th edition), Global Cities Index",
  heroImage: {
    src: "/heroes/most-influential-cities-world-2026.webp",
    ogSrc: "/heroes/most-influential-cities-world-2026-og.png",
    alt: "A world map with numbered pins on the 10 most globally connected cities in Kearney's 2026 Global Cities Index, linked by arcs: 1 New York, 2 London, 3 Paris, 4 Tokyo, 5 Singapore, 6 Beijing, 7 Shanghai, 8 Hong Kong, 9 Los Angeles, 10 Madrid. Toronto is marked at No. 12.",
  },

  quickAnswer:
    "New York is the world's most globally connected city in 2026, according to Kearney's Global Cities Index, ranking first for the 10th year in a row. London is second, Paris third, Tokyo fourth and Singapore fifth, the same top five as last year. Beijing, Shanghai, Hong Kong, Los Angeles and Madrid complete the top 10. Toronto is 12th of 158 cities.",
  introParagraph:
    "Kearney's Global Cities Index measures how globally connected and engaged a city is today. It scores 158 cities on 31 metrics across five dimensions: business activity (30%), human capital (30%), information exchange (15%), cultural experience (15%) and political engagement (10%). Business activity covers capital flows, market dynamics and major companies; human capital covers education and the movement of people; political engagement covers political events, think tanks and embassies. Kearney publishes the ranks but not each city's score, so this list is ranked by position only. It measures a city's current global connectivity and performance, not its future potential or its overall quality of life.",
  calloutBox: {
    label: "Where Canadian cities rank",
    body: "Three Canadian cities are in the index, and all three moved up one place from 2025: Toronto is 12th (13th in 2025), Montreal 28th (29th) and Vancouver 46th (47th).",
  },
  extraCallouts: [
    {
      label: "Where Indian cities rank",
      body: "Nine Indian cities are in the index, but none in the top 50. Mumbai is the highest at 58th (up from 62nd), followed by New Delhi 65th, Bangalore 96th, Chennai 112th, Hyderabad 121st, Kolkata 142nd, Pune 144th, Ahmedabad 150th and Surat 157th.",
    },
  ],

  chartTitle: "Kearney Global Cities Index 2026, top 10 (▲▼ vs 2025)",
  chartSource: SRC,
  chartTapNote: "Ranked by position: Kearney does not publish city scores. Arrows show the change from 2025. Tap a city for details.",
  entryValueLabel: "Rank in 2025:",
  comparisonLabel: "2025",
  chartItems: [
    { rank: 1, name: "New York", value: "2025: No. 1", raw: 0, prevRank: 1 },
    { rank: 2, name: "London", value: "2025: No. 2", raw: 0, prevRank: 2 },
    { rank: 3, name: "Paris", value: "2025: No. 3", raw: 0, prevRank: 3 },
    { rank: 4, name: "Tokyo", value: "2025: No. 4", raw: 0, prevRank: 4 },
    { rank: 5, name: "Singapore", value: "2025: No. 5", raw: 0, prevRank: 5 },
    { rank: 6, name: "Beijing", value: "2025: No. 6", raw: 0, prevRank: 6 },
    { rank: 7, name: "Shanghai", value: "2025: No. 8", raw: 0, prevRank: 8 },
    { rank: 8, name: "Hong Kong", value: "2025: No. 7", raw: 0, prevRank: 7 },
    { rank: 9, name: "Los Angeles", value: "2025: No. 9", raw: 0, prevRank: 9 },
    { rank: 10, name: "Madrid", value: "2025: No. 11", raw: 0, prevRank: 11 },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "Madrid",
      earnings: "No. 11",
      category: "Europe",
      origin: "Spain",
      blurb: "Madrid enters the top 10, up one place from 11th in 2025. It is the only new city in this year's top 10, taking the place of Chicago, which slips to 11th.",
      standoutFact: "Madrid is one of three European cities in the top 10, with London and Paris.",
      sourceTag: SRC,
      image: { src: `${IMG}/madrid.webp`, width: 1200, height: 800, alt: "Rooftops along the Gran Vía in Madrid", author: "Tomás Fano", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Gran_V%C3%ADa_(Madrid)_26.jpg" },
    },
    {
      rank: 9,
      name: "Los Angeles",
      earnings: "No. 9",
      category: "North America",
      origin: "United States",
      blurb: "Los Angeles holds ninth place, unchanged from 2025. It is one of two US cities in the top 10.",
      standoutFact: "With New York 1st and Chicago 11th, three US cities sit in the top 11.",
      sourceTag: SRC,
      image: { src: `${IMG}/los-angeles.webp`, width: 1200, height: 800, alt: "The downtown Los Angeles skyline", author: "Basil D Soufi", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Downtown_Los_Angeles_Skyline.jpg" },
    },
    {
      rank: 8,
      name: "Hong Kong",
      earnings: "No. 7",
      category: "Asia-Pacific",
      origin: "Hong Kong",
      blurb: "Hong Kong slips one place to eighth, swapping positions with Shanghai.",
      standoutFact: "Hong Kong is one of five Asia-Pacific cities in the top 10.",
      sourceTag: SRC,
      image: { src: `${IMG}/hong-kong.webp`, width: 1200, height: 701, alt: "The International Commerce Centre on Victoria Harbour, Hong Kong, at night", author: "Wilfredo Rodríguez", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:International_Commerce_Centre_on_Victoria_Harbour.jpg" },
    },
    {
      rank: 7,
      name: "Shanghai",
      earnings: "No. 8",
      category: "Asia-Pacific",
      origin: "China",
      blurb: "Shanghai rises one place to seventh, overtaking Hong Kong.",
      standoutFact: "Shanghai and Beijing put two mainland Chinese cities in the top 7.",
      sourceTag: SRC,
      image: { src: `${IMG}/shanghai.webp`, width: 1200, height: 600, alt: "The Pudong skyline in Shanghai, with the Oriental Pearl Tower", author: "King of Hearts", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Pudong_Shanghai_November_2017_panorama.jpg" },
    },
    {
      rank: 6,
      name: "Beijing",
      earnings: "No. 6",
      category: "Asia-Pacific",
      origin: "China",
      blurb: "Beijing holds sixth place, unchanged from 2025, and remains the highest-ranked city in mainland China.",
      standoutFact: "Beijing is the top-ranked city outside the long-standing top five.",
      sourceTag: SRC,
      image: { src: `${IMG}/beijing.webp`, width: 1200, height: 800, alt: "The Beijing central business district skyline", author: "N509FZ", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Skyline_of_Beijing_CBD_from_the_southeast_(20210907094201).jpg" },
    },
    {
      rank: 5,
      name: "Singapore",
      earnings: "No. 5",
      category: "Asia-Pacific",
      origin: "Singapore",
      blurb: "Singapore stays fifth, its third straight year in the top five.",
      standoutFact: "In Kearney's separate Global Cities Outlook, which ranks future potential rather than current performance, Singapore is first.",
      sourceTag: SRC,
      image: { src: `${IMG}/singapore.webp`, width: 1200, height: 452, alt: "Marina Bay in Singapore at dusk", author: "Benh LIEU SONG", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Singapore_Marina_Bay_Dusk_2018-02-27.jpg" },
    },
    {
      rank: 4,
      name: "Tokyo",
      earnings: "No. 4",
      category: "Asia-Pacific",
      origin: "Japan",
      blurb: "Tokyo is fourth for the 12th year in a row, the highest-ranked city in Asia.",
      standoutFact: "Tokyo leads a group of five Asia-Pacific cities in the top 10, along with Singapore, Beijing, Shanghai and Hong Kong.",
      sourceTag: SRC,
      image: { src: `${IMG}/tokyo.webp`, width: 1200, height: 675, alt: "Tokyo Tower lit up among the buildings of Minato City at night", author: "David Kernan", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Tokyo_Tower,_Minato_City.jpg" },
    },
    {
      rank: 3,
      name: "Paris",
      earnings: "No. 3",
      category: "Europe",
      origin: "France",
      blurb: "Paris is third for the 12th year in a row.",
      standoutFact: "New York, London, Paris and Tokyo have held the same top four places for a decade.",
      sourceTag: SRC,
      image: { src: `${IMG}/paris.webp`, width: 1200, height: 379, alt: "Paris at night, with the Eiffel Tower lit up", author: "Benh LIEU SONG", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Paris_Night.jpg" },
    },
    {
      rank: 2,
      name: "London",
      earnings: "No. 2",
      category: "Europe",
      origin: "United Kingdom",
      blurb: "London is second for the 10th year in a row and the highest-ranked city in Europe.",
      standoutFact: "London and New York have held first and second place for 10 years.",
      sourceTag: SRC,
      image: { src: `${IMG}/london.webp`, width: 1200, height: 590, alt: "The London skyline from Waterloo Bridge at dusk", author: "Diliff", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:London_Skyline_from_Waterloo_Bridge,_London,_UK_-_Diliff.jpg" },
    },
    {
      rank: 1,
      name: "New York",
      earnings: "No. 1",
      category: "North America",
      origin: "United States",
      blurb: "New York is the world's top global city for the 10th year in a row in Kearney's index.",
      standoutFact: "In Kearney's separate Global Cities Outlook, which ranks future potential, New York is fifth.",
      sourceTag: SRC,
      image: { src: `${IMG}/new-york.webp`, width: 1200, height: 332, alt: "The Manhattan skyline at night, seen from Weehawken, New Jersey", author: "Dmitry Avdeev", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Manhattan_from_Weehawken,_NJ.jpg" },
    },
  ],

  keyTakeaway: {
    stat: "5 of 10",
    label: "Top-10 cities in Asia-Pacific: Tokyo, Singapore, Beijing, Shanghai and Hong Kong",
    comparisonStat: "12th",
    comparisonLabel: "Toronto, the highest-ranked Canadian city (up from 13th)",
    note: "The five cities in the top five (New York, London, Paris, Tokyo and Singapore) held exactly the same positions as in 2025. The only change to the top 10's membership is Madrid replacing Chicago.",
  },

  sourceNote: {
    dataPeriod: "Kearney 2026 Global Cities Report (16th edition), Global Cities Index; 2025 ranks from the same report",
    lastUpdated: "December 19, 2026",
    sources:
      "Kearney, 2026 Global Cities Report, \"Connected in a fragmenting world\" (Kearney National Transformations Institute): Global Cities Index rankings (top 30 with prior-year ranks, and the full 158-city ranking in the appendix).",
    methodology:
      "The Global Cities Index scores 158 cities on 31 metrics across five weighted dimensions (business activity 30%, human capital 30%, information exchange 15%, cultural experience 15%, political engagement 10%) on a 0 to 100 scale. Kearney publishes ranks but not city scores, so cities are ranked by position only, with no bar lengths. Countries are added by Viszlyn; Kearney lists city names only. This article uses the Global Cities Index only, not Kearney's separate Global Cities Outlook or Oxford Economics' similarly named Global Cities Index.",
    sourceLinks: [
      { label: "Kearney, 2026 Global Cities Report", href: REPORT_URL },
    ],
  },

  faqItems: [
    {
      question: "What is the most influential city in the world in 2026?",
      answer:
        "By Kearney's measure of global connectivity, New York. It ranks first in Kearney's 2026 Global Cities Index for the 10th year in a row, ahead of London, Paris, Tokyo and Singapore.",
    },
    {
      question: "Where does Toronto rank among world cities?",
      answer:
        "Toronto is 12th of 158 cities in Kearney's 2026 Global Cities Index, up from 13th in 2025. It is the highest-ranked Canadian city; Montreal is 28th and Vancouver 46th.",
    },
    {
      question: "Which Indian city ranks highest?",
      answer:
        "Mumbai, at 58th (up from 62nd). New Delhi is 65th and Bangalore 96th. No Indian city is in the top 50.",
    },
    {
      question: "How does Kearney rank global cities?",
      answer:
        "It scores 158 cities on 31 metrics in five dimensions: business activity and human capital (30% each), information exchange and cultural experience (15% each) and political engagement (10%). It measures a city's global connectivity and current performance, not its size or wealth alone.",
    },
    {
      question: "Is this the same as Oxford Economics' Global Cities Index?",
      answer:
        "No. Oxford Economics publishes a different ranking with the same name and a different method, which also puts New York first but ranks cities such as Seattle and San Francisco in its top five. This article uses Kearney's index only.",
    },
    {
      question: "Which city has the most future potential?",
      answer:
        "In Kearney's separate Global Cities Outlook, which ranks future potential rather than current performance, Singapore is first, ahead of London, San Francisco, Seoul and New York.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Cities With the Most Billionaires in 2026", href: "/rankings/cities-with-most-billionaires-2026" },
    { title: "The 10 Costliest Cities in the World in 2026", href: "/rankings/costliest-cities-world-2026" },
    { title: "Canada's 20 Largest Cities by Population", href: "/rankings/canada-largest-cities-2026" },
    { title: "The 10 Busiest Airports in the World in 2026", href: "/rankings/busiest-airports-world-2026" },
    { title: "The 20 Tallest Buildings in the World", href: "/rankings/tallest-buildings-world-2026" },
  ],
};
