// Hero (Discover + first image on the page) for /rankings/highest-average-salaries-by-country-2026.
// Each country is a stack of banknotes; stack height is the 2025 average annual wage (OECD, US$ PPP), on one scale from $0.
// Side panel: Canada (No. 12) between Ireland and the UK, with the OECD average, and the Iceland no-2025-data note.
// Run: node scripts/hero-images/highest-average-salaries-by-country-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");
const TOP = [
  ["Luxem&shy;bourg", "lu", 98530], ["Switzer&shy;land", "ch", 92285], ["United States", "us", 86977], ["Nether&shy;lands", "nl", 80136], ["Belgium", "be", 80009],
  ["Austria", "at", 78301], ["Denmark", "dk", 78090], ["Germany", "de", 76285], ["Norway", "no", 73462], ["Australia", "au", 72018],
];
const BASE = 530, MAXH = 270, SLOT = 80, W = 62, X0 = 36;
const k = (v) => `$${(v / 1000).toFixed(1)}K`;
const stacks = (await Promise.all(TOP.map(async ([n, c, v], i) => {
  const h = Math.round(MAXH * v / TOP[0][2]), x = X0 + i * SLOT;
  return `<div class="stack${i === 0 ? " first" : ""}" style="left:${x + (SLOT - W) / 2}px;top:${BASE - h}px;width:${W}px;height:${h}px"></div>
  <div class="lab" style="left:${x}px;top:${BASE - h - 62}px;width:${SLOT}px"><img src="${await flag(c)}"/><div class="v">${k(v)}</div></div>
  <div class="nm" style="left:${x}px;width:${SLOT}px"><b>${i + 1}</b> ${n}</div>`;
}))).join("");

const CMP = [["11", "Ireland", "ie", 70113], ["12", "Canada", "ca", 67901], ["13", "United Kingdom", "gb", 66299]];
const cmp = (await Promise.all(CMP.map(async ([r, n, c, v]) => `<div class="crow${c === "ca" ? " ca" : ""}"><b>${r}</b><img src="${await flag(c)}"/><span>${n}</span><em>$${v.toLocaleString("en-US")}</em></div>`))).join("");

const body = `<div class="wrap">
  <div class="head"><div class="eyebrow"><span class="vv">V</span>Ranked · Average annual wage, 2025 · OECD</div>
  <h1>The Highest <em>Average<br>Salaries</em> by Country</h1></div>
  ${stacks}<div class="base"></div>
  <div class="panel"><div class="ph">Where Canada ranks</div>${cmp}
    <div class="avg">OECD average <b>$64,803</b></div>
    <div class="ice">Iceland (No. 4 in 2024, $79,051) has no 2025 figure yet.</div></div>
  <div class="foot"><span>Average annual wage per full-time equivalent employee, before tax, US$ at purchasing power parities. 33 countries with 2025 data. Data: OECD.</span><span class="site">viszlyn.io</span></div></div>`;

const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:radial-gradient(ellipse at 25% 0%,#14532D 0%,#0A2A1A 55%,#04140C 100%)}
.head{position:absolute;left:36px;top:20px;z-index:2}
.eyebrow{display:flex;align-items:center;gap:12px;color:#BEF264;font-weight:800;font-size:17px;letter-spacing:1.5px;text-transform:uppercase}
.vv{display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:#BEF264;color:#0A2A1A;font-weight:900;font-size:20px;letter-spacing:0}
h1{margin:6px 0 0;font-size:60px;line-height:.98;font-weight:900;letter-spacing:-2px;text-transform:uppercase}
h1 em{font-style:normal;color:#BEF264}
.stack{position:absolute;border-radius:4px;background:repeating-linear-gradient(180deg,#86EFAC 0 9px,#166534 9px 11px);box-shadow:inset 0 0 0 2px #4ADE80,0 0 16px rgba(134,239,172,.25)}
.stack:after{content:"$";position:absolute;left:0;right:0;top:6px;text-align:center;font-weight:900;font-size:22px;color:#14532D;background:#DCFCE7;margin:0 10px;border-radius:12px;line-height:26px}
.stack.first{background:repeating-linear-gradient(180deg,#FDE68A 0 9px,#A16207 9px 11px);box-shadow:inset 0 0 0 2px #FACC15,0 0 24px rgba(250,204,21,.45)}
.stack.first:after{color:#713F12;background:#FEF9C3}
.lab{position:absolute;text-align:center}
.lab img{width:32px;height:24px;border-radius:3px;box-shadow:0 0 0 1px rgba(255,255,255,.4)}
.lab .v{font-size:20px;font-weight:900;letter-spacing:-.5px;margin-top:2px}
.first+.lab .v{color:#FDE047;font-size:23px}
.base{position:absolute;left:24px;width:830px;top:${BASE}px;height:3px;background:rgba(255,255,255,.6)}
.nm{position:absolute;top:${BASE + 10}px;text-align:center;font-size:13px;padding:0 3px;box-sizing:border-box;font-weight:800;line-height:1.1;hyphens:manual}
.nm b{color:#BEF264}
.panel{position:absolute;left:880px;top:200px;width:290px;box-sizing:border-box;padding:16px 16px 14px;border-radius:16px;background:rgba(255,255,255,.06);border:2px solid rgba(190,242,100,.5)}
.ph{font-size:16px;font-weight:900;letter-spacing:1px;text-transform:uppercase;color:#BEF264;margin-bottom:8px}
.crow{display:flex;align-items:center;gap:9px;padding:7px 8px;border-radius:9px;font-size:16px;font-weight:700;color:rgba(255,255,255,.8)}
.crow b{width:22px;color:#BEF264}.crow img{width:26px;height:19px;border-radius:2px}.crow span{flex:1}.crow em{font-style:normal;font-weight:800}
.crow.ca{background:rgba(239,68,68,.22);border:2px solid #F87171;color:#fff;font-size:19px;font-weight:900;padding:9px 8px}
.avg{margin-top:10px;padding-top:10px;border-top:2px dashed rgba(255,255,255,.3);font-size:16px;font-weight:700}
.avg b{font-size:20px;font-weight:900;color:#BEF264}
.ice{margin-top:8px;font-size:12.5px;line-height:1.3;color:rgba(255,255,255,.65)}
.foot{position:absolute;left:36px;right:36px;bottom:10px;display:flex;justify-content:space-between;gap:24px;font-size:12px;color:rgba(255,255,255,.65)}
.site{font-weight:800;color:#fff;white-space:nowrap}`;
await renderHero({ slug: "highest-average-salaries-by-country-2026", css, body });
