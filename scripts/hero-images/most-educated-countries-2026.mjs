// Hero (Discover + first image on the page) for /rankings/most-educated-countries-2026.
// Each country is a rolled diploma; its length is the share of 25-64 year-olds with tertiary education,
// split by level (college / short-cycle, bachelor's, master's + doctoral). OECD Education at a Glance 2026, Table A1.1.
// Run: node scripts/hero-images/most-educated-countries-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");
// [name, flag, rank label, total, short-cycle, bachelor's, master's+doctoral]
const ROWS = [
  ["Canada", "ca", "1", 63.9, 24.6, 25.0, 14.3],
  ["Ireland", "ie", "2", 58.7, 2.2, 37.0, 19.5],
  ["South Korea", "kr", "3", 58.2, 15.3, 37.7, 5.2],
  ["Japan", "jp", "4", 57.9, 21.0, 37.0, 0],
  ["Luxembourg", "lu", "=5", 54.8, 6.2, 15.2, 33.4],
  ["United Kingdom", "gb", "=5", 54.8, 8.8, 28.1, 17.8],
  ["Australia", "au", "7", 54.4, 11.4, 31.3, 11.6],
  ["United States", "us", "8", 52.2, 11.1, 25.8, 15.3],
  ["Israel", "il", "9", 51.2, 10.6, 25.3, 15.4],
  ["Sweden", "se", "10", 50.8, 9.9, 20.8, 20.1],
];
const X0 = 422, PX = 10.8, Y0 = 210, RH = 32, GAP = 7;
const rows = (await Promise.all(ROWS.map(async ([n, c, r, t, s, b, m], i) => {
  const y = Y0 + i * (RH + GAP), sum = s + b + m;
  const seg = (v, cls) => v > 0 ? `<div class="seg ${cls}" style="width:${v * PX}px"></div>` : "";
  return `<div class="row${i === 0 ? " first" : ""}" style="top:${y}px">
    <div class="rk">${r}</div><img src="${await flag(c)}"/><div class="nm">${n}</div>
    <div class="roll" style="left:${X0 - 160}px;width:${sum * PX}px">${seg(s, "sc")}${seg(b, "ba")}${seg(m, "ma")}<div class="ribbon"></div></div>
    <div class="tot" style="left:${X0 - 160 + sum * PX + 16}px">${t.toFixed(1)}%</div></div>`;
}))).join("");

const body = `<div class="wrap">
  <div class="head"><div class="eyebrow"><span class="v">V</span>Ranked · OECD Education at a Glance 2026</div>
  <h1>The World's Most <em>Educated</em> Countries</h1>
  <div class="sub">Share of adults aged 25–64 with a college or university qualification</div></div>
  <div class="legend"><span><i class="sc"></i>College (short-cycle)</span><span><i class="ba"></i>Bachelor's</span><span><i class="ma"></i>Master's &amp; doctorate</span></div>
  ${rows}
  <div class="foot"><span>2025 data, OECD Table A1.1. Japan reports master's and doctorates within bachelor's. Luxembourg and the UK tie at 54.8%.</span><span class="site">viszlyn.io</span></div></div>`;

const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#0F172A;background:linear-gradient(160deg,#FFFBEB 0%,#FEF3C7 100%)}
.head{position:absolute;left:40px;top:20px}
.eyebrow{display:flex;align-items:center;gap:12px;color:#1E3A8A;font-weight:800;font-size:17px;letter-spacing:1.5px;text-transform:uppercase}
.v{display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:#1E3A8A;color:#FDE68A;font-weight:900;font-size:20px;letter-spacing:0}
h1{margin:6px 0 0;font-size:58px;line-height:1;font-weight:900;letter-spacing:-2px;text-transform:uppercase;color:#0F172A}
h1 em{font-style:normal;color:#1D4ED8}
.sub{margin-top:6px;font-size:19px;font-weight:700;color:#475569}
.legend{position:absolute;right:40px;top:150px;display:flex;gap:16px;font-size:14.5px;font-weight:800;color:#334155}
.legend i{display:inline-block;width:16px;height:16px;border-radius:4px;margin-right:6px;vertical-align:-3px}
.sc{background:#F59E0B}.ba{background:#2563EB}.ma{background:#1E1B4B}
.row{position:absolute;left:40px;right:40px;height:${RH}px;display:flex;align-items:center}
.rk{width:34px;font-size:21px;font-weight:900;color:#1D4ED8}
.row img{width:34px;height:25px;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.2);margin-right:10px}
.nm{width:180px;font-size:18px;font-weight:800}
.roll{position:absolute;top:0;height:${RH}px;display:flex;border-radius:${RH / 2}px;overflow:hidden;box-shadow:inset 0 -6px 8px rgba(0,0,0,.18),0 3px 8px rgba(0,0,0,.15)}
.seg{height:100%}
.ribbon{position:absolute;left:46%;top:0;bottom:0;width:12px;background:#DC2626;box-shadow:0 0 0 2px rgba(255,255,255,.5)}
.tot{position:absolute;top:1px;font-size:24px;font-weight:900;letter-spacing:-.5px}
.first .tot{color:#B91C1C;font-size:27px;top:-1px}
.first .nm{color:#B91C1C}
.foot{position:absolute;left:40px;right:40px;bottom:12px;display:flex;justify-content:space-between;font-size:13px;color:#64748B}
.site{font-weight:800;color:#0F172A}`;
await renderHero({ slug: "most-educated-countries-2026", css, body });
