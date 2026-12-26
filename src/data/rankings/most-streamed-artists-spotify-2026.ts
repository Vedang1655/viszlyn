import { RankingArticle } from "./types";

// Spotify Wrapped 2026: global Top Artists, in Spotify's published order.
// Source: Spotify Newsroom, December 2, 2026. Spotify publishes a stream count
// only for No. 1 (Bad Bunny, more than 19.5 billion), so the chart is order-only:
// value = "No. N", raw = 11 − rank. The post gives no counting dates or counting
// rules, so none are stated here.

const SRC = "Spotify, Wrapped 2026 (Spotify Newsroom)";
const US = [{ name: "United States", flagCode: "us" }];
const CA = [{ name: "Canada", flagCode: "ca" }];
const PR = [{ name: "Puerto Rico", flagCode: "pr" }];
const KR = [{ name: "South Korea", flagCode: "kr" }];
const IN = [{ name: "India", flagCode: "in" }];

export const mostStreamedArtistsSpotify2026: RankingArticle = {
  slug: "most-streamed-artists-spotify-2026",

  metaTitle: "The 10 Most-Streamed Artists on Spotify in 2026 | Viszlyn",
  metaDescription:
    "Bad Bunny was the most-streamed artist on Spotify in 2026, with more than 19.5 billion streams, ahead of Drake and Taylor Swift. Three Canadians made the top six, and Arijit Singh is India's only artist in the top 10.",
  ogTitle: "The 10 Most-Streamed Artists on Spotify in 2026",
  ogDescription:
    "Spotify Wrapped 2026 is out. Bad Bunny is No. 1 for a record fifth time, three Canadians are in the top six, and Arijit Singh is No. 9. The full top 10, in Spotify's own order.",
  twitterTitle: "The 10 Most-Streamed Artists on Spotify (2026)",
  twitterDescription:
    "Bad Bunny No. 1. Drake No. 2. Taylor Swift No. 3. Arijit Singh No. 9. Spotify Wrapped's 10 most-streamed artists of 2026, ranked.",

  eyebrow: "Business",
  title: "The 10 Most-Streamed Artists on Spotify in 2026",
  dek: "Spotify Wrapped 2026 ranks the year's most-streamed artists worldwide. Bad Bunny is No. 1 for a record fifth time, Canada has three artists in the top six, and Arijit Singh is India's only name in the top 10.",
  publishedDate: "December 5, 2026",
  lastUpdated: "December 5, 2026",
  dataPeriod: "Spotify Wrapped 2026, released December 2, 2026",
  heroImage: {
    src: "/heroes/most-streamed-artists-spotify-2026.webp",
    ogSrc: "/heroes/most-streamed-artists-spotify-2026-og.png",
    alt: "A ranking graphic of the 10 most-streamed artists on Spotify in 2026, in Spotify Wrapped's order, with a flag for each artist: 1 Bad Bunny (Puerto Rico), 2 Drake (Canada), 3 Taylor Swift (US), 4 The Weeknd (Canada), 5 BTS (South Korea), 6 Justin Bieber (Canada), 7 Bruno Mars (US), 8 Ariana Grande (US), 9 Arijit Singh (India), 10 Michael Jackson (US). Bad Bunny is the only artist with a published stream count: more than 19.5 billion.",
  },

  quickAnswer:
    "The most-streamed artist on Spotify in 2026 was Bad Bunny, No. 1 on Spotify Wrapped's global top artists list (released December 2, 2026) with more than 19.5 billion streams. Drake was second and Taylor Swift third. The most-streamed song was 'End of Beginning' by Djo.",
  introParagraph:
    "Spotify Wrapped is the streaming service's own year-end ranking, and this list follows its global Top Artists list exactly, in the same order. Spotify gives a stream count for its top artist, Bad Bunny (more than 19.5 billion streams), but not for the other nine, so no counts are shown or estimated for them. Canada does well: Drake, The Weeknd and Justin Bieber are all in the top six. India's Arijit Singh is No. 9, and Michael Jackson, who died in 2009, is No. 10.",
  calloutBox: {
    label: "Canada and India in the top 10",
    body: "Three of the top six are Canadian: Drake (No. 2), The Weeknd (No. 4) and Justin Bieber (No. 6). Drake is also No. 1 on Spotify's separate US list for 2026. Arijit Singh (No. 9) is the only artist from India in the global top 10.",
  },

  chartTitle: "Spotify Wrapped 2026: Top Artists, Global (Spotify's order)",
  chartSource: "Spotify, Wrapped 2026 (Spotify Newsroom). Spotify gives a stream count only for No. 1 (Bad Bunny, more than 19.5 billion)",
  chartTapNote: "Tap any artist to jump to their details below.",
  entryValueLabel: "Wrapped 2026 rank:",
  chartItems: [
    { rank: 1, name: "Bad Bunny", value: "No. 1", raw: 10, countries: PR },
    { rank: 2, name: "Drake", value: "No. 2", raw: 9, countries: CA },
    { rank: 3, name: "Taylor Swift", value: "No. 3", raw: 8, countries: US },
    { rank: 4, name: "The Weeknd", value: "No. 4", raw: 7, countries: CA },
    { rank: 5, name: "BTS", value: "No. 5", raw: 6, countries: KR },
    { rank: 6, name: "Justin Bieber", value: "No. 6", raw: 5, countries: CA },
    { rank: 7, name: "Bruno Mars", value: "No. 7", raw: 4, countries: US },
    { rank: 8, name: "Ariana Grande", value: "No. 8", raw: 3, countries: US },
    { rank: 9, name: "Arijit Singh", value: "No. 9", raw: 2, countries: IN },
    { rank: 10, name: "Michael Jackson", value: "No. 10", raw: 1, countries: US },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "Michael Jackson",
      earnings: "No. 10 on Spotify Wrapped 2026",
      category: "Pop",
      origin: "United States",
      countries: US,
      blurb:
        "Michael Jackson died in 2009, but he closes out Spotify's global top 10 for 2026. Two of his classic records are on Spotify's other global lists this year.",
      standoutFact:
        "'Billie Jean' is the No. 9 song of 2026 and Thriller is the No. 6 album on Spotify's global Wrapped lists.",
      sourceTag: SRC,
    },
    {
      rank: 9,
      name: "Arijit Singh",
      earnings: "No. 9 on Spotify Wrapped 2026",
      category: "Bollywood playback",
      origin: "India",
      countries: IN,
      blurb:
        "India's best-known playback singer is the only artist from India in Spotify's global top 10 for 2026.",
      standoutFact:
        "Singh makes the artists top 10 without a song or album in Spotify's global top 10 songs or albums. Four others in this list do the same: Drake, The Weeknd, Bruno Mars and Ariana Grande.",
      sourceTag: SRC,
    },
    {
      rank: 8,
      name: "Ariana Grande",
      earnings: "No. 8 on Spotify Wrapped 2026",
      category: "Pop",
      origin: "United States",
      countries: US,
      blurb:
        "Grande is No. 8 on the global artists list, and she is also No. 10 on Spotify's separate US top artists list for 2026.",
      standoutFact:
        "Grande appears on both of Spotify's 2026 artist lists: No. 8 globally and No. 10 in the US.",
      sourceTag: SRC,
    },
    {
      rank: 7,
      name: "Bruno Mars",
      earnings: "No. 7 on Spotify Wrapped 2026",
      category: "Pop / R&B",
      origin: "United States",
      countries: US,
      blurb:
        "Mars is No. 7 even though he has no song or album in Spotify's global top 10 songs or albums for 2026.",
      standoutFact:
        "Mars is one of five artists in this top 10 without a top-10 song or album on Spotify's global lists, along with Drake, The Weeknd, Ariana Grande and Arijit Singh.",
      sourceTag: SRC,
    },
    {
      rank: 6,
      name: "Justin Bieber",
      earnings: "No. 6 on Spotify Wrapped 2026",
      category: "Pop",
      origin: "Canada",
      countries: CA,
      blurb:
        "The third Canadian in the top six. An older hit helped: 'Beauty And A Beat', first released in 2012, is one of the year's biggest songs.",
      standoutFact:
        "'Beauty And A Beat' is the No. 4 song of 2026 on Spotify's global list.",
      sourceTag: SRC,
    },
    {
      rank: 5,
      name: "BTS",
      earnings: "No. 5 on Spotify Wrapped 2026",
      category: "K-pop",
      origin: "South Korea",
      countries: KR,
      blurb:
        "The South Korean group is also on both of Spotify's other global lists: 'Swim' among the songs and ARIRANG among the albums.",
      standoutFact:
        "ARIRANG is the No. 2 album of 2026 worldwide, behind only Bad Bunny's DeBÍ TiRAR MáS FOToS, and 'Swim' is the No. 5 song.",
      sourceTag: SRC,
    },
    {
      rank: 4,
      name: "The Weeknd",
      earnings: "No. 4 on Spotify Wrapped 2026",
      category: "R&B / pop",
      origin: "Canada",
      countries: CA,
      blurb:
        "The Toronto singer is the second of three Canadians in the global top six. He has no song or album in Spotify's global top 10 songs or albums this year.",
      standoutFact:
        "The Weeknd is also No. 7 on Spotify's US top artists list for 2026.",
      sourceTag: SRC,
    },
    {
      rank: 3,
      name: "Taylor Swift",
      earnings: "No. 3 on Spotify Wrapped 2026",
      category: "Pop",
      origin: "United States",
      countries: US,
      blurb:
        "Swift is third worldwide and second on Spotify's US list, and her latest album and its lead single are both on Spotify's other global lists.",
      standoutFact:
        "'The Fate of Ophelia' is the No. 7 song of 2026 and The Life of a Showgirl is the No. 8 album on Spotify's global lists.",
      sourceTag: SRC,
    },
    {
      rank: 2,
      name: "Drake",
      earnings: "No. 2 on Spotify Wrapped 2026",
      category: "Hip-hop",
      origin: "Canada",
      countries: CA,
      blurb:
        "The Toronto rapper is No. 2 in the world and No. 1 in the United States on Spotify's 2026 lists, the highest-placed Canadian. He has no song or album in the global top 10 songs or albums.",
      standoutFact:
        "Drake tops Spotify's US top artists list for 2026, ahead of Taylor Swift and Morgan Wallen.",
      sourceTag: SRC,
    },
    {
      rank: 1,
      name: "Bad Bunny",
      earnings: "More than 19.5 billion streams in 2026",
      category: "Reggaeton / Latin trap",
      origin: "Puerto Rico",
      countries: PR,
      blurb:
        "The Puerto Rican star is Spotify's Global Top Artist for a record fifth time, after 2020, 2021, 2022 and 2025. He was the No. 1 artist in 21 countries in 2026, up from 16 in 2020.",
      standoutFact:
        "DeBÍ TiRAR MáS FOToS is the No. 1 album of 2026 for the second year running, with more than 5 billion streams this year. Un Verano Sin Ti is No. 5 among albums, and 'DtMF' is the No. 8 song.",
      sourceTag: SRC,
    },
  ],

  keyTakeaway: {
    stat: "More than 19.5 billion",
    label: "streams for Bad Bunny in 2026, Spotify's most-streamed artist for a record fifth time",
    comparisonStat: "3 of the top 6",
    comparisonLabel: "are Canadian: Drake (No. 2), The Weeknd (No. 4) and Justin Bieber (No. 6)",
    note: "Five of the 10 artists also have a song or an album in Spotify's global top 10s: Bad Bunny, Taylor Swift, BTS, Justin Bieber and Michael Jackson. The other five (Drake, The Weeknd, Bruno Mars, Ariana Grande and Arijit Singh) are in the top 10 without one.",
  },

  sourceNote: {
    dataPeriod: "Spotify Wrapped 2026, released December 2, 2026",
    lastUpdated: "December 5, 2026",
    sources:
      "Spotify Newsroom post on the top artists, songs, albums, podcasts and audiobooks of 2026 (December 2, 2026): Wrapped 2026 global Top Artists, Top Songs and Top Albums lists, and the US Top Artists list",
    methodology:
      "This ranking follows Spotify's own Wrapped 2026 global Top Artists list, in Spotify's order. Spotify gives a stream count only for its top artist (Bad Bunny, more than 19.5 billion streams in 2026) and his top album (DeBÍ TiRAR MáS FOToS, more than 5 billion streams in 2026). No counts are given for the other artists or for any song, and none are estimated here, so the chart shows ranks, not counts. No third-party stream estimates are used. Spotify's post does not give the counting dates or counting rules for Wrapped 2026. Spotify published global and US lists in this post; no Canada or India list is used.",
    sourceLinks: [
      { label: "Spotify Newsroom: the top artists, songs, albums, podcasts and audiobooks of 2026", href: "https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/" },
    ],
  },

  faqItems: [
    {
      question: "Who was the most-streamed artist on Spotify in 2026?",
      answer: "Bad Bunny, No. 1 on Spotify Wrapped's global Top Artists list for 2026, with more than 19.5 billion streams. It is a record fifth time as Spotify's most-streamed artist, after 2020, 2021, 2022 and 2025.",
    },
    {
      question: "Which Canadian artists are in Spotify's top 10 for 2026?",
      answer: "Three: Drake (No. 2), The Weeknd (No. 4) and Justin Bieber (No. 6). Drake is also No. 1 on Spotify's US top artists list for 2026.",
    },
    {
      question: "Is any Indian artist in Spotify's global top 10 for 2026?",
      answer: "Yes. Arijit Singh is No. 9, the only artist from India in the global top 10.",
    },
    {
      question: "What was the most-streamed song on Spotify in 2026?",
      answer: "'End of Beginning' by Djo, No. 1 on Wrapped's global Top Songs list. Spotify does not give a stream count for it. The rest of the top five: 'Babydoll' by Dominic Fike, 'back to friends' by sombr, 'Beauty And A Beat' by Justin Bieber and 'Swim' by BTS.",
    },
    {
      question: "What was the most-streamed album on Spotify in 2026?",
      answer: "DeBÍ TiRAR MáS FOToS by Bad Bunny, No. 1 on Wrapped's global Top Albums list for the second year running, with more than 5 billion streams in 2026. BTS's ARIRANG is No. 2.",
    },
    {
      question: "When was Spotify Wrapped 2026 released?",
      answer: "December 2, 2026, when Spotify published its year-end lists on its newsroom.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Biggest Entertainment Launches Ever", href: "/rankings/biggest-entertainment-launches-2026" },
    { title: "The 10 Highest-Earning Creators in 2026", href: "/rankings/highest-earning-creators-2026" },
    { title: "The 10 Best-Selling Video Games in the US (2026 So Far)", href: "/rankings/best-selling-video-games-of-2026" },
    { title: "The 10 Best-Selling Video Games of All Time", href: "/rankings/best-selling-video-games-2026" },
  ],
};
