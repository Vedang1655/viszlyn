// Hero: "loading bars". Each top-10 country is a segmented progress bar filled to its
// Government AI Readiness Index 2026 score out of 100 (honest scale from 0). Canada highlighted.
import { readFileSync } from "node:fs";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = (cc) =>
  "data:image/svg+xml;base64," +
  readFileSync(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${cc}.svg`)).toString("base64");

const DATA = [
  ["United States", "us", 82.75],
  ["France", "fr", 80.77],
  ["United Kingdom", "gb", 79.56],
  ["Germany", "de", 77.47],
  ["Canada", "ca", 75.56],
  ["Singapore", "sg", 75.28],
  ["China", "cn", 75.26],
  ["South Korea", "kr", 75.24],
  ["Spain", "es", 74.45],
  ["Italy", "it", 74.02],
];

const SEG = 25; // 25 segments = 4 points each
const BAR_W = 560;

const rows = DATA.map(([name, cc, v], i) => {
  const full = Math.floor(v / 4);
  const part = (v % 4) / 4;
  let segs = "";
  for (let s = 0; s < SEG; s++) {
    const fill = s < full ? 1 : s === full ? part : 0;
    segs += `<i style="--f:${fill}"></i>`;
  }
  const ca = cc === "ca";
  return `<div class="row${ca ? " ca" : ""}">
    <span class="rk">${i + 1}</span>
    <img src="${flag(cc)}"><span class="nm">${name}</span>
    <span class="bar">${segs}</span>
    <span class="v">${v.toFixed(2)}</span>
  </div>`;
}).join("");

const css = `
.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#E6F1FF;
  background:radial-gradient(ellipse at 80% 0%,#12305A 0%,#0A1628 55%,#060D19 100%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(80,160,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(80,160,255,.06) 1px,transparent 1px);background-size:40px 40px}
h1{position:absolute;left:48px;top:30px;margin:0;font-size:46px;font-weight:900;letter-spacing:-1px;line-height:1.02}
h1 em{font-style:normal;color:#4FD1FF}
.sub{position:absolute;left:50px;top:88px;font-size:18px;font-weight:600;color:#8FB3DA}
.brand{position:absolute;right:44px;top:36px;font-size:20px;font-weight:800;color:#4FD1FF;font-family:monospace}
.list{position:absolute;left:44px;top:128px;width:1112px}
.row{display:flex;align-items:center;height:43px;padding:0 10px;border-radius:8px;box-sizing:border-box}
.row.ca{background:rgba(255,60,60,.16);outline:2px solid #FF4D4D}
.rk{width:34px;font:800 20px monospace;color:#8FB3DA}
.row img{width:38px;height:28.5px;border-radius:3px;margin-right:12px;box-shadow:0 0 0 1px rgba(255,255,255,.2)}
.nm{width:200px;font-size:22px;font-weight:800}
.bar{display:flex;gap:3px;width:${BAR_W}px;margin-right:18px}
.bar i{flex:1;height:22px;border-radius:2px;background:linear-gradient(90deg,#4FD1FF calc(var(--f)*100%),rgba(120,170,230,.16) 0)}
.row.ca .bar i{background:linear-gradient(90deg,#FF6B6B calc(var(--f)*100%),rgba(255,140,140,.18) 0)}
.v{font:900 27px monospace;color:#fff}
.row.ca .v{color:#FFB3B3}
.tick{position:absolute;top:126px;font:600 12px monospace;color:#5E82AD}
.foot{position:absolute;left:50px;bottom:16px;font-size:17px;font-weight:700;color:#BFD6F2}
.foot b{color:#FFB070}
.src{position:absolute;right:44px;bottom:18px;font-size:13px;color:#6F90B8}
`;

const x0 = 44 + 10 + 34 + 38 + 12 + 200; // bar start x
const ticks = [0, 25, 50, 75, 100]
  .map((t) => `<span class="tick" style="left:${x0 + (BAR_W * t) / 100 - 6}px;top:113px">${t}</span>`)
  .join("");

const body = `<div class="wrap"><div class="grid"></div>
<h1>Which Governments Are Most <em>Ready for AI?</em></h1>
<div class="sub">Government AI Readiness Index 2026 · score out of 100 · 196 countries</div>
<div class="brand">viszlyn.io</div>
${ticks}
<div class="list">${rows}</div>
<div class="foot">India: <b>No. 23</b> (68.70) · Lowest: Eritrea (8.56)</div>
<div class="src">Source: Oxford Insights, Government AI Readiness Index 2026</div>
</div>`;

await renderHero({ slug: "countries-most-ready-for-ai-2026", css, body });
