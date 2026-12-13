// Heroes for /rankings/silver-production-by-country-2026. Each country is a stack of silver coins whose
// HEIGHT is proportional to its 2025 silver mine production (scale starts at zero).
// Two versions from one script:
//   - FULL (all 11; Argentina and India tie at No. 10) -> public/heroes/silver-production-by-country-2026-full.webp
//   - SHARE (top 5, big) -> public/heroes/silver-production-by-country-2026-og.png (Discover / social)
// Data: USGS Mineral Commodity Summaries 2026, silver chapter, 2025 (estimated), metric tons.
// Run: node scripts/hero-images/silver-production-by-country-2026.mjs
import { readFile, rename, rm } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const SLUG = "silver-production-by-country-2026";
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");

const DATA = [
  ["1", "Mexico", "mx", 6300], ["2", "Peru", "pe", 3600], ["3", "China", "cn", 3400], ["4", "Bolivia", "bo", 1500],
  ["5", "Chile", "cl", 1400], ["6", "Poland", "pl", 1300], ["7", "Russia", "ru", 1200], ["8", "USA", "us", 1100],
  ["9", "Australia", "au", 1000], ["=10", "Argentina", "ar", 800], ["=10", "India", "in", 800],
];
const fmt = (v) => v.toLocaleString("en-US");

const CFG = {
  full: { file: "full", rows: DATA, x0: 50, x1: 1150, base: 505, maxH: 300, coinW: 74, name: 16, val: 19, flagH: 22, h1: 46, sub: true },
  share: { file: "og", rows: DATA.slice(0, 5), x0: 70, x1: 1130, base: 470, maxH: 235, coinW: 150, name: 30, val: 34, flagH: 34, h1: 62, sub: false, title: "Who Mines the Most <em>Silver?</em>" },
};

async function build(c) {
  const n = c.rows.length, slot = (c.x1 - c.x0) / n, max = DATA[0][3];
  const stacks = (await Promise.all(c.rows.map(async ([rank, name, cc, v], i) => {
    const h = Math.max(14, Math.round((v / max) * c.maxH));
    const cx = c.x0 + slot * i + slot / 2, left = cx - c.coinW / 2, capH = Math.round(c.coinW * 0.32);
    return `<div class="stack${cc === "in" ? " in" : ""}" style="left:${left}px;top:${c.base - h}px;width:${c.coinW}px;height:${h}px"></div>
      <div class="cap" style="left:${left}px;top:${c.base - h - capH / 2}px;width:${c.coinW}px;height:${capH}px"></div>
      <div class="val" style="left:${cx - slot / 2}px;width:${slot}px;top:${c.base - h - capH / 2 - c.val * 1.35}px;font-size:${c.val}px">${fmt(v)} t</div>
      <div class="lab" style="left:${cx - slot / 2}px;width:${slot}px;top:${c.base + capH / 2 + 8}px;font-size:${c.name}px">
        <img src="${await flag(cc)}" style="height:${c.flagH}px"/><div><span class="rk">${rank.replace("=", "")}</span> ${name}</div></div>`;
  }))).join("");
  const sub = c.sub
    ? `<div class="sub">Silver mine production in 2025 (estimated), metric tons · stack height = tonnes mined</div>`
    : `<div class="sub big">Top 5 of 2025 (est.) · tonnes of silver mined</div>`;
  const foot = c.sub
    ? `<div class="foot"><span>Argentina and India tie at No. 10. World total: 26,000 t (rounded). Data: USGS Mineral Commodity Summaries 2026.</span><span class="site">viszlyn.io</span></div>`
    : `<div class="foot"><span>Then Poland, Russia, USA, Australia, Argentina and India · Data: USGS</span><span class="site">viszlyn.io</span></div>`;
  const body = `<div class="wrap">
    <div class="head"><div class="eyebrow"><span class="vv">V</span>Ranked · Silver mining · USGS</div>
    <h1>${c.title ?? "The Countries That <em>Mine the Most Silver</em>"}</h1>${sub}</div>
    <div class="floor" style="top:${c.base + 2}px"></div>${stacks}${foot}</div>`;
  const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;
     background:radial-gradient(ellipse at 50% 30%,#1E3A5F 0%,#0F172A 60%,#020617 100%)}
  .head{position:absolute;left:40px;top:22px;right:40px;z-index:3}
  .eyebrow{display:flex;align-items:center;gap:12px;color:#CBD5E1;font-weight:800;font-size:15px;letter-spacing:1.5px;text-transform:uppercase}
  .vv{display:grid;place-items:center;width:28px;height:28px;border-radius:7px;background:#E2E8F0;color:#0F172A;font-weight:900;font-size:19px;letter-spacing:0}
  h1{margin:6px 0 0;font-size:${c.h1}px;line-height:1.05;font-weight:900;letter-spacing:-1.5px;text-transform:uppercase}
  h1 em{font-style:normal;color:#CBD5E1}
  .sub{margin-top:6px;font-size:18px;color:#CBD5E1;font-weight:600}.sub.big{font-size:24px}
  .floor{position:absolute;left:30px;right:30px;height:2px;background:rgba(203,213,225,.35)}
  .stack{position:absolute;border-radius:0 0 50% 50% / 0 0 ${Math.round(c.coinW * 0.16)}px ${Math.round(c.coinW * 0.16)}px;
     background:repeating-linear-gradient(180deg,#E5E7EB 0px,#9CA3AF 5px,#F8FAFC 7px,#CBD5E1 9px),linear-gradient(90deg,#64748B,#F1F5F9 45%,#94A3B8);
     background-blend-mode:multiply;box-shadow:0 8px 18px rgba(0,0,0,.45)}
  .cap{position:absolute;border-radius:50%;background:radial-gradient(ellipse at 40% 35%,#FFFFFF 0%,#E2E8F0 40%,#94A3B8 100%);box-shadow:inset 0 0 0 3px rgba(100,116,139,.6)}
  .stack.in{box-shadow:0 0 0 3px #F97316,0 8px 18px rgba(0,0,0,.45)}
  .val{position:absolute;text-align:center;font-weight:900;color:#F8FAFC;white-space:nowrap}
  .lab{position:absolute;display:flex;flex-direction:column;align-items:center;gap:5px;font-weight:800;text-align:center;line-height:1.1;white-space:nowrap}
  .lab img{border-radius:3px;box-shadow:0 0 0 1px rgba(255,255,255,.5)}
  .rk{color:#94A3B8;font-weight:900}
  .foot{position:absolute;left:40px;right:40px;bottom:12px;display:flex;justify-content:space-between;gap:20px;font-size:${c.sub ? 13 : 18}px;color:#94A3B8}
  .site{font-weight:800;color:#E2E8F0;white-space:nowrap}`;
  await renderHero({ slug: `${SLUG}-${c.file}`, css, body });
}

await build(CFG.full);
await build(CFG.share);
await rename(path.join(ROOT, `public/heroes/${SLUG}-og-og.png`), path.join(ROOT, `public/heroes/${SLUG}-og.png`));
await rm(path.join(ROOT, `public/heroes/${SLUG}-full-og.png`), { force: true });
await rm(path.join(ROOT, `public/heroes/${SLUG}-og.webp`), { force: true });
