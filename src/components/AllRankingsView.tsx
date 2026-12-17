import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ArticleGrid } from "@/components/ArticleGrid";
import { Pagination } from "@/components/Pagination";
import { CATEGORY_LABELS, articlesInCategory } from "@/lib/categories";
import { ALL_RANKING_ARTICLES } from "@/data/rankings";
import { pageCount, pageSlice } from "@/lib/pagination";

// Every ranking, newest first, 24 per page, with category links on top.
export function AllRankingsView({ page }: { page: number }) {
  const total = pageCount(ALL_RANKING_ARTICLES.length);
  const cards = pageSlice(ALL_RANKING_ARTICLES, page).map((a) => ({
    title: a.title,
    href: `/rankings/${a.slug}`,
    eyebrow: a.eyebrow,
    dek: a.dek,
  }));

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-5 md:px-8 pt-12 pb-4">
          <span className="font-body text-xs font-semibold tracking-widest text-signal uppercase">
            All Rankings
          </span>
          <h1 className="font-display font-bold text-3xl md:text-5xl text-ink mt-2 mb-2 leading-[1.1]">
            Every Ranking on Viszlyn{page > 1 ? `, Page ${page}` : ""}
          </h1>
          <p className="font-body text-stone max-w-2xl">
            {ALL_RANKING_ARTICLES.length} rankings, newest first. Browse by category or use the search at
            the top of the page.
          </p>
          <CategoryLinks />
        </section>
        <div className="border-t border-stone-light">
          <ArticleGrid items={cards} />
        </div>
        <Pagination base="/rankings" page={page} total={total} />
      </main>
      <SiteFooter />
    </>
  );
}

export function CategoryLinks() {
  return (
    <div className="flex flex-wrap gap-2 mt-5">
      {Object.entries(CATEGORY_LABELS).map(([slug, label]) => (
        <Link
          key={slug}
          href={`/category/${slug}`}
          className="font-body text-sm px-3.5 py-1.5 rounded-full border border-stone-light hover:border-ink transition-colors"
        >
          {label} <span className="text-stone">({articlesInCategory(slug).length})</span>
        </Link>
      ))}
    </div>
  );
}
