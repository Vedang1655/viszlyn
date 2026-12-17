import Link from "next/link";

export type ArticleCard = {
  title: string;
  href: string;
  eyebrow?: string;
  dek?: string;
};

// Plain card grid used by /rankings, category pages and homepage sections.
export function ArticleGrid({
  heading,
  items,
  cols = 2,
  showDek = true,
}: {
  heading?: string;
  items: ArticleCard[];
  cols?: 2 | 3;
  showDek?: boolean;
}) {
  return (
    <section className="max-w-6xl mx-auto px-5 md:px-8 py-8">
      {heading && (
        <h2 className="font-display font-semibold text-sm tracking-widest text-stone uppercase mb-5">
          {heading}
        </h2>
      )}
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""} gap-4`}>
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex flex-col gap-2 p-5 rounded-xl border border-stone-light/60 hover:border-signal/40 hover:bg-ink/[0.02] transition-colors"
          >
            {item.eyebrow && (
              <span className="font-body text-[10px] font-semibold tracking-widest text-signal uppercase">
                {item.eyebrow}
              </span>
            )}
            <span className="font-display font-semibold text-base text-ink leading-snug group-hover:text-signal transition-colors">
              {item.title}
            </span>
            {showDek && item.dek && <p className="font-body text-sm text-stone line-clamp-2">{item.dek}</p>}
          </Link>
        ))}
      </div>
    </section>
  );
}
