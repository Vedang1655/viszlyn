import { RankingArticle } from "./types";

const SRC = "UNESCO Institute for Statistics, inbound internationally mobile tertiary students (latest year per country)";
const IMG = "/rankings/countries-most-international-students-2026";

export const countriesMostInternationalStudents2026: RankingArticle = {
  slug: "countries-most-international-students-2026",

  metaTitle: "The 10 Countries With the Most International Students (2026) | Viszlyn",
  metaDescription:
    "The US hosts the most international tertiary students, followed by the UK, Australia and Canada. China and India are the world's biggest sources of students studying abroad.",
  ogTitle: "The 10 Countries With the Most International Students (2026)",
  ogDescription:
    "Canada is No. 4, and about 4 in 10 of its international students are from India. India sends 953,177 students abroad but hosts only 45,700. UNESCO's data, ranked.",
  twitterTitle: "Ranked: Where the World's International Students Go (2026)",
  twitterDescription:
    "US 956,923. UK 721,041. Australia 580,287. Canada 480,645. And the biggest senders: China and India.",

  eyebrow: "World",
  title: "The 10 Countries With the Most International Students (2026)",
  dek: "The United States hosts the most international tertiary students, followed by the UK, Australia and Canada. Meanwhile, China and India together send an estimated 2.1 million students abroad.",
  publishedDate: "December 2, 2026",
  lastUpdated: "December 2, 2026",
  dataPeriod: "UNESCO Institute for Statistics, November 2026 data release (latest year per country, 2023 to 2025)",
  heroImage: {
    src: "/heroes/countries-most-international-students-2026.webp",
    ogSrc: "/heroes/countries-most-international-students-2026-og.png",
    alt: "An airport arrivals board ranking the countries with the most international university students: United States 956,923 (2023), United Kingdom 721,041, Australia 580,287, Canada 480,645, Germany 438,260, Russia 401,861 (2025), Türkiye 336,372, France 284,865, UAE 270,050 (2025) and China 195,768 (2025). A departures panel shows the biggest senders: China 1.14 million, India 953,000, Pakistan 143,000.",
  },

  quickAnswer:
    "The United States hosts the most international university students: 956,923 in 2023, according to the UNESCO Institute for Statistics. The United Kingdom is second (721,041 in 2024), Australia third (580,287) and Canada fourth (480,645). The biggest senders are China, with an estimated 1,142,554 students abroad, and India, with an estimated 953,177.",
  introParagraph:
    "This ranking uses UNESCO's measure of internationally mobile tertiary students (university and college level, ISCED levels 5 to 8). The measure is designed to count students who move across an international border to study. Countries do not all report mobility in the same way, however: the United States, Canada and Türkiye report foreign students by citizenship, and those figures may include people who are not internationally mobile in the strict sense, so comparisons should be treated with some caution. These are also the latest figures in UNESCO's November 2026 release, not a snapshot of one common year: each entry shows its year, from 2023 to 2025.",
  calloutBox: {
    label: "How many international students does Canada have?",
    body: "On UNESCO's measure, Canada hosts 480,645 international university and college students, No. 4 in the world and about 1 in 4 of its tertiary students (24.68%). Students from India are the largest group, at 189,018. Canada's government counts a different, bigger number: 996,375 people held a study permit on December 31, 2024 (IRCC). That includes school and language-program students, so it can't be compared with the UNESCO figure, and IRCC's own reports give slightly different totals.",
  },

  chartTitle: "International university students hosted (latest year per country)",
  chartSource: "UNESCO Institute for Statistics, inbound internationally mobile tertiary students",
  chartTapNote: "Tap any country to see its details and data year below.",
  entryValueLabel: "International students:",
  chartItems: [
    { rank: 1, name: "United States", value: "956,923", raw: 956923, countries: [{ name: "United States", flagCode: "us" }] },
    { rank: 2, name: "United Kingdom", value: "721,041", raw: 721041, countries: [{ name: "United Kingdom", flagCode: "gb" }] },
    { rank: 3, name: "Australia", value: "580,287", raw: 580287, countries: [{ name: "Australia", flagCode: "au" }] },
    { rank: 4, name: "Canada", value: "480,645", raw: 480645, countries: [{ name: "Canada", flagCode: "ca" }] },
    { rank: 5, name: "Germany", value: "438,260", raw: 438260, countries: [{ name: "Germany", flagCode: "de" }] },
    { rank: 6, name: "Russia", value: "401,861", raw: 401861, countries: [{ name: "Russia", flagCode: "ru" }] },
    { rank: 7, name: "Türkiye", value: "336,372", raw: 336372, countries: [{ name: "Türkiye", flagCode: "tr" }] },
    { rank: 8, name: "France", value: "284,865", raw: 284865, countries: [{ name: "France", flagCode: "fr" }] },
    { rank: 9, name: "United Arab Emirates", value: "270,050", raw: 270050, countries: [{ name: "United Arab Emirates", flagCode: "ae" }] },
    { rank: 10, name: "China", value: "195,768", raw: 195768, countries: [{ name: "China", flagCode: "cn" }] },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "China",
      earnings: "195,768 students",
      category: "Asia",
      origin: "2025 · 0.33% of tertiary students",
      blurb:
        "China hosts 195,768 international university students on UNESCO's count, under 1% of its huge student population.",
      standoutFact:
        "China is No. 10 as a host but No. 1 as a sender: an estimated 1,142,554 Chinese students study abroad, more than from any other country.",
      sourceTag: SRC,
      countries: [{ name: "China", flagCode: "cn" }],
      image: { src: `${IMG}/china.webp`, width: 1200, height: 900, alt: "Boya Tower above Weiming Lake on the Peking University campus", author: "2502project", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:%E5%8D%9A%E9%9B%85%E5%A1%94.jpg", caption: "Boya Tower and Weiming Lake, Peking University." },
    },
    {
      rank: 9,
      name: "United Arab Emirates",
      earnings: "270,050 students",
      category: "Middle East",
      origin: "2025 · 69.80% of tertiary students",
      blurb:
        "The United Arab Emirates hosts 270,050 international university students.",
      standoutFact:
        "About 7 in 10 university students in the UAE (69.80%) come from abroad, by far the highest share in the top 10.",
      sourceTag: SRC,
      countries: [{ name: "United Arab Emirates", flagCode: "ae" }],
      image: { src: `${IMG}/uae.webp`, width: 1200, height: 900, alt: "The NYU Abu Dhabi campus on Saadiyat Island, with palm trees", author: "Andresmh", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:NYUAbuDhabiSaadiyat.jpg", caption: "NYU Abu Dhabi, Saadiyat Island." },
    },
    {
      rank: 8,
      name: "France",
      earnings: "284,865 students",
      category: "Europe",
      origin: "2024 · 9.89% of tertiary students",
      blurb:
        "France hosts 284,865 internationally mobile tertiary students on UNESCO's measure.",
      standoutFact:
        "France's broader official count is around 430,000. It uses a different definition and coverage from UNESCO's internationally mobile tertiary-student series, so the two figures are not directly comparable.",
      sourceTag: SRC,
      countries: [{ name: "France", flagCode: "fr" }],
      image: { src: `${IMG}/france.webp`, width: 1200, height: 800, alt: "The facade and clock of the Sorbonne chapel in Paris", author: "Dietmar Rabich", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Paris,_Sainte-Ursule_de_la_Sorbonne_--_2014_--_1660.jpg", caption: "The Sorbonne, Paris." },
    },
    {
      rank: 7,
      name: "Türkiye",
      earnings: "336,372 students",
      category: "Europe and Asia",
      origin: "2024 · 4.75% of tertiary students",
      blurb:
        "Türkiye hosts 336,372 international university students.",
      standoutFact:
        "Türkiye is the fastest climber in the top 10: its count more than doubled, from 154,505 in 2019 to 336,372 in 2024.",
      sourceTag: SRC,
      countries: [{ name: "Türkiye", flagCode: "tr" }],
      image: { src: `${IMG}/turkiye.webp`, width: 1200, height: 960, alt: "The ornate main gate of Istanbul University in Beyazıt", author: "Medelam", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Istanbul_University_Entrance_Gate,_2025.jpg", caption: "Istanbul University main gate, Beyazıt." },
    },
    {
      rank: 6,
      name: "Russia",
      earnings: "401,861 students",
      category: "Europe and Asia",
      origin: "2025 · 4.94% of tertiary students",
      blurb:
        "Russia hosts 401,861 international university students, on UNESCO's latest figure for 2025.",
      standoutFact:
        "The 2025 figure is the latest UNESCO observation for Russia; there is no 2024 figure, and its 2023 count was 336,453.",
      sourceTag: SRC,
      countries: [{ name: "Russia", flagCode: "ru" }],
      image: { src: `${IMG}/russia.webp`, width: 1200, height: 800, alt: "The main building of Moscow State University", author: "Suicasmo", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Main_building_of_Moscow_State_University_20190430-2.jpg", caption: "Moscow State University." },
    },
    {
      rank: 5,
      name: "Germany",
      earnings: "438,260 students",
      category: "Europe",
      origin: "2024 · 13.39% of tertiary students",
      blurb:
        "Germany hosts 438,260 international university students, the most in continental Europe.",
      standoutFact:
        "Germany's number is up from 333,233 in 2019. Indian students are its largest group, according to the OECD.",
      sourceTag: SRC,
      countries: [{ name: "Germany", flagCode: "de" }],
      image: { src: `${IMG}/germany.webp`, width: 1200, height: 801, alt: "The main building of LMU Munich in winter snow", author: "Flocci Nivis", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:20230122_Hauptgeb%C3%A4ude_der_Ludwig-Maximilians-Universit%C3%A4t_M%C3%BCnchen.jpg", caption: "Ludwig-Maximilians-Universität (LMU) Munich." },
    },
    {
      rank: 4,
      name: "Canada",
      earnings: "480,645 students",
      category: "North America",
      origin: "2024 · 24.68% of tertiary students",
      blurb:
        "Canada hosts 480,645 international university and college students, about 1 in 4 of all its tertiary students (24.68%).",
      standoutFact:
        "Students from India make up about 4 in 10 of them: 189,018 on UNESCO's data, Canada's largest group by far.",
      sourceTag: SRC,
      countries: [{ name: "Canada", flagCode: "ca" }],
      image: { src: `${IMG}/canada.webp`, width: 1200, height: 894, alt: "The neoclassical Arts Building at McGill University, Montreal", author: "Daniel Vorndran / DXR", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Arts_Building,_McGill_University,_Montr%C3%A9al,_East_view_20170410_1.jpg", caption: "Arts Building, McGill University, Montreal." },
    },
    {
      rank: 3,
      name: "Australia",
      earnings: "580,287 students",
      category: "Oceania",
      origin: "2024 · 31.63% of tertiary students",
      blurb:
        "Australia hosts 580,287 international university students.",
      standoutFact:
        "Almost 1 in 3 tertiary students in Australia (31.63%) is international, the highest share among the four big English-speaking hosts (the US, UK, Canada and Australia).",
      sourceTag: SRC,
      countries: [{ name: "Australia", flagCode: "au" }],
      image: { src: `${IMG}/australia.webp`, width: 1200, height: 797, alt: "The Old Arts Building clock tower at the University of Melbourne", author: "Donaldytong", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Old_Arts_Building.jpg", caption: "Old Arts Building, University of Melbourne." },
    },
    {
      rank: 2,
      name: "United Kingdom",
      earnings: "721,041 students",
      category: "Europe",
      origin: "2024 · 22.71% of tertiary students",
      blurb:
        "The United Kingdom hosts 721,041 international university students.",
      standoutFact:
        "More than 1 in 5 university students in the UK (22.71%) is international, and India is its largest source country, according to the OECD.",
      sourceTag: SRC,
      countries: [{ name: "United Kingdom", flagCode: "gb" }],
      image: { src: `${IMG}/uk.webp`, width: 1200, height: 900, alt: "King's College Chapel, Cambridge, seen across the lawns of the Backs", author: "Sandra Humphrey", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:King%27s_College_Chapel,_Cambridge_-_Over_the_Backs_-_geograph.org.uk_-_3999954.jpg", caption: "King's College Chapel, Cambridge." },
    },
    {
      rank: 1,
      name: "United States",
      earnings: "956,923 students",
      category: "North America",
      origin: "2023 · 5.30% of tertiary students",
      blurb:
        "The United States hosts more international university students than any other country: 956,923 on UNESCO's latest figure, for 2023.",
      standoutFact:
        "Even so, international students are only about 1 in 20 of all US tertiary students (5.30%), because the American system is so large.",
      sourceTag: SRC,
      countries: [{ name: "United States", flagCode: "us" }],
      image: { src: `${IMG}/usa.webp`, width: 1200, height: 798, alt: "Killian Court and the Great Dome at MIT, Cambridge, Massachusetts", author: "Madcoverboy", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:MIT_Killian_Court.jpg", caption: "Killian Court, MIT." },
    },
  ],

  keyTakeaway: {
    stat: "953,177",
    label: "Indian students studying abroad (2024, UNESCO estimate), second only to China (1,142,554)",
    comparisonStat: "45,700",
    comparisonLabel: "International students hosted by India (2023)",
    note: "By our calculation, India sends about 21 times as many students abroad as it hosts (comparing its 2024 outbound estimate with its 2023 inbound figure). Its students' top destinations are the United States (223,117), Canada (189,018), the United Kingdom (164,378) and Australia (110,651). After China and India, the biggest senders are Pakistan (142,512), Nigeria (141,436) and Nepal (139,043).",
  },

  sourceNote: {
    dataPeriod: "UNESCO Institute for Statistics bulk data, November 2026 release; latest year per country (United States 2023; Russia, UAE and China 2025; others 2024)",
    lastUpdated: "December 2, 2026",
    sources:
      "UNESCO Institute for Statistics (UIS): total inbound internationally mobile tertiary students, inbound mobility rate, outbound mobile students (UIS estimates) and students from India by host country; cross-checked against OECD Education at a Glance 2026 (Indicator B4) and, for the United States, IIE Open Doors. Canada's study permit figure: IRCC open data.",
    methodology:
      "Countries are ranked by the number of inbound internationally mobile tertiary students (ISCED levels 5 to 8) in UNESCO's November 2026 data release. Because countries report in different years, the ranking uses each country's latest available observation, ranging from 2023 to 2025: it is a comparison of the latest published figures, not a same-year snapshot. UNESCO's measure is designed to count students who cross an international border to study; however, the United States, Canada and Türkiye report foreign students by citizenship rather than using the standard measure of mobility, so their figures may include people who are not internationally mobile in the strict sense. The OECD, which uses the same national data, dates Canada's figure to 2023 rather than 2024, and reports a 2024 US figure (about 1.01 million) that is not in UNESCO's release; we use UNESCO's figures throughout. The share of tertiary students is UNESCO's inbound mobility rate for the same country and year. Outbound figures are UNESCO estimates based on student counts reported by destination countries; students in destinations that do not report data may not be fully covered. Other national counts are not interchangeable with this ranking: IIE Open Doors counts about 1.18 million international students in the US for 2024/25 because it includes graduates on Optional Practical Training (OPT); France's broader national count (about 430,000) uses different coverage; and Canada's IRCC total of study permit holders includes students at all levels. Singapore is not ranked because UNESCO's release has no total for it. India's ratio of students sent to students hosted (about 21 times) is our calculation and compares a 2024 figure with a 2023 figure.",
    sourceLinks: [
      { label: "UNESCO Institute for Statistics: data browser", href: "https://data.uis.unesco.org" },
      { label: "UNESCO UIS bulk data, Other Policy Relevant Indicators (November 2026 release, zip)", href: "https://download.uis.unesco.org/bdds/202611/OPRI.zip" },
      { label: "OECD Education at a Glance 2026: What is the profile of international students and how is mobility evolving?", href: "https://www.oecd.org/en/publications/education-at-a-glance-2026_b4968bbc-en/full-report/what-is-the-profile-of-international-students-and-how-is-mobility-evolving_ad1fea9c.html" },
      { label: "IRCC open data: study permit holders on December 31st", href: "https://open.canada.ca/data/en/dataset/90115b00-f9b8-49e8-afa3-b4cff8facaee" },
    ],
  },

  faqItems: [
    {
      question: "Which country has the most international students?",
      answer:
        "The United States, with 956,923 international university students in 2023, according to UNESCO. The United Kingdom is second with 721,041 (2024).",
    },
    {
      question: "How many international students are in Canada?",
      answer:
        "480,645 university and college students on UNESCO's measure, No. 4 in the world and about 1 in 4 of all tertiary students in Canada. The government's count of study permit holders is higher (996,375 at the end of 2024) because it includes every level of study.",
    },
    {
      question: "Which country sends the most students abroad?",
      answer:
        "China, with an estimated 1,142,554 students studying abroad, followed by India with an estimated 953,177. No other country sends more than about 143,000. These are UNESCO estimates built from destination countries' data.",
    },
    {
      question: "Where do Indian students go to study abroad?",
      answer:
        "Mostly to the United States (223,117), Canada (189,018), the United Kingdom (164,378) and Australia (110,651), according to UNESCO's latest figures for each country.",
    },
    {
      question: "Which country has the highest share of international students?",
      answer:
        "In this top 10, the United Arab Emirates: about 7 in 10 of its university students (69.80%) are international. Australia is next at 31.63%.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Most Educated Countries in the World (2026)", href: "/rankings/most-educated-countries-2026" },
    { title: "The 10 Best Countries to Live In (2026)", href: "/rankings/best-countries-to-live-in-2026" },
    { title: "The 10 Most Expensive Countries and Territories for Mobile Data (2026)", href: "/rankings/most-expensive-mobile-data-2026" },
  ],
};
