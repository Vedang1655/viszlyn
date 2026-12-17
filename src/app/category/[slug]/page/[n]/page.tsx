import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryView } from "@/components/CategoryView";
import { CATEGORY_LABELS, articlesInCategory } from "@/lib/categories";
import { extraPageParams, pageCount } from "@/lib/pagination";

type PageProps = {
  params: Promise<{ slug: string; n: string }>;
};

export const dynamicParams = false;

// Pages 2..N for each category that has more than one page.
export function generateStaticParams() {
  return Object.keys(CATEGORY_LABELS).flatMap((slug) =>
    extraPageParams(articlesInCategory(slug).length).map(({ n }) => ({ slug, n }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, n } = await params;
  const label = CATEGORY_LABELS[slug];
  if (!label) return {};
  return {
    title: `${label} Rankings, Page ${n} | Viszlyn`,
    description: `More Viszlyn ${label} rankings, page ${n}.`,
    alternates: { canonical: `https://www.viszlyn.io/category/${slug}/page/${n}` },
  };
}

export default async function CategoryPagedPage({ params }: PageProps) {
  const { slug, n } = await params;
  const page = Number(n);
  const total = pageCount(articlesInCategory(slug).length);
  if (!CATEGORY_LABELS[slug] || !Number.isInteger(page) || page < 2 || page > total) notFound();
  return <CategoryView slug={slug} page={page} />;
}
