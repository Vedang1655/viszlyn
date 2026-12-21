import { ReactNode } from "react";
import Link from "next/link";
import { AUTHOR } from "@/lib/site";

type ArticleLayoutProps = {
  eyebrow: string;
  title: string;
  dek: string;
  publishedDate: string;
  lastUpdated?: string;
  dataPeriod?: string;
  children: ReactNode;
};

export function ArticleLayout({
  eyebrow,
  title,
  dek,
  publishedDate,
  lastUpdated,
  dataPeriod,
  children,
}: ArticleLayoutProps) {
  return (
    <article className="max-w-6xl mx-auto px-5 md:px-8 py-12">
      <div>
      <nav aria-label="Breadcrumb" className="font-body text-xs text-stone mb-4">
        <Link href="/" className="hover:text-signal">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/rankings" className="hover:text-signal">Rankings</Link>
        <span aria-hidden="true"> / </span>
        <Link href={`/category/${eyebrow.toLowerCase()}`} className="hover:text-signal">{eyebrow}</Link>
      </nav>
      <span className="font-body text-xs font-semibold tracking-widest text-signal uppercase">
        {eyebrow}
      </span>
      <h1 className="font-display font-bold text-3xl md:text-4xl text-ink mt-3 mb-4 leading-[1.15]">
        {title}
      </h1>
      <p className="font-body text-lg text-ink-soft leading-relaxed mb-4">{dek}</p>
      <div className="flex flex-wrap gap-x-4 gap-y-1 font-data text-xs text-stone border-t border-b border-stone-light py-3 mb-10">
        <span>
          By{" "}
          <Link href="/about#author" rel="author" className="text-ink hover:text-signal underline underline-offset-2">
            {AUTHOR.name}
          </Link>
        </span>
        <span>Published {publishedDate}</span>
        {lastUpdated && <span>Updated {lastUpdated}</span>}
        {dataPeriod && <span>Data period: {dataPeriod}</span>}
      </div>

      <div className="flex flex-col gap-10">{children}</div>
      </div>
    </article>
  );
}

export function ArticleSection({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <section>
      {title && (
        <h2 className="font-display font-semibold text-2xl text-ink mb-4">
          {title}
        </h2>
      )}
      <div className="font-body text-base text-ink-soft leading-relaxed flex flex-col gap-4">
        {children}
      </div>
    </section>
  );
}

export function SourceNote({
  dataPeriod,
  lastUpdated,
  sources,
  methodology,
  sourceLinks,
}: {
  dataPeriod: string;
  lastUpdated: string;
  sources: string;
  methodology: string;
  sourceLinks?: { label: string; href: string }[];
}) {
  return (
    <div className="bg-ink/[0.03] border border-stone-light rounded-lg p-5">
      <span className="font-body text-xs font-semibold tracking-widest text-stone uppercase block mb-3">
        Data Sources &amp; Methodology
      </span>
      <dl className="flex flex-col gap-2 mb-3">
        <div className="flex flex-col sm:flex-row gap-0.5 sm:gap-2 text-sm">
          <dt className="font-body font-medium text-ink shrink-0 whitespace-nowrap">Data period:</dt>
          <dd className="font-data text-stone min-w-0 break-words">{dataPeriod}</dd>
        </div>
        <div className="flex flex-col sm:flex-row gap-0.5 sm:gap-2 text-sm">
          <dt className="font-body font-medium text-ink shrink-0 whitespace-nowrap">Last updated:</dt>
          <dd className="font-data text-stone min-w-0 break-words">{lastUpdated}</dd>
        </div>
        <div className="flex flex-col sm:flex-row gap-0.5 sm:gap-2 text-sm">
          <dt className="font-body font-medium text-ink shrink-0 whitespace-nowrap">Sources:</dt>
          <dd className="font-body text-stone min-w-0 break-words">{sources}</dd>
        </div>
        {sourceLinks && sourceLinks.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-0.5 sm:gap-2 text-sm">
            <dt className="font-body font-medium text-ink shrink-0 whitespace-nowrap">Source links:</dt>
            <dd className="font-body text-stone min-w-0 break-words">
              <ul className="flex flex-col gap-1">
                {sourceLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        )}
      </dl>
      <p className="font-body text-sm text-stone leading-relaxed border-t border-stone-light pt-3">
        {methodology}
      </p>
      <p className="font-body text-xs text-stone leading-relaxed mt-2 italic">
        Figures marked as estimates are based on publicly available
        information and may vary from other published sources.
      </p>
    </div>
  );
}
