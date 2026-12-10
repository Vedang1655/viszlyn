import { RankingArticle } from "./types";

// The 10 countries with the most Nobel Prize laureates, by country of birth (present-day borders),
// all prizes 1901–2026 including the Sveriges Riksbank Prize in Economic Sciences.
// Source: NobelPrize.org laureate data (official Nobel Prize API, api.nobelprize.org/2.1, pulled 2026-12-09).
// Counting: individuals only (28 organizations have no birth country); each person counted once
// (5 double winners). James A. Robinson (2024) has only a birth year on his facts page / in the API, but
// NobelPrize.org's 2024 Nobel Prize lesson slides give "Born: 1960, United Kingdom", so he counts for the UK.
// 2 recent laureates (Gurnah 2021, Martinis 2025) have no birthplace on NobelPrize.org and are not counted.
// Viszlyn calculation: NobelPrize.org lists Scotland (11) and Northern Ireland (5) as separate
// present-day countries but Wales under "United Kingdom"; all are counted for the United Kingdom here.
// Likewise Faroe Islands (1) -> Denmark and Guadeloupe (1) -> France. None of this changes the top 10's order.

const IMG = "/rankings/nobel-prizes-by-country-2026";
const NP = "NobelPrize.org laureate data, prizes 1901–2026";
const BYSA4 = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const BYSA3 = { license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" };
const c = (name: string, flagCode: string) => [{ name, flagCode }];

export const nobelPrizesByCountry2026: RankingArticle = {
  slug: "nobel-prizes-by-country-2026",

  metaTitle: "The 10 Countries With the Most Nobel Prize Winners (2026) | Viszlyn",
  metaDescription:
    "299 Nobel laureates were born in the United States, nearly three times as many as No. 2, the United Kingdom (111). The 10 countries with the most Nobel Prize winners by country of birth, 1901–2026, including Canada at No. 9.",
  ogTitle: "The 10 Countries With the Most Nobel Prize Winners",
  ogDescription:
    "The US leads with 299 laureates born there, then the UK (111), Germany (86) and France (65). Canada is No. 9 with 23, including 2026 literature laureate Anne Carson.",
  twitterTitle: "The 10 Countries With the Most Nobel Prize Winners",
  twitterDescription:
    "Where were Nobel Prize winners born? The US, UK, Germany and France lead. See all 10, with Canada's 23 laureates.",

  eyebrow: "World",
  title: "The 10 Countries With the Most Nobel Prize Winners",
  dek: "Ranked by where each laureate was born, using today's borders, across every Nobel Prize from 1901 to 2026. The United States is far ahead, and Canada makes the top 10.",
  publishedDate: "December 9, 2026",
  lastUpdated: "December 9, 2026",
  dataPeriod: "Nobel Prizes 1901–2026 (NobelPrize.org data, December 2026)",
  heroImage: {
    src: "/heroes/nobel-prizes-by-country-2026-full.webp",
    ogSrc: "/heroes/nobel-prizes-by-country-2026-og.png",
    alt: "Gold medals sized by the number of Nobel laureates born in each country: United States 299, United Kingdom 111, Germany 86, France 65, Japan 31, Sweden 30, Russia 29, Poland 28, Canada 23, and Italy and the Netherlands tied on 20.",
  },

  quickAnswer:
    "The United States has the most Nobel Prize winners: 299 laureates were born there, according to NobelPrize.org data covering every prize from 1901 to 2026. The United Kingdom is second with 111, followed by Germany (86) and France (65). Japan, Sweden, Russia, Poland and Canada complete the top 9, and Italy and the Netherlands tie for No. 10 with 20 each.",
  introParagraph:
    "Counting Nobel Prizes by country is harder than it looks, because many laureates were born in one country and did their prize-winning work in another. This ranking uses one simple rule: each person counts for the country where they were born, as that place is named on the map today. A scientist born in Breslau, then in Germany, counts for Poland, because the city is now Wrocław. Only people are counted, not organizations, and each person counts once even if they won twice. The five people who won two prizes are Marie Curie, John Bardeen, Linus Pauling, Frederick Sanger and K. Barry Sharpless. In total, 998 laureates with a recorded birth country were born in 82 present-day countries, and the 11 countries in this top 10 account for 742 of them (74.3%, a Viszlyn calculation).",
  calloutBox: {
    label: "Canada: No. 9, with 23 laureates",
    body: "23 Nobel laureates were born in Canada, from Frederick G. Banting (Physiology or Medicine, 1923, born in Alliston, Ontario) to Anne Carson (Literature, 2026, born in Toronto). Montreal is the birthplace of four of them. Using a different measure, 10 laureates had a Canadian institution listed as their affiliation at the time of the award (a Viszlyn count from NobelPrize.org affiliation records, not a count of Canadian-born laureates). One is Geoffrey Hinton (Physics, 2024, University of Toronto), who was born in London.",
  },

  chartTitle: "Nobel Prize Laureates by Country of Birth, 1901–2026",
  chartSource: "NobelPrize.org laureate data (birth country, present-day borders); UK includes Scotland and Northern Ireland (Viszlyn calculation)",
  chartTapNote: "Tap any country to jump to its details below.",
  entryValueLabel: "Laureates born there:",
  openEntries: 11,
  chartItems: [
    { rank: 1, name: "United States", value: "299", raw: 299, countries: c("United States", "us") },
    { rank: 2, name: "United Kingdom", value: "111", raw: 111, countries: c("United Kingdom", "gb") },
    { rank: 3, name: "Germany", value: "86", raw: 86, countries: c("Germany", "de") },
    { rank: 4, name: "France", value: "65", raw: 65, countries: c("France", "fr") },
    { rank: 5, name: "Japan", value: "31", raw: 31, countries: c("Japan", "jp") },
    { rank: 6, name: "Sweden", value: "30", raw: 30, countries: c("Sweden", "se") },
    { rank: 7, name: "Russia", value: "29", raw: 29, countries: c("Russia", "ru") },
    { rank: 8, name: "Poland", value: "28", raw: 28, countries: c("Poland", "pl") },
    { rank: 9, name: "Canada", value: "23", raw: 23, countries: c("Canada", "ca") },
    { rank: 10, rankLabel: "=10", name: "Italy", value: "20", raw: 20, countries: c("Italy", "it") },
    { rank: 10, rankLabel: "=10", name: "Netherlands", value: "20", raw: 20, countries: c("Netherlands", "nl") },
  ],

  detailedEntries: [
    {
      rank: 10, rankLabel: "=10", name: "Netherlands", earnings: "20 laureates", category: "Europe",
      origin: "Physics 9 · Chemistry 4 · Medicine 2 · Peace 1 · Economics 4 · Literature 0",
      countries: c("Netherlands", "nl"),
      blurb: "Tied with Italy for No. 10. Almost half of its laureates won in physics, but none in literature.",
      standoutFact: "The very first Nobel Prize in Chemistry, in 1901, went to Jacobus H. van 't Hoff, born in Rotterdam. The newest Dutch-born laureate is Joel Mokyr (Economic Sciences, 2025), born in Leiden.",
      sourceTag: NP,
      image: { src: `${IMG}/netherlands-leiden.webp`, width: 1200, height: 800, alt: "Leiden University's Academy Building beside the Rapenburg canal in Leiden", author: "FrDr", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Leiden_-_Rapenburg,_Academiegebouw_en_Nonnenbrug.jpg" },
    },
    {
      rank: 10, rankLabel: "=10", name: "Italy", earnings: "20 laureates", category: "Europe",
      origin: "Physics 6 · Literature 6 · Medicine 5 · Chemistry 1 · Peace 1 · Economics 1",
      countries: c("Italy", "it"),
      blurb: "Tied with the Netherlands for No. 10, with a balance of science and literature: six prizes each in physics and literature.",
      standoutFact: "Guglielmo Marconi, born in Bologna, shared the 1909 Physics prize. The most recent Italian-born laureate is Giorgio Parisi (Physics, 2021), born in Rome.",
      sourceTag: NP,
      image: { src: `${IMG}/italy-bologna.webp`, width: 1200, height: 793, alt: "The arcaded courtyard of the Archiginnasio of Bologna at dusk", author: "Wwikiwalter", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Archiginnasio_ora_blu_Bologna.jpg" },
    },
    {
      rank: 9, name: "Canada", earnings: "23 laureates", category: "North America",
      origin: "Physics 6 · Economics 5 · Chemistry 4 · Medicine 4 · Literature 3 · Peace 1",
      countries: c("Canada", "ca"),
      blurb: "From Frederick G. Banting (Medicine, 1923) to Anne Carson (Literature, 2026), 23 laureates were born in Canada. Montreal is the birthplace of four of them, and Guelph and Toronto two each.",
      standoutFact: "Two Canada-born laureates have won in the last two years: Peter Howitt (Economic Sciences, 2025) and Anne Carson (Literature, 2026). Lester Bowles Pearson, born in Toronto, is the only Canada-born Peace laureate (1957).",
      sourceTag: NP,
      image: { src: `${IMG}/canada-uoft.webp`, width: 1200, height: 581, alt: "University of Toronto's back campus in winter, with the downtown skyline behind", author: "Maksim Sokolov (Maxergon)", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:A_view_from_the_Back_Campus_of_the_University_of_Toronto.jpg" },
    },
    {
      rank: 8, name: "Poland", earnings: "28 laureates", category: "Europe",
      origin: "Physics 8 · Literature 7 · Medicine 6 · Chemistry 5 · Peace 2 · Economics 1",
      countries: c("Poland", "pl"),
      blurb: "Many of Poland's laureates were born in cities that were then in Germany or the Russian Empire, such as Wrocław (then Breslau), which is the birthplace of Fritz Haber and Max Born. Under today's borders, they count for Poland.",
      standoutFact: "Marie Curie, born in Warsaw, won Physics in 1903 and Chemistry in 1911, so Poland has 29 prizes for 28 people.",
      sourceTag: NP,
      image: { src: `${IMG}/poland-jagiellonian.webp`, width: 1200, height: 710, alt: "A stone gateway in the brick walls of the Jagiellonian University's Collegium Maius in Kraków", author: "Scotch Mist", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Jagiellonian_University_02.jpg" },
    },
    {
      rank: 7, name: "Russia", earnings: "29 laureates", category: "Europe and Asia",
      origin: "Physics 10 · Chemistry 5 · Literature 5 · Peace 4 · Economics 3 · Medicine 2",
      countries: c("Russia", "ru"),
      blurb: "Includes laureates born in the Russian Empire and the Soviet Union in places that are in Russia today, plus three born in what was then Germany or Prussia, such as Kaliningrad (then Königsberg).",
      standoutFact: "The first Russia-born laureate was Ivan Pavlov (Physiology or Medicine, 1904), born in Ryazan. Physics is Russia's strongest category, with 10 laureates.",
      sourceTag: NP,
      image: { src: `${IMG}/russia-msu.webp`, width: 1200, height: 800, alt: "The main building of Moscow State University", author: "Suicasmo", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Main_building_of_Moscow_State_University_20190430-2.jpg" },
    },
    {
      rank: 6, name: "Sweden", earnings: "30 laureates", category: "Europe",
      origin: "Medicine 8 · Literature 7 · Peace 5 · Chemistry 4 · Physics 4 · Economics 2",
      countries: c("Sweden", "se"),
      blurb: "The home of the prizes ranks No. 6, with laureates spread across all six categories.",
      standoutFact: "The first Swedish-born laureate was Svante Arrhenius (Chemistry, 1903). The most recent is Svante Pääbo (Physiology or Medicine, 2022), born in Stockholm.",
      sourceTag: NP,
      image: { src: `${IMG}/sweden-uppsala.webp`, width: 1200, height: 675, alt: "Carolina Rediviva, Uppsala University's library, on a winter day", author: "ArildV", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Carolina_Rediviva_January_2025_01.jpg" },
    },
    {
      rank: 5, name: "Japan", earnings: "31 laureates", category: "Asia",
      origin: "Physics 12 · Chemistry 9 · Medicine 6 · Literature 3 · Peace 1 · Economics 0",
      countries: c("Japan", "jp"),
      blurb: "The highest-ranked country outside Europe and North America. Almost all of its laureates won in the sciences, and none in economics.",
      standoutFact: "Hideki Yukawa (Physics, 1949) was the first Japan-born laureate. Three of Japan's 31 laureates won in 2025 or 2026, including Kenso Soai (Chemistry, 2026), born in Hiroshima.",
      sourceTag: NP,
      image: { src: `${IMG}/japan-tokyo.webp`, width: 1200, height: 600, alt: "Yasuda Auditorium at the University of Tokyo", author: "XIIIfromTOKYO", ...BYSA3, sourceUrl: "https://commons.wikimedia.org/wiki/File:University_of_Tokyo_-_Yasuda_auditorium_panorama.jpg" },
    },
    {
      rank: 4, name: "France", earnings: "65 laureates", category: "Europe",
      origin: "Literature 13 · Physics 13 · Medicine 12 · Chemistry 12 · Peace 10 · Economics 5",
      countries: c("France", "fr"),
      blurb: "France has more literature laureates by birth than any other country: 13, from Sully Prudhomme, winner of the first literature prize in 1901, to Annie Ernaux (2022).",
      standoutFact: "Its newest laureate is Henri B. Kagan (Chemistry, 2026), born in Boulogne-Billancourt. The count includes Albert Schweitzer and Hans Bethe, born in Alsace when it was part of Germany.",
      sourceTag: NP,
      image: { src: `${IMG}/france-sorbonne.webp`, width: 1200, height: 800, alt: "Carved stone facade of the Sorbonne chapel in Paris, with a clock and statues", author: "Dietmar Rabich", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Paris,_Sainte-Ursule_de_la_Sorbonne_--_2014_--_1660.jpg" },
    },
    {
      rank: 3, name: "Germany", earnings: "86 laureates", category: "Europe",
      origin: "Physics 27 · Chemistry 26 · Medicine 20 · Literature 7 · Peace 5 · Economics 1",
      countries: c("Germany", "de"),
      blurb: "Germany's laureates are concentrated in the sciences: 73 of its 86 won in physics, chemistry or medicine. Just one won in economics, Robert J. Aumann (2005).",
      standoutFact: "The very first Nobel Prize in Physics, in 1901, went to Wilhelm Conrad Röntgen, born in Remscheid. Two of the three 2026 medicine laureates, Georg Nagel and Peter Hegemann, were born in Germany.",
      sourceTag: NP,
      image: { src: `${IMG}/germany-berlin.webp`, width: 1200, height: 519, alt: "The main building of Humboldt University of Berlin", author: "Christian Wolf (www.c-w-design.de)", license: "CC BY-SA 3.0 DE", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", sourceUrl: "https://commons.wikimedia.org/wiki/File:Frontansicht_des_Hauptgeb%C3%A4udes_der_Humboldt-Universit%C3%A4t_in_Berlin.jpg" },
    },
    {
      rank: 2, name: "United Kingdom", earnings: "111 laureates", category: "Europe",
      origin: "Chemistry 29 · Medicine 28 · Physics 26 · Peace 11 · Economics 10 · Literature 7",
      countries: c("United Kingdom", "gb"),
      blurb: "NobelPrize.org's laureate data lists 94 laureates as born in the United Kingdom, 11 in Scotland and 5 in Northern Ireland, and its 2024 lesson material gives James A. Robinson (Economic Sciences, 2024) as UK-born. Scotland and Northern Ireland are part of the UK today, so all 111 are counted together here (a Viszlyn calculation).",
      standoutFact: "Frederick Sanger, born in Rendcomb, won Chemistry twice (1958 and 1980), so the UK has 112 prizes for 111 people. The two most recent are John Clarke (Physics) and Richard Robson (Chemistry), both 2025.",
      sourceTag: `${NP}; UK total is a Viszlyn calculation`,
      image: { src: `${IMG}/uk-oxford.webp`, width: 1200, height: 668, alt: "The Radcliffe Camera in Oxford, seen from above", author: "Julian Herzog", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Radcliffe_Camera_Oxford_2018_02.jpg" },
    },
    {
      rank: 1, name: "United States", earnings: "299 laureates", category: "North America",
      origin: "Medicine 85 · Physics 71 · Chemistry 59 · Economics 56 · Peace 19 · Literature 10",
      countries: c("United States", "us"),
      blurb: "Almost three times as many laureates as the UK, and 30.0% of all 998 counted. The US leads in every science category and in economics, where 56 laureates were born there.",
      standoutFact: "Three US-born laureates won twice: John Bardeen (Physics, 1956 and 1972), Linus Pauling (Chemistry, 1954, and Peace, 1962) and K. Barry Sharpless (Chemistry, 2001 and 2022). That makes 302 prizes for 299 people.",
      sourceTag: NP,
      image: { src: `${IMG}/usa-harvard.webp`, width: 1200, height: 748, alt: "Harvard Yard in Cambridge, Massachusetts, in winter", author: "Sdkb", ...BYSA4, sourceUrl: "https://commons.wikimedia.org/wiki/File:Harvard_Yard,_February_2022_3.jpg" },
    },
  ],

  keyTakeaway: {
    stat: "299",
    label: "Nobel laureates born in the United States, almost three times No. 2, the UK (111)",
    comparisonStat: "74.3%",
    comparisonLabel: "of all 998 counted laureates were born in these 11 countries (742 people)",
    note: "Without the Economic Sciences prize, the top 6 stay the same, Poland moves ahead of Russia, Italy and Switzerland tie at No. 9 (19 each) and Canada (18) falls just outside the top 10. Shares are Viszlyn calculations.",
  },

  sourceNote: {
    dataPeriod: "All Nobel Prizes and Economic Sciences prizes, 1901–2026; data pulled December 9, 2026",
    lastUpdated: "December 9, 2026",
    sources: "NobelPrize.org (Nobel Prize Outreach): official laureate data via the Nobel Prize API (version 2.1) and laureate facts pages",
    methodology:
      "Each laureate is counted once, for the country of birth that NobelPrize.org records in its present-day form (the API's birth place \"country now\"). For example, Friedrich Bergius was born near Breslau, then in Germany, and counts for Poland. Where NobelPrize.org gives only one country name with no present-day note, that country is used as recorded: Georges Charpak is counted for Poland because NobelPrize.org gives his birthplace as \"Dabrovica, Poland\", although the village is in Ukraine today. Only individuals are counted: the 28 organizations that have won (all Peace Prize laureates) have no birth country. The five double winners count once in the ranking; they are counted twice in the prize totals mentioned in the text. James A. Robinson (Economic Sciences, 2024) has only a birth year on his facts page, but NobelPrize.org's 2024 Nobel Prize lesson material gives \"Born: 1960, United Kingdom\", so he is counted for the UK. Two recent laureates have only a birth year on NobelPrize.org (Abdulrazak Gurnah, Literature 2021; John M. Martinis, Physics 2025) and are not counted, leaving 998 of the 1,000 individual laureates. NobelPrize.org lists Scotland (11 laureates) and Northern Ireland (5) as separate countries, while laureates born in Wales are listed under the United Kingdom; this article counts all of them for the United Kingdom (Viszlyn calculation). For the same reason, one laureate born in the Faroe Islands is counted for Denmark and one born in Guadeloupe for France; neither changes the top 10. The Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel is included, as it is on NobelPrize.org; it was established through a 1968 donation from Sveriges Riksbank and was first awarded in 1969. Laureates who declined the prize or were made to decline it, as NobelPrize.org records for Boris Pasternak, Jean-Paul Sartre and Le Duc Tho, are still listed by NobelPrize.org as laureates and are counted. The Canadian affiliation figure in the callout uses a different method (the institution named at the time of the award) and is not part of the ranking. Percentages are Viszlyn calculations.",
    sourceLinks: [
      { label: "NobelPrize.org: All Nobel Prizes", href: "https://www.nobelprize.org/prizes/lists/all-nobel-prizes/" },
      { label: "NobelPrize.org: Nobel Prize API (laureate data)", href: "https://api.nobelprize.org/2.1/laureates" },
      { label: "NobelPrize.org: Anne Carson, Nobel Prize in Literature 2026", href: "https://www.nobelprize.org/prizes/literature/2026/carson/facts/" },
      { label: "NobelPrize.org: The Sveriges Riksbank Prize in Economic Sciences", href: "https://www.nobelprize.org/prizes/economic-sciences/" },
      { label: "NobelPrize.org: Economic Sciences 2024 lesson slides (James A. Robinson, born United Kingdom)", href: "https://nobelprize.org/uploads/2024/10/Slideshow_EconomicSciences_2024_NobelPrizeLessons.pdf" },
      { label: "NobelPrize.org: Abdulrazak Gurnah facts (birth year only)", href: "https://www.nobelprize.org/prizes/literature/2021/gurnah/facts/" },
      { label: "NobelPrize.org: John M. Martinis facts (birth year only)", href: "https://www.nobelprize.org/prizes/physics/2025/martinis/facts/" },
    ],
  },

  faqItems: [
    {
      question: "Which country has the most Nobel Prize winners?",
      answer: "The United States. 299 Nobel laureates were born there, according to NobelPrize.org data covering 1901 to 2026, followed by the United Kingdom (111) and Germany (86).",
    },
    {
      question: "How many Nobel Prize winners were born in Canada?",
      answer: "23, which puts Canada at No. 9 in the world. The most recent are Peter Howitt (Economic Sciences, 2025) and Anne Carson (Literature, 2026), who was born in Toronto.",
    },
    {
      question: "How many Nobel Prize winners were born in India?",
      answer: "9 laureates were born in present-day India, which ranks No. 21 by this count. They include Rabindranath Tagore (Literature, 1913), C. V. Raman (Physics, 1930), Amartya Sen (Economic Sciences, 1998), Kailash Satyarthi (Peace, 2014) and Abhijit Banerjee (Economic Sciences, 2019).",
    },
    {
      question: "Who has won the Nobel Prize twice?",
      answer: "Five people: Marie Curie (Physics 1903, Chemistry 1911), Linus Pauling (Chemistry 1954, Peace 1962), John Bardeen (Physics 1956 and 1972), Frederick Sanger (Chemistry 1958 and 1980) and K. Barry Sharpless (Chemistry 2001 and 2022). The International Committee of the Red Cross has won the Peace Prize three times and the UN refugee agency twice.",
    },
    {
      question: "Why count by country of birth?",
      answer: "Birthplace is recorded for almost every laureate on NobelPrize.org and never changes. Counting by where laureates worked when they won leaves gaps, because most Literature and Peace laureates have no affiliation listed, and many scientists list institutions in more than one country.",
    },
    {
      question: "Is the economics prize a Nobel Prize?",
      answer: "Its full name is the Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel. It was not one of the five prizes in Alfred Nobel's will; it was created after a 1968 donation from Sweden's central bank. NobelPrize.org lists it with the Nobel Prizes, so it is included here.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Most Educated Countries in the World (2026)", href: "/rankings/most-educated-countries-2026" },
    { title: "The 10 Countries With the Most International Students (2026)", href: "/rankings/countries-most-international-students-2026" },
    { title: "The 10 Countries With the Biggest Civil Space Budgets", href: "/rankings/countries-biggest-space-budgets-2026" },
  ],
};
