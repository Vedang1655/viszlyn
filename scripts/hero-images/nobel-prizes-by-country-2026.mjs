// Heroes for /rankings/nobel-prizes-by-country-2026. Each country is a gold "medal" whose AREA is
// proportional to the number of Nobel laureates born there (present-day borders, 1901–2026).
// Two versions from one script:
//   - FULL (all 11, tie at No. 10) -> public/heroes/nobel-prizes-by-country-2026-full.webp (inside the article)
//   - SHARE (same 11, bigger, less text) -> public/heroes/nobel-prizes-by-country-2026-og.png (Discover / social)
// Data: NobelPrize.org laureate data (api.nobelprize.org 2.1). UK includes Scotland and Northern Ireland,
// which NobelPrize.org lists separately (Viszlyn calculation).
// Run: node scripts/hero-images/nobel-prizes-by-country-2026.mjs
import { readFile, rename } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const SLUG = "nobel-prizes-by-country-2026";
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/1x1/${c}.svg`))).toString("base64");

const DATA = [
  ["1", "USA", "us", 299], ["2", "UK", "gb", 111], ["3", "Germany", "de", 86], ["4", "France", "fr", 65],
  ["5", "Japan", "jp", 31], ["6", "Sweden", "se", 30], ["7", "Russia", "ru", 29], ["8", "Poland", "pl", 28],
  ["9", "Canada", "ca", 23], ["=10", "Italy", "it", 20], ["=10", "Netherlands", "nl", 20],
];

// Greedy circle packing: biggest first, each new circle tangent to two placed ones (or one), choosing the
// spot closest to the centre of an ellipse that matches the free area. Deterministic.
function pack(radii, cx, cy, sx, sy, box, gap) {
  const P = [];
  const ok = (x, y, r) => x - r >= box.x0 && x + r <= box.x1 && y - r >= box.y0 && y + r <= box.y1 && P.every((p) => Math.hypot(p.x - x, p.y - y) >= p.r + r + gap - 0.01);
  const score = (x, y) => ((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2;
  radii.forEach((r, i) => {
    if (!i) return P.push({ x: cx, y: cy, r });
    let best = null;
    const tryAt = (x, y) => { if (ok(x, y, r)) { const s = score(x, y); if (!best || s < best.s) best = { x, y, s }; } };
    for (const a of P) {
      for (let t = 0; t < 360; t += 3) { const d = a.r + r + gap; tryAt(a.x + d * Math.cos((t * Math.PI) / 180), a.y + d * Math.sin((t * Math.PI) / 180)); }
      for (const b of P) {
        if (a === b) continue;
        const ra = a.r + r + gap, rb = b.r + r + gap, d = Math.hypot(b.x - a.x, b.y - a.y);
        if (d > ra + rb || d < Math.abs(ra - rb)) continue;
        const l = (ra * ra - rb * rb + d * d) / (2 * d), h = Math.sqrt(Math.max(0, ra * ra - l * l));
        const mx = a.x + (l * (b.x - a.x)) / d, my = a.y + (l * (b.y - a.y)) / d;
        tryAt(mx + (h * (b.y - a.y)) / d, my - (h * (b.x - a.x)) / d);
        tryAt(mx - (h * (b.y - a.y)) / d, my + (h * (b.x - a.x)) / d);
      }
    }
    if (!best) throw new Error(`no room for circle ${i}`);
    P.push({ x: best.x, y: best.y, r });
  });
  return P;
}

const CFG = {
  full: { file: "full", R1: 178, box: { x0: 40, x1: 1160, y0: 178, y1: 588 }, cx: 470, cy: 392, sx: 3.2, sy: 1, gap: 7, h1: 50, sub: 19, foot: 13 },
  share: { file: "og", R1: 196, box: { x0: 26, x1: 1174, y0: 150, y1: 604 }, cx: 470, cy: 386, sx: 3.0, sy: 1, gap: 6, h1: 46, sub: 0, foot: 0 },
};

async function build(c) {
  const radii = DATA.map(([, , , v]) => c.R1 * Math.sqrt(v / DATA[0][3]));
  const P = pack(radii, c.cx, c.cy, c.sx, c.sy, c.box, c.gap);
  const medals = (await Promise.all(DATA.map(async ([rank, name, cc, v], i) => {
    const { x, y, r } = P[i];
    const f = (k) => Math.round(r * k);
    const big = r >= 90;
    const fit = (txt, want) => Math.round(Math.min(want, (2 * r * 0.64) / (txt.length * 0.6)));
    const rkTxt = `No. ${rank.replace("=", "")}${rank.startsWith("=") ? " (tie)" : ""}`;
    return `<div class="m${cc === "ca" ? " ca" : ""}" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px">
      <div class="rk" style="font-size:${fit(rkTxt, Math.max(13, f(0.2)))}px">${rkTxt}</div>
      <img src="${await flag(cc)}" style="width:${f(big ? 0.34 : 0.4)}px;height:${f(big ? 0.34 : 0.4)}px"/>
      <div class="v" style="font-size:${f(big ? 0.5 : 0.56)}px">${v}</div>
      <div class="n" style="font-size:${fit(name, Math.max(13, f(big ? 0.17 : 0.24)))}px">${name}</div></div>`;
  }))).join("");
  const sub = c.sub ? `<div class="sub">Number of laureates born in each country (present-day borders) · prizes 1901–2026 · circle area = laureates</div>` : "";
  const foot = c.foot ? `<div class="foot"><span>Individuals only (organizations excluded); double winners counted once. Includes Economic Sciences. UK includes Scotland and Northern Ireland. Data: NobelPrize.org.</span><span class="site">viszlyn.io</span></div>` : `<div class="site2">viszlyn.io</div>`;
  const body = `<div class="wrap">
    <div class="head"><div class="eyebrow"><span class="vv">V</span>Ranked · Nobel Prize laureates · NobelPrize.org</div>
    <h1>Where <em>Nobel Prize</em> Winners Were Born</h1>${sub}</div>
    ${medals}${foot}</div>`;
  const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:radial-gradient(ellipse at 40% 60%,#1E293B 0%,#0F172A 55%,#020617 100%)}
  .head{position:absolute;left:40px;top:${c.sub ? 22 : 24}px;right:40px;z-index:3}
  .eyebrow{display:flex;align-items:center;gap:12px;color:#FBBF24;font-weight:800;font-size:15px;letter-spacing:1.5px;text-transform:uppercase}
  .vv{display:grid;place-items:center;width:28px;height:28px;border-radius:7px;background:#FBBF24;color:#0F172A;font-weight:900;font-size:19px;letter-spacing:0}
  h1{margin:6px 0 0;font-size:${c.h1}px;line-height:1.05;font-weight:900;letter-spacing:-1.5px;text-transform:uppercase}
  h1 em{font-style:normal;color:#FBBF24}
  .sub{margin-top:8px;font-size:${c.sub}px;color:#CBD5E1;font-weight:600}
  .m{position:absolute;box-sizing:border-box;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;
     background:radial-gradient(circle at 35% 30%,#FDE68A 0%,#F59E0B 55%,#B45309 100%);border:3px solid #FCD34D;color:#1C1917;box-shadow:0 6px 20px rgba(0,0,0,.45),inset 0 0 0 5px rgba(120,53,15,.25)}
  .m.ca{border:5px solid #EF4444;box-shadow:0 0 0 4px rgba(239,68,68,.35),0 6px 20px rgba(0,0,0,.45)}
  .m img{border-radius:50%;box-shadow:0 0 0 2px rgba(255,255,255,.9)}
  .rk{font-weight:800;letter-spacing:.3px;opacity:.85;line-height:1.1;margin-bottom:2px}
  .v{font-weight:900;line-height:1;letter-spacing:-1px;margin-top:2px}
  .n{font-weight:800;line-height:1.1}
  .foot{position:absolute;left:40px;right:40px;bottom:12px;display:flex;justify-content:space-between;gap:20px;font-size:${c.foot}px;color:#94A3B8}
  .site{font-weight:800;color:#FBBF24;white-space:nowrap}
  .site2{position:absolute;right:30px;bottom:14px;font-weight:800;color:#FBBF24;font-size:16px}`;
  await renderHero({ slug: `${SLUG}-${c.file}`, css, body });
}

// renderHero writes <slug>.webp + <slug>-og.png; keep only the file each version needs.
await build(CFG.full);
await build(CFG.share);
await rename(path.join(ROOT, `public/heroes/${SLUG}-og-og.png`), path.join(ROOT, `public/heroes/${SLUG}-og.png`));
const { rm } = await import("node:fs/promises");
await rm(path.join(ROOT, `public/heroes/${SLUG}-full-og.png`), { force: true });
await rm(path.join(ROOT, `public/heroes/${SLUG}-og.webp`), { force: true });
