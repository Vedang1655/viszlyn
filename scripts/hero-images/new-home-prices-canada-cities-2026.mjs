// Hero: house-shaped price tags hanging from a 0% beam; string length is proportional to the yearly fall (rises stand above it, same scale).
// StatCan New Housing Price Index, Nov 2026 vs Nov 2025. -full for the article, top 6 for sharing.
// Run: node scripts/hero-images/new-home-prices-canada-cities-2026.mjs
import { renderHero } from "./render.mjs";
const FALL = [["Toronto", 5.0], ["Oshawa", 4.1], ["Hamilton", 4.1], ["Victoria", 3.0], ["Vancouver", 2.7], ["Kelowna", 2.7], ["Kitchener*", 2.2], ["Guelph", 1.7], ["Niagara*", 1.6], ["St. John's", 1.5]];
// Average new detached house: CMHC average, 12 months to Nov 2025 -> same price after StatCan's change (estimate). null = too few sales.
const PRICE = [["$1.68M", "$1.60M"], ["$1.34M", "$1.28M"], ["$1.24M", "$1.19M"], ["$1.73M", "$1.67M"], ["$3.11M", "$3.03M"], ["$1.69M", "$1.64M"], ["$1.15M", "$1.12M"], null, ["$1.07M", "$1.06M"], ["$527K", "$519K"]];
const RISE = [["Québec City", 1.5], ["Winnipeg", 3.0], ["Sherbrooke", 3.2]];
const BG = "#1F1B4D";
function tag(cx, top, w, h, fill, label, fs) {
  const r = h * 0.4, x = cx - w / 2;
  return `<path d="M${cx},${top} L${x + w},${top + r} V${top + h} H${x} V${top + r} Z" fill="${fill}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><text x="${cx}" y="${top + h - h * 0.14}" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${BG}" letter-spacing="-1">${label}</text>`;
}
const name = (cx, y, t, fs) => `<text x="${cx}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff" stroke="${BG}" stroke-width="6" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const price = (cx, y, p, a, b) => p ? `<text x="${cx}" y="${y}" text-anchor="middle" font-size="${a}" font-weight="600" fill="#C9C5F2" text-decoration="line-through">${p[0]}</text><text x="${cx}" y="${y + b * 1.02}" text-anchor="middle" font-size="${b}" font-weight="900" fill="#FFD23F">${p[1]}</text>` : `<text x="${cx}" y="${y}" text-anchor="middle" font-size="15" font-weight="600" fill="#C9C5F2">too few sales</text>`;
const beam = (y) => `<rect x="0" y="${y - 7}" width="1200" height="14" fill="#FFD23F"/>`;
const hang = (cx, y, len) => `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${y + len + 4}" stroke="#FF8FA3" stroke-width="5"/>`;
const css = `*{box-sizing:border-box}.wrap{position:relative;width:1200px;height:630px;background:${BG};font-family:Inter;color:#fff;overflow:hidden}svg{position:absolute;left:0;top:0}text{font-family:Inter}
h1{position:absolute;left:44px;top:26px;margin:0;font-weight:900;letter-spacing:-2px;line-height:1.02}h1 span{color:#FF8FA3}
.sub{position:absolute;left:46px;font-weight:600;color:#C9C5F2}.foot{position:absolute;left:46px;right:40px;bottom:12px;display:flex;justify-content:space-between;font-size:15px;color:#A9A4DD}.foot b{color:#fff;font-size:19px}`;
const page = (svg, title, sub, foot) => `<div class="wrap"><svg width="1200" height="630">${svg}</svg>${title}${sub}<div class="foot"><span>${foot}</span><b>viszlyn.io</b></div></div>`;
{
  const B = 262, K = 32, g = 113, x0 = 91;
  let s = beam(B);
  const cy = B + 2.0 * K;
  s += `<line x1="0" y1="${cy}" x2="1200" y2="${cy}" stroke="#C9C5F2" stroke-width="2" stroke-dasharray="8 8" opacity=".7"/>`;
  FALL.forEach(([n, v], i) => { const cx = x0 + i * g, len = v * K; s += hang(cx, B, len) + tag(cx, B + len, 100, 70, "#FF8FA3", `−${v.toFixed(1)}%`, 29) + name(cx, B + len + 95, n, 21) + price(cx, B + len + 119, PRICE[i], 19, 25); });
  RISE.forEach(([n, v], i) => { const cx = 856 + i * 128, len = v * K; s += `<line x1="${cx}" y1="${B}" x2="${cx}" y2="${B - len}" stroke="#7CF0B4" stroke-width="5"/>` + tag(cx, B - len - 66, 100, 66, "#7CF0B4", `+${v.toFixed(1)}%`, 28) + name(cx, B - len + 24, n, 21); });
  s += beam(B);
  await renderHero({ slug: "new-home-prices-canada-cities-2026-full", css, body: page(s, `<h1 style="font-size:68px">Canada's New-Home<br>Prices <span>Are Falling</span></h1>`, `<div class="sub" style="top:174px;font-size:22px;width:740px">10 biggest drops in one year, with average prices: <b style="color:#FFD23F">then and now</b>.<br>Dashed line: Canada overall, −2.0%. In green: 3 biggest rises</div>`, "New detached houses. “Now” prices are Viszlyn estimates. *Kitchener-Cambridge-Waterloo; St. Catharines-Niagara. Data: StatCan, CMHC") });
}
{
  const B = 170, K = 26, g = 188, x0 = 130;
  let s = "";
  FALL.slice(0, 6).forEach(([n, v], i) => { const cx = x0 + i * g, len = v * K; s += hang(cx, B, len) + tag(cx, B + len, 160, 104, "#FF8FA3", `−${v.toFixed(1)}%`, 48) + name(cx, B + len + 140, n, 34) + price(cx, B + len + 176, PRICE[i], 31, 43); });
  s += beam(B);
  await renderHero({ slug: "new-home-prices-canada-cities-2026", css, body: page(s, `<h1 style="font-size:58px;top:28px">Canada's New-Home Prices <span>Are Falling</span></h1>`, `<div class="sub" style="top:108px;font-size:33px;font-weight:700">Average new house: a year ago and now</div>`, "New detached houses, 6 biggest drops. “Now” prices are Viszlyn estimates. Data: Statistics Canada, CMHC") });
}
