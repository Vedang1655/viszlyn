// Hero: "connections" world map. Numbered pins on Kearney's 2026 Global Cities Index top 10,
// linked to New York by arcs; Toronto (No. 12) marked in red. Ranks only (Kearney publishes no scores).
// Map: Natural Earth 1:110m countries (public domain), equirectangular, lat 78°N to 58°S.
import { readFileSync } from "node:fs";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const MAP = JSON.parse(readFileSync(path.join(ROOT, "scripts/hero-images/assets/world-110m-equirect.json"), "utf8"));
const flag = (cc) =>
  "data:image/svg+xml;base64," +
  readFileSync(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${cc}.svg`)).toString("base64");

const MAP_TOP = 150;
const P = (lat, lon) => [((lon + 180) / 360) * MAP.width, MAP_TOP + ((MAP.lat0 - lat) / (MAP.lat0 - MAP.lat1)) * MAP.height];

// [rank, city, cc, lat, lon, labelX, labelY]  (label box top-left, placed by hand to avoid overlaps)
const CITIES = [
  [1, "New York", "us", 40.71, -74.01, 250, 300],
  [2, "London", "gb", 51.51, -0.13, 470, 150],
  [3, "Paris", "fr", 48.86, 2.35, 640, 262],
  [4, "Tokyo", "jp", 35.68, 139.69, 1040, 225],
  [5, "Singapore", "sg", 1.35, 103.82, 840, 455],
  [6, "Beijing", "cn", 39.9, 116.41, 760, 180],
  [7, "Shanghai", "cn", 31.23, 121.47, 1015, 300],
  [8, "Hong Kong", "hk", 22.32, 114.17, 1000, 375],
  [9, "Los Angeles", "us", 34.05, -118.24, 40, 340],
  [10, "Madrid", "es", 40.42, -3.7, 400, 380],
];
const TORONTO = [43.65, -79.38];

const [nyX, nyY] = P(40.71, -74.01);
let arcs = "";
let pins = "";
let leaders = "";
let labels = "";
for (const [rank, name, cc, lat, lon, lx, ly] of CITIES) {
  const [x, y] = P(lat, lon);
  if (rank !== 1) {
    const mx = (nyX + x) / 2;
    const my = Math.min(nyY, y) - Math.abs(x - nyX) * 0.18 - 20;
    arcs += `<path d="M${nyX},${nyY} Q${mx},${my} ${x},${y}" fill="none" stroke="#F6B23C" stroke-width="2" stroke-opacity=".55"/>`;
  }
  const big = rank <= 3;
  pins += `<circle cx="${x}" cy="${y}" r="${big ? 9 : 7}" fill="#F6B23C" stroke="#0B1B33" stroke-width="2.5"/>`;
  const w = 26 + 34 + name.length * (big ? 13 : 11.5) + 14;
  const cx = Math.max(lx, Math.min(lx + w, x));
  const cy = Math.max(ly, Math.min(ly + 40, y));
  leaders += `<line x1="${x}" y1="${y}" x2="${cx}" y2="${cy}" stroke="#F6B23C" stroke-width="1.5" stroke-opacity=".8"/>`;
  labels += `<div class="lab${big ? " big" : ""}" style="left:${lx}px;top:${ly}px"><b>${rank}</b><img src="${flag(cc)}"><span>${name}</span></div>`;
}
const [tx, ty] = P(...TORONTO);
pins += `<circle cx="${tx}" cy="${ty}" r="8" fill="#FF4D4D" stroke="#fff" stroke-width="2.5"/>`;
leaders += `<line x1="${tx}" y1="${ty}" x2="${170}" y2="${232}" stroke="#FF4D4D" stroke-width="1.5"/>`;
labels += `<div class="lab ca" style="left:40px;top:212px"><b>12</b><img src="${flag("ca")}"><span>Toronto</span></div>`;

const css = `
.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;
  background:linear-gradient(180deg,#0B1B33 0%,#0E2747 100%)}
svg{position:absolute;left:0;top:0}
h1{position:absolute;left:40px;top:24px;margin:0;font-size:46px;font-weight:900;letter-spacing:-1px;line-height:1.02}
h1 em{font-style:normal;color:#F6B23C}
.sub{position:absolute;left:42px;top:80px;font-size:18px;font-weight:600;color:#9DB6D6}
.brand{position:absolute;right:40px;top:34px;font-size:20px;font-weight:800;color:#F6B23C}
.lab{position:absolute;display:flex;align-items:center;gap:7px;padding:4px 10px 4px 4px;border-radius:20px;
  background:rgba(11,27,51,.92);border:1.5px solid rgba(246,178,60,.7);white-space:nowrap}
.lab b{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:#F6B23C;color:#0B1B33;font-size:15px;font-weight:900}
.lab img{width:30px;height:22.5px;border-radius:3px}
.lab span{font-size:19px;font-weight:800}
.lab.big span{font-size:22px}
.lab.big b{width:30px;height:30px;font-size:17px}
.lab.ca{border-color:#FF4D4D}
.lab.ca b{background:#FF4D4D;color:#fff}
.src{position:absolute;left:42px;bottom:12px;font-size:13px;color:#7F98BA}
.note{position:absolute;right:40px;bottom:12px;font-size:14px;font-weight:700;color:#C9D7EA}
`;

const body = `<div class="wrap">
<svg width="1200" height="630" viewBox="0 0 1200 630">
  <path d="${MAP.d}" transform="translate(0,${MAP_TOP})" fill="#1D3A63" stroke="#2C4D7A" stroke-width=".6"/>
  ${arcs}${leaders}${pins}
</svg>
<h1>The World's Most <em>Influential Cities</em></h1>
<div class="sub">Kearney Global Cities Index 2026 · top 10 of 158 cities, ranked by position</div>
<div class="brand">viszlyn.io</div>
${labels}
<div class="src">Source: Kearney, 2026 Global Cities Report · Map: Natural Earth</div>
<div class="note">Mumbai, India's top city: No. 58</div>
</div>`;

await renderHero({ slug: "most-influential-cities-world-2026", css, body });
