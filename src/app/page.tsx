import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FeaturedStory } from "@/components/FeaturedStory";
import { TrendingCategories } from "@/components/TrendingCategories";
import { ArticleGrid } from "@/components/ArticleGrid";
import { CategoryLinks } from "@/components/AllRankingsView";
import { ALL_RANKING_ARTICLES } from "@/data/rankings";

// Newest published article by its publishedDate; ties keep the order of
// ALL_RANKING_ARTICLES (first listed wins).
function newestArticle() {
  const time = (value: string) => {
    const t = new Date(value).getTime();
    return Number.isNaN(t) ? 0 : t;
  };
  return ALL_RANKING_ARTICLES.reduce((best, article) =>
    time(article.publishedDate) > time(best.publishedDate) ? article : best
  );
}

export default function Home() {
  const featured = newestArticle();
  const LATEST_COUNT = 12;
  const latestRankings = ALL_RANKING_ARTICLES.filter((article) => article.slug !== featured.slug)
    .slice(0, LATEST_COUNT)
    .map((article) => ({
      title: article.title,
      href: `/rankings/${article.slug}`,
      eyebrow: article.eyebrow,
      dek: article.dek,
    }));

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-5 md:px-8 pt-12 pb-6 border-b border-stone-light">
          <h1 className="font-display font-bold text-3xl md:text-5xl text-ink max-w-3xl leading-[1.1]">
            The world&apos;s numbers, ranked from the source
          </h1>
          <p className="font-body text-ink/80 text-base md:text-lg max-w-3xl mt-4 leading-relaxed">
            Viszlyn turns official statistics and trusted data into clear rankings: countries,
            money, companies and technology. Every ranking is checked against its original
            source, such as the OECD,
            the IMF, Statistics Canada or a company&apos;s own filings, and shows its data period,
            its methodology and what the numbers do and don&apos;t measure.
          </p>
          <p className="font-body text-sm text-stone max-w-3xl mt-3">
            Written and researched by{" "}
            <Link href="/about#author" className="text-signal underline underline-offset-2">
              Vedang Khamar
            </Link>
            , an independent publisher in Ontario, Canada · {ALL_RANKING_ARTICLES.length} rankings
            published ·{" "}
            <Link href="/methodology" className="text-signal underline underline-offset-2">
              How we check our data
            </Link>
          </p>
        </section>
        <FeaturedStory
          eyebrow="Latest Ranking"
          title={featured.title}
          chartTitle={featured.chartTitle}
          chartSource={featured.chartSource}
          excerpt={featured.quickAnswer}
          href={`/rankings/${featured.slug}`}
          items={featured.chartItems}
          comparisonLabel={featured.comparisonLabel}
        />
        <TrendingCategories />
        <div className="border-t border-stone-light">
          <ArticleGrid heading="Latest Rankings" items={latestRankings} />
        </div>
        <section className="max-w-6xl mx-auto px-5 md:px-8 pt-2 pb-14">
          <Link
            href="/rankings"
            className="inline-block font-body text-base font-semibold text-white bg-signal rounded-lg px-6 py-3 hover:opacity-90"
          >
            View all {ALL_RANKING_ARTICLES.length} rankings →
          </Link>
          <p className="font-body text-sm text-stone mt-6 mb-1">Or browse by category:</p>
          <CategoryLinks />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
