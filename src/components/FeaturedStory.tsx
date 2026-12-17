import Link from "next/link";
import { RankChart } from "./RankChart";
import { ChartHeader } from "./ChartHeader";
import type { ChartItem } from "@/data/rankings/types";

type FeaturedStoryProps = {
  eyebrow: string;
  title: string;
  chartTitle: string;
  chartSource: string;
  excerpt: string;
  href: string;
  items: ChartItem[];
  comparisonLabel?: string;
};

// Homepage teaser for the newest article: title, chart, short excerpt and a link.
// The full entries, methodology and FAQ live only on the article page, so the
// homepage never duplicates an article.
export function FeaturedStory({
  eyebrow,
  title,
  chartTitle,
  chartSource,
  excerpt,
  href,
  items,
  comparisonLabel,
}: FeaturedStoryProps) {
  return (
    <section className="max-w-6xl mx-auto px-5 md:px-8 pt-8 pb-4">
      <span className="font-body text-xs font-semibold tracking-widest text-signal uppercase">
        {eyebrow}
      </span>
      <h2 className="font-display font-bold text-2xl md:text-4xl text-ink mt-2 mb-4 max-w-3xl leading-[1.15]">
        <Link href={href} className="hover:text-signal transition-colors">
          {title}
        </Link>
      </h2>
      <p className="font-body text-ink/80 text-base md:text-lg max-w-3xl mb-6 leading-relaxed">
        {excerpt}
      </p>

      <div className="bg-ink/[0.02] border border-stone-light rounded-lg p-5 md:p-8">
        <ChartHeader title={chartTitle} source={chartSource} />
        <RankChart items={items} comparisonLabel={comparisonLabel} linkBase={href} />
      </div>

      <p className="max-w-3xl mt-5">
        <Link
          href={href}
          className="inline-block font-body text-sm font-semibold text-white bg-signal rounded px-4 py-2 hover:opacity-90"
        >
          Read the full ranking, sources and FAQ →
        </Link>
      </p>
    </section>
  );
}
