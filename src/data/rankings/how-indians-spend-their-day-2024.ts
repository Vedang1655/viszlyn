import { RankingArticle } from "./types";

const SRC = "MoSPI, Time Use Survey 2024 (press note, February 25, 2025)";
const IMG = "/rankings/how-indians-spend-their-day-2024";
const PRESS_NOTE_URL = "https://mospi.gov.in/sites/default/files/press_release/PR_TUS_25022025.pdf";
const PIB_URL = "https://pib.gov.in/PressReleasePage.aspx?PRID=2106113";

export const howIndiansSpendTheirDay2024: RankingArticle = {
  slug: "how-indians-spend-their-day-2024",

  metaTitle: "How Indians Spend Their Day: 24 Hours, Ranked (Time Use Survey 2024) | Viszlyn",
  metaDescription:
    "Indians aged 6 and over spend 11h 48m a day on self-care, including sleep, 3 hours on employment and 2h 39m on leisure. Women spend 289 minutes on unpaid housework, men 88. MoSPI Time Use Survey 2024.",
  ogTitle: "How Indians Spend Their 24 Hours",
  ogDescription:
    "11h 48m on self-care and sleep, 3 hours on work, 2h 39m on leisure and media. India's day, ranked from the official Time Use Survey 2024.",
  twitterTitle: "Ranked: How Indians Spend Their Day (Time Use Survey 2024)",
  twitterDescription:
    "Self-care incl. sleep 708 min. Employment 180 min. Leisure 159 min. Housework 129 min. Average per person aged 6+, MoSPI Time Use Survey 2024.",

  eyebrow: "World",
  title: "How Indians Spend Their Day: 24 Hours, Ranked",
  dek: "India's official Time Use Survey followed 454,192 people through a full day. Here is where the average day goes, and how differently it goes for women and men.",
  publishedDate: "December 20, 2026",
  lastUpdated: "December 20, 2026",
  dataPeriod: "January to December 2024; MoSPI Time Use Survey 2024, released February 25, 2025",
  heroImage: {
    src: "/heroes/how-indians-spend-their-day-2024.webp",
    ogSrc: "/heroes/how-indians-spend-their-day-2024-og.png",
    alt: "A 24-hour clock-face ring split by activity for Indians aged 6 and over in 2024: self-care including sleep 11h 48m, employment 3h 00m, leisure, media and sport 2h 39m, household chores 2h 09m, social and religious activities 2h 05m, learning 1h 29m, and caregiving, own-use work and volunteering 51m together.",
  },

  quickAnswer:
    "The average Indian aged 6 and over spends 708 minutes a day (11 hours 48 minutes) on self-care and maintenance, which includes sleeping, eating and personal care. Next come employment and related activities (180 minutes), culture, leisure, mass media and sports (159 minutes), unpaid domestic work for the household (129 minutes) and socializing, community and religious activities (125 minutes), according to the Ministry of Statistics and Programme Implementation's (MoSPI) Time Use Survey 2024. These are averages across everyone, including people who did not do the activity that day.",
  introParagraph:
    "The Time Use Survey asks members of sampled households what they did over the previous 24 hours, from 4 a.m. to 4 a.m., in 48 half-hour slots. MoSPI's National Statistics Office ran it from January to December 2024, covering 139,487 households and 454,192 people aged 6 and over. It is India's second all-India Time Use Survey, after the one in 2019. Activities are sorted into nine groups under the UN's International Classification of Activities for Time Use Statistics (ICATUS 2016). This ranking orders the nine groups by the average minutes per person per day, the measure MoSPI uses to split all 1,440 minutes of the day. Because MoSPI rounds each group to whole minutes, its published figures add up to 1,441. Two other measures appear below: the participation rate (the share of people who did an activity at all that day) and the minutes per participant (the average among only those who did it).",
  calloutBox: {
    label: "The housework gap",
    body: "81.5% of women and girls aged 6 and over did unpaid domestic work for their household on the survey day, against 27.1% of men and boys. Those who did it spent 289 minutes on it if female and 88 minutes if male. Unpaid domestic work took 16.4% of the average female day and 1.7% of the average male day, roughly 236 minutes against 24 minutes (Viszlyn calculation from MoSPI's rounded shares). Paid work runs the other way: 60.8% of males and 20.7% of females took part in employment and related activities.",
  },
  extraCallouts: [
    {
      label: "What changed since 2019",
      body: "Compared with the 2019 survey, the average person aged 6 and over spent more time on employment (180 minutes, up from 164) and on culture, leisure, mass media and sports (159 minutes, up from 143), and less on self-care and maintenance (708 minutes, down from 726). The share of people who did unpaid caregiving for household members rose from 20.7% to 25.9%. Among people aged 15 to 59, 75% of males and 25% of females took part in employment and related activities in 2024, up from 70.9% and 21.8% in 2019, MoSPI reports.",
    },
  ],

  chartTitle: "Average minutes per person per day, by activity (India, age 6+, 2024)",
  chartSource: SRC,
  chartTapNote: "Averages across everyone aged 6 and over, including people who did not do the activity that day. Tap an activity for details.",
  entryValueLabel: "Average per person per day:",
  chartItems: [
    { rank: 1, name: "Self-care and maintenance (incl. sleep)", value: "708 min", raw: 708 },
    { rank: 2, name: "Employment and related activities", value: "180 min", raw: 180 },
    { rank: 3, name: "Culture, leisure, mass media and sports", value: "159 min", raw: 159 },
    { rank: 4, name: "Unpaid domestic work for the household", value: "129 min", raw: 129 },
    { rank: 5, name: "Socializing, community and religious practice", value: "125 min", raw: 125 },
    { rank: 6, name: "Learning", value: "89 min", raw: 89 },
    { rank: 7, name: "Unpaid caregiving for household members", value: "30 min", raw: 30 },
    { rank: 8, name: "Production of goods for own use", value: "20 min", raw: 20 },
    { rank: 9, name: "Unpaid volunteer, trainee and other unpaid work", value: "1 min", raw: 1 },
  ],

  detailedEntries: [
    {
      rank: 9,
      name: "Unpaid volunteer, trainee and other unpaid work",
      earnings: "1 min",
      category: "Unpaid work",
      origin: "1.0% took part; 122 minutes per participant",
      blurb: "Volunteering, unpaid traineeships and other unpaid work average just 1 minute a day across everyone aged 6 and over, because only 1.0% of people did any on the survey day. Those who did spent 122 minutes on it.",
      standoutFact: "Participation fell from 2.4% in 2019 to 1.0% in 2024.",
      sourceTag: SRC,
    },
    {
      rank: 8,
      name: "Production of goods for own use",
      earnings: "20 min",
      category: "Unpaid work",
      origin: "16.8% took part; 116 minutes per participant",
      blurb: "This group covers producing goods for the household's own use rather than for sale, such as growing food or making things for the home. On average it takes 20 minutes a day, down from 26 in 2019.",
      standoutFact: "It is mostly a rural activity: 21.6% of rural people took part, against 6.2% in cities and towns.",
      sourceTag: SRC,
      image: { src: `${IMG}/wheat-field-punjab.webp`, width: 1200, height: 799, alt: "Ripening wheat in a field in Punjab, India", author: "Satpal Dandiwal", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Wheat_in_Punjab,_India.jpg" },
    },
    {
      rank: 7,
      name: "Unpaid caregiving for household members",
      earnings: "30 min",
      category: "Unpaid work",
      origin: "25.9% took part; 116 minutes per participant",
      blurb: "Caring for children, older people and other members of the household takes 30 minutes a day on average, up from 24 in 2019. A quarter of people aged 6 and over (25.9%) did some caregiving on the survey day, up from 20.7%.",
      standoutFact: "34.0% of females and 17.9% of males did unpaid caregiving; female caregivers spent 137 minutes on it, male caregivers 75.",
      sourceTag: SRC,
    },
    {
      rank: 6,
      name: "Learning",
      earnings: "89 min",
      category: "Learning",
      origin: "21.4% took part; 414 minutes per participant",
      blurb: "Studying, attending classes and other learning average 89 minutes a day across everyone aged 6 and over. That average is low because only 21.4% of people aged 6 and over were learning on the survey day; those participants spent 414 minutes on it, almost 7 hours.",
      standoutFact: "Male and female learners spent nearly identical time on it: 415 and 413 minutes.",
      sourceTag: SRC,
      image: { src: `${IMG}/school-building.webp`, width: 1200, height: 800, alt: "A university building at Ahmedabad University, Gujarat", author: "Timothy A. Gonsalves", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:AMSOM_Building_Ahmedabad_University_Gujarat_Jul22_A7C_02063.jpg" },
    },
    {
      rank: 5,
      name: "Socializing, community and religious practice",
      earnings: "125 min",
      category: "Social life",
      origin: "90.3% took part; 138 minutes per participant",
      blurb: "Talking with family and friends, community participation and religious practice take 125 minutes of the average day. Nine in ten people (90.3%) did some of it on the survey day.",
      standoutFact: "Rural participants spent 142 minutes on it, urban participants 131.",
      sourceTag: SRC,
      image: { src: `${IMG}/temple-ghat.webp`, width: 1200, height: 900, alt: "Temple at Kedar Ghat on the Ganges in Varanasi", author: "Dennis G. Jarvis", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Kedar_Ghat_temple_2007_October.jpg" },
    },
    {
      rank: 4,
      name: "Unpaid domestic work for the household",
      earnings: "129 min",
      category: "Unpaid work",
      origin: "54.1% took part; 238 minutes per participant",
      blurb: "Cooking, cleaning, shopping and other unpaid housework for the household average 129 minutes a day across everyone aged 6 and over. Just over half of people (54.1%) did some, but the work is split very unevenly between women and men.",
      standoutFact: "81.5% of females did unpaid domestic work, spending 289 minutes on it; 27.1% of males did, spending 88 minutes.",
      sourceTag: SRC,
      image: { src: `${IMG}/market-produce.webp`, width: 1200, height: 800, alt: "Baskets of vegetables at a market on Havelock Island, Andaman Islands", author: "Vyacheslav Argenberg", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Vegetables_at_vegetable_market,_Havelock_Island,_Andamans.jpg" },
    },
    {
      rank: 3,
      name: "Culture, leisure, mass media and sports",
      earnings: "159 min",
      category: "Leisure",
      origin: "93.0% took part; 171 minutes per participant",
      blurb: "Free time spent on culture, hobbies, games, sports, television, radio, reading and other media averages 159 minutes a day, up from 143 in 2019. That is 11% of the day, against 9.9% in 2019.",
      standoutFact: "Urban participants spent 183 minutes on leisure and media, 18 minutes more than rural participants (165).",
      sourceTag: SRC,
    },
    {
      rank: 2,
      name: "Employment and related activities",
      earnings: "180 min",
      category: "Work",
      origin: "40.9% took part; 440 minutes per participant",
      blurb: "Work for pay or profit, including work in household businesses and farms that sell what they produce, averages 180 minutes a day across everyone aged 6 and over, up from 164 in 2019. The 40.9% of people who worked that day spent 440 minutes on it, or 7 hours 20 minutes.",
      standoutFact: "Urban workers put in 490 minutes, against 417 in rural areas; male workers 473 minutes, female workers 341.",
      sourceTag: SRC,
      image: { src: `${IMG}/railway-station.webp`, width: 1200, height: 675, alt: "Passengers on a platform at Tiruchirappalli Junction railway station, Tamil Nadu", author: "Manukrishnan80", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Tiruchirappalli_Junction_railway_station_(11225).jpg" },
    },
    {
      rank: 1,
      name: "Self-care and maintenance (incl. sleep)",
      earnings: "708 min",
      category: "Self-care",
      origin: "Everyone takes part; 49.2% of the day",
      blurb: "Sleeping, eating and drinking, personal hygiene and other self-care take 708 minutes, or 11 hours 48 minutes, of the average day: just under half of it. MoSPI's summary tables do not split out sleep on its own, so this figure covers all self-care together.",
      standoutFact: "Self-care time fell 18 minutes from 2019, when it was 726 minutes. Males spent 710 minutes on it, females 706.",
      sourceTag: SRC,
    },
  ],

  extraTable: {
    title: "Share of the day, men and women (age 6+, 2024)",
    intro: "Percentage of the average 24-hour day spent on each activity, by sex. MoSPI's Table 3; each column adds up to 100%.",
    nameLabel: "Activity",
    valueLabel: "Male",
    secondaryLabel: "Female",
    rows: [
      { rank: "1", name: "Self-care and maintenance", value: "49.3%", secondary: "49.0%" },
      { rank: "2", name: "Employment and related activities", value: "19.9%", secondary: "4.9%" },
      { rank: "3", name: "Culture, leisure, mass media and sports", value: "11.7%", secondary: "10.3%" },
      { rank: "4", name: "Unpaid domestic work", value: "1.7%", secondary: "16.4%" },
      { rank: "5", name: "Socializing, community and religion", value: "8.6%", secondary: "8.8%" },
      { rank: "6", name: "Learning", value: "6.5%", secondary: "5.8%" },
      { rank: "7", name: "Unpaid caregiving", value: "0.9%", secondary: "3.3%" },
      { rank: "8", name: "Production of goods for own use", value: "1.3%", secondary: "1.5%" },
      { rank: "9", name: "Unpaid volunteer and other unpaid work", value: "0.1%", secondary: "0.1%" },
    ],
    note: "Rank follows the overall ranking above. Source: MoSPI, Time Use Survey 2024, Table 3.",
  },

  keyTakeaway: {
    stat: "11h 48m",
    label: "Average daily time on self-care and maintenance, including sleep, for Indians aged 6 and over (2024)",
    comparisonStat: "3h 00m",
    comparisonLabel: "Average daily time on employment, across everyone aged 6+, working that day or not",
    note: "Among people who worked on the survey day, the average was 440 minutes (7h 20m). Among women who did unpaid domestic work, it was 289 minutes (4h 49m).",
  },

  sourceNote: {
    dataPeriod: "January to December 2024, compared with January to December 2019",
    lastUpdated: "December 20, 2026",
    sources:
      "Ministry of Statistics and Programme Implementation (MoSPI), National Statistics Office: Press note, Time Use Survey (TUS) (January to December 2024), February 25, 2025, Tables 1 to 3 and Figures 1 and 2; and the Press Information Bureau release of the same date.",
    methodology:
      "The survey covered 139,487 households (83,247 rural, 56,240 urban) and 454,192 people aged 6 and over across India. Each person reported their activities over the 24 hours from 4 a.m. on the day before the interview, in 48 slots of 30 minutes. Activities lasting at least 10 minutes in a slot were recorded, up to three per slot, and coded under ICATUS 2016. The ranking uses MoSPI's average minutes per person per day (all persons aged 6 and over, rural and urban combined). Because MoSPI rounds each group to whole minutes, the nine published figures add up to 1,441 minutes; they are shown as published. Participation rates and minutes per participant are MoSPI's and count simultaneous activities, so they are not meant to add up to 24 hours. Minutes for women and men converted from MoSPI's percentage shares are Viszlyn calculations and approximate. Hours-and-minutes conversions are Viszlyn's.",
    sourceLinks: [
      { label: "MoSPI: Press note, Time Use Survey (January to December 2024)", href: PRESS_NOTE_URL },
      { label: "Press Information Bureau: Time Use Survey 2024 key highlights", href: PIB_URL },
    ],
  },

  faqItems: [
    {
      question: "How many hours do Indians sleep?",
      answer:
        "MoSPI's summary tables do not publish sleep on its own. Sleep is counted in self-care and maintenance, together with eating, personal hygiene and similar activities, which took 708 minutes (11 hours 48 minutes) a day on average for people aged 6 and over in 2024.",
    },
    {
      question: "How many hours a day do Indians work?",
      answer:
        "Among people aged 6 and over who did employment and related activities on the survey day (40.9% of them), the average was 440 minutes, or 7 hours 20 minutes. Spread across everyone aged 6 and over, working or not, it was 180 minutes.",
    },
    {
      question: "How much housework do Indian women do compared with men?",
      answer:
        "In 2024, 81.5% of females aged 6 and over did unpaid domestic work for their household, spending 289 minutes on it on average. Among males, 27.1% did, spending 88 minutes. Among women aged 15 to 59, participants spent about 305 minutes, down from 315 in 2019, MoSPI reports.",
    },
    {
      question: "How much free time do Indians have?",
      answer:
        "Culture, leisure, mass media and sports took 159 minutes a day on average in 2024, or 11% of the day, up from 143 minutes (9.9%) in 2019. Socializing, community participation and religious practice took a further 125 minutes.",
    },
    {
      question: "What is the Time Use Survey?",
      answer:
        "It is a national household survey by MoSPI's National Statistics Office that records what people aged 6 and over did over a full 24-hour day. The 2024 survey, run from January to December 2024, is India's second, after 2019. Its main purpose is to measure paid and unpaid work by men and women.",
    },
    {
      question: "Why are there two different figures for each activity?",
      answer:
        "MoSPI publishes the average per person (across everyone, including people who did not do the activity) and the average per participant (only people who did it). For employment, that is 180 minutes per person but 440 minutes per participant, because only 40.9% of people aged 6 and over worked on the survey day.",
    },
  ],

  relatedLinks: [
    { title: "How Much Do People Spend Every Month in Each Indian State?", href: "/rankings/monthly-spending-by-indian-state-2023-24" },
    { title: "The 10 Countries With the Best Work-Life Balance (OECD Better Life Index)", href: "/rankings/best-work-life-balance-countries-oecd" },
    { title: "The 10 Most Populous Cities in India", href: "/rankings/india-most-populous-cities-2026" },
    { title: "The 10 Indian States With the Highest Debt (2025-26)", href: "/rankings/indian-states-highest-debt-2025-26" },
    { title: "The 15 Countries Where People Live the Longest", href: "/rankings/longest-life-expectancy-countries-2026" },
  ],
};
