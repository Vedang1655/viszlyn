// Hero: "sunset" fan. Each top-10 country is a sun ray rising from a setting sun;
// ray length = OECD Better Life Index 2025 work-life balance score (0-10, linear from the sun's centre).
// Dashed arc = Canada 5.40 (≈ OECD average 5.39). Highest scores in the middle of the fan.
import { readFileSync } from "node:fs";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = (cc) =>
  "data:image/svg+xml;base64," +
  readFileSync(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${cc}.svg`)).toString("base64");

const DATA = [
  [1, "Norway", "no", 8.39],
  [2, "Denmark", "dk", 8.1],
  [3, "Iceland", "is", 7.81],
  [4, "France", "fr", 7.67],
  [5, "Netherlands", "nl", 7.33],
  [6, "Austria", "at", 7.19],
  [7, "Germany", "de", 7.13],
  [8, "Sweden", "se", 6.8],
  [9, "Switzerland", "ch", 6.78],
  [10, "Belgium", "be", 6.67],
];
// left-to-right order of ranks across the fan (No. 1 in the middle)
const ORDER = [9, 7, 5, 3, 1, 2, 4, 6, 8, 10];
const ANG = [162, 146, 130, 114, 98, 82, 66, 50, 34, 18];

const CX = 600, CY = 588, U = 43; // px per score point
const SUN = 62;
const rad = (d) => (d * Math.PI) / 180;

let rays = "", labels = "";
ORDER.forEach((rank, i) => {
  const [, name, cc, v] = DATA[rank - 1];
  const a = rad(ANG[i]);
  const L = v * U;
  const dx = Math.cos(a), dy = -Math.sin(a);
  const px = -dy, py = dx; // perpendicular
  const w0 = 7, w1 = 22;
  const x0 = CX + dx * (SUN - 8), y0 = CY + dy * (SUN - 8);
  const x1 = CX + dx * L, y1 = CY + dy * L;
  rays += `<polygon points="${x0 + px * w0},${y0 + py * w0} ${x1 + px * w1},${y1 + py * w1} ${x1 - px * w1},${y1 - py * w1} ${x0 - px * w0},${y0 - py * w0}" fill="url(#ray)" />`;
  rays += `<line x1="${x1 + px * w1}" y1="${y1 + py * w1}" x2="${x1 - px * w1}" y2="${y1 - py * w1}" stroke="#C2410C" stroke-width="4" stroke-linecap="round"/>`;
  // label block centred beyond the tip
  const off = rank === 1 ? 62 : 58;
  const lx = CX + dx * (L + off), ly = CY + dy * (L + off);
  const top = rank === 1;
  labels += `<div class="lab${top ? " top" : ""}" style="left:${lx}px;top:${ly}px">
    <img src="${flag(cc)}"><div class="nm">${name}</div><div class="v">${v.toFixed(2)}</div></div>`;
});

const rc = 5.4 * U;
const grid = [2, 4, 6, 8]
  .map((g) => `<path d="M ${CX - g * U} ${CY} A ${g * U} ${g * U} 0 0 1 ${CX + g * U} ${CY}" fill="none" stroke="#E7B98A" stroke-width="1.5"/>`)
  .join("");

const css = `
.wrap{position:relative;width:1200px;height:630px;overflow:hidden;
  background:linear-gradient(180deg,#FFF7EC 0%,#FFE9CF 62%,#FFD6A8 100%);font-family:Inter,sans-serif;color:#2B1A10}
svg{position:absolute;left:0;top:0}
h1{position:absolute;left:44px;top:30px;margin:0;font-size:50px;font-weight:900;letter-spacing:-1.5px;line-height:1.02;width:430px}
.sub{position:absolute;left:46px;top:150px;width:330px;font-size:18px;font-weight:600;color:#7A4A25;line-height:1.3}
.brand{position:absolute;right:40px;top:34px;font-size:20px;font-weight:800;color:#C2410C}
.src{position:absolute;right:40px;bottom:14px;font-size:13px;font-weight:600;color:#8A5A35}
.lab{position:absolute;transform:translate(-50%,-50%);text-align:center;width:130px}
.lab img{width:46px;height:34.5px;border-radius:4px;box-shadow:0 1px 3px rgba(0,0,0,.35);display:block;margin:0 auto 3px}
.nm{font-size:17px;font-weight:800;line-height:1.05}
.v{font-size:27px;font-weight:900;color:#C2410C;line-height:1.05}
.lab.top img{width:56px;height:42px}
.lab.top .nm{font-size:20px}.lab.top .v{font-size:34px}
.sunt{position:absolute;left:${CX}px;top:${CY - 42}px;transform:translateX(-50%);text-align:center;color:#fff;font-weight:800;font-size:14px;line-height:1.1;width:120px}
.can{position:absolute;left:28px;top:${CY - 30}px;width:${CX - rc - 40}px;text-align:right;font-size:16px;font-weight:700;color:#7A4A25;line-height:1.2}
.can b{color:#B91C1C;font-size:19px}
.can img{width:26px;height:19.5px;vertical-align:-3px;border-radius:2px;margin-right:5px}
`;

const body = `<div class="wrap">
<svg width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="ray" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#FDBA74"/><stop offset="1" stop-color="#F97316"/>
    </linearGradient>
    <radialGradient id="sun"><stop offset="0" stop-color="#FDBA4A"/><stop offset="1" stop-color="#EA580C"/></radialGradient>
  </defs>
  ${grid}
  ${rays}
  <path d="M ${CX - rc} ${CY} A ${rc} ${rc} 0 0 1 ${CX + rc} ${CY}" fill="none" stroke="#B91C1C" stroke-width="3" stroke-dasharray="9 7"/>
  <circle cx="${CX}" cy="${CY}" r="${SUN}" fill="url(#sun)"/>
  <rect x="0" y="${CY}" width="1200" height="60" fill="#F4A261" opacity=".55"/>
</svg>
<h1>Where Work-Life Balance Is Best</h1>
<div class="sub">OECD work-life balance score out of 10, top 10 of 38 countries (Better Life Index 2025)</div>
<div class="brand">viszlyn.io</div>
<div class="sunt">score<br>out of 10</div>
<div class="can"><img src="${flag("ca")}"><b>Canada 5.40</b><br>No. 19, right at the<br>OECD average (5.39) →</div>
${labels}
<div class="src">Source: OECD Better Life Index 2025 · Ray length = score</div>
</div>`;

await renderHero({ slug: "best-work-life-balance-countries-oecd", css, body });
