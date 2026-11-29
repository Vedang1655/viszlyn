// Hero (Discover + first image on the page) for /rankings/most-valuable-banks-2026.
// Each bank is a classical bank-facade column; shaft height is proportional to market cap (USD, Nov 27, 2026 close).
// Run: node scripts/hero-images/most-valuable-banks-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");
const ROWS = [
  ["JPMorgan Chase", "us", 857.7], ["ICBC", "cn", 453.3], ["Agricultural Bank of China", "cn", 402.6], ["China Constr. Bank", "cn", 350.6],
  ["Bank of America", "us", 338.6], ["Bank of China", "cn", 328.4], ["HSBC", "gb", 285.0], ["Morgan Stanley", "us", 267.1],
  ["Royal Bank of Canada", "ca", 260.4], ["Wells Fargo", "us", 247.0],
];
const BASE = 515, MAXH = 268, SLOT = 112, X0 = 44, W = 62;
const cols = (await Promise.all(ROWS.map(async ([n, c, v], i) => {
  const h = Math.round(MAXH * v / ROWS[0][2]), x = X0 + i * SLOT, top = BASE - h;
  return `<div class="val${i === 0 ? " v1" : ""}" style="left:${x - 10}px;top:${top - (i === 0 ? -8 : 52)}px;width:${SLOT - 4}px">$${v.toFixed(1)}B</div>
  <div class="cap" style="left:${x + (SLOT - W) / 2 - 8}px;top:${top - 16}px;width:${W + 16}px"></div>
  <div class="shaft${c === "ca" ? " ca" : ""}" style="left:${x + (SLOT - W) / 2}px;top:${top}px;width:${W}px;height:${h}px"></div>
  <div class="lab" style="left:${x - 4}px;width:${SLOT}px"><div class="rk"><b>${i + 1}</b><img src="${await flag(c)}"/></div><div class="nm">${n}</div></div>`;
}))).join("");

const body = `<div class="wrap">
  <div class="head"><div class="eyebrow"><span class="v">V</span>Ranked · Market value, Nov 27, 2026</div>
  <h1>The World's Most<br><em>Valuable Banks</em></h1></div>
  <div class="note"><img src="${await flag("ca")}"/>RBC is No. 9 · Canada's most valuable bank</div>
  <div class="pediment"></div><div class="steps"></div>
  ${cols}
  <div class="foot"><span>Market capitalisation in US$ billions: closing price × shares outstanding, ECB exchange rates. Viszlyn calculation from company filings.</span><span class="site">viszlyn.io</span></div></div>`;

const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:radial-gradient(ellipse at 70% 10%,#1F4D3A 0%,#0F2A20 55%,#08170F 100%)}
.head{position:absolute;left:44px;top:22px;z-index:2}
.eyebrow{display:flex;align-items:center;gap:12px;color:#E9C46A;font-weight:800;font-size:18px;letter-spacing:1.5px;text-transform:uppercase}
.v{display:grid;place-items:center;width:32px;height:32px;border-radius:8px;background:#E9C46A;color:#0F2A20;font-weight:900;font-size:21px;letter-spacing:0}
h1{margin:8px 0 0;font-size:66px;line-height:.98;font-weight:900;letter-spacing:-2px;text-transform:uppercase}
h1 em{font-style:normal;color:#E9C46A}
.note{position:absolute;right:44px;top:150px;display:flex;align-items:center;gap:10px;font-size:19px;font-weight:800;background:rgba(233,196,106,.14);border:2px solid #E9C46A;border-radius:10px;padding:8px 14px}
.note img{width:30px;height:22px;border-radius:3px}
.steps{position:absolute;left:24px;right:24px;top:${BASE}px;height:14px;background:linear-gradient(#F5EBD3,#CDBE98);border-radius:2px}
.cap{position:absolute;height:16px;background:linear-gradient(#FFF8E6,#D9C9A0);border-radius:3px}
.shaft{position:absolute;background:repeating-linear-gradient(90deg,#F3E7C8 0 7px,#D8C79C 7px 10px,#FBF4E2 10px 14px);box-shadow:inset -8px 0 12px rgba(0,0,0,.18)}
.shaft.ca{background:repeating-linear-gradient(90deg,#FFD7D7 0 7px,#E8A4A4 7px 10px,#FFE9E9 10px 14px)}
.val{position:absolute;text-align:center;font-size:21px;font-weight:900;letter-spacing:-.5px;color:#FFF3D1}
.val.v1{font-size:34px;color:#E9C46A;left:146px!important;width:170px!important;text-align:left}
.lab{position:absolute;top:${BASE + 18}px;text-align:center}
.rk{display:flex;align-items:center;justify-content:center;gap:6px;font-size:19px}
.rk b{color:#E9C46A;font-weight:900}
.rk img{width:26px;height:19px;border-radius:2px;box-shadow:0 0 0 1px rgba(255,255,255,.35)}
.nm{font-size:12.5px;font-weight:800;line-height:1.1;margin-top:2px}
.foot{position:absolute;left:44px;right:44px;bottom:10px;display:flex;justify-content:space-between;font-size:12.5px;color:rgba(255,255,255,.7)}
.site{font-weight:800;color:#fff}`;
await renderHero({ slug: "most-valuable-banks-2026", css, body });
