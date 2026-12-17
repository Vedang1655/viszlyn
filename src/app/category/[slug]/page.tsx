import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryView } from "@/components/CategoryView";
import { CATEGORY_INTROS, CATEGORY_LABELS } from "@/lib/categories";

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
  if (!CATEGORY_LABELS[slug]) notFound();
  return <CategoryView slug={slug} page={1} />;
}
