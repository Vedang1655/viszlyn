import type { Metadata } from "next";
import { AllRankingsView } from "@/components/AllRankingsView";

export const metadata: Metadata = {
  title: "All Rankings | Viszlyn",
  description: "Every Viszlyn ranking and data story, newest first, with sources and methodology for each.",
  alternates: { canonical: "https://www.viszlyn.io/rankings" },
};

export default function RankingsIndex() {
  return <AllRankingsView page={1} />;
}
