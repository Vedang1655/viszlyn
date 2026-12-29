// Prints a plain-text review copy of one article (for pasting into ChatGPT).
// Usage: npx tsx scripts/review-copy.ts <slug> > REVIEW-<slug>.txt
// Then append a "== FOR THE REVIEWER ==" block listing what to check (sources, key figures, judgement calls).
import { ALL_RANKING_ARTICLES } from "../src/data/rankings";

const slug = process.argv[2];
const a = ALL_RANKING_ARTICLES.find((x) => x.slug === slug);
if (!a) {
  console.error(`No article with slug "${slug}"`);
  process.exit(1);
}
const L: string[] = [];
const p = (s = "") => L.push(s);
p(`URL: https://www.viszlyn.io/rankings/${a.slug}`); p();
p(`META TITLE: ${a.metaTitle}`); p(`META DESCRIPTION: ${a.metaDescription}`);
p(`OG TITLE: ${a.ogTitle}`); p(`OG DESCRIPTION: ${a.ogDescription}`);
p(`TWITTER TITLE: ${a.twitterTitle}`); p(`TWITTER DESCRIPTION: ${a.twitterDescription}`); p();
p(`EYEBROW: ${a.eyebrow}`); p(`TITLE: ${a.title}`); p(`DEK: ${a.dek}`);
p(`PUBLISHED: ${a.publishedDate} | UPDATED: ${a.lastUpdated} | DATA PERIOD: ${a.dataPeriod}`);
if (a.heroImage) p(`HERO ALT: ${a.heroImage.alt}`); p();
p(`QUICK ANSWER: ${a.quickAnswer}`); p(); p(`INTRO: ${a.introParagraph}`); p();
if (a.calloutBox) { p(`CALLOUT — ${a.calloutBox.label}: ${a.calloutBox.body}`); p(); }
for (const b of a.extraCallouts ?? []) { p(`CALLOUT — ${b.label}: ${b.body}`); p(); }
p(`CHART: ${a.chartTitle}`); p(`Source line: ${a.chartSource}`);
for (const c of a.chartItems) p(`  ${c.rankLabel ?? c.rank}. ${c.name} — ${c.value}${c.countries ? ` [${c.countries.map((x) => x.name).join(", ")}]` : ""}`);
p(); p("ENTRIES");
for (const e of a.detailedEntries) {
  p(`No. ${e.rankLabel ?? e.rank} ${e.name} — ${e.earnings} | ${e.category}${e.origin ? ` · ${e.origin}` : ""}`);
  p(`  ${e.blurb}`); p(`  Standout: ${e.standoutFact}`); p(`  Source: ${e.sourceTag}`);
  if (e.image) p(`  Photo: ${e.image.author}, ${e.image.license}, ${e.image.sourceUrl}`);
  p();
}
for (const t of [...(a.extraTable ? [a.extraTable] : []), ...(a.extraTables ?? [])]) {
  p(t.title.toUpperCase()); p(t.intro);
  for (const r of t.rows) p(`  ${t.hideRank ? "-" : `${r.rank}.`} ${r.name} — ${t.valueLabel}: ${r.value}${r.secondary ? ` (${t.secondaryLabel}: ${r.secondary})` : ""}`);
  if (t.note) p(t.note);
  p();
}
const k = a.keyTakeaway;
p(`KEY TAKEAWAY: ${k.stat} — ${k.label} | ${k.comparisonStat} — ${k.comparisonLabel}`); p(`  Note: ${k.note}`); p();
const s = a.sourceNote;
p(`SOURCES: ${s.sources}`); p(`METHODOLOGY: ${s.methodology}`);
for (const l of s.sourceLinks ?? []) p(`  ${l.label}: ${l.href}`); p();
p("FAQ"); for (const f of a.faqItems) { p(`Q: ${f.question}`); p(`A: ${f.answer}`); p(); }
p("RELATED"); for (const r of a.relatedLinks) p(`  ${r.title} → ${r.href}`);
console.log(L.join("\n"));
