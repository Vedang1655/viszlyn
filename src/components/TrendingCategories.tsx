import { ArticleGrid } from "@/components/ArticleGrid";
import { ALL_RANKING_ARTICLES } from "@/data/rankings";

// Most-read rankings, picked by hand from Vercel Web Analytics (visitors, last 30 days).
// The site is static, so refresh this list about once a month.
// Last refreshed: December 17, 2026 (Nov 17 – Dec 17).
const MOST_READ = [
  "most-expensive-homes-for-sale-2026",
  "biggest-entertainment-launches-2026",
  "best-selling-video-games-2026",
  "largest-economies-world-2026",
  "canada-largest-cities-2026",
  "biggest-car-producing-countries-2026",
];

export function TrendingCategories() {
  const items = MOST_READ.map((slug) => ALL_RANKING_ARTICLES.find((a) => a.slug === slug))
    .filter((a) => a !== undefined)
    .map((a) => ({ title: a.title, href: `/rankings/${a.slug}`, eyebrow: a.eyebrow }));
  return <ArticleGrid heading="Most Read" items={items} cols={3} showDek={false} />;
}
