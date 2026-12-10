// Heroes for /rankings/gold-production-by-country-2026. Each country is a gold ingot whose LENGTH is
// proportional to its 2025 gold mine production (scale starts at zero).
// Two versions from one script:
//   - FULL (all 10) -> public/heroes/gold-production-by-country-2026-full.webp (inside the article)
//   - SHARE (top 5, big) -> public/heroes/gold-production-by-country-2026-og.png (Discover / social)
// Data: USGS Mineral Commodity Summaries 2026, gold chapter, 2025 (estimated), metric tons.
// Run: node scripts/hero-images/gold-production-by-country-2026.mjs
import { readFile, rename, rm } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const SLUG = "gold-production-by-country-2026";
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");

const DATA = [
  ["1", "China", "cn", 380], ["2", "Russia", "ru", 310], ["3", "Australia", "au", 280], ["4", "Canada", "ca", 200],
  ["5", "United States", "us", 160], ["6", "Ghana", "gh", 150], ["7", "Mexico", "mx", 140],
  ["=8", "Kazakhstan", "kz", 130], ["=8", "Uzbekistan", "uz", 130], ["10", "Peru", "pe", 110],
];

const CFG = {
  full: { file: "full", rows: DATA, top: 150, rowH: 42, gap: 2.4, labelW: 300, maxW: 700, name: 21, val: 22, h1: 52, sub: true },
  share: { file: "og", rows: DATA.slice(0, 5).map((r) => (r[2] === "us" ? [r[0], "USA", r[2], r[3]] : r)), top: 172, rowH: 72, gap: 12, labelW: 300, maxW: 680, name: 36, val: 38, h1: 64, sub: false, title: "Who Mines the Most <em>Gold?</em>" },
};

async function build(c) {
  const max = DATA[0][3];
  const rows = (await Promise.all(c.rows.map(async ([rank, name, cc, v], i) => {
    const y = c.top + i * (c.rowH + c.gap);
    const w = Math.round((v / max) * c.maxW);
    return `<div class="row${cc === "ca" ? " ca" : ""}" style="top:${y}px;height:${c.rowH}px">
      <div class="lab" style="width:${c.labelW}px;font-size:${c.name}px">
        <span class="rk">${rank.replace("=", "")}</span><img src="${await flag(cc)}" style="height:${Math.round(c.rowH * 0.6)}px"/><span>${name}</span></div>
      <div class="ingot" style="width:${w}px"><div class="face"></div></div>
      <div class="val" style="font-size:${c.val}px">${v} t</div></div>`;
  }))).join("");
  const sub = c.sub
    ? `<div class="sub">Gold mine production in 2025 (estimated), metric tons · bar length = tonnes mined</div>`
    : `<div class="sub big">Top 5 of 2025 (est.) · tonnes of gold mined</div>`;
  const foot = c.sub
    ? `<div class="foot"><span>Kazakhstan and Uzbekistan tie at No. 8. World total: 3,300 t (rounded). Data: USGS Mineral Commodity Summaries 2026.</span><span class="site">viszlyn.io</span></div>`
    : `<div class="foot"><span>Then Ghana, Mexico, Kazakhstan, Uzbekistan, Peru · Data: USGS</span><span class="site">viszlyn.io</span></div>`;
  const body = `<div class="wrap">
    <div class="head"><div class="eyebrow"><span class="vv">V</span>Ranked · Gold mining · USGS</div>
    <h1>${c.title ?? "The Countries That <em>Mine the Most Gold</em>"}</h1>${sub}</div>
    ${rows}${foot}</div>`;
  const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;
     background:linear-gradient(160deg,#1C1917 0%,#292524 50%,#0C0A09 100%)}
  .head{position:absolute;left:40px;top:22px;right:40px}
  .eyebrow{display:flex;align-items:center;gap:12px;color:#FBBF24;font-weight:800;font-size:15px;letter-spacing:1.5px;text-transform:uppercase}
  .vv{display:grid;place-items:center;width:28px;height:28px;border-radius:7px;background:#FBBF24;color:#1C1917;font-weight:900;font-size:19px;letter-spacing:0}
  h1{margin:6px 0 0;font-size:${c.h1}px;line-height:1.05;font-weight:900;letter-spacing:-1.5px;text-transform:uppercase}
  h1 em{font-style:normal;color:#FBBF24}
  .sub{margin-top:6px;font-size:18px;color:#D6D3D1;font-weight:600}.sub.big{font-size:24px}
  .row{position:absolute;left:40px;right:40px;display:flex;align-items:center}
  .lab{display:flex;align-items:center;gap:12px;font-weight:800;flex:none;white-space:nowrap}
  .lab img{border-radius:4px;box-shadow:0 0 0 1px rgba(255,255,255,.5)}
  .rk{display:inline-block;min-width:1.4em;text-align:right;color:#FBBF24;font-weight:900}
  .ingot{position:relative;height:84%;flex:none;clip-path:polygon(4% 0,96% 0,100% 100%,0 100%);
     background:linear-gradient(180deg,#FDE68A 0%,#F59E0B 45%,#B45309 100%)}
  .ingot .face{position:absolute;left:5%;right:5%;top:10%;height:22%;background:rgba(255,255,255,.35);border-radius:2px}
  .row.ca .lab span:last-child{color:#FCA5A5}
  .row.ca .ingot{background:linear-gradient(180deg,#FDE68A 0%,#F59E0B 45%,#B45309 100%);outline:none;box-shadow:none}
  .row.ca .val{color:#FCA5A5}
  .val{margin-left:14px;font-weight:900;color:#FDE68A;white-space:nowrap}
  .foot{position:absolute;left:40px;right:40px;bottom:12px;display:flex;justify-content:space-between;gap:20px;font-size:${c.sub ? 13 : 18}px;color:#A8A29E}
  .site{font-weight:800;color:#FBBF24;white-space:nowrap}`;
  await renderHero({ slug: `${SLUG}-${c.file}`, css, body });
}

await build(CFG.full);
await build(CFG.share);
await rename(path.join(ROOT, `public/heroes/${SLUG}-og-og.png`), path.join(ROOT, `public/heroes/${SLUG}-og.png`));
await rm(path.join(ROOT, `public/heroes/${SLUG}-full-og.png`), { force: true });
await rm(path.join(ROOT, `public/heroes/${SLUG}-og.webp`), { force: true });
