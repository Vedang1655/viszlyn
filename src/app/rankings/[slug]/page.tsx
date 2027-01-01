import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { RankChart } from "@/components/RankChart";
import { RankEntryList } from "@/components/RankEntryList";
import { ChartHeader } from "@/components/ChartHeader";
import { HeroBanner } from "@/components/HeroBanner";
import { FollowBox } from "@/components/FollowBox";
import { AUTHOR } from "@/lib/site";
import { KeyTakeaway } from "@/components/KeyTakeaway";
import {
  ArticleLayout,
  ArticleSection,
  SourceNote,
} from "@/components/ArticleLayout";
import { FAQ } from "@/components/FAQ";
import { RelatedRankings } from "@/components/RelatedRankings";
import { ReadNext } from "@/components/ReadNext";
import { FhsaCalculator } from "@/components/FhsaCalculator";
import { CppCalculator } from "@/components/CppCalculator";
import { IndiaSpendingCalculator } from "@/components/IndiaSpendingCalculator";
import { RentCalculator } from "@/components/RentCalculator";
import { TfsaCalculator } from "@/components/TfsaCalculator";
import { VideoEmbed } from "@/components/VideoEmbed";
import { ALL_RANKING_ARTICLES, getAllRankingSlugs, getRankingArticle } from "@/data/rankings";
import { SITE_NAME, SITE_URL, toIsoDate } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllRankingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getRankingArticle(slug);
  if (!article) return {};

  const url = `${SITE_URL}/rankings/${article.slug}`;
  const publishedTime = toIsoDate(article.publishedDate);
  const modifiedTime = toIsoDate(article.lastUpdated);

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": [{ url: "/feed.xml", title: "Viszlyn rankings" }] },
    },
    openGraph: {
      title: article.ogTitle,
      description: article.ogDescription,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "article",
      publishedTime,
      modifiedTime,
      section: article.eyebrow,
    },
    twitter: {
      card: "summary_large_image",
      title: article.twitterTitle,
      description: article.twitterDescription,
    },
  };
}

