import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AllRankingsView } from "@/components/AllRankingsView";
import { ALL_RANKING_ARTICLES } from "@/data/rankings";
import { extraPageParams, pageCount } from "@/lib/pagination";

type PageProps = {
  params: Promise<{ n: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return extraPageParams(ALL_RANKING_ARTICLES.length);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { n } = await params;
  return {
    title: `All Rankings, Page ${n} | Viszlyn`,
    description: `Every Viszlyn ranking and data story, page ${n}.`,
    alternates: { canonical: `https://www.viszlyn.io/rankings/page/${n}` },
  };
}

export default async function RankingsPagedPage({ params }: PageProps) {
  const { n } = await params;
  const page = Number(n);
  if (!Number.isInteger(page) || page < 2 || page > pageCount(ALL_RANKING_ARTICLES.length)) notFound();
  return <AllRankingsView page={page} />;
}
