// Hero: bunches of grapes, one grape = about one litre of wine per person aged 15+ (OIV, 2025 preliminary).
// Run: node scripts/hero-images/wine-consumption-per-person-2025.mjs
import { readFileSync } from "node:fs";
import path from "node:path";
import { renderHero } from "./render.mjs";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = (cc) => "data:image/svg+xml;base64," + readFileSync(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${cc}.svg`)).toString("base64");
const D = [["Portugal",62.0,"pt"],["France",39.7,"fr"],["Italy",38.6,"it"],["Switzerland",30.7,"ch"],["Austria",30.4,"at"],["Germany",24.6,"de"],["Australia",24.4,"au"],["Spain",22.5,"es"],["Czechia",22.3,"cz"],["Romania",21.8,"ro"]];
function bunch(cx, top, n, R) { // one grape size for every country
  // widest row chosen so rows shrink to a point
  let w = 1; while ((w * (w + 1)) / 2 < n) w++;
  let extra = (w * (w + 1)) / 2 - n, rows = [];
  for (let r = w; r >= 1; r--) rows.push(r);
  for (let i = rows.length - 1; i >= 0 && extra > 0; i--) { const cut = Math.min(rows[i], extra); rows[i] -= cut; extra -= cut; }
  let s = `<path d="M${cx},${top-4} q-2,-14 8,-24" stroke="#7A5B2E" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${cx+4},${top-14} q22,-20 40,-4 q-14,18 -40,4z" fill="#5FA04E"/>`;
  rows.filter((r) => r > 0).forEach((r, i) => { for (let k = 0; k < r; k++) { const x = cx + (k - (r - 1) / 2) * R * 1.96, y = top + R + i * R * 1.72;
    s += `<circle cx="${x}" cy="${y}" r="${R}" fill="#8E2A5B" stroke="#4A0F2E" stroke-width="1.5"/><circle cx="${x-3}" cy="${y-3.5}" r="2.8" fill="#D98AB4"/>`; } });
  return s;
}
const label = (name, cc, cx, y, fs) => `<div class="n" style="left:${cx-117}px;top:${y}px;font-size:${fs}px"><img src="${flag(cc)}">${name}</div>`;
let svg = "", html = "", svg5 = "", html5 = "";
D.forEach(([name, v, cc], i) => {
  const row = Math.floor(i / 5), cx = 122 + (i % 5) * 235;
  svg += bunch(cx - (row ? 45 : 18), row ? 428 : 160, Math.round(v), 9);
  html += `<div class="v" style="left:${row ? cx + 16 : i ? cx - 52 : cx + 12}px;top:${row ? 462 : 280}px;font-size:46px">${v.toFixed(1)}</div>` + label(name, cc, cx, row ? 552 : 342, 27);
  if (!row) {
    svg5 += bunch(cx, 172, Math.round(v), 10.6);
    html5 += `<div class="v" style="left:${cx-117}px;width:234px;text-align:center;top:392px;font-size:86px;letter-spacing:-4px">${v.toFixed(1)}</div>` + label(name, cc, cx, 498, 33);
  }
});
const css = `*{box-sizing:border-box}.wrap{position:relative;width:1200px;height:630px;background:#FBF3E7;font-family:Inter;color:#2B0F1E;overflow:hidden}
h1{position:absolute;left:44px;top:24px;margin:0;font-size:58px;font-weight:900;letter-spacing:-1.6px;line-height:1}h1 span{color:#8E2A5B}
.sub{position:absolute;left:46px;top:94px;font-size:23px;font-weight:600;color:#6B4A58}svg{position:absolute;left:0;top:0}
.v{position:absolute;font-weight:900;letter-spacing:-1.5px;line-height:1}
.n{position:absolute;width:234px;text-align:center;font-weight:800;white-space:nowrap}.n img{width:34px;height:25.5px;border-radius:3px;vertical-align:-4px;margin-right:8px;box-shadow:0 0 0 1px rgba(0,0,0,.15)}
.foot{position:absolute;left:46px;right:46px;bottom:10px;display:flex;justify-content:space-between;font-size:15px;color:#7D6470}.foot b{color:#2B0F1E}`;
const page = (sub, svg, html) => `<div class="wrap"><svg width="1200" height="630">${svg}</svg><h1>Who Drinks the <span>Most Wine</span> Per Person?</h1><div class="sub">${sub}</div>${html}<div class="foot"><span>Data: International Organisation of Vine and Wine (OIV), 2025, preliminary</span><b>viszlyn.io</b></div></div>`;
await renderHero({ slug: "wine-consumption-per-person-2025-full", css, body: page("Litres a year, age 15+, among the 20 biggest wine markets. 1 grape ≈ 1 litre", svg, html) });
await renderHero({ slug: "wine-consumption-per-person-2025", css, body: page("Litres a year, age 15+. Top 5 of the 20 biggest wine markets. 1 grape ≈ 1 litre", svg5, html5) });
