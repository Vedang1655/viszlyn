// Hero: each city as a dinner plate, plate AREA proportional to its number of Michelin-starred restaurants.
// Run: node scripts/hero-images/cities-most-michelin-starred-restaurants-2026.mjs
import { readFileSync } from "node:fs";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = (cc) =>
  "data:image/svg+xml;base64," +
  readFileSync(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${cc}.svg`)).toString("base64");

const CITIES = [
  ["Tokyo", 160, "jp"], ["Paris", 127, "fr"], ["Kyoto", 98, "jp"], ["London", 88, "gb"], ["Osaka", 81, "jp"],
  ["Hong Kong", 77, "hk"], ["New York", 73, "us"], ["Shanghai", 51, "cn"], ["Taipei", 47, "tw"], ["Bangkok", 46, "th"],
];
const K = 7.6; // radius = K * sqrt(count) -> plate area proportional to count

function row(items, cy, startRank, gap = 34) {
  const rs = items.map(([, n]) => K * Math.sqrt(n));
  const width = rs.reduce((a, r) => a + 2 * r, 0) + gap * (items.length - 1);
  let x = (1200 - width) / 2;
  return items.map(([name, n, cc], i) => {
    const r = rs[i];
    const cx = x + r;
    x += 2 * r + gap;
    const fs = Math.round(r * 0.62);
    return `<div class="plate" style="left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px">
      <div class="inner" style="inset:${r * 0.17}px"></div>
      <span class="n" style="font-size:${fs}px">${n}</span>
      <span class="rk" style="top:${r * 0.2}px">No. ${startRank + i}</span>
    </div>
    <div class="name" style="left:${cx - 110}px;top:${cy + r + 8}px"><img src="${flag(cc)}">${name}</div>`;
  }).join("");
}

const css = `
*{box-sizing:border-box}
.wrap{position:relative;width:1200px;height:630px;background:#1f1210;font-family:Inter;color:#fff;overflow:hidden}
h1{position:absolute;left:0;right:0;top:22px;margin:0;text-align:center;font-size:45px;font-weight:900;letter-spacing:-1.2px;line-height:1.05}
h1 span{color:#ffcc4d}
.sub{position:absolute;left:0;right:0;top:80px;text-align:center;font-size:21px;font-weight:600;color:#d9c3b8}
.plate{position:absolute;border-radius:50%;background:radial-gradient(circle at 38% 32%,#ffffff 0%,#f1ede8 55%,#d9d2ca 100%);box-shadow:0 10px 26px rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center}
.plate .inner{position:absolute;border-radius:50%;border:2px solid rgba(150,130,115,.35);background:radial-gradient(circle at 40% 35%,#ffffff,#f4f0eb)}
.plate .n{position:relative;font-weight:900;color:#1d1410;letter-spacing:-1px;font-variant-numeric:tabular-nums}
.plate .rk{position:absolute;left:0;right:0;text-align:center;font-size:15px;font-weight:800;color:#a0493a}
.name{position:absolute;width:220px;text-align:center;font-size:24px;font-weight:800;white-space:nowrap}
.name img{width:30px;height:22.5px;border-radius:3px;vertical-align:-3px;margin-right:8px}
.foot{position:absolute;left:40px;right:40px;bottom:14px;display:flex;justify-content:space-between;font-size:15px;color:#b59f94}
.foot .site{font-weight:800;color:#f0e2da}
`;
const body = `<div class="wrap">
<h1>Cities With the Most <span>Michelin-Starred</span> Restaurants</h1>
<div class="sub">Restaurants with 1, 2 or 3 Michelin Stars, 2026 · plate size = number of restaurants</div>
${row(CITIES.slice(0, 5), 228, 1)}
${row(CITIES.slice(5), 462, 6, 80)}
<div class="foot"><span>Data: MICHELIN Guide, latest editions (Taipei and Bangkok: city listings, Dec 20, 2026)</span><span class="site">viszlyn.io</span></div>
</div>`;

await renderHero({ slug: "cities-most-michelin-starred-restaurants-2026", css, body });
