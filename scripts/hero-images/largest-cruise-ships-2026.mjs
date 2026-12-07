// Hero (Discover + first image on the page) for /rankings/largest-cruise-ships-2026.
// Each ship is a side-view hull whose length is proportional to gross tonnage, on one scale from 0.
// Titanic (46,328 GRT, an older measure) is drawn on the same scale at the bottom as an approximate reference.
// Run: node scripts/hero-images/largest-cruise-ships-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");
const SHIPS = [
  ["=1", "Icon of the Seas", "bs", 248663], ["=1", "Star of the Seas", "bs", 248663], ["=1", "Legend of the Seas", "bs", 248663],
  ["4", "Utopia of the Seas", "bs", 236473], ["5", "Wonder of the Seas", "bs", 235600], ["6", "Symphony of the Seas", "bs", 228081],
  ["7", "Harmony of the Seas", "bs", 226963], ["8", "Oasis of the Seas", "bs", 226838], ["9", "Allure of the Seas", "bs", 226637],
  ["10", "MSC World America", "mt", 216638],
];
const X0 = 330, MAXW = 700, TOP = 168, ROW = 37;
const w = (gt) => Math.round(MAXW * gt / SHIPS[0][3]);
const rows = (await Promise.all(SHIPS.map(async ([r, n, c, gt], i) => {
  const y = TOP + i * ROW;
  return `<div class="lab${i < 3 ? " top" : ""}" style="top:${y}px"><b>${r}</b><img src="${await flag(c)}"/><span>${n}</span></div>
  <div class="ship${i < 3 ? " top" : c === "mt" ? " msc" : ""}" style="left:${X0}px;top:${y + 3}px;width:${w(gt)}px"><i></i></div>
  <div class="gt${i < 3 ? " top" : ""}" style="left:${X0 + w(gt) + 12}px;top:${y + 2}px">${gt.toLocaleString("en-US")}</div>`;
}))).join("");
const ty = TOP + SHIPS.length * ROW + 10;
const titanic = `<div class="lab ti" style="top:${ty}px"><span>Titanic, 1912 (for scale)</span></div>
  <div class="ship ti" style="left:${X0}px;top:${ty + 3}px;width:${w(46328)}px"><i></i></div>
  <div class="gt ti" style="left:${X0 + w(46328) + 12}px;top:${ty + 2}px">46,328 GRT · about 5.4× smaller</div>`;

const body = `<div class="wrap">
  <div class="head"><div class="eyebrow"><span class="v">V</span>Ranked · Gross tonnage · Ships in service, Dec 2026</div>
  <h1>The 10 <em>Largest</em> Cruise Ships<br>in the World</h1></div>
  <div class="unit">Gross tons (GT)</div>
  ${rows}${titanic}
  <div class="foot"><span>Hull length to scale by gross tonnage. Flags: country of registry. Data: DNV &amp; Bureau Veritas registers, cruise line fact sheets. Titanic comparison approximate.</span><span class="site">viszlyn.io</span></div></div>`;

const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:linear-gradient(180deg,#0B2545 0%,#13315C 45%,#0E4D64 100%)}
.wrap:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(180deg,transparent 0 36px,rgba(255,255,255,.035) 36px 37px)}
.head{position:absolute;left:36px;top:18px;z-index:2}
.eyebrow{display:flex;align-items:center;gap:12px;color:#7DD3FC;font-weight:800;font-size:16px;letter-spacing:1.5px;text-transform:uppercase}
.v{display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:#7DD3FC;color:#0B2545;font-weight:900;font-size:20px;letter-spacing:0}
h1{margin:6px 0 0;font-size:56px;line-height:.98;font-weight:900;letter-spacing:-2px;text-transform:uppercase}
h1 em{font-style:normal;color:#FDE047}
.unit{position:absolute;right:40px;top:132px;font-size:14px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#7DD3FC}
.lab{position:absolute;left:36px;width:282px;height:30px;display:flex;align-items:center;gap:9px;font-size:18px;font-weight:800;white-space:nowrap}
.lab b{width:30px;text-align:right;color:#7DD3FC;font-weight:900}
.lab.top b{color:#FDE047}
.lab img{width:28px;height:21px;border-radius:2px;box-shadow:0 0 0 1px rgba(255,255,255,.4)}
.ship{position:absolute;height:26px;clip-path:polygon(0 30%,4% 30%,4% 0,78% 0,84% 30%,100% 38%,95% 100%,2% 100%)}
.ship{background:linear-gradient(180deg,#F8FAFC 0 52%,#1E3A8A 52% 100%)}
.ship i{position:absolute;left:6%;right:20%;top:30%;height:3px;background:repeating-linear-gradient(90deg,#38BDF8 0 6px,transparent 6px 9px)}
.ship.top{background:linear-gradient(180deg,#FFFFFF 0 52%,#0EA5E9 52% 100%);filter:drop-shadow(0 0 10px rgba(253,224,71,.55))}
.ship.msc{background:linear-gradient(180deg,#F8FAFC 0 52%,#111827 52% 100%)}
.ship.ti{background:linear-gradient(180deg,#E5E7EB 0 45%,#111 45% 100%)}
.gt{position:absolute;font-size:19px;font-weight:900;letter-spacing:-.3px;line-height:26px}
.gt.top{color:#FDE047;font-size:21px}
.ti{color:rgba(255,255,255,.75)}.lab.ti{font-size:15px;font-weight:700;padding-left:39px}.gt.ti{font-size:15px;font-weight:700}
.foot{position:absolute;left:36px;right:36px;bottom:9px;display:flex;justify-content:space-between;gap:24px;font-size:11.5px;color:rgba(255,255,255,.65)}
.site{font-weight:800;color:#fff;white-space:nowrap}`;
await renderHero({ slug: "largest-cruise-ships-2026", css, body });
