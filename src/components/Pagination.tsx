import Link from "next/link";
import { pageHref } from "@/lib/pagination";

// Numbered page links: ← Prev 1 2 3 Next →. Plain links, crawlable.
export function Pagination({ base, page, total }: { base: string; page: number; total: number }) {
  if (total <= 1) return null;
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  const btn = "font-body text-sm min-w-10 h-10 px-3 inline-flex items-center justify-center rounded-lg border transition-colors";

  return (
    <nav aria-label="Pages" className="max-w-6xl mx-auto px-5 md:px-8 pb-12">
      <p className="font-body text-xs text-stone mb-3">
        Page {page} of {total}
      </p>
      <div className="flex flex-wrap gap-2">
        {page > 1 && (
          <Link href={pageHref(base, page - 1)} rel="prev" className={`${btn} border-stone-light hover:border-ink`}>
            ← Prev
          </Link>
        )}
        {pages.map((p) =>
          p === page ? (
            <span key={p} aria-current="page" className={`${btn} bg-ink text-paper border-ink font-semibold`}>
              {p}
            </span>
          ) : (
            <Link key={p} href={pageHref(base, p)} className={`${btn} border-stone-light hover:border-ink`}>
              {p}
            </Link>
          )
        )}
        {page < total && (
          <Link href={pageHref(base, page + 1)} rel="next" className={`${btn} border-stone-light hover:border-ink`}>
            Next →
          </Link>
        )}
      </div>
    </nav>
  );
}
