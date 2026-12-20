import { RankingArticle } from "./types";

const SRC = "Oxford Insights, Government AI Readiness Index 2026 (overall score out of 100)";
const IMG = "/rankings/countries-most-ready-for-ai-2026";
const INDEX_URL = "https://oxfordinsights.com/ai-readiness/government-ai-readiness-index-2026/";
const REPORT_URL = "https://oxfordinsights.com/wp-content/uploads/2026/12/2026-Government-AI-Readiness-Index-Report.pdf";
const METHOD_URL = "https://oxfordinsights.com/wp-content/uploads/2026/11/Methodology_Report_2026.pdf";

export const countriesMostReadyForAi2026: RankingArticle = {
  slug: "countries-most-ready-for-ai-2026",

  metaTitle: "Which Governments Are Most Ready for AI? 2026 Ranking (Canada 5th) | Viszlyn",
  metaDescription:
    "The US tops the Government AI Readiness Index 2026 with 82.75 out of 100, ahead of France and the UK. Canada is 5th of 196 countries and India 23rd. The top 10, explained.",
  ogTitle: "The 10 Countries With the Most AI-Ready Governments (2026)",
  ogDescription:
    "The US, France and the UK lead Oxford Insights' Government AI Readiness Index 2026. Canada is 5th of 196; India is 23rd.",
  twitterTitle: "Ranked: The Most AI-Ready Governments (2026)",
  twitterDescription:
    "1. US 82.75. 2. France 80.77. 3. UK 79.56. 4. Germany. 5. Canada. India is 23rd of 196 in the Government AI Readiness Index 2026.",

  eyebrow: "Tech",
  title: "The 10 Countries With the Most AI-Ready Governments (2026)",
  dek: "Which governments are best placed to turn AI into public benefit? Oxford Insights scored 196 of them. The United States leads; Canada is 5th and India 23rd.",
  publishedDate: "December 19, 2026",
  lastUpdated: "December 19, 2026",
  dataPeriod: "Government AI Readiness Index 2026 (9th edition, published December 2026)",
  heroImage: {
    src: "/heroes/countries-most-ready-for-ai-2026.webp",
    ogSrc: "/heroes/countries-most-ready-for-ai-2026-og.png",
    alt: "Ten loading bars, one per country, filled to its Government AI Readiness Index 2026 score out of 100: United States 82.75, France 80.77, United Kingdom 79.56, Germany 77.47, Canada 75.56, Singapore 75.28, China 75.26, South Korea 75.24, Spain 74.45, Italy 74.02. India is 23rd with 68.70.",
  },

  quickAnswer:
    "The United States is the country most ready for AI, according to Oxford Insights' Government AI Readiness Index 2026, with a score of 82.75 out of 100. France is second (80.77) and the United Kingdom third (79.56), the same top three as last year. Germany is fourth and Canada fifth (75.56) of 196 countries. India is 23rd with 68.70.",
  introParagraph:
    "The Government AI Readiness Index asks one question: to what extent can a government harness AI to benefit the public? The 2026 edition scores 196 governments from 0 to 100 across six pillars: policy capacity, AI infrastructure, governance, public sector adoption, development and diffusion, and resilience. It is not a ranking of who builds the most advanced AI. As Oxford Insights puts it, the index has never been a measure of the capacity to build frontier AI; it rewards a government's ability to turn AI, wherever it is built, into good public outcomes. The top of the table is close: only 12.56 points separate fourth-placed Germany from Latvia in 35th.",
  calloutBox: {
    label: "Where Canada ranks",
    body: "Canada is 5th of 196, with 75.56 out of 100. Its strongest pillar is public sector adoption (95.88), the third-highest score of any country on that pillar (Viszlyn calculation from the index scores). Its weakest is AI infrastructure (64.85), held back by compute capacity (47.09), where the United States scores 100.",
  },
  extraCallouts: [
    {
      label: "Where India ranks",
      body: "India is 23rd of 196, with 68.70. It scores 92.00 on policy capacity and 89.66 on public sector adoption, but 56.57 on development and diffusion, its weakest pillar, which measures human capital, the maturity of the AI sector and how widely AI technology spreads across the economy. India's strongest scores are in government policy and public sector adoption, while its weaker development and diffusion score points to a gap between government readiness and the maturity and spread of AI across the wider economy.",
    },
    {
      label: "Careful with year-on-year changes",
      body: "Oxford Insights kept the six-pillar framework introduced in 2025 but made targeted updates for 2026: nine new indicators (covering areas such as 5G coverage, compute access, social protection and lethal autonomous weapons) and new pillar weights (AI infrastructure now 30%, up from 25%; resilience 15%, up from 10%, according to its methodology report). The report says the narrower gap between the US and France reflects these methodological changes rather than significant changes on the ground, so year-on-year comparisons need care.",
    },
  ],

  chartTitle: "Government AI Readiness Index 2026, overall score (out of 100)",
  chartSource: SRC,
  chartTapNote: "Scores out of 100 across six pillars. Tap any country to jump to its details below.",
  entryValueLabel: "Overall score:",
  chartItems: [
    { rank: 1, name: "United States", value: "82.75", raw: 82.75 },
    { rank: 2, name: "France", value: "80.77", raw: 80.77 },
    { rank: 3, name: "United Kingdom", value: "79.56", raw: 79.56 },
    { rank: 4, name: "Germany", value: "77.47", raw: 77.47 },
    { rank: 5, name: "Canada", value: "75.56", raw: 75.56 },
    { rank: 6, name: "Singapore", value: "75.28", raw: 75.28 },
    { rank: 7, name: "China", value: "75.26", raw: 75.26 },
    { rank: 8, name: "South Korea", value: "75.24", raw: 75.24 },
    { rank: 9, name: "Spain", value: "74.45", raw: 74.45 },
    { rank: 10, name: "Italy", value: "74.02", raw: 74.02 },
  ],

  detailedEntries: [
    {
      rank: 10,
      name: "Italy",
      earnings: "74.02 out of 100",
      category: "Europe",
      origin: "Strongest pillar: governance (91.46)",
      blurb: "Italy closes the top 10 with 74.02, just 0.41 points ahead of the Netherlands in 11th. It scores well on governance (91.46) and public sector adoption (87.21); its weakest pillar is development and diffusion (62.34).",
      standoutFact: "Italy is one of four EU countries in the top 10, alongside France, Germany and Spain.",
      sourceTag: SRC,
      image: { src: `${IMG}/italy.webp`, width: 1200, height: 800, alt: "The Colosseum in Rome", author: "William John Gauthier", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Colosseum_(52188825103).jpg" },
    },
    {
      rank: 9,
      name: "Spain",
      earnings: "74.45 out of 100",
      category: "Europe",
      origin: "Strongest pillar: governance (98.00)",
      blurb: "Spain scores 74.45. Its governance score of 98.00, which covers governance principles and regulatory compliance, is the second-highest of any country in the index. AI infrastructure (59.70) is its weakest pillar.",
      standoutFact: "Spain scores a perfect 100 on the regulatory compliance dimension.",
      sourceTag: SRC,
      image: { src: `${IMG}/spain.webp`, width: 1200, height: 798, alt: "Madrid's Gran Vía at dusk, seen from the Círculo de Bellas Artes", author: "Felipe Gabaldón", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Vista_de_Madrid_desde_el_C%C3%ADrculo_de_Bellas_Artes_02.jpg" },
    },
    {
      rank: 8,
      name: "South Korea",
      earnings: "75.24 out of 100",
      category: "Asia",
      origin: "Strongest pillar: governance (97.65)",
      blurb: "South Korea (listed in the index as the Republic of Korea) scores 75.24. Its governance score of 97.65 is the third-highest in the index, and it scores 99.92 on e-government delivery. AI infrastructure (62.62) is its weakest pillar.",
      standoutFact: "Singapore, China and South Korea are separated by just 0.02 points each, so their order is very close.",
      sourceTag: SRC,
      image: { src: `${IMG}/republic-of-korea.webp`, width: 1200, height: 331, alt: "Seoul's skyline at night across the Han River", author: "Naris Roh", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Han_River_2_(80006411).jpeg" },
    },
    {
      rank: 7,
      name: "China",
      earnings: "75.26 out of 100",
      category: "Asia",
      origin: "Strongest pillar: governance (92.06)",
      blurb: "China scores 75.26. It has the second-highest AI infrastructure score in the index (71.67), behind only the US, and a high resilience score (83.51). Its lowest pillar is public sector adoption (55.29).",
      standoutFact: "Oxford Insights notes that some international datasets may capture activity in China less fully because of its distinct domestic technology ecosystem.",
      sourceTag: SRC,
      image: { src: `${IMG}/china.webp`, width: 1200, height: 800, alt: "A view over Beijing's skyline", author: "ahenobarbus", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:View_of_Beijing.jpg" },
    },
    {
      rank: 6,
      name: "Singapore",
      earnings: "75.28 out of 100",
      category: "Asia",
      origin: "Strongest pillar: public sector adoption (87.35)",
      blurb: "Singapore scores 75.28, the highest in Asia. Its development and diffusion score (76.90) is the second-highest in the index after the US, and it scores a perfect 100 on e-government delivery.",
      standoutFact: "Singapore's weakest pillar is AI infrastructure (66.63), where compute capacity scores 42.73.",
      sourceTag: SRC,
      image: { src: `${IMG}/singapore.webp`, width: 1200, height: 452, alt: "Marina Bay in Singapore at dusk", author: "Benh LIEU SONG", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Singapore_Marina_Bay_Dusk_2018-02-27.jpg" },
    },
    {
      rank: 5,
      name: "Canada",
      earnings: "75.56 out of 100",
      category: "North America",
      origin: "Strongest pillar: public sector adoption (95.88)",
      blurb: "Canada scores 75.56, fifth of 196. Its public sector adoption score (95.88) is the third-highest of any country, and it also scores well on resilience (83.00) and governance (82.47). AI infrastructure (64.85) is its weakest pillar.",
      standoutFact: "Canada's compute capacity score is 47.09, less than half the United States' score of 100.",
      sourceTag: SRC,
      image: { src: `${IMG}/canada.webp`, width: 1200, height: 758, alt: "Parliament Hill in Ottawa above the Ottawa River", author: "David Samuel", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Parliament_Hill,_Ottawa.jpg" },
    },
    {
      rank: 4,
      name: "Germany",
      earnings: "77.47 out of 100",
      category: "Europe",
      origin: "Strongest pillar: governance (89.29)",
      blurb: "Germany scores 77.47. It has the highest resilience score of all 196 countries (87.93), a pillar that covers societal transition and safety and security, and the fourth-highest AI infrastructure score.",
      standoutFact: "Only 12.56 points separate Germany in 4th from Latvia in 35th, the report notes.",
      sourceTag: SRC,
      image: { src: `${IMG}/germany.webp`, width: 1200, height: 900, alt: "Berlin's skyline with the TV tower and the Reichstag", author: "Tobi85", license: "Public domain", licenseUrl: "", sourceUrl: "https://commons.wikimedia.org/wiki/File:Berlin_Skyline.jpg" },
    },
    {
      rank: 3,
      name: "United Kingdom",
      earnings: "79.56 out of 100",
      category: "Europe",
      origin: "Strongest pillar: policy capacity (98.00)",
      blurb: "The UK scores 79.56 and keeps third place. It shares the highest policy capacity score in the index (98.00) with France and Israel, and has the third-highest AI infrastructure score (71.49).",
      standoutFact: "Even the UK's weakest pillar, AI infrastructure (71.49), is the third-highest in the index, behind only the US and China.",
      sourceTag: SRC,
      image: { src: `${IMG}/united-kingdom.webp`, width: 1200, height: 590, alt: "The London skyline from Waterloo Bridge at dusk", author: "Diliff", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:London_Skyline_from_Waterloo_Bridge,_London,_UK_-_Diliff.jpg" },
    },
    {
      rank: 2,
      name: "France",
      earnings: "80.77 out of 100",
      category: "Europe",
      origin: "Strongest pillar: policy capacity (98.00)",
      blurb: "France scores 80.77, the highest in Europe. It leads on policy capacity (98.00, shared with the UK and Israel) and scores 95.52 on public sector adoption and 94.04 on governance.",
      standoutFact: "Its gap to the US narrowed this year, which the report says reflects the new methodology rather than any big change on the ground.",
      sourceTag: SRC,
      image: { src: `${IMG}/france.webp`, width: 1200, height: 850, alt: "The Eiffel Tower and the Champ de Mars seen from Tour Montparnasse in Paris", author: "David McSpadden", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", sourceUrl: "https://commons.wikimedia.org/wiki/File:Eiffel_Tower_from_the_Tour_Montparnasse_3,_Paris_May_2014.jpg" },
    },
    {
      rank: 1,
      name: "United States",
      earnings: "82.75 out of 100",
      category: "North America",
      origin: "Strongest pillar: AI infrastructure (94.13)",
      blurb: "The United States tops the index with 82.75. It has by far the highest AI infrastructure score (94.13, against China's 71.67 in second) and the highest development and diffusion score (85.06), with a perfect 100 on compute capacity.",
      standoutFact: "Its weakest pillar is policy capacity (68.00), where 70 countries score higher.",
      sourceTag: SRC,
      image: { src: `${IMG}/united-states.webp`, width: 1200, height: 514, alt: "The United States Capitol in Washington, D.C.", author: "Noclip", license: "Public domain", licenseUrl: "", sourceUrl: "https://commons.wikimedia.org/wiki/File:Capitol_Building_Full_View.jpg" },
    },
  ],

  keyTakeaway: {
    stat: "82.75",
    label: "The United States' score, the highest of 196 countries",
    comparisonStat: "5th",
    comparisonLabel: "Canada's rank, with 75.56; India is 23rd with 68.70",
    note: "The top 10 is tightly packed: 8.73 points cover all ten countries, and Singapore, China and South Korea are 0.02 points apart. The median score across all 196 countries is 40.18 (Viszlyn calculation), and the lowest is Eritrea's 8.56.",
  },

  sourceNote: {
    dataPeriod: "Government AI Readiness Index 2026 (9th edition), published December 2026",
    lastUpdated: "December 19, 2026",
    sources:
      "Oxford Insights, Government AI Readiness Index 2026: report (full rankings annex), the index web page and its interactive data, and the Framework and Methodology Report 2026. Report licensed CC BY-SA 4.0.",
    methodology:
      "The index scores 196 governments from 0 to 100 using 67 indicators grouped into 14 dimensions and six pillars, weighted as follows: AI infrastructure 30%, development and diffusion 25%, resilience 15%, policy capacity 10%, governance 10%, public sector adoption 10%. About 93% of data points are observed directly; the rest are imputed, so very small score differences should be read with care. Pillar positions across all 196 countries (such as \"third-highest\") and the median score are Viszlyn calculations from the published scores. Country names are shortened (for example, \"South Korea\" for the Republic of Korea).",
    sourceLinks: [
      { label: "Oxford Insights, Government AI Readiness Index 2026", href: INDEX_URL },
      { label: "Government AI Readiness Index 2026 report (PDF)", href: REPORT_URL },
      { label: "Framework and Methodology Report 2026 (PDF)", href: METHOD_URL },
    ],
  },

  faqItems: [
    {
      question: "Which country is most ready for AI in 2026?",
      answer:
        "The United States, with 82.75 out of 100 in Oxford Insights' Government AI Readiness Index 2026. France (80.77) and the United Kingdom (79.56) complete the top three, unchanged from last year.",
    },
    {
      question: "Where does Canada rank in AI readiness?",
      answer:
        "Canada is 5th of 196 countries, with 75.56. It scores 95.88 on public sector adoption, the third-highest of any country, but 64.85 on AI infrastructure, its weakest pillar.",
    },
    {
      question: "Where does India rank in AI readiness?",
      answer:
        "India is 23rd of 196, with 68.70. Its strongest pillars are policy capacity (92.00) and public sector adoption (89.66); its weakest is development and diffusion (56.57).",
    },
    {
      question: "What does the Government AI Readiness Index measure?",
      answer:
        "How well a government can harness AI to benefit the public. It scores six pillars: policy capacity, AI infrastructure, governance, public sector adoption, development and diffusion, and resilience. Oxford Insights says it has never been a measure of the capacity to build frontier AI.",
    },
    {
      question: "Did the ranking change from 2025?",
      answer:
        "The top three stayed the same: the United States, France and the United Kingdom. But the 2026 index changed its weights and added nine new indicators, so the report warns that some changes, such as the narrower gap between the US and France, reflect the new method rather than real change.",
    },
    {
      question: "Which country is least ready for AI?",
      answer:
        "Eritrea, with 8.56 out of 100, ranked 196th. Guinea-Bissau (10.37) and North Korea (10.61) are just above it.",
    },
  ],

  relatedLinks: [
    { title: "The 10 Most Valuable Private AI Companies in 2026", href: "/rankings/most-valuable-ai-companies-2026" },
    { title: "The World's 10 Biggest Chip Companies by Revenue in 2026", href: "/rankings/biggest-chip-companies-2026" },
    { title: "Where Nvidia Makes Its Money: Revenue by Country (2026)", href: "/rankings/nvidia-revenue-by-country-2026" },
    { title: "The 10 Most Educated Countries in the World (2026)", href: "/rankings/most-educated-countries-2026" },
  ],
};