export default async function RankingArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getRankingArticle(slug);

  if (!article) {
    notFound();
  }

  const FAQ_JSON_LD = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const url = `${SITE_URL}/rankings/${article.slug}`;
  const publisher = { "@type": "Organization", name: SITE_NAME, url: SITE_URL };

  const ARTICLE_JSON_LD = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: url,
    url,
    datePublished: toIsoDate(article.publishedDate),
    dateModified: toIsoDate(article.lastUpdated),
    articleSection: article.eyebrow,
    inLanguage: "en",
    image: [article.heroImage ? `${SITE_URL}${article.heroImage.ogSrc}` : `${url}/opengraph-image`],
    author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
    publisher,
  };

  const ITEM_LIST_JSON_LD = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: article.chartTitle,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: article.chartItems.length,
    itemListElement: [...article.chartItems]
      .sort((x, y) => x.rank - y.rank)
      .map((item) => ({
        "@type": "ListItem",
        position: item.rank,
        name: item.name,
      })),
  };

  const BREADCRUMB_JSON_LD = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Rankings", item: `${SITE_URL}/rankings` },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
    ],
  };

  const VIDEO_JSON_LD = article.video
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: article.video.title,
        description: article.video.description,
        thumbnailUrl: [`https://i.ytimg.com/vi/${article.video.youtubeId}/maxresdefault.jpg`],
        // Google requires a full datetime with a timezone. Date-only values get midday UTC.
        uploadDate: /^\d{4}-\d{2}-\d{2}$/.test(article.video.uploadDate)
          ? `${article.video.uploadDate}T12:00:00+00:00`
          : article.video.uploadDate,
        duration: article.video.duration,
        embedUrl: `https://www.youtube.com/embed/${article.video.youtubeId}`,
        contentUrl: `https://www.youtube.com/watch?v=${article.video.youtubeId}`,
      }
    : null;

  // Related links: keep the article's own live links, then top up to four with
  // other articles (same section first, newest first) so there are no dead ends.
  // "Read next": the newest article that isn't this one and isn't already in Related Rankings.
  const readNext =
    ALL_RANKING_ARTICLES.find(
      (a) =>
        a.slug !== article.slug &&
        !article.relatedLinks.some((l) => l.href === `/rankings/${a.slug}`),
    ) ?? null;
  const liveRelated = article.relatedLinks.filter((l) => !l.comingSoon);
  const relatedLinks = [...liveRelated];
  if (relatedLinks.length < 4) {
    const taken = new Set([
      `/rankings/${article.slug}`,
      ...(readNext ? [`/rankings/${readNext.slug}`] : []),
      ...relatedLinks.map((l) => l.href),
    ]);
    const candidates = ALL_RANKING_ARTICLES.filter((a) => !taken.has(`/rankings/${a.slug}`)).sort(
      (x, y) =>
        Number(y.eyebrow === article.eyebrow) - Number(x.eyebrow === article.eyebrow) ||
        (toIsoDate(y.publishedDate) ?? "").localeCompare(toIsoDate(x.publishedDate) ?? ""),
    );
    for (const c of candidates) {
      if (relatedLinks.length >= 4) break;
      relatedLinks.push({ title: c.title, href: `/rankings/${c.slug}` });
    }
  }

  return (
    <>
      {[ARTICLE_JSON_LD, ITEM_LIST_JSON_LD, BREADCRUMB_JSON_LD, FAQ_JSON_LD, VIDEO_JSON_LD].filter(Boolean).map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
      <SiteHeader />
      <main className="flex-1">
        <ArticleLayout
          eyebrow={article.eyebrow}
          title={article.title}
          dek={article.dek}
          publishedDate={article.publishedDate}
          lastUpdated={article.lastUpdated}
          dataPeriod={article.dataPeriod}
        >
          {article.switcher && (
            <ArticleSection>
              <p className="font-body text-sm md:text-base text-ink bg-ink/[0.03] border border-stone-light rounded-lg px-4 py-3">
                {article.switcher.text}{" "}
                <Link href={article.switcher.href} className="font-semibold text-signal underline underline-offset-2">
                  {article.switcher.linkText} →
                </Link>
              </p>
            </ArticleSection>
          )}
          <ArticleSection>
            {article.heroImage && article.heroImage.onPage !== false ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={article.heroImage.src}
                alt={article.heroImage.alt}
                width={1200}
                height={630}
                fetchPriority="high"
                className="block w-full h-auto rounded-xl"
              />
            ) : (
              <HeroBanner
                eyebrow={article.eyebrow}
                title={article.title}
                items={article.chartItems}
                source={article.chartSource}
                lowerIsBetter={article.lowerIsBetter}
              />
            )}
          </ArticleSection>

          <ArticleSection title="Quick Answer">
            <p>{article.quickAnswer}</p>
            {article.keyNote && (
              <p className="mt-3 text-sm text-stone">
                <strong className="text-ink">Good to know:</strong> {article.keyNote}
              </p>
            )}
          </ArticleSection>

          {article.rentCalculator && (
            <ArticleSection title={article.rentCalculator.title}>
              <RentCalculator data={article.rentCalculator} />
            </ArticleSection>
          )}

          {article.tfsaCalculator && (
            <ArticleSection title={article.tfsaCalculator.title}>
              <TfsaCalculator data={article.tfsaCalculator} />
            </ArticleSection>
          )}

          {article.fhsaCalculator && (
            <ArticleSection title={article.fhsaCalculator.title}>
              <FhsaCalculator data={article.fhsaCalculator} />
            </ArticleSection>
          )}

          {article.cppCalculator && (
            <ArticleSection title={article.cppCalculator.title}>
              <CppCalculator data={article.cppCalculator} />
            </ArticleSection>
          )}

          {article.indiaSpendingCalculator && (
            <ArticleSection title={article.indiaSpendingCalculator.title}>
              <IndiaSpendingCalculator data={article.indiaSpendingCalculator} />
            </ArticleSection>
          )}

          <ArticleSection>
            <div className="bg-ink/[0.02] border border-stone-light rounded-lg p-5 md:p-8">
              <ChartHeader title={article.chartTitle} source={article.chartSource} />
              <RankChart items={article.chartItems} comparisonLabel={article.comparisonLabel} />
              <p className="font-body text-xs text-stone mt-4">{article.chartTapNote}</p>
            </div>
          </ArticleSection>

          <ArticleSection title="What to know">
            <p>{article.introParagraph}</p>
          </ArticleSection>

          {[...(article.calloutBox ? [article.calloutBox] : []), ...(article.extraCallouts ?? [])].map((box) => (
            <ArticleSection key={box.label}>
              <div className="bg-signal/[0.05] border border-signal/30 rounded-lg p-5 md:p-6">
                <p className="font-body text-xs font-bold text-signal uppercase tracking-wide mb-2">
                  {box.label}
                </p>
                <p className="font-body text-sm text-ink-soft leading-relaxed">
                  {box.body}
                </p>
              </div>
            </ArticleSection>
          ))}

          {article.video && (
            <ArticleSection title="Watch the ranking">
              <VideoEmbed video={article.video} />
            </ArticleSection>
          )}

          <ArticleSection
            title={
              article.entriesTitle ??
              (article.detailedEntries[0].rank < article.detailedEntries[article.detailedEntries.length - 1].rank
                ? `Ranked No. 1 to No. ${Math.max(...article.detailedEntries.map((entry) => entry.rank))}`
                : `Ranked No. ${Math.max(...article.detailedEntries.map((entry) => entry.rank))} to No. 1`)
            }
          >
            <RankEntryList
              entries={article.detailedEntries}
              chartItems={article.chartItems}
              openCount={article.openEntries}
              earningsLabel={article.entryValueLabel}
              comparisonLabel={article.comparisonLabel}
            />
          </ArticleSection>

          {[...(article.extraTable ? [article.extraTable] : []), ...(article.extraTables ?? [])].map((table) => (
            <ArticleSection key={table.title} title={table.title}>
              <p>{table.intro}</p>
              <div className="overflow-x-auto mt-4 border border-stone-light rounded-lg">
                <table className="w-full font-body text-sm">
                  <thead className="bg-ink/[0.03] text-left text-stone">
                    <tr>
                      {!table.hideRank && <th className="px-3 py-2 font-semibold">Rank</th>}
                      <th className="px-3 py-2 font-semibold">{table.nameLabel ?? "Economy"}</th>
                      <th className="px-3 py-2 font-semibold text-right">{table.valueLabel}</th>
                      {table.secondaryLabel && (
                        <th className="px-3 py-2 font-semibold text-right">{table.secondaryLabel}</th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row) => (
                      <tr key={row.name} className="border-t border-stone-light">
                        {!table.hideRank && <td className="px-3 py-2 text-stone">{row.rank}</td>}
                        <td className="px-3 py-2 font-semibold text-ink">{row.name}</td>
                        <td className="px-3 py-2 text-right tabular-nums">{row.value}</td>
                        {table.secondaryLabel && (
                          <td className="px-3 py-2 text-right tabular-nums">{row.secondary}</td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {table.note && (
                <p className="font-body text-xs text-stone mt-3">{table.note}</p>
              )}
            </ArticleSection>
          ))}

          <ArticleSection title="What the numbers tell us">
            <KeyTakeaway
              stat={article.keyTakeaway.stat}
              label={article.keyTakeaway.label}
              comparisonStat={article.keyTakeaway.comparisonStat}
              comparisonLabel={article.keyTakeaway.comparisonLabel}
              note={article.keyTakeaway.note}
            />
          </ArticleSection>

          <SourceNote
            dataPeriod={article.sourceNote.dataPeriod}
            lastUpdated={article.sourceNote.lastUpdated}
            sources={article.sourceNote.sources}
            methodology={article.sourceNote.methodology}
            sourceLinks={article.sourceNote.sourceLinks}
          />

          <ArticleSection title="Frequently Asked Questions">
            <FAQ items={article.faqItems} />
          </ArticleSection>

          {readNext && (
            <ArticleSection>
              <ReadNext article={readNext} />
            </ArticleSection>
          )}

          <ArticleSection title="Related Rankings">
            <RelatedRankings
              links={relatedLinks.map((l) => {
                const live = ALL_RANKING_ARTICLES.find((a) => `/rankings/${a.slug}` === l.href);
                return live ? { ...l, title: live.title } : l;
              })}
            />
          </ArticleSection>

          <ArticleSection>
            <FollowBox />
          </ArticleSection>
        </ArticleLayout>
      </main>
      <SiteFooter />
    </>
  );
}
