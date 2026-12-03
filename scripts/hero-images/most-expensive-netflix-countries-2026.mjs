// Hero (Discover + first image on the page) for /rankings/most-expensive-netflix-countries-2026.
// Each country is a video progress bar: the filled part is the monthly price of Netflix Standard (no ads) in US$,
// on one scale from $0. Canada and India are added below the top 10 on the same scale. No logos.
// Run: node scripts/hero-images/most-expensive-netflix-countries-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");
const ROWS = [
  ["=1", "Switzerland", "ch", 26.95], ["=1", "Liechtenstein", "li", 26.95], ["3", "Denmark", "dk", 21.64], ["4", "Ireland", "ie", 20.62],
  ["5", "United States", "us", 19.99], ["6", "Belgium", "be", 18.44], ["7", "United Kingdom", "gb", 18.21], ["8", "Singapore", "sg", 17.75],
  ["=9", "Netherlands", "nl", 17.36], ["=9", "Germany", "de", 17.36], ["=9", "Finland", "fi", 17.36], ["=9", "Austria", "at", 17.36],
  ["20", "Canada", "ca", 13.32], ["", "India", "in", 5.37],
];
const Y0 = 150, RH = 31, X0 = 300, MAXW = 560;
const rows = (await Promise.all(ROWS.map(async ([r, n, c, v], i) => {
  const y = Y0 + i * RH + (i >= 12 ? 14 : 0), w = Math.round((MAXW * v) / 26.95);
  return `<div class="row${i >= 12 ? " cmp" : ""}${i < 2 ? " top" : ""}" style="top:${y}px">
    <span class="rk">${r}</span><img src="${await flag(c)}"/><span class="nm">${n}</span>
    <span class="track"><span class="fill" style="width:${w}px"><span class="knob"></span></span></span>
    <span class="val">$${v.toFixed(2)}</span></div>`;
}))).join("");

const body = `<div class="wrap">
  <div class="head"><div class="eyebrow"><span class="play">▶</span>25 countries compared · Netflix Standard, per month</div>
  <h1>Where Netflix <em>Costs the Most</em></h1></div>
  <div class="sep" style="top:${Y0 + 12 * RH + 2}px"></div>
  ${rows}
  <div class="foot"><span>Standard (no ads), monthly price in US$ at ECB exchange rates, Dec 2, 2026. Taxes may apply on top in some countries. Source: Netflix Help Center pricing pages.</span><span class="site">viszlyn.io</span></div></div>`;

const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:radial-gradient(ellipse at 80% 0%,#3B0A0A 0%,#141414 55%,#0A0A0A 100%)}
.head{position:absolute;left:40px;top:18px}
.eyebrow{display:flex;align-items:center;gap:12px;color:#FCA5A5;font-weight:800;font-size:17px;letter-spacing:1.5px;text-transform:uppercase}
.play{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#E50914;color:#fff;font-size:14px;letter-spacing:0;padding-left:3px}
h1{margin:6px 0 0;font-size:64px;line-height:1;font-weight:900;letter-spacing:-2px;text-transform:uppercase}
h1 em{font-style:normal;color:#F87171}
.row{position:absolute;left:40px;right:40px;height:26px;display:flex;align-items:center}
.rk{width:44px;font-size:19px;font-weight:900;color:#F87171}
.row img{width:32px;height:24px;border-radius:3px;margin-right:10px;box-shadow:0 0 0 1px rgba(255,255,255,.3)}
.nm{width:174px;font-size:18px;font-weight:800}
.track{position:relative;width:${MAXW}px;height:8px;border-radius:4px;background:rgba(255,255,255,.18)}
.fill{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:#E50914}
.knob{position:absolute;right:-8px;top:-5px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px #E50914}
.val{margin-left:auto;font-size:22px;font-weight:900;letter-spacing:-.5px}
.top .val{color:#FDE047;font-size:24px}.top .nm{color:#FDE047}
.cmp .fill{background:#38BDF8}.cmp .knob{box-shadow:0 0 0 3px #38BDF8}.cmp .rk{color:#38BDF8}.cmp .nm,.cmp .val{color:#BAE6FD}
.sep{position:absolute;left:40px;right:40px;height:0;border-top:2px dashed rgba(255,255,255,.25)}
.foot{position:absolute;left:40px;right:40px;bottom:10px;display:flex;justify-content:space-between;gap:24px;font-size:12px;color:rgba(255,255,255,.6)}
.site{font-weight:800;color:#fff;white-space:nowrap}`;
await renderHero({ slug: "most-expensive-netflix-countries-2026", css, body });
