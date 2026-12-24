// Hero: average weekly earnings as stacks of coins, height proportional to C$ from zero (StatCan, Oct 2026).
// Two versions: -full (all 13) for the article, simple top 6 for sharing. Run: node scripts/hero-images/canada-average-weekly-earnings-2026.mjs
import { renderHero } from "./render.mjs";
const D = [["Nunavut","NU",1899.45],["Northwest Territories","NT",1758.93],["Yukon","YT",1555.95],["Alberta","AB",1416.56],["Ontario","ON",1394.62],["British Columbia","BC",1370.18],["Saskatchewan","SK",1331.09],["Newfoundland and Labrador","NL",1306.48],["Quebec","QC",1305.39],["New Brunswick","NB",1264.08],["Manitoba","MB",1238.16],["Nova Scotia","NS",1230.0],["Prince Edward Island","PE",1192.09]];
const money = (v) => "$" + Math.round(v).toLocaleString("en-US");
let BASE = 548;
function stack(cx, w, h) {
  const ry = w * 0.15, t = 15; let s = "";
  const n = Math.max(1, Math.round(h / t)), step = h / n;
  for (let i = 0; i < n; i++) {
    const y = BASE - i * step;
    s += `<path d="M${cx-w/2},${y-step} V${y} A${w/2},${ry} 0 0 0 ${cx+w/2},${y} V${y-step} Z" fill="${i%2?"#E0A21B":"#F2B632"}" stroke="#9A6A08" stroke-width="1.5"/>`;
  }
  const y = BASE - h;
  return s + `<ellipse cx="${cx}" cy="${y}" rx="${w/2}" ry="${ry}" fill="#FFD566" stroke="#9A6A08" stroke-width="2"/><ellipse cx="${cx}" cy="${y}" rx="${w*0.36}" ry="${ry*0.68}" fill="none" stroke="#C98F16" stroke-width="2"/>`;
}
function chart(rows, { w, scale, vf, lf, x0, x1, full }) {
  const g = (x1 - x0) / rows.length;
  return rows.map(([name, code, v], i) => {
    const cx = x0 + g * (i + 0.5), h = v * scale;
    return stack(cx, w, h) + `<text x="${cx}" y="${BASE-h-w*0.15-12}" text-anchor="middle" font-size="${vf}" font-weight="900" fill="#fff">${money(v)}</text><text x="${cx}" y="${BASE+w*0.15+lf*0.95}" text-anchor="middle" font-size="${lf}" font-weight="800" fill="#D7F5E6">${full ? code : name}</text>`;
  }).join("");
}
const css = `*{box-sizing:border-box}.wrap{position:relative;width:1200px;height:630px;background:#0B3D2E;font-family:Inter;color:#fff;overflow:hidden}
h1{position:absolute;left:44px;top:26px;margin:0;font-size:56px;font-weight:900;letter-spacing:-1.6px;line-height:1}h1 span{color:#FFD566}
.sub{position:absolute;left:46px;top:94px;font-size:23px;font-weight:600;color:#B9DCCB}svg{position:absolute;left:0;top:0}
.foot{position:absolute;left:46px;right:46px;bottom:12px;display:flex;justify-content:space-between;font-size:15px;color:#9CC4B1}.foot b{color:#fff}`;
const page = (title, sub, svg) => `<div class="wrap"><svg width="1200" height="630">${svg}</svg><h1>${title}</h1><div class="sub">${sub}</div><div class="foot"><span>Data: Statistics Canada, October 2026 (preliminary), incl. overtime, seasonally adjusted</span><b>viszlyn.io</b></div></div>`;
await renderHero({ slug: "canada-average-weekly-earnings-2026-full", css, body: page("Average <span>Weekly Pay</span> Across Canada", "Before deductions, all 13 provinces and territories. Canada average: $1,360", chart(D, { w: 68, scale: 0.182, vf: 24, lf: 27, x0: 30, x1: 1170, full: true })) });
BASE = 528;
await renderHero({ slug: "canada-average-weekly-earnings-2026", css, body: page("Where Canada's <span>Pay Is Highest</span>", "Average weekly earnings, top 6 of 13. Canada average: $1,360", chart(D.slice(0, 6).map(([n, c, v]) => [{ NT: "NWT", BC: "B.C." }[c] ?? n, c, v]), { w: 142, scale: 0.165, vf: 50, lf: 33, x0: 30, x1: 1170 })) });
