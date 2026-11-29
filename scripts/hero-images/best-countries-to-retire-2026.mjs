// Hero (Discover + first image on the page) for /rankings/best-countries-to-retire-2026.
// Bars rise into a retirement sunset; height is proportional to the 2026 GRI score on a 0-100% scale (no truncated axis).
// Canada (21st) is drawn as a dashed bar for comparison.
// Run: node scripts/hero-images/best-countries-to-retire-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");
const ROWS = [
  ["Norway", "no", 83], ["Ireland", "ie", 81], ["Netherlands", "nl", 79], ["Switzerland", "ch", 79], ["Denmark", "dk", 78],
  ["Australia", "au", 77], ["Germany", "de", 75], ["Luxembourg", "lu", 75], ["Iceland", "is", 75], ["Czechia", "cz", 75],
];
const BASE = 575, K = 3.4, W = 80, GAP = 14, X0 = 40;
const bars = (await Promise.all(ROWS.map(async ([n, c, v], i) => {
  const h = v * K, x = X0 + i * (W + GAP);
  return `<div class="bar${i === 0 ? " top" : ""}" style="left:${x}px;top:${BASE - h}px;width:${W}px;height:${h}px">
    <img src="${await flag(c)}"/><div class="val">${v}%</div><div class="rk">${i + 1}</div><div class="nm">${n}</div></div>`;
}))).join("");
const cx = X0 + 10 * (W + GAP) + 26;
const canada = `<div class="bar ca" style="left:${cx}px;top:${BASE - 69 * K}px;width:${W}px;height:${69 * K}px">
  <img src="${await flag("ca")}"/><div class="val">69%</div><div class="rk">21st</div><div class="nm">Canada</div></div>`;

const body = `<div class="wrap"><div class="sun"></div>
  <div class="head"><div class="eyebrow"><span class="v">V</span>Ranked · Natixis Global Retirement Index 2026</div>
  <h1>The Best Countries<br>to <em>Retire</em> In</h1></div>
  <div class="ground"></div>
  ${bars}${canada}
  <div class="foot"><span>Overall GRI score, 44 countries · Data: Natixis Investment Managers / CoreData, 2026 Global Retirement Index</span><span class="site">viszlyn.io</span></div></div>`;

const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:linear-gradient(180deg,#1E1B4B 0%,#5B2A6E 38%,#C2410C 72%,#F59E0B 100%)}
.sun{position:absolute;right:70px;top:40px;width:250px;height:250px;border-radius:50%;background:radial-gradient(circle,#FFF3C4 0%,#FDBA4D 55%,rgba(253,186,77,0) 72%)}
.head{position:absolute;left:40px;top:22px;z-index:2}
.eyebrow{display:flex;align-items:center;gap:12px;color:#FDE68A;font-weight:800;font-size:18px;letter-spacing:1.5px;text-transform:uppercase}
.v{display:grid;place-items:center;width:32px;height:32px;border-radius:8px;background:#FDE68A;color:#1E1B4B;font-weight:900;font-size:21px;letter-spacing:0}
h1{margin:8px 0 0;font-size:72px;line-height:.98;font-weight:900;letter-spacing:-2px;text-transform:uppercase;text-shadow:0 4px 18px rgba(0,0,0,.35)}
h1 em{font-style:normal;color:#FDE68A}
.ground{position:absolute;left:0;right:0;top:575px;bottom:0;background:#1C1917}
.bar{position:absolute;border-radius:10px 10px 0 0;background:linear-gradient(180deg,#FFFFFF 0%,#FDE68A 100%);box-shadow:0 -4px 18px rgba(0,0,0,.25);color:#1C1917;text-align:center}
.bar.top{background:linear-gradient(180deg,#FFFFFF 0%,#FCD34D 100%);box-shadow:0 0 0 3px #FDE68A,0 -6px 26px rgba(253,230,138,.6)}
.bar img{width:46px;height:34px;border-radius:4px;margin-top:10px;box-shadow:0 0 0 1px rgba(0,0,0,.25)}
.val{font-size:27px;font-weight:900;letter-spacing:-1px;margin-top:4px}
.rk{font-size:34px;font-weight:900;color:#C2410C;margin-top:2px}
.nm{position:absolute;left:-10px;right:-10px;bottom:8px;font-size:12.5px;letter-spacing:-.3px;font-weight:800;line-height:1.1}
.bar.ca{background:rgba(255,255,255,.14);border:3px dashed #fff;border-bottom:none;color:#fff;box-shadow:none}
.bar.ca .rk{color:#FDE68A;font-size:26px}
.foot{position:absolute;left:40px;right:40px;bottom:16px;display:flex;justify-content:space-between;font-size:14px;color:rgba(255,255,255,.75);z-index:2}
.site{font-weight:800;color:#fff}`;
await renderHero({ slug: "best-countries-to-retire-2026", css, body });
