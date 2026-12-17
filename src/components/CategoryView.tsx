import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ArticleGrid } from "@/components/ArticleGrid";
import { Pagination } from "@/components/Pagination";
import { CATEGORY_INTROS, CATEGORY_LABELS, articlesInCategory, sourcesFor } from "@/lib/categories";
import { pageCount, pageSlice } from "@/lib/pagination";

// A category page. Page 1 has the full intro and data sources; later pages
// keep a short heading so they don't repeat the same text.
export function CategoryView({ slug, page }: { slug: string; page: number }) {
  const label = CATEGORY_LABELS[slug];
  const articles = articlesInCategory(slug);
  const total = pageCount(articles.length);
  const base = `/category/${slug}`;
  const cards = pageSlice(articles, page).map((a) => ({
    title: a.title,
    href: `/rankings/${a.slug}`,
    dek: a.dek,
  }));
  const sources = sourcesFor(articles);
  const intro = CATEGORY_INTROS[slug] ?? [`Every published Viszlyn ranking and data story tagged ${label}.`];

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-5 md:px-8 pt-12 pb-4">
          <span className="font-body text-xs font-semibold tracking-widest text-signal uppercase">
            Category
          </span>
          <h1 className="font-display font-bold text-3xl md:text-5xl text-ink mt-2 mb-2 leading-[1.1]">
            {label} Rankings{page > 1 ? `, Page ${page}` : ""}
          </h1>
          {page === 1 ? (
            intro.map((para, i) => (
              <p key={i} className="font-body text-stone max-w-2xl mt-3 leading-relaxed">
                {para}
              </p>
            ))
          ) : (
            <p className="font-body text-stone max-w-2xl mt-3">
              More {label} rankings.{" "}
              <Link href={base} className="text-signal underline underline-offset-2">
                Back to page 1
              </Link>
            </p>
          )}
          <p className="font-body text-sm text-stone max-w-2xl mt-4">
            {articles.length} {articles.length === 1 ? "ranking" : "rankings"} in {label} ·{" "}
            <Link href="/methodology" className="text-signal underline underline-offset-2">
              How we check our data
            </Link>
          </p>
        </section>

        {cards.length > 0 ? (
          <div className="border-t border-stone-light">
            <ArticleGrid items={cards} />
          </div>
        ) : (
          <section className="max-w-6xl mx-auto px-5 md:px-8 py-16 border-t border-stone-light">
            <p className="font-body text-stone text-center">No {label} rankings published yet. Check back soon.</p>
          </section>
        )}
        <Pagination base={base} page={page} total={total} />

        {page === 1 && sources.length > 0 && (
          <section className="max-w-6xl mx-auto px-5 md:px-8 py-10 border-t border-stone-light">
            <h2 className="font-display font-bold text-xl md:text-2xl text-ink mb-4">Where the data comes from</h2>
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
