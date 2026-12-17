import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LatestRankings } from "@/components/LatestRankings";
import { ALL_RANKING_ARTICLES } from "@/data/rankings";

// Maps the header nav's URL slugs to the "eyebrow" tag used on article data.
// Add an entry here whenever a new category is introduced.
const CATEGORY_LABELS: Record<string, string> = {
  money: "Money",
  tech: "Tech",
  world: "World",
  environment: "Environment",
  business: "Business",
};

// Unique intro copy per category so each page has real, distinct content.
// First paragraph doubles as the meta description.
const CATEGORY_INTROS: Record<string, string[]> = {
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
function sourcesFor(articles: { chartSource: string }[]) {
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

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(CATEGORY_LABELS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const label = CATEGORY_LABELS[slug];
  if (!label) return {};

  return {
    title: `${label} Rankings | Viszlyn`,
    description:
      CATEGORY_INTROS[slug]?.[0] ??
      `Browse every Viszlyn ranking and data story tagged ${label}.`,
    alternates: {
      canonical: `https://www.viszlyn.io/category/${slug}`,
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const label = CATEGORY_LABELS[slug];

  if (!label) {
    notFound();
  }

  const matchingArticles = ALL_RANKING_ARTICLES.filter(
    (article) => article.eyebrow.toLowerCase() === label.toLowerCase()
  );

  const sources = sourcesFor(matchingArticles);

  const rankings = matchingArticles.map((article) => ({
    title: article.title,
    href: `/rankings/${article.slug}`,
  }));

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-5 md:px-8 pt-12 pb-4">
          <span className="font-body text-xs font-semibold tracking-widest text-signal uppercase">
            Category
          </span>
          <h1 className="font-display font-bold text-3xl md:text-5xl text-ink mt-2 mb-2 leading-[1.1]">
            {label} Rankings
          </h1>
          {(CATEGORY_INTROS[slug] ?? [`Every published Viszlyn ranking and data story tagged ${label}.`]).map(
            (para, i) => (
              <p key={i} className="font-body text-stone max-w-2xl mt-3 leading-relaxed">
                {para}
              </p>
            )
          )}
          <p className="font-body text-sm text-stone max-w-2xl mt-4">
            {matchingArticles.length} {matchingArticles.length === 1 ? "ranking" : "rankings"} in {label} ·{" "}
            <Link href="/methodology" className="text-signal underline underline-offset-2">
              How we check our data
            </Link>
          </p>
        </section>

        {rankings.length > 0 ? (
          <LatestRankings rankings={rankings} />
        ) : (
          <section className="max-w-6xl mx-auto px-5 md:px-8 py-16 border-t border-stone-light">
            <p className="font-body text-stone text-center">
              No {label} rankings published yet — check back soon.
            </p>
          </section>
        )}

        {sources.length > 0 && (
          <section className="max-w-6xl mx-auto px-5 md:px-8 py-10 border-t border-stone-light">
            <h2 className="font-display font-bold text-xl md:text-2xl text-ink mb-4">
              Where the data comes from
            </h2>
            <ul className="font-body text-sm text-stone max-w-3xl list-disc pl-5 flex flex-col gap-1.5">
              {sources.map((src) => (
                <li key={src}>{src}</li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
