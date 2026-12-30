// Heroes for /rankings/highest-grossing-movies-2026. A cinema screen filled with film-frame tiles: each
// tile's AREA is proportional to the film's worldwide gross (squarified treemap). No posters or logos.
// Two versions from one script:
//   - FULL (all 10) -> public/heroes/highest-grossing-movies-2026-full.webp (inside the article)
//   - SHARE (top 5, big) -> public/heroes/highest-grossing-movies-2026-og.png (Discover / social)
// Data: Box Office Mojo, worldwide gross of 2026 releases as of Dec 30, 2026 (labels rounded to US$0.01 billion).
// Run: node scripts/hero-images/highest-grossing-movies-2026.mjs
import { rename, rm } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const SLUG = "highest-grossing-movies-2026";
const DATA = [
  [1, "Spider-Man: Brand New Day", 2540481468],
  [2, "The Odyssey", 1812772097],
  [3, "Avengers: Doomsday", 1591808266],
  [4, "Toy Story 5", 1149382073],
  [5, "Michael", 1028703388],
  [6, "The Super Mario Galaxy Movie", 1012633975],
  [7, "The Devil Wears Prada 2", 693492689],
  [8, "Project Hail Mary", 685581051],
  [9, "Pegasus 3", 662279307],
  [10, "The Hunger Games: Sunrise on the Reaping", 597353000],
];
const bn = (v) => `$${(v / 1e9).toFixed(2)}B`;

// Squarified treemap (Bruls et al.), deterministic.
function squarify(items, x, y, w, h) {
  const total = items.reduce((s, d) => s + d.v, 0), scale = (w * h) / total;
  const out = [], rest = items.map((d) => ({ ...d, a: d.v * scale }));
  let row = [], rx = x, ry = y, rw = w, rh = h;
  const worst = (r, side) => { const s = r.reduce((t, d) => t + d.a, 0), mx = Math.max(...r.map((d) => d.a)), mn = Math.min(...r.map((d) => d.a)); return Math.max((side * side * mx) / (s * s), (s * s) / (side * side * mn)); };
  const layout = (r) => {
    const s = r.reduce((t, d) => t + d.a, 0);
    if (rw >= rh) { const cw = s / rh; let cy = ry; for (const d of r) { const ch = d.a / cw; out.push({ ...d, x: rx, y: cy, w: cw, h: ch }); cy += ch; } rx += cw; rw -= cw; }
    else { const ch = s / rw; let cx = rx; for (const d of r) { const cw = d.a / ch; out.push({ ...d, x: cx, y: ry, w: cw, h: ch }); cx += cw; } ry += ch; rh -= ch; }
  };
  while (rest.length) {
    const side = Math.min(rw, rh), d = rest[0];
    if (!row.length || worst([...row, d], side) <= worst(row, side)) { row.push(d); rest.shift(); }
    else { layout(row); row = []; }
  }
  if (row.length) layout(row);
  return out;
}

const CFG = {
  full: { file: "full", rows: DATA, box: { x: 40, y: 150, w: 1120, h: 430 }, h1: 50, sub: true, scaleText: 1 },
  share: { file: "og", rows: DATA.slice(0, 5), box: { x: 40, y: 160, w: 1120, h: 420 }, h1: 60, sub: false, scaleText: 1.25, title: "2026's Biggest <em>Box Office Hits</em>" },
};

