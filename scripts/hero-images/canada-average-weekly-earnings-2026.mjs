// Hero: map of Canada with a coin stack on each province/territory, height proportional to average weekly
// earnings from zero (StatCan, Oct 2026, preliminary). -full (all 13) for the article, top 6 for sharing.
// Map: Natural Earth (public domain). Run: node scripts/hero-images/canada-average-weekly-earnings-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";
const DIR = path.dirname(new URL(import.meta.url).pathname);
const MAP = JSON.parse(await readFile(path.join(DIR, "assets/canada-provinces-lcc.json"), "utf8"));
const D = { Nunavut: 1899.45, "Northwest Territories": 1758.93, Yukon: 1555.95, Alberta: 1416.56, Ontario: 1394.62, "British Columbia": 1370.18, Saskatchewan: 1331.09, "Newfoundland and Labrador": 1306.48, Quebec: 1305.39, "New Brunswick": 1264.08, Manitoba: 1238.16, "Nova Scotia": 1230.0, "Prince Edward Island": 1192.09 };
const money = (v) => "$" + Math.round(v).toLocaleString("en-US");
const LO = 1192.09, HI = 1899.45;
const fill = (v) => { const t = Math.sqrt((v - LO) / (HI - LO)), m = (a, b) => Math.round(a + (b - a) * t); return `rgb(${m(30, 92)},${m(98, 190)},${m(74, 128)})`; };
function stack(cx, base, w, h) {
  const ry = w * 0.17, n = Math.round(h / (w * 0.17)), st = h / n; let s = `<ellipse cx="${cx + 5}" cy="${base + 3}" rx="${w * 0.62}" ry="${ry * 1.3}" fill="#000" opacity=".28"/>`;
  for (let i = 0; i < n; i++) { const y = base - i * st; s += `<path d="M${cx - w / 2},${y - st} V${y} A${w / 2},${ry} 0 0 0 ${cx + w / 2},${y} V${y - st} Z" fill="${i % 2 ? "#E0A21B" : "#F7BE3C"}" stroke="#8A5D05" stroke-width="1.2"/>`; }
  return s + `<ellipse cx="${cx}" cy="${base - h}" rx="${w / 2}" ry="${ry}" fill="#FFDF7E" stroke="#8A5D05" stroke-width="1.4"/><ellipse cx="${cx}" cy="${base - h}" rx="${w * 0.33}" ry="${ry * 0.6}" fill="none" stroke="#C98F16" stroke-width="1.4"/>`;
}
const css = `*{box-sizing:border-box}.wrap{position:relative;width:1200px;height:630px;background:#08281F;font-family:Inter;color:#fff;overflow:hidden}
svg{position:absolute;left:0;top:0}h1{position:absolute;left:44px;top:32px;margin:0;font-size:62px;font-weight:900;letter-spacing:-2px;line-height:1}h1 span{color:#FFD566}h1 em{display:block;font-style:normal;font-size:84px;letter-spacing:-3px;line-height:1;margin:0 0 6px -4px}
.sub{position:absolute;left:46px;font-weight:600;color:#B9DCCB;line-height:1.3}.avg{position:absolute;left:46px;font-weight:700;color:#B9DCCB}.avg b{display:block;color:#fff;font-weight:900;letter-spacing:-2px;line-height:1.05}
.src{position:absolute;left:46px;bottom:14px;font-size:14px;color:#9CC4B1}.logo{position:absolute;right:40px;top:26px;font-size:20px;font-weight:900}
text{font-family:Inter;paint-order:stroke;stroke:#08281F;stroke-linejoin:round}`;
// pos: [x, y] frame px of the stack base; anchor line drawn to the province when `line` is set
function build({ S, OX, OY, pos, w, k, nf, vf }) {
  let shapes = "", over = "";
  for (const [n, p] of Object.entries(MAP.provinces)) shapes += `<path d="${p.d}" fill="${fill(D[n])}" stroke="#08281F" stroke-width="${2 / S}" stroke-linejoin="round"/>`;
  for (const [n, [x, y, label, line]] of Object.entries(pos)) {
    const p = MAP.provinces[n], v = D[n];
    if (line) over += `<path d="M${OX + p.cx * S},${OY + p.cy * S} L${x},${y - 8}" stroke="#FFD566" stroke-width="2"/><circle cx="${OX + p.cx * S}" cy="${OY + p.cy * S}" r="4" fill="#FFD566"/>`;
    over += stack(x, y, w, v * k) + `<text x="${x}" y="${y + w * 0.17 + vf * 0.86}" text-anchor="middle" font-size="${vf}" font-weight="900" fill="#fff" stroke-width="6" letter-spacing="-.8">${money(v)}</text><text x="${x}" y="${y + w * 0.17 + vf * 0.86 + nf * 1.02}" text-anchor="middle" font-size="${nf}" font-weight="900" fill="#FFE39A" stroke-width="5">${label}</text>`;
  }
  return `<svg width="1200" height="630"><g transform="translate(${OX},${OY}) scale(${S})">${shapes}</g>${over}</svg>`;
}
const foot = `<div class="src">Data: Statistics Canada, October 2026 (preliminary), incl. overtime · Map: Natural Earth</div><div class="logo">viszlyn.io</div>`;
await renderHero({ slug: "canada-average-weekly-earnings-2026-full", css, body: `<div class="wrap">${build({ S: 0.78, OX: 345, OY: -72, w: 38, k: 0.036, nf: 22, vf: 26, pos: {
  Yukon: [408, 196, "Yukon"], "Northwest Territories": [512, 222, "NWT"], Nunavut: [660, 212, "Nunavut"],
  "British Columbia": [424, 352, "B.C."], Alberta: [508, 386, "Alberta"], Saskatchewan: [590, 452, "Sask."], Manitoba: [676, 378, "Manitoba"],
  Ontario: [768, 470, "Ontario"], Quebec: [915, 400, "Quebec"], "Newfoundland and Labrador": [1036, 322, "N.L."],
  "New Brunswick": [925, 556, "N.B.", 1], "Nova Scotia": [1032, 556, "N.S.", 1], "Prince Edward Island": [1134, 540, "P.E.I.", 1] } })}
<h1 style="font-size:50px"><em>CANADA</em>Average<br><span>Weekly Pay</span></h1><div class="sub" style="top:240px;font-size:21px;width:270px">Before deductions (C$)</div><div class="avg" style="top:440px;font-size:20px">Canada average<b style="font-size:58px">$1,360</b></div>${foot}</div>` });
await renderHero({ slug: "canada-average-weekly-earnings-2026", css, body: `<div class="wrap">${build({ S: 0.8, OX: 380, OY: -86, w: 62, k: 0.047, nf: 38, vf: 52, pos: {
  Yukon: [470, 190, "Yukon"], "Northwest Territories": [632, 226, "NWT"], Nunavut: [822, 176, "Nunavut"],
  "British Columbia": [424, 372, "B.C."], Alberta: [554, 462, "Alberta"], Ontario: [820, 480, "Ontario"] } })}
<h1 style="font-size:58px"><em>CANADA</em>Where Pay<br><span>Is Highest</span></h1><div class="sub" style="top:258px;font-size:25px;width:290px">Average weekly pay, top 6</div>${foot}</div>` });
