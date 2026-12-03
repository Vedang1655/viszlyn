// Hero (Discover + first image on the page) for /rankings/most-expensive-mobile-data-2026.
// Phone-signal bars: each bar's height is the median price of 1 GB (USD), on one scale from $0.
// Canada, the US and India are drawn on the same scale at the right, so their tiny bars are honest.
// Saba and Sint Eustatius are special municipalities of the Netherlands, so they carry the Dutch flag.
// Run: node scripts/hero-images/most-expensive-mobile-data-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");
const TOP = [
  ["Saba", "nl", 11.06], ["Turkmen&shy;istan", "tm", 9.28], ["Turks &amp; Caicos", "tc", 7.5], ["Kiribati", "ki", 6.98], ["Macau", "mo", 6.88],
  ["Rwanda", "rw", 5.52], ["Greenland", "gl", 5.34], ["Argentina", "ar", 5.07], ["Bahamas", "bs", 5.0], ["Sint Eustatius", "nl", 5.0],
];
const CMP = [["Canada", "ca", 0.85, "129th"], ["US", "us", 0.6, "94th"], ["India", "in", 0.06, "7th cheapest"]];
const BASE = 528, K = 23, SLOT = 80, W = 60, X0 = 38;
const bar = async ([n, c, v, note], x, i, cmp) => {
  const h = Math.max(4, Math.round(v * K));
  return `<div class="bar${cmp ? " cmp" : ""}${i === 0 ? " first" : ""}" style="left:${x}px;top:${BASE - h}px;width:${W}px;height:${h}px"></div>
  <div class="lab" style="left:${x - 14}px;top:${BASE - h - 66}px;width:${W + 28}px"><img src="${await flag(c)}"/><div class="v">$${v.toFixed(2)}</div></div>
  <div class="nm${cmp ? " c" : ""}" style="left:${x - 12}px;width:${W + 24}px">${i === undefined ? "" : `<b>${i + 1}</b> `}${n}${note ? `<span>${note}</span>` : ""}</div>`;
};
const bars = (await Promise.all(TOP.map((r, i) => bar(r, X0 + i * SLOT, i, false)))).join("");
const CX = X0 + 10 * SLOT + 40;
const cmps = (await Promise.all(CMP.map((r, j) => bar(r, CX + j * 92, undefined, true)))).join("");

const body = `<div class="wrap">
  <div class="head"><div class="eyebrow"><span class="v0">V</span>Ranked · Price of 1 GB of mobile data, 2026</div>
  <h1>The Most <em>Expensive</em><br>Mobile Data</h1></div>
  <div class="cmpbox" style="left:${CX - 22}px;width:${3 * 92 + 22}px"><b>vs. Canada, the US &amp; India</b><span>same scale</span></div>
  ${bars}${cmps}<div class="base"></div>
  <div class="foot"><span>Median price of 1 GB, US$, July 2026, 234 countries and territories. Saba and Sint Eustatius are part of the Netherlands. Data: Broadband Genie 2026.</span><span class="site">viszlyn.io</span></div></div>`;

const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:radial-gradient(ellipse at 20% 0%,#1E3A8A 0%,#0B1530 55%,#060B1A 100%)}
.head{position:absolute;left:38px;top:20px;z-index:2}
.eyebrow{display:flex;align-items:center;gap:12px;color:#7DD3FC;font-weight:800;font-size:17px;letter-spacing:1.5px;text-transform:uppercase}
.v0{display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:#7DD3FC;color:#0B1530;font-weight:900;font-size:20px;letter-spacing:0}
h1{margin:6px 0 0;font-size:66px;line-height:.98;font-weight:900;letter-spacing:-2px;text-transform:uppercase}
h1 em{font-style:normal;color:#F472B6}
.bar{position:absolute;border-radius:10px 10px 0 0;background:linear-gradient(180deg,#F472B6 0%,#BE185D 100%);box-shadow:0 0 18px rgba(244,114,182,.35)}
.bar.first{background:linear-gradient(180deg,#FDE047 0%,#F472B6 100%);box-shadow:0 0 26px rgba(253,224,71,.5)}
.bar.cmp{background:linear-gradient(180deg,#7DD3FC 0%,#0284C7 100%);box-shadow:none}
.lab{position:absolute;text-align:center}
.lab img{width:34px;height:25px;border-radius:3px;box-shadow:0 0 0 1px rgba(255,255,255,.4)}
.lab .v{font-size:19px;font-weight:900;letter-spacing:-.5px;margin-top:2px}
.first+.lab .v{font-size:24px;color:#FDE047}
.base{position:absolute;left:24px;right:24px;top:${BASE}px;height:3px;background:rgba(255,255,255,.55)}
.nm{position:absolute;top:${BASE + 10}px;text-align:center;font-size:13px;font-weight:800;line-height:1.1;hyphens:manual}
.nm b{color:#F472B6}.nm.c{color:#BAE6FD}.nm span{display:block;font-size:12px;font-weight:700;color:#7DD3FC;margin-top:2px}
.cmpbox{position:absolute;top:240px;height:${BASE - 240 + 70}px;border:2px dashed rgba(125,211,252,.55);border-radius:16px;padding:10px 0;text-align:center}
.cmpbox b{display:block;font-size:16px;font-weight:900;color:#7DD3FC}.cmpbox span{font-size:13px;font-weight:700;color:rgba(255,255,255,.6)}
.foot{position:absolute;left:38px;right:38px;bottom:10px;display:flex;justify-content:space-between;gap:24px;font-size:12px;color:rgba(255,255,255,.65)}
.site{font-weight:800;color:#fff;white-space:nowrap}`;
await renderHero({ slug: "most-expensive-mobile-data-2026", css, body });
