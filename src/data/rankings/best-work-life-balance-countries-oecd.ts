import { RankingArticle } from "./types";

const SRC = "OECD Better Life Index (2025 update), Work-life balance dimension";
const IMG = "/rankings/best-work-life-balance-countries-oecd";
const BLI = "https://www.oecd.org/en/data/tools/well-being-data-monitor/better-life-index.html";

export const bestWorkLifeBalanceCountriesOecd: RankingArticle = {
  slug: "best-work-life-balance-countries-oecd",
  heroImage: {
    src: "/heroes/best-work-life-balance-countries-oecd.webp",
    ogSrc: "/heroes/best-work-life-balance-countries-oecd-og.png",
    alt: "A setting sun with ten rays, one per country, each as long as its OECD work-life balance score: Norway 8.39, Denmark 8.10, Iceland 7.81, France 7.67, the Netherlands 7.33, Austria 7.19, Germany 7.13, Sweden 6.80, Switzerland 6.78 and Belgium 6.67. A dashed arc marks Canada at 5.40, No. 19, right at the OECD average of 5.39.",
  },

  metaTitle: "Countries With the Best Work-Life Balance: OECD Ranking | Viszlyn",
  metaDescription:
    "Norway has the best work-life balance in the OECD's 2025 Better Life Index, scoring 8.39 out of 10, ahead of Denmark and Iceland. Canada ranks 19th of 38, the US 15th.",
  ogTitle: "The 10 Countries With the Best Work-Life Balance (OECD)",
  ogDescription:
    "Norway 8.39. Denmark 8.10. Iceland 7.81. Work-life balance scores for 38 OECD countries, from the OECD's 2025 Better Life Index. Canada ranks 19th.",
  twitterTitle: "Ranked: The Best Countries for Work-Life Balance (OECD)",
  twitterDescription:
    "Norway leads the OECD's 2025 work-life balance scores. Canada is 19th of 38, right on the OECD average.",

  eyebrow: "World",
  title: "The 10 Countries With the Best Work-Life Balance (OECD Better Life Index)",
  dek: "Scores out of 10 from the OECD's 2025 Better Life Index, based on how much time full-time workers have off and how evenly paid and unpaid work is shared between women and men.",
  publishedDate: "December 17, 2026",
  lastUpdated: "December 17, 2026",
  dataPeriod: "OECD Better Life Index, 2025 update (launched November 19, 2025)",

  quickAnswer:
    "Norway has the highest published work-life balance score among OECD countries, at 8.39 out of 10 in the OECD's 2025 Better Life Index. Denmark (8.10) and Iceland (7.81) follow, then France, the Netherlands, Austria, Germany, Sweden, Switzerland and Belgium. Canada ranks 19th of 38 with 5.40, almost exactly the average across OECD countries. The United States is 15th and the United Kingdom 16th. India is not included, because the index covers only the 38 OECD member countries.",
  introParagraph:
    "The OECD's Better Life Index compares well-being in its 38 member countries across 11 dimensions. This ranking uses the work-life balance dimension of the 2025 update, launched in November 2025. In this version, the score is built from two indicators: time off, meaning the hours per day that people in full-time employment spend on leisure and personal care, including sleeping and eating; and the gender gap in total hours worked, meaning the difference in minutes per day between women's and men's combined paid and unpaid work. The indicators are generally drawn from national time-use surveys, but the OECD estimates missing values for some countries. Each indicator is scaled from 0 to 10 relative to the other OECD countries, and the two are averaged. The OECD says different versions of the index are not comparable, so these scores should not be compared with older Better Life Index rankings.",
  calloutBox: {
    label: "Where Canada, the US and the UK rank",
    body: "Canada ranks 19th of 38 with a score of 5.40, almost exactly the average of all OECD countries (5.39, Viszlyn calculation). Its full-time workers have 14.57 hours a day of time off, the third-lowest among countries with survey data, which pulls its score down. But Canada has one of the most even splits of total work between women and men: women work about 3.7 minutes a day more than men, the second-smallest gap after Austria. The 2025 index uses Canada's 2015 time-use survey, even though the OECD has since added Canadian 2022 time-use data to its database. The newer survey is not reflected in this published index score. The United States ranks 15th (5.63) and the United Kingdom 16th (5.52). India is not part of the index.",
  },
  extraCallouts: [
    {
      label: "Read this ranking with care",
      body: "The index relies on time-use surveys, which many countries run only every five to ten years. In the time-use data underlying the 2025 index scores, survey years range from 2005 (Ireland) to 2022 (Austria and the United States). Where a country has no survey data, the OECD estimates the missing values with statistical models. For 14 of the 38 countries, including second-placed Denmark, third-placed Iceland and ninth-placed Switzerland, both indicators are OECD estimates rather than survey results. Sweden's time-off figure is also estimated.",
    },
  ],

  chartTitle: "Work-life balance score (0 to 10), OECD Better Life Index 2025",
  chartSource: SRC,
  chartTapNote: "Scores are relative to other OECD countries (shown to two decimals). Tap any country to jump to its details below.",
  entryValueLabel: "Work-life balance score:",
  chartItems: [
    { rank: 1, name: "Norway", value: "8.39", raw: 8.39 },
    { rank: 2, name: "Denmark", value: "8.10", raw: 8.10 },
    { rank: 3, name: "Iceland", value: "7.81", raw: 7.81 },
    { rank: 4, name: "France", value: "7.67", raw: 7.67 },
    { rank: 5, name: "Netherlands", value: "7.33", raw: 7.33 },
    { rank: 6, name: "Austria", value: "7.19", raw: 7.19 },
    { rank: 7, name: "Germany", value: "7.13", raw: 7.13 },
    { rank: 8, name: "Sweden", value: "6.80", raw: 6.80 },
    { rank: 9, name: "Switzerland", value: "6.78", raw: 6.78 },
    { rank: 10, name: "Belgium", value: "6.67", raw: 6.67 },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "Belgium",
      earnings: "6.67 / 10",
      category: "Europe",
      origin: "Time off: 15.52 hours a day · Gender gap: +18.8 minutes (2012)",
      blurb: "Belgium's full-time workers have about 15.5 hours a day for leisure and personal care, according to its 2012 time-use survey.",
      standoutFact: "Women in Belgium work about 19 minutes a day more than men when paid and unpaid work are combined.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Belgium",
      image: { src: `${IMG}/belgium.webp`, width: 1200, height: 800, alt: "Rozenhoedkaai canal and the Belfry of Bruges", author: "Ank Kumar", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Rozenhoedkaai_(canal)_and_Belfry_of_Bruges,_Bruges,_Belgium_(Ank_Kumar,_Infosys_Limited)_05.jpg", caption: "Rozenhoedkaai canal, Bruges, Belgium." },
    },
    {
      rank: 9,
      name: "Switzerland",
      earnings: "6.78 / 10",
      category: "Europe",
      origin: "Both indicators estimated by the OECD",
      blurb: "Switzerland scores 6.78, but the OECD's data file has no survey values for either indicator, so its score rests on OECD estimates.",
      standoutFact: "Switzerland is 0.02 points behind Sweden and 0.10 points ahead of Belgium.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Switzerland",
      image: { src: `${IMG}/switzerland.webp`, width: 1200, height: 800, alt: "Lakeside building and Swiss flag at Horgen on Lake Zurich", author: "Roland zh", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Z%C3%BCrichsee_-_Horgen_IMG_0745.JPG", caption: "Lake Zurich at Horgen, Switzerland." },
    },
    {
      rank: 8,
      name: "Sweden",
      earnings: "6.80 / 10",
      category: "Europe",
      origin: "Gender gap: +8.3 minutes (2010) · Time off estimated by the OECD",
      blurb: "Sweden scores 6.80. Its gender-gap figure comes from its 2010 time-use survey, while its time-off figure is an OECD estimate.",
      standoutFact: "Women in Sweden work about 8 minutes a day more than men in total, one of the smaller gaps in the top 10.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Sweden",
      image: { src: `${IMG}/sweden.webp`, width: 1200, height: 731, alt: "A bench by the water at Djurgården at sunset", author: "Tommie Hansen", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Bench_and_sunset_at_Djurg%C3%A5rden,_east_of_Stockholm_(Sweden)_-_panoramio.jpg", caption: "Djurgården, Stockholm, Sweden." },
    },
    {
      rank: 7,
      name: "Germany",
      earnings: "7.13 / 10",
      category: "Europe",
      origin: "Time off: 15.62 hours a day · Gender gap: +11.1 minutes (2012)",
      blurb: "Germany's full-time workers have about 15.6 hours a day of time off, according to its 2012 time-use survey.",
      standoutFact: "Women in Germany work about 11 minutes a day more than men in total.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Germany",
      image: { src: `${IMG}/germany.webp`, width: 1200, height: 799, alt: "The Spree river seen from Treptower Park in Berlin", author: "Leonhard Lenz", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Spree_seen_from_Treptower_Park_Berlin_2025-10-18_01.jpg", caption: "The Spree from Treptower Park, Berlin, Germany." },
    },
    {
      rank: 6,
      name: "Austria",
      earnings: "7.19 / 10",
      category: "Europe",
      origin: "Time off: 15.52 hours a day · Gender gap: +3.5 minutes (2022)",
      blurb: "Austria's figures come from its 2022 time-use survey, among the most recent in the index.",
      standoutFact: "Austria has the smallest gender gap of any country with survey data: women work about 3.5 minutes a day more than men in total.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Austria",
      image: { src: `${IMG}/austria.webp`, width: 1200, height: 858, alt: "The Donaukanal in Vienna, seen from Schwedenbrücke", author: "Sharon Hahn Darlin", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Wien_(Vienna),_Austria_%F0%9F%87%A6%F0%9F%87%B9_-_Donaukanal,_viewed_from_Schwedenbr%C3%BCcke.jpg", caption: "Donaukanal, Vienna, Austria." },
    },
    {
      rank: 5,
      name: "Netherlands",
      earnings: "7.33 / 10",
      category: "Europe",
      origin: "Time off: 15.45 hours a day · Gender gap: −4.8 minutes (2016)",
      blurb: "Full-time workers in the Netherlands have about 15.4 hours a day of time off, according to its 2016 time-use survey.",
      standoutFact: "The Netherlands is one of only three countries with survey data where women work fewer total minutes a day than men, along with Norway and New Zealand.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Netherlands",
      image: { src: `${IMG}/netherlands.webp`, width: 1200, height: 633, alt: "A tree-lined canal in Amsterdam in summer", author: "Diliff", license: "CC BY 2.5", licenseUrl: "https://creativecommons.org/licenses/by/2.5", sourceUrl: "https://commons.wikimedia.org/wiki/File:Amsterdam_Canals_-_July_2006.jpg", caption: "A canal in Amsterdam, Netherlands." },
    },
    {
      rank: 4,
      name: "France",
      earnings: "7.67 / 10",
      category: "Europe",
      origin: "Time off: 16.20 hours a day · Gender gap: +27.0 minutes (2009)",
      blurb: "France's full-time workers have about 16.2 hours a day for leisure and personal care, the second-most of any country with survey data, after Italy.",
      standoutFact: "Women in France work about 27 minutes a day more than men in total, which holds its score below the top three.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/France",
      image: { src: `${IMG}/france.webp`, width: 1200, height: 684, alt: "Pavillon de Flore seen from the Tuileries Garden in Paris", author: "Ali Sabbagh", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Pavillon_de_Flore_from_the_Tuileries_Garden,_Paris_5_November_2019.jpg", caption: "Tuileries Garden, Paris, France." },
    },
    {
      rank: 3,
      name: "Iceland",
      earnings: "7.81 / 10",
      category: "Europe",
      origin: "Both indicators estimated by the OECD",
      blurb: "Iceland scores 7.81, but the OECD's data file has no survey values for either indicator, so its third place rests on OECD estimates.",
      standoutFact: "Iceland is 0.29 points behind Denmark and 0.14 points ahead of France.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Iceland",
      image: { src: `${IMG}/iceland.webp`, width: 1200, height: 800, alt: "A pond and trees in Reykjavík Botanic Garden", author: "Szilas", license: "Public domain", sourceUrl: "https://commons.wikimedia.org/wiki/File:Reykjav%C3%ADk_Botanic_Garden_2014-08-02.jpg", caption: "Reykjavík Botanic Garden, Iceland." },
    },
    {
      rank: 2,
      name: "Denmark",
      earnings: "8.10 / 10",
      category: "Europe",
      origin: "Both indicators estimated by the OECD",
      blurb: "Denmark scores 8.10, second in the OECD. Its score rests on OECD estimates, because the data file has no survey values for either indicator.",
      standoutFact: "Denmark is 0.29 points behind Norway.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Denmark",
      image: { src: `${IMG}/denmark.webp`, width: 1200, height: 778, alt: "Boats and colourful houses along Nyhavn at sunset", author: "Moahim", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:2018_-_Nyhavn_on_sunset.jpg", caption: "Nyhavn, Copenhagen, Denmark." },
    },
    {
      rank: 1,
      name: "Norway",
      earnings: "8.39 / 10",
      category: "Europe",
      origin: "Time off: 15.67 hours a day · Gender gap: −23.7 minutes (2010)",
      blurb: "Norway has the best work-life balance score in the OECD, 8.39 out of 10. Its full-time workers have about 15.7 hours a day of time off, according to its 2010 time-use survey.",
      standoutFact: "Norway has the most even split of any country with survey data: women work about 24 fewer minutes a day than men when paid and unpaid work are combined.",
      sourceTag: SRC,
      wikipediaUrl: "https://en.wikipedia.org/wiki/Norway",
      image: { src: `${IMG}/norway.webp`, width: 1200, height: 906, alt: "Aker Brygge waterfront and Akershus Fortress in Oslo at dusk", author: "Geir Hval (www.MacWhale.eu)", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Aker_Brygge_Akershus_Festning_Pipervika_Oslo_Norway_(2021.03.17).jpg", caption: "Aker Brygge and Akershus Fortress, Oslo, Norway." },
    },
  ],

  extraTable: {
    title: "How the other 28 OECD countries rank",
    intro: "Work-life balance scores for the rest of the OECD. Countries marked * have no survey data for either indicator in the OECD's file, so their scores rest on OECD estimates.",
    nameLabel: "Country",
    valueLabel: "Score",
    rows: [
      { rank: "11", name: "Japan", value: "6.37" },
      { rank: "12", name: "New Zealand", value: "6.32" },
      { rank: "13", name: "Italy", value: "6.09" },
      { rank: "14", name: "Luxembourg", value: "5.89" },
      { rank: "15", name: "United States", value: "5.63" },
      { rank: "16", name: "United Kingdom", value: "5.52" },
      { rank: "17", name: "Slovenia*", value: "5.42" },
      { rank: "18", name: "Finland", value: "5.42" },
      { rank: "19", name: "Canada", value: "5.40" },
      { rank: "20", name: "Korea", value: "5.27" },
      { rank: "21", name: "Türkiye", value: "5.27" },
      { rank: "22", name: "Czechia*", value: "5.18" },
      { rank: "23", name: "Spain", value: "5.13" },
      { rank: "24", name: "Poland", value: "4.96" },
      { rank: "25", name: "Australia", value: "4.90" },
      { rank: "26", name: "Israel*", value: "4.77" },
      { rank: "27", name: "Chile*", value: "4.70" },
      { rank: "28", name: "Ireland", value: "4.69" },
      { rank: "29", name: "Hungary", value: "4.35" },
      { rank: "30", name: "Greece", value: "4.11" },
      { rank: "31", name: "Estonia", value: "4.01" },
      { rank: "32", name: "Colombia*", value: "3.82" },
      { rank: "33", name: "Costa Rica*", value: "3.81" },
      { rank: "34", name: "Mexico*", value: "3.37" },
      { rank: "35", name: "Portugal*", value: "2.84" },
      { rank: "36", name: "Lithuania*", value: "2.80" },
      { rank: "37", name: "Latvia*", value: "2.49" },
      { rank: "38", name: "Slovak Republic*", value: "2.49" },
    ],
    note: "Scores shown to two decimals; ranks follow the OECD's unrounded scores, so countries with the same rounded score (for example Slovenia and Finland) are not tied. Luxembourg's time-off figure is also an OECD estimate.",
  },

  keyTakeaway: {
    stat: "8.39",
    label: "Norway's work-life balance score out of 10, the highest in the OECD",
    comparisonStat: "5.39",
    comparisonLabel: "Average score across all 38 OECD countries (Viszlyn calculation); Canada scores 5.40",
    note: "The two indicators can pull in opposite directions. Italy's full-time workers have the most time off of any country with survey data, 16.47 hours a day, but Italian women work about 89 minutes a day more than men in total, the largest gap measured, so Italy ranks only 13th. Canada is the reverse: little time off, but one of the most even splits between women and men.",
  },

  sourceNote: {
    dataPeriod: "OECD Better Life Index, 2025 update; underlying time-use surveys from 2005 to 2022",
    lastUpdated: "December 17, 2026",
    sources:
      "OECD (2025), Better Life Index, Work-life balance dimension, OECD Well-being Data Monitor (data file as published, accessed December 17, 2026); indicator definitions from the OECD How's Life? Well-being Database.",
    methodology:
      "Countries are ranked by the OECD's published work-life balance score (0 to 10) in the 2025 Better Life Index, exactly as published; scores are shown to two decimals. The OECD builds the score from two headline indicators: time off (hours per day spent on leisure and personal care by people in full-time employment) and the gender gap in total hours worked (the difference in minutes per day between the total paid and unpaid work of women and men aged 15 to 64, calculated as women's time minus men's). Each indicator is rescaled from 0 to 10 using the lowest and highest values among the 38 OECD countries, with the gender gap reversed so a smaller gap scores higher; the dimension score is the simple average of the two. Missing indicator values are estimated by the OECD before scoring. Indicator values and survey years shown in the entries are those behind the published 2025 scores; some countries have since released newer time-use data. The OECD average score (5.39) and comparisons between countries are Viszlyn calculations. India and other non-OECD countries are not covered. The OECD notes that different versions of the Better Life Index are not comparable.",
    sourceLinks: [
      { label: "OECD Better Life Index, 2025 (primary source)", href: BLI },
      { label: "OECD Well-being Data Monitor", href: "https://www.oecd.org/en/data/tools/well-being-data-monitor.html" },
      { label: "OECD: How's Life? 2024 (headline indicators for work-life balance)", href: "https://www.oecd.org/en/publications/how-s-life-2024_90ba854a-en/full-report/component-3.html" },
      { label: "OECD Better Life Index data file (GitHub)", href: "https://github.com/wise-oecd/wise-better-life-index" },
    ],
  },

  faqItems: [
    {
      question: "Which country has the best work-life balance?",
      answer:
        "Norway, with a score of 8.39 out of 10 in the OECD's 2025 Better Life Index. Denmark (8.10) and Iceland (7.81) follow, though both of their scores rest on OECD estimates rather than survey data.",
    },
    {
      question: "Where does Canada rank for work-life balance?",
      answer:
        "Canada ranks 19th of 38 OECD countries, with a score of 5.40, almost exactly the OECD average. Canadian full-time workers have relatively little time off, about 14.57 hours a day, but the gap between women's and men's total work is one of the smallest measured.",
    },
    {
      question: "Does the US have good work-life balance?",
      answer:
        "The United States ranks 15th of 38, with a score of 5.63, slightly above the OECD average. Its full-time workers have about 14.74 hours a day of time off, and women work about 6.5 minutes a day more than men in total (2022 data).",
    },
    {
      question: "Is India in the OECD Better Life Index?",
      answer:
        "No. The Better Life Index covers only the 38 OECD member countries, and India is not an OECD member, so it has no work-life balance score in this ranking.",
    },
    {
      question: "Why did Italy and Denmark top older work-life balance rankings?",
      answer:
        "Older versions of the Better Life Index used different indicators, including the share of employees working very long hours. The 2025 update uses time off and the gender gap in total work instead, and the OECD says the versions are not comparable. Italy now ranks 13th, mainly because of its large gender gap.",
    },
  ],

  relatedLinks: [
    { title: "The 15 Countries Where People Live the Longest", href: "/rankings/longest-life-expectancy-countries-2026" },
    { title: "The 20 Countries with the Highest GDP Per Capita in 2026", href: "/rankings/richest-countries-gdp-per-capita-2026" },
    { title: "The 10 Highest National Minimum Wages Among Countries Reviewed in 2026", href: "/rankings/highest-minimum-wage-by-country-2026" },
  ],
};
