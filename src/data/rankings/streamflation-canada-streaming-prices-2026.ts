import { RankingArticle } from "./types";

const CPI = "Statistics Canada CPI, all-items, not seasonally adjusted (2002=100), Table 18-10-0004-01";
const INFL = (launchCpi: string) =>
  `Launch price × (October 2026 CPI 170.4 ÷ ${launchCpi}), ${CPI} (Viszlyn calculation)`;

export const streamflationCanadaStreamingPrices2026: RankingArticle = {
  slug: "streamflation-canada-streaming-prices-2026",

  metaTitle: "Streamflation: How Much Canada's Streaming Services Have Risen Since Launch (2026) | Viszlyn",
  metaDescription:
    "Crave's ad-free plan is up 175.3% since it opened to all Canadians in 2016. See how 10 streaming services' Canadian prices have changed since launch, and which rose faster than inflation.",
  ogTitle: "Streamflation: Canada's Streaming Prices, Launch vs Today",
  ogDescription:
    "Crave +175%, Apple TV+ +150%, Netflix +138%. Eight of 10 streaming services in Canada rose faster than inflation. See the full ranking.",
  twitterTitle: "Streamflation: Canada's Streaming Prices Since Launch",
  twitterDescription:
    "Crave: C$7.99 → C$22. Apple TV+: C$5.99 → C$14.99. Netflix: C$7.99 → C$18.99. 10 streaming services in Canada, launch price vs today.",

  eyebrow: "Money",
  title: "Streamflation: How Much Canada's Streaming Services Have Risen Since Launch",
  dek: "We compared what 10 big streaming services charged when they launched in Canada with their cheapest ad-free price today, and checked each one against inflation. Eight rose faster than the cost of living.",
  publishedDate: "December 9, 2026",
  lastUpdated: "December 9, 2026",
  dataPeriod: "Launch prices (2010–2021) vs December 2026 prices, before tax",
  heroImage: {
    src: "/heroes/streamflation-canada-streaming-prices-2026-full.webp",
    ogSrc: "/heroes/streamflation-canada-streaming-prices-2026-og.png",
    alt: "A TV screen showing a dot chart of 10 streaming services' Canadian launch prices vs December 2026 prices in C$ a month: Crave $7.99 to $22.00 (+175%), Apple TV+ $5.99 to $14.99 (+150%), Netflix $7.99 to $18.99 (+138%), Paramount+ $5.99 to $11.99 (+100%), Disney+ $8.99 to $15.99 (+78%), DAZN $20.00 to $34.99 (+75%), Prime Video $6.58 to $11.24 (+71%), Spotify $9.99 to $13.99 (+40%), Apple Music $9.99 to $11.99 (+20%) and YouTube Premium $11.99 to $12.99 (+8%).",
  },

  quickAnswer:
    "Crave has risen the most since opening to all Canadians (Jan 2016): it cost C$7.99 a month then, and its ad-free plan now costs C$22, up 175.3%. (CraveTV first launched in December 2014, sold only through TV providers.) Apple TV+ is second, up 150.3%, and Netflix third, up 137.7%. Eight of the ten services we checked have risen faster than inflation. Only Apple Music and YouTube Premium cost less today, in real terms, than when they launched.",
  introParagraph:
    "When Netflix came to Canada in 2010, it cost C$7.99 a month. Crave opened to everyone in 2016 at the same price. Those low prices were meant to win subscribers fast, and they worked. But the bill has been climbing ever since. We compared what ten big streaming services charged when they launched in Canada with the price of their cheapest regular plan not sold as ad-supported in December 2026, before tax. We also checked each launch price against Statistics Canada inflation, to see which services rose faster than the cost of living and which ones quietly became better deals. The rises range from 8.3% to 175.3%, and only two services stayed below inflation.",
  calloutBox: {
    label: "How ads changed the maths",
    body: "Since February 2024, Prime Video in Canada has shown ads unless you pay C$2.99 a month more. Before that, ad-free video was simply part of Prime. Adding the add-on to Prime's C$99 a year (C$8.25 a month) gives C$11.24 a month, which turns Prime Video from a service that lagged inflation into one that rose faster than it. Netflix, Disney+, Crave and Paramount+ have also added cheaper plans with ads while raising the price of their ad-free plans.",
  },

  chartTitle: "Price rise since Canadian launch (%)",
  chartSource: "Company pricing (December 2026) and launch announcements; % rise is a Viszlyn calculation",
  chartTapNote: "Tap any service to jump to its details below.",
  entryValueLabel: "Price rise:",
  chartItems: [
    { rank: 1, name: "Crave", value: "+175.3%", raw: 175.3 },
    { rank: 2, name: "Apple TV+", value: "+150.3%", raw: 150.3 },
    { rank: 3, name: "Netflix", value: "+137.7%", raw: 137.7 },
    { rank: 4, name: "Paramount+", value: "+100.2%", raw: 100.2 },
    { rank: 5, name: "Disney+", value: "+77.9%", raw: 77.9 },
    { rank: 6, name: "DAZN", value: "+75.0%", raw: 75.0 },
    { rank: 7, name: "Amazon Prime Video", value: "+70.7%", raw: 70.7 },
    { rank: 8, name: "Spotify Premium", value: "+40.0%", raw: 40.0 },
    { rank: 9, name: "Apple Music", value: "+20.0%", raw: 20.0 },
    { rank: 10, name: "YouTube Premium", value: "+8.3%", raw: 8.3 },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "YouTube Premium",
      earnings: "+8.3%",
      category: "Video and music",
      origin: "C$11.99 (June 2018) → C$12.99 today · launch price + inflation only (Viszlyn calculation): C$15.29",
      blurb: "YouTube Premium launched in Canada in June 2018 at C$11.99 a month and now costs C$12.99. That is the smallest rise on this list, and well below inflation. The cheaper Premium Lite plan (C$7.99) only makes most videos ad-free, so we used the full Premium plan.",
      standoutFact: "At C$12.99, it costs C$2.30 a month less than its 2018 launch price would with inflation alone (Viszlyn calculation).",
      sourceTag: INFL("133.6 (June 2018)"),
    },
    {
      rank: 9,
      name: "Apple Music",
      earnings: "+20.0%",
      category: "Music",
      origin: "C$9.99 (June 2015) → C$11.99 today · launch price + inflation only (Viszlyn calculation): C$13.38",
      blurb: "Apple Music launched in June 2015 at C$9.99 a month and held that price in Canada until 2022. The Individual plan now costs C$11.99, after a C$1 rise in July 2026. That is slower than inflation.",
      standoutFact: "It is one of only two services on this list that costs less in real terms than at launch.",
      sourceTag: INFL("127.2 (June 2015)"),
    },
    {
      rank: 8,
      name: "Spotify Premium",
      earnings: "+40.0%",
      category: "Music",
      origin: "C$9.99 (September 2014) → C$13.99 today · launch price + inflation only (Viszlyn calculation): C$13.53",
      blurb: "Spotify launched in Canada in September 2014 at C$9.99 a month (its launch release rounded this to C$10). Premium Individual now costs C$13.99, after a C$1.30 rise in May 2026. That is just above inflation.",
      standoutFact: "After the May 2026 rise, Spotify Premium costs more than Apple Music in Canada.",
      sourceTag: INFL("125.8 (September 2014)"),
    },
    {
      rank: 7,
      name: "Amazon Prime Video",
      earnings: "+70.7%",
      category: "Video",
      origin: "Launch: C$79 Prime ÷ 12 = C$6.58 (December 2016, video included, no ads) → today: C$99 Prime ÷ 12 + C$2.99 ad-free add-on = C$11.24 · launch price + inflation only (Viszlyn calculation): C$8.74",
      blurb: "Prime Video has no standalone price in Canada; it comes with an Amazon Prime membership. So we compare the membership. At launch in December 2016, Prime cost C$79 a year (C$6.58 a month) and Prime Video was included with no ads. Today Prime costs C$99 a year (C$8.25 a month), and since February 2024 Prime Video shows ads unless you pay C$2.99 a month more. C$8.25 plus C$2.99 makes C$11.24 a month, the cheapest way to remove ads from most Prime Video titles. The membership also includes delivery and other benefits, not just video.",
      standoutFact: "Prime's C$79 annual price did not change in Canada from 2013 until April 2022.",
      sourceTag: `Launch: C$79 Prime annual price ÷ 12 (exact). Today: C$99 ÷ 12 + C$2.99 monthly ad-free add-on. ${INFL("128.4 (December 2016)")}`,
    },
    {
      rank: 6,
      name: "DAZN",
      earnings: "+75.0%",
      category: "Sports",
      origin: "C$20.00 (July 2017) → C$34.99 today · launch price + inflation only (Viszlyn calculation): C$26.13",
      blurb: "DAZN launched in Canada in July 2017 at C$20 a month, with NFL Game Pass as its headline. Its Standard Monthly Flex plan, with no commitment, now costs C$34.99. DAZN also sells a cheaper plan that needs a 12-month commitment; we compared the no-commitment monthly price, as at launch.",
      standoutFact: "DAZN is the most expensive service on this list both at launch and today.",
      sourceTag: INFL("130.4 (July 2017)"),
    },
    {
      rank: 5,
      name: "Disney+",
      earnings: "+77.9%",
      category: "Video",
      origin: "C$8.99 (November 2019) → C$15.99 today · launch price + inflation only (Viszlyn calculation): C$11.23",
      blurb: "Disney+ launched in Canada on November 12, 2019 at C$8.99 a month, with one ad-free plan. It now has a Standard with Ads plan, and its cheapest plan not sold with ads, Standard, costs C$15.99 after a C$3 rise in late 2025.",
      standoutFact: "Today's Standard with Ads plan costs C$8.99, the same as Disney+'s ad-free launch price.",
      sourceTag: INFL("136.4 (November 2019)"),
    },
    {
      rank: 4,
      name: "Paramount+",
      earnings: "+100.2%",
      category: "Video",
      origin: "C$5.99 (March 2021) → C$11.99 today · launch price + inflation only (Viszlyn calculation): C$7.31",
      blurb: "Paramount+ launched in Canada in March 2021 at C$5.99 a month, when it replaced CBS All Access. Its cheapest ad-free plan today, Standard, costs C$11.99: double the launch price in under six years.",
      standoutFact: "Paramount+ added a cheaper Basic plan with ads in Canada in 2024, priced at C$6.99 at launch.",
      sourceTag: INFL("139.6 (March 2021)"),
    },
    {
      rank: 3,
      name: "Netflix",
      earnings: "+137.7%",
      category: "Video",
      origin: "C$7.99 (September 2010) → C$18.99 today · launch price + inflation only (Viszlyn calculation): C$11.65",
      blurb: "Netflix launched in Canada on September 22, 2010 at C$7.99 a month, its first service outside the US. The old Basic plan no longer exists, so today's cheapest plan without ads is Standard, at C$18.99.",
      standoutFact: "Netflix raised US prices again in March 2026, but Canadian prices were not changed.",
      sourceTag: INFL("116.9 (September 2010)"),
    },
    {
      rank: 2,
      name: "Apple TV+",
      earnings: "+150.3%",
      category: "Video",
      origin: "C$5.99 (November 2019) → C$14.99 today · launch price + inflation only (Viszlyn calculation): C$7.48",
      blurb: "Apple TV+ launched in Canada in November 2019 at C$5.99 a month. It now costs C$14.99 (Apple now calls the service Apple TV): two and a half times the launch price, and double what inflation alone would give.",
      standoutFact: "Canada was not part of Apple's August 2026 US price rise; the Canadian price has been C$14.99 since August 2025.",
      sourceTag: INFL("136.4 (November 2019)"),
    },
    {
      rank: 1,
      name: "Crave",
      earnings: "+175.3%",
      category: "Video",
      origin: "C$7.99 (since opening to all Canadians, Jan 2016) → C$22.00 today · launch price + inflation only (Viszlyn calculation): C$10.74",
      blurb: "Crave first launched in December 2014 as CraveTV, a C$4 add-on sold only through TV providers. It went on sale to all Canadians on January 14, 2016 at C$7.99 a month. Today Premium is its only ad-free plan, at C$22 a month: almost three times that price.",
      standoutFact: "Crave has since added movies and HBO content, so the service changed as much as the price did.",
      sourceTag: INFL("126.8 (January 2016)"),
    },
  ],

  keyTakeaway: {
    stat: "8 of 10",
    label: "streaming services in Canada rose faster than inflation since launch",
    comparisonStat: "+175.3%",
    comparisonLabel: "Crave's rise, the biggest on the list",
    note: "Inflation-only prices and % rises are Viszlyn calculations using Statistics Canada CPI (launch month to October 2026).",
  },

  sourceNote: {
    dataPeriod: "Launch prices (2010–2021) vs December 2026 prices, before tax",
    lastUpdated: "December 9, 2026",
    sources:
      "Current prices: checked December 9, 2026 on each company's own Canadian pages where readable (Bell/Crave, Spotify, Apple Music, Apple TV, DAZN; YouTube Premium in YouTube's Canadian sign-up screen, because YouTube has no public Canadian price page), and Canadian coverage of each service's latest price change for Netflix, Disney+, Paramount+ and Prime. Launch prices: company launch announcements and launch-day Canadian coverage. Inflation: Statistics Canada Consumer Price Index, Table 18-10-0004-01.",
    methodology:
      "For each service, we compared its Canadian launch price with the cheapest regular monthly plan that is not marketed as ad-supported, using prices before tax, in December 2026. Some services may still show promotional messages or advertising within live events and sports broadcasts, even on these plans. Netflix's old Basic plan no longer exists, so today's Standard plan is used. YouTube Premium Lite is not fully ad-free, so full YouTube Premium is used. Amazon Prime is compared from Prime Video's Canadian launch (December 2016): annual membership divided by 12 (calculations use the exact C$79 ÷ 12, shown rounded as C$6.58), plus the C$2.99 monthly ad-free add-on today. Crave is compared since opening to all Canadians (Jan 2016); CraveTV first launched in December 2014 as an add-on sold only through TV providers. These are price comparisons, not like-for-like product comparisons: content libraries, features, video quality, plan names and included benefits have changed since launch. The figures show how subscription prices have changed, not how the value of an identical service has changed. Inflation-only prices multiply each launch price by the CPI for October 2026 (170.4, the latest month available) divided by the CPI for the launch month. Percentage rises are (price now − launch price) ÷ launch price × 100, rounded to one decimal place. All calculations are by Viszlyn.",
    sourceLinks: [
      { label: "Bell Media: CraveTV now available to all Canadians for $7.99/month (January 14, 2016)", href: "https://www.bellmedia.ca/the-lede/press/stream-cravetv-now-available-everybody/" },
      { label: "Bell: Crave Premium regular price $22.00/month (official page)", href: "https://www.bell.ca/Mobility/promotions/Crave-Mobile-Offer" },
      { label: "Canadian Press: Crave Premium ad-free $22, Netflix and Disney+ prices (March 23, 2026)", href: "https://www.ctvnews.ca/entertainment/article/canadians-increasingly-choosing-to-stream-with-ads-as-prices-rise-report/" },
      { label: "CBC: Disney+ launches in Canada at $8.99; Apple TV+ at $5.99 (November 12, 2019)", href: "https://www.cbc.ca/lite/story/1.5354569" },
      { label: "Apple Canada: Apple TV $14.99 per month (official page)", href: "https://www.apple.com/ca/appletv" },
      { label: "iPhone in Canada: Apple TV still C$14.99 in Canada after August 2026 US hike", href: "https://www.iphoneincanada.ca/2026/08/28/apple-tv-price-hike/" },
      { label: "Netflix launches in Canada at $7.99 (CNW, September 22, 2010)", href: "https://www.newswire.ca/news-releases/netflix-launches-canadian-service-for-streaming-movies-and-tv-episodes-overthe-internet-545548942.html" },
      { label: "iPhone in Canada: Netflix Canada prices unchanged, Standard C$18.99 (March 26, 2026)", href: "https://www.iphoneincanada.ca/2026/03/26/netflix-hikes-streaming-prices-in-the-usa-but-canada-spared-for-now/" },
      { label: "Paramount: Paramount+ launches in Canada (March 4, 2021)", href: "https://ir.paramount.com/node/50846/pdf" },
      { label: "Cartt: Paramount+ retails in Canada for C$5.99/month (2021)", href: "https://cartt.ca/?p=356709" },
      { label: "Playback: Paramount+ launches Basic ad tier in Canada at $6.99 (2024)", href: "https://playbackonline.ca/?p=273011" },
      { label: "MobileSyrup: Paramount+ Canada Standard regularly $11.99/month (November 2026)", href: "https://mobilesyrup.com/2026/11/23/paramount-plus-75-off-black-friday-2026/" },
      { label: "Disney: Disney+ launches in Canada at C$8.99 (2019)", href: "https://press.disneyplus.com/news/dtci-disney-plus-nl-canada-anz" },
      { label: "MobileSyrup: Disney+ Canada Standard rises to $15.99 (November 2025)", href: "https://mobilesyrup.com/2025/11/03/reminder-disney-plus-canada-price-increase-november-2025" },
      { label: "DAZN launches in Canada (CNW, July 2017)", href: "https://www.newswire.ca/news-releases/live-sports-streaming-service-dazn-launches-with-exclusive-nfl-game-pass-and-nfl-redzone-rights-in-canada-635591063.html" },
      { label: "DAZN Canada help: Standard Monthly Flex $34.99", href: "https://help.dazn.com/hc/en-ca/articles/19993443779613-Price-Rise" },
      { label: "iPhone in Canada: Prime Video launches in Canada, C$6.58 a month equivalent (December 14, 2016)", href: "https://www.iphoneincanada.ca/2016/12/14/amazon-prime-video-launches-canada/" },
      { label: "CBC: Prime rises to $99 a year in Canada, first rise since 2013 (April 2022)", href: "https://www.cbc.ca/1.6413149" },
      { label: "CBC: Prime Video ads in Canada, $2.99 a month to opt out (December 2023)", href: "https://amp.cbc.ca/news/entertainment/amazon-prime-video-ads-1.7070706" },
      { label: "Media in Canada: Spotify launches in Canada, Premium $9.99 (September 2014)", href: "https://mediaincanada.com/?p=66317" },
      { label: "Spotify Canada: Premium Individual $13.99/month (official page)", href: "https://www.spotify.com/ca/premium/" },
      { label: "iPhone in Canada: Spotify Premium Individual $13.99 in Canada (May 12, 2026)", href: "https://www.iphoneincanada.ca/2026/05/12/spotify-hikes-canadian-premium-prices-becomes-most-expensive-music-streamer/" },
      { label: "CBC: Apple Music rises to $10.99 from $9.99 in Canada (2022)", href: "https://amp.cbc.ca/lite/story/1.6627539" },
      { label: "Apple Canada: Apple Music Individual $11.99 per month (official page)", href: "https://www.apple.com/ca/apple-music/plans/" },
      { label: "iPhone in Canada: Apple Music Individual $11.99 in Canada (July 17, 2026)", href: "https://www.iphoneincanada.ca/2026/07/17/apple-music-and-apple-one-monthly-prices-just-went-up-in-canada/" },
      { label: "iPhone in Canada: YouTube Premium Individual standard price $12.99 in Canada (April 2026)", href: "https://www.iphoneincanada.ca/2026/04/16/google-offers-50-off-youtube-premium-to-canadian-gemini-ai-subscribers/" },
      { label: "Google Canada: YouTube Premium launches in Canada at $11.99 (June 18, 2018)", href: "https://canada.googleblog.com/2018/06/youtube-music-and-youtube-premium_18.html" },
      { label: "Statistics Canada: Consumer Price Index, Table 18-10-0004-01", href: "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810000401" },
    ],
  },

  faqItems: [
    {
      question: "Which Canadian streaming service has gone up the most since launch?",
      answer:
        "Crave, measured since opening to all Canadians (Jan 2016): C$7.99 a month then, C$22 for its ad-free Premium plan now, a rise of 175.3%. CraveTV first launched in December 2014, but only through TV providers. Apple TV+ is next at 150.3%, then Netflix at 137.7%.",
    },
    {
      question: "Which streaming services rose faster than inflation in Canada?",
      answer:
        "Eight of the ten: Crave, Apple TV+, Netflix, Paramount+, Disney+, DAZN, Amazon Prime Video and Spotify. Apple Music and YouTube Premium rose more slowly than Statistics Canada inflation, so they are cheaper today in real terms than at launch.",
    },
    {
      question: "What is the cheapest ad-free streaming plan in Canada right now?",
      answer:
        "Among the standalone services on this list, Paramount+ Standard and Apple Music Individual tie at C$11.99 a month before tax. Ad-free Prime Video works out to C$11.24 a month, but only with an annual Prime membership plus the C$2.99 ad-free add-on.",
    },
    {
      question: "Why has Crave's price risen so much?",
      answer:
        "Crave started as a small TV-provider add-on and opened to everyone in 2016 at C$7.99. It has since added movies and HBO content, and Premium is now its only ad-free plan, at C$22 a month. The service changed as much as the price did.",
    },
    {
      question: "Do these prices include tax?",
      answer:
        "No. All prices are monthly prices before GST/HST and provincial sales tax, which vary by province.",
    },
  ],

  relatedLinks: [
    { title: "Canada Minimum Wage by Province", href: "/rankings/canada-minimum-wage-by-province-2026" },
    { title: "The Biggest Entertainment Launches", href: "/rankings/biggest-entertainment-launches-2026" },
    { title: "Average Credit Score in Canadian Cities", href: "/rankings/average-credit-score-canada-cities-2026" },
  ],
};
