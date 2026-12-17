import { ALL_RANKING_ARTICLES } from "@/data/rankings";

// Maps the header nav's URL slugs to the "eyebrow" tag used on article data.
// Add an entry here whenever a new category is introduced.
export const CATEGORY_LABELS: Record<string, string> = {
  money: "Money",
  tech: "Tech",
  world: "World",
  environment: "Environment",
  business: "Business",
};

// Unique intro copy per category so each page has real, distinct content.
// First paragraph doubles as the meta description.
export const CATEGORY_INTROS: Record<string, string[]> = {
  money: [
    "Who earns the most, who owns the most, and where the money goes. Our Money rankings cover pay and salaries, wealth, government and household debt, taxes, minimum wages and retirement, with every figure traced back to its source and the period it covers.",
    "Money figures are easy to misread, so each ranking says which currency it uses, whether amounts are nominal or adjusted for prices, and which year the data describes. Many rankings also show where Canada sits, even when it isn't in the top 10.",
    "When sources disagree, for example on a person's net worth or a country's debt, we pick one source for the whole ranking and explain why, instead of mixing numbers that were measured differently.",
  ],
  tech: [
    "The companies and markets shaping technology. Our Tech rankings track AI company valuations, the longest-serving tech CEOs, video game sales, and what phones, mobile data and streaming cost from one country to the next.",
    "Tech numbers change quickly, so every ranking states the date of its data and the source it comes from, such as company filings, industry trackers or official price lists. Where prices are converted into one currency, the article says how.",
    "We note what each ranking leaves out, such as private companies that don't publish figures or regions a company doesn't report separately, so a short list isn't mistaken for a complete one.",
  ],
  world: [
    "Countries, places, and global comparisons, ranked. Our World rankings turn official statistics into short, scannable stories: how big, how populous, how long people live, and how nations stack up against each other.",
    "We use primary sources such as the OECD, UN agencies and national statistics offices, and keep one source and one year for each comparison so the countries are measured the same way.",
    "Disputed territories and borders follow the source's own notes and are described neutrally. Where it helps, each ranking also shows where Canada and India stand.",
  ],
  environment: [
    "Emissions, energy and the planet, ranked. Our Environment rankings use official inventories and scientific datasets, with clear notes on what each figure includes, which year it covers and how it was measured.",
    "Climate data can be counted in several ways: total emissions or emissions per person, with or without land use and forestry, territorial or consumption-based. Each ranking names the measure it uses, and why a country can rank high on one list and low on another.",
    "Because emissions inventories are revised as methods improve, we name the dataset and year we used, so figures can be checked against the source.",
  ],
  business: [
    "Companies, deals and markets, ranked. Our Business rankings cover stock market listings, the biggest chip makers, box office takings, streaming numbers and the biggest entertainment launches, with notes on how each amount was calculated and what was left out.",
    "Business figures often come from different kinds of source: audited company reports, exchange filings, industry trackers or the companies' own announcements. Each ranking says which one it relies on and whether figures are reported, estimated or adjusted.",
    "Where a ranking covers a period that is still running, such as a year so far, the article gives the cut-off date so the list can be read in context.",
  ],
};

// Distinct data sources behind a category's articles, taken from each article's chart source line.
export function sourcesFor(articles: { chartSource: string }[]) {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const a of articles) {
    const s = a.chartSource.trim();
    if (s && !seen.has(s.toLowerCase())) {
      seen.add(s.toLowerCase());
      out.push(s);
    }
  }
  return out;
}

export function articlesInCategory(slug: string) {
  const label = CATEGORY_LABELS[slug];
  if (!label) return [];
  return ALL_RANKING_ARTICLES.filter((a) => a.eyebrow.toLowerCase() === label.toLowerCase());
}
