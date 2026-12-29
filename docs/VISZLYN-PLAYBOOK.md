# Viszlyn Playbook

How Viszlyn articles, heroes, reviews and videos are made. Read this first in any new session.
Owner: Vedang Khamar. Site: https://www.viszlyn.io (Next.js on Vercel Hobby). Repo: Vedang1655/viszlyn.

**Current plan (Jan-Mar 2027):** read `docs/ROADMAP-90-DAYS.md` before suggesting topics, title changes or site changes.

## Who does what

- **Muse** (research agent): topic ideas, research CSV + notes + saved proof pages + Commons photos zip; Shorts/Reels (reel kit); long videos (silent build, then voice kit).
- **ChatGPT**: independent review of the plain-text review copy. Ask it for ALL fixes in one pass.
- **Claude**: verifies research against the original sources, builds the article + hero, opens the PR, writes the review copy, applies review fixes, checks finished videos.
- **Vedang**: decides topics, reviews, merges PRs, uploads, requests indexing in Search Console.

Before proposing a new article, search src/data/rankings for an existing one on the same topic.

Don't build when Vedang only *shows* something (a brief, a plan, a reference). Build on an explicit ask, or when he sends research for an agreed topic.

## Article workflow

1. Research arrives (CSV + notes + photos zip). Verify: re-run every calculation; spot-check key figures against the original source (the publisher's own page/PDF/filing, not news or Wikipedia when avoidable). Read notes for flagged disagreements.
2. Fix before building: remove claims the source doesn't support, interpretive lines with no source, and anything about allegations against individuals.
3. Write `src/data/rankings/<slug>.ts` (copy the structure of a recent article, e.g. `largest-countries-by-area-2026.ts`). Register in `src/data/rankings/index.ts`: import before `import { RankingArticle }`, entry right after `export const ALL_RANKING_ARTICLES: RankingArticle[] = [`.
4. Photos: `public/rankings/<slug>/<name>.webp` at 1200px wide (sharp), look at a contact sheet of all of them before committing.
5. Hero: `scripts/hero-images/<slug>.mjs` using `renderHero({ slug, css, body })` from `./render.mjs`, then `node scripts/hero-images/<slug>.mjs`. Output: `public/heroes/<slug>.webp` + `<slug>-og.png`. Always look at the PNG and fix overlaps/clipping.
6. `npx tsc --noEmit -p .` (if it complains about generated types, run `npx next typegen` first).
7. Branch `content/<topic>` → commit → push → open PR with `gh api repos/Vedang1655/viszlyn/pulls -f title=... -f head=<branch> -f base=main -F body=@file`. Never push to main.
8. Review copy: `npx tsx scripts/review-copy.ts <slug> > REVIEW-<slug>.txt`, then append a `== FOR THE REVIEWER ==` block (sources, key figures, judgement calls, what changed from the research). Send it as a plain .txt.
9. Apply ChatGPT's fixes in one commit to the same branch. Check the Vercel status on the commit. After merge: request indexing for the URL.

**Homepage featured article (automatic):** the homepage "Featured Data Story" is the article with the newest `publishedDate` (`newestArticle()` in `src/app/page.tsx`). On a tie, the article higher in `ALL_RANKING_ARTICLES` wins, so a new article (registered at the top of the list, dated today) becomes featured on merge. Nothing to set by hand. If it doesn't show, check the date format ("December 12, 2026") and that the production deploy finished; then hard-refresh.

## Content rules

- **Answer the title within 5 seconds (Dec 29, 2026).** Page order: hero, quick answer, calculator (if any), chart, then details. `quickAnswer` is at most about 40 words and says exactly what the title promises. Put the one caveat readers must see in `keyNote` (one or two short sentences). Everything else goes in the intro and callouts, which now show below the chart. Never write "chart below" there. Use at most two callouts, and cut anything that doesn't help answer the title.

- Sources, in three tiers (adopted Dec 21, 2026):
  1. Official/primary (preferred): statistics offices, OECD/IMF/UN, company filings.
  2. Established publishers of their own data (Forbes, Kearney, Tax Foundation, Michelin, Box Office Mojo, Numbeo...): usable, but credit by name, state the date, and label the type ("estimate", "crowdsourced").
  3. Second-hand copies (Visual Capitalist, other infographic pages, blogs, social posts, news summaries): ideas only, never the source.
- Never-changing rule: take numbers from the original source itself, never from VC's or another page's copy.
- Guards: never mix tiers inside one ranking without labelling each figure; if a Tier 2 source contradicts itself (e.g. different same-day figures), use one dated snapshot and say so, or wait.
- **Check the licence before building.** CREA's terms (checked Dec 27, 2026) don't allow publishing its MLS HPI prices without written consent: don't use CREA prices in new work unless consent arrives. OK to publish with credit: Statistics Canada (Open Licence) and CMHC (credit line + "does not constitute an endorsement").
- **IMF permission (email of Dec 28, 2026):** IMF data may be used, with ads, as long as the site stays free to read (no fee or paywall) and the IMF is credited.
- **Show real prices, not only % changes.** In price rankings, give readers the amount before and now where a source allows it. Label estimates.
- One source and one year per comparison; never round or invent figures; credit every source with a link. Label calculations as "Viszlyn calculation".
- If the reviewer cites a newer edition of a source, verify it exists before switching.
- Disputed territories: follow the source's own footnotes, check which figure a footnote is attached to (e.g. population vs area), word it neutrally.
- Eyebrows must match an existing category page (`src/app/category/[slug]/page.tsx`): World, Money, Tech, Business, etc. A missing category = 404.
- Scope: global, single-country and continent rankings are all good (Canada, India, Europe...). Avoid two-country head-to-heads.
- Audience: mostly Canada, then India, US. A Canada/India angle in the callout or FAQs helps when it fits naturally.
- Use "No. 1", never "#1", in captions and upload text. Max 5 hashtags. AI labels ON.
- Keep how-to steps for Vedang short and simple.

## Photos

- Wikimedia Commons only, licences CC0 / Public domain / CC BY / CC BY-SA, credited per entry (author, licence, licence URL, source URL).
- No identifiable private people; no logos or game art as the subject; Claude does not put photos of public figures (celebrities, CEOs, artists) into articles — use flags instead.
- Every photo is checked visually before commit.

## Hero rules (Visual Capitalist style)

- The picture IS the chart: the full ranking drawn as one topic-shaped visual (map, squares, hulls, chip, bars, timeline), values printed on the shapes, flags for countries, big bold title. No company logos.
- Canada-only articles: the word CANADA big and bold at the top.
- Each article gets its own distinct design; never reuse a layout for a different topic.
- **Phone readability (Discover shows ~400px wide):** few, big items. If the full ranking is too dense, make TWO versions from one script: detailed for the article (`heroImage.src`, e.g. `<slug>-full.webp`) and a simple big one for sharing/Discover (`heroImage.ogSrc`, `<slug>-og.png`). Example: `scripts/hero-images/largest-economies-world-2026.mjs`.
- Keep key content away from the edges (Discover crops). Use `box-sizing:border-box` for boxed panels.
- Honest scales: start from zero; area-true squares for areas; label approximate comparisons.
- Background images must be public domain or licensed (e.g. NASA Blue Marble at `scripts/hero-images/assets/blue-marble.jpg`) and kept faint, away from the data.

## Videos

- Shorts/Reels: Muse uses the reel kit (`reel-kit.zip`: layers.mjs, gen.py, audio.py, tts.py, build.sh). Voice Kokoro `am_michael`, ~ -14 LUFS. Muse edits only script.json and meta.json.
- Long videos: Muse builds the silent video, then runs the voice kit (`longvoice-kit.zip`: `python3 make_voice.py silent.mp4 script.txt final.mp4`). script.txt parts start with `[M:SS] Chapter` (or `[M:SS] - sub-part`). Same Kokoro voice as Shorts. Outputs final video + chapter times.
- Claude only checks the finished video: has an audio track, loudness, no silent gaps, readable text on a phone, correct numbers, "No. 1" not "#1".
- Map videos: use equal-area projections for size comparisons; for India use the India point-of-view boundaries (Natural Earth POV files).

## Saving usage

- Start a fresh chat per article or task; this playbook + the repo carry the context.
- Batch review fixes into one round; spot-check figures when Muse saved proof pages; one hero render + one fix pass.