async function build(c) {
  const tiles = squarify(c.rows.map(([rank, t, v]) => ({ rank, t, v })), c.box.x, c.box.y, c.box.w, c.box.h);
  const html = tiles.map((d) => {
    const g = 5, w = d.w - g, h = d.h - g, k = Math.sqrt(w * h);
    const fitW = (txt, f) => Math.min(f, (w - 26) / (txt.length * 0.6));
    const longest = d.t.split(' ').reduce((m, x) => (x.length > m.length ? x : m), '');
    const t = fitW(longest, Math.min(40, Math.max(15, k * 0.105)) * c.scaleText), v = fitW(bn(d.v), Math.min(52, Math.max(18, k * 0.15)) * c.scaleText);
    return `<div class="tile${d.rank === 1 ? " top" : ""}" style="left:${d.x + g / 2}px;top:${d.y + g / 2}px;width:${w}px;height:${h}px">
      <div class="rk" style="font-size:${Math.round(t * 0.85)}px">No. ${d.rank}</div>
      <div class="v" style="font-size:${Math.round(v)}px">${bn(d.v)}</div>
      <div class="t" style="font-size:${Math.round(t)}px">${d.t}</div></div>`;
  }).join("");
  const sub = c.sub
    ? `<div class="sub">Worldwide box office of 2026 releases, as of Dec 30 · tile area = worldwide gross</div>`
    : `<div class="sub big">Top 5 movies of 2026 by worldwide gross (as of Dec 30)</div>`;
  const foot = c.sub
    ? `<div class="foot"><span>Figures as reported by Box Office Mojo (studio-reported), rounded here to US$0.01 billion. Avengers: Doomsday is still in cinemas.</span><span class="site">viszlyn.io</span></div>`
    : `<div class="foot"><span>Data: Box Office Mojo (as reported)</span><span class="site">viszlyn.io</span></div>`;
  const body = `<div class="wrap">
    <div class="head"><div class="eyebrow"><span class="vv">V</span>Ranked · Box office · 2026</div>
    <h1>${c.title ?? "The Highest-Grossing <em>Movies of 2026</em>"}</h1>${sub}</div>
    <div class="screen" style="left:${c.box.x - 10}px;top:${c.box.y - 10}px;width:${c.box.w + 20}px;height:${c.box.h + 20}px"></div>
    ${html}${foot}</div>`;
  const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;
     background:radial-gradient(ellipse at 50% 0%,#7F1D1D 0%,#2A0A0A 55%,#0A0505 100%)}
  .head{position:absolute;left:40px;top:20px;right:40px}
  .eyebrow{display:flex;align-items:center;gap:12px;color:#FCD34D;font-weight:800;font-size:15px;letter-spacing:1.5px;text-transform:uppercase}
  .vv{display:grid;place-items:center;width:28px;height:28px;border-radius:7px;background:#FCD34D;color:#2A0A0A;font-weight:900;font-size:19px;letter-spacing:0}
  h1{margin:6px 0 0;font-size:${c.h1}px;line-height:1.05;font-weight:900;letter-spacing:-1.5px;text-transform:uppercase}
  h1 em{font-style:normal;color:#FCD34D}
  .sub{margin-top:6px;font-size:18px;color:#FECACA;font-weight:600}.sub.big{font-size:22px}
  .screen{position:absolute;border-radius:10px;background:#111;box-shadow:0 0 0 3px #3F0F0F,0 0 50px rgba(252,211,77,.18)}
  .tile{position:absolute;box-sizing:border-box;border-radius:4px;padding:14px 12px;display:flex;flex-direction:column;justify-content:center;
     background:
       repeating-linear-gradient(90deg,transparent 0 8px,#0A0505 8px 16px) top/100% 9px no-repeat,
       repeating-linear-gradient(90deg,transparent 0 8px,#0A0505 8px 16px) bottom/100% 9px no-repeat,
       linear-gradient(160deg,#991B1B,#450A0A);
     border:2px solid #1C0606;overflow:hidden}
  .tile.top{background:
       repeating-linear-gradient(90deg,transparent 0 8px,#0A0505 8px 16px) top/100% 9px no-repeat,
       repeating-linear-gradient(90deg,transparent 0 8px,#0A0505 8px 16px) bottom/100% 9px no-repeat,
       linear-gradient(160deg,#B45309,#7F1D1D)}
  .rk{font-weight:800;color:#FECACA;letter-spacing:.5px}
  .v{font-weight:900;color:#FCD34D;line-height:1.05;letter-spacing:-1px}
  .t{font-weight:800;line-height:1.12;margin-top:4px}
  .foot{position:absolute;left:40px;right:40px;bottom:12px;display:flex;justify-content:space-between;gap:20px;font-size:${c.sub ? 13 : 17}px;color:#FCA5A5}
  .site{font-weight:800;color:#FCD34D;white-space:nowrap}`;
  await renderHero({ slug: `${SLUG}-${c.file}`, css, body });
}

await build(CFG.full);
await build(CFG.share);
await rename(path.join(ROOT, `public/heroes/${SLUG}-og-og.png`), path.join(ROOT, `public/heroes/${SLUG}-og.png`));
await rm(path.join(ROOT, `public/heroes/${SLUG}-full-og.png`), { force: true });
await rm(path.join(ROOT, `public/heroes/${SLUG}-og.webp`), { force: true });
