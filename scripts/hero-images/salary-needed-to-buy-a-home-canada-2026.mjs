// Hero: map of Canada with a house on each province; height from the ground is proportional to the salary needed (zero-based).
// Salary = Viszlyn calculation from CREA benchmark prices (Nov 2026). -full (all 10) for the article, top 5 for sharing.
// Map: Natural Earth (public domain). Run: node scripts/hero-images/salary-needed-to-buy-a-home-canada-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";
const DIR = path.dirname(new URL(import.meta.url).pathname);
const MAP = JSON.parse(await readFile(path.join(DIR, "assets/canada-provinces-lcc.json"), "utf8"));
const D = { "British Columbia": 160412, Ontario: 139606, Quebec: 108399, Alberta: 101144, "Nova Scotia": 88334, Manitoba: 80389, "Prince Edward Island": 79514, Saskatchewan: 79379, "Newfoundland and Labrador": 77073, "New Brunswick": 72680 };
const LO = 72680, HI = 160412;
const fill = (v) => { if (!v) return "#D5DCE3"; const t = Math.sqrt((v - LO) / (HI - LO)), m = (a, b) => Math.round(a + (b - a) * t); return `rgb(${m(196, 92)},${m(214, 134)},${m(240, 214)})`; };
function house(cx, base, w, h) {
  const roof = w * 0.46, body = h - roof, x = cx - w / 2, top = base - body, u = w / 46;
  let s = `<ellipse cx="${cx + 4}" cy="${base + 1}" rx="${w * 0.66}" ry="${w * 0.12}" fill="#12294A" opacity=".22"/>`;
  s += `<rect x="${cx + w * 0.17}" y="${base - h + roof * 0.12}" width="${w * 0.14}" height="${roof * 0.8}" fill="#8C3B2A"/>`;
  s += `<rect x="${x}" y="${top}" width="${w}" height="${body}" fill="#FFF8EA" stroke="#12294A" stroke-width="${2 * u}"/>`;
  s += `<path d="M${x - w * 0.12},${top + 1} L${cx},${base - h} L${x + w * 1.12},${top + 1} Z" fill="#E4572E" stroke="#12294A" stroke-width="${2 * u}" stroke-linejoin="round"/>`;
  const dh = Math.min(w * 0.36, body * 0.75);
  s += `<rect x="${cx - w * 0.11}" y="${base - dh}" width="${w * 0.22}" height="${dh}" fill="#2F6F62" stroke="#12294A" stroke-width="${1.2 * u}"/>`;
  const st = w * 0.36, ws = w * 0.2;
  for (let y = base - dh - st * 0.85; y > top + w * 0.06; y -= st) for (const k of [-0.26, 0.26]) s += `<rect x="${cx + k * w - ws / 2}" y="${y}" width="${ws}" height="${ws}" fill="#FFC93C" stroke="#12294A" stroke-width="${1.2 * u}"/>`;
  return s;
}
const css = `*{box-sizing:border-box}.wrap{position:relative;width:1200px;height:630px;background:#F2F7FB;font-family:Inter;color:#12294A;overflow:hidden}
svg{position:absolute;left:0;top:0}h1{position:absolute;left:44px;top:30px;margin:0;font-weight:900;letter-spacing:-2px;line-height:1}h1 span{color:#D8431B}h1 em{display:block;font-style:normal;font-size:80px;letter-spacing:-3px;margin:0 0 6px -4px}
.sub{position:absolute;left:46px;font-weight:600;color:#42597A;line-height:1.3}.sub b{color:#12294A;font-weight:800}
.src{position:absolute;left:46px;bottom:12px;font-size:14px;color:#5C708D}.logo{position:absolute;right:36px;top:24px;font-size:20px;font-weight:900}
text{font-family:Inter;paint-order:stroke;stroke:#F2F7FB;stroke-linejoin:round}`;
const money = (v) => "$" + Math.round(v / 1000) + "K";
function build({ S, OX, OY, pos, w, k, nf, vf }) {
  let shapes = "", over = "";
  for (const [n, p] of Object.entries(MAP.provinces)) shapes += `<path d="${p.d}" fill="${fill(D[n])}" stroke="#F2F7FB" stroke-width="${2 / S}" stroke-linejoin="round"/>`;
  for (const [n, [x, y, label, line]] of Object.entries(pos)) {
    const p = MAP.provinces[n], v = D[n];
    if (line) over += `<path d="M${OX + p.cx * S},${OY + p.cy * S} L${x},${y - v * k * 0.5}" stroke="#12294A" stroke-width="2"/><circle cx="${OX + p.cx * S}" cy="${OY + p.cy * S}" r="4.5" fill="#12294A"/>`;
    over += house(x, y, w, v * k) + `<text x="${x}" y="${y + vf * 0.95}" text-anchor="middle" font-size="${vf}" font-weight="900" fill="#12294A" stroke-width="7" letter-spacing="-.8">${money(v)}</text><text x="${x}" y="${y + vf * 0.95 + nf * 1.0}" text-anchor="middle" font-size="${nf}" font-weight="800" fill="#D8431B" stroke-width="6">${label}</text>`;
  }
  return `<svg width="1200" height="630"><g transform="translate(${OX},${OY}) scale(${S})">${shapes}</g>${over}</svg>`;
}
const foot = `<div class="src">Viszlyn calculation. Prices: CREA, Nov 2026. 20% down, 25 years. Territories: no data. Map: Natural Earth</div><div class="logo">viszlyn.io</div>`;
await renderHero({ slug: "salary-needed-to-buy-a-home-canada-2026-full", css, body: `<div class="wrap">${build({ S: 0.82, OX: 370, OY: -139, w: 44, k: 0.00082, nf: 22, vf: 31, pos: {
  "British Columbia": [444, 318, "B.C."], Alberta: [532, 372, "Alberta"], Saskatchewan: [616, 440, "Sask."], Manitoba: [704, 372, "Manitoba"], Ontario: [806, 470, "Ontario"], Quebec: [962, 392, "Quebec"], "Newfoundland and Labrador": [1064, 282, "N.L."],
  "New Brunswick": [946, 556, "N.B.", 1], "Nova Scotia": [1044, 556, "N.S.", 1], "Prince Edward Island": [1142, 522, "P.E.I.", 1] } })}
<h1 style="font-size:46px"><em>CANADA</em>Salary Needed<br><span>to Buy a Home</span></h1><div class="sub" style="top:224px;font-size:21px;width:290px">Per year, before tax, for a typical home, 20% down</div><div class="sub" style="top:452px;font-size:20px">Canada overall<br><b style="font-size:56px;font-weight:900;letter-spacing:-2px;line-height:1.05">$125K</b></div>${foot}</div>` });
await renderHero({ slug: "salary-needed-to-buy-a-home-canada-2026", css, body: `<div class="wrap">${build({ S: 0.84, OX: 366, OY: -120, w: 72, k: 0.00118, nf: 36, vf: 54, pos: {
  "British Columbia": [430, 414, "B.C."], Alberta: [606, 446, "Alberta"], Ontario: [816, 490, "Ontario"], Quebec: [950, 330, "Quebec"], "Nova Scotia": [1090, 512, "N.S."] } })}
<h1 style="font-size:48px"><em>CANADA</em>Salary Needed<br><span>to Buy a Home</span></h1><div class="sub" style="top:228px;font-size:24px;width:280px">Top 5 provinces<br>(20% down)</div>${foot}</div>` });
