import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalHeading } from "@/components/LegalPage";
import { SOCIAL_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About | Viszlyn",
  description:
    "Viszlyn is an independent publication that ranks the world's biggest numbers in money, tech and the world, with the sources and data period shown for every ranking.",
  alternates: { canonical: "https://www.viszlyn.io/about" },
};

const linkClass = "text-signal underline underline-offset-2";

export default function AboutPage() {
  return (
    <LegalPage
      title="About Viszlyn"
      intro="Data. Visualized. Viszlyn turns big numbers into quick, readable rankings."
    >
      <p>
        Viszlyn is an independent publication that ranks the world&apos;s
        biggest numbers, such as the richest people, the largest economies, the
        most valuable companies and the costliest cities, and explains what sits
        behind them. Every ranking identifies its data period, its source and the
        context needed to understand the figures.
      </p>

      <div id="author" className="scroll-mt-24">
        <LegalHeading>Who runs it</LegalHeading>
      </div>
      <p>
        Viszlyn is run by Vedang Khamar, an independent publisher based in
        Ontario, Canada. Vedang chooses the topics, reviews every article and
        decides what is published. He holds a Bachelor of Engineering in
        Computer Engineering and a certificate in Web Development from
        Conestoga College.
      </p>
      <p>
        Every ranking is checked against its original source before it is
        published, and any figure that can&apos;t be verified is left out. Most
        figures are shown as the source publishes them. When we calculate or
        estimate a figure ourselves, we label it as a Viszlyn calculation or
        estimate and explain how we got it. Each article names its source, its
        data period and what the numbers do and don&apos;t measure.
      </p>

      <LegalHeading>How we use AI</LegalHeading>
      <p>
        AI tools help us with research, fact-checking, drafting, charts, video
        narration and building the site. AI can make mistakes, so figures are
        checked against the original source, and Vedang reviews each article
        before it goes live. If you find an error, please tell us and we will
        correct it.
      </p>

      <LegalHeading>What you will find here</LegalHeading>
      <ul className="list-disc pl-6 flex flex-col gap-2">
        <li>
          Rankings of people, companies, countries and cities across Money, Tech
          and World.
        </li>
        <li>
          Figures, data periods, sources and methodology notes for every
          ranking.
        </li>
        <li>
          Plain-language explanations of what is counted, what is excluded and
          why different rankings of the same topic can disagree.
        </li>
      </ul>

      <LegalHeading>How we work</LegalHeading>
      <p>
        We prioritize primary and widely recognized sources, such as the
        International Monetary Fund for economic data and the original
        publisher for its own rankings. When a secondary source is used we say
        so, and we distinguish projections and estimates from confirmed
        results. Read the full process on our{" "}
        <Link href="/methodology" className={linkClass}>
          editorial standards and methodology
        </Link>{" "}
        page.
      </p>

      <LegalHeading>Corrections</LegalHeading>
      <p>
        If you spot an error, please tell us through the{" "}
        <Link href="/contact" className={linkClass}>
          contact page
        </Link>
        . Confirmed errors are corrected, and the article&apos;s last-updated
        date is revised where appropriate.
      </p>

      <LegalHeading>Follow Viszlyn</LegalHeading>
      <p>
        {SOCIAL_LINKS.map((s, i) => (
          <span key={s.href}>
            {i > 0 && " · "}
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {s.label}
            </a>
          </span>
        ))}
      </p>
    </LegalPage>
  );
}
