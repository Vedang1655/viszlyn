// Hero (Discover + first image on the page) for /rankings/countries-most-international-students-2026.
// An airport "arrivals" board: each row is a host country, the amber bar is proportional to its
// international tertiary students (UNESCO UIS, latest year). The side panel shows where students come from.
// Run: node scripts/hero-images/countries-most-international-students-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");
const ROWS = [
  ["United States", "us", 956923, "2023"], ["United Kingdom", "gb", 721041, "2024"], ["Australia", "au", 580287, "2024"],
  ["Canada", "ca", 480645, "2024"], ["Germany", "de", 438260, "2024"], ["Russia", "ru", 401861, "2025"],
  ["Türkiye", "tr", 336372, "2024"], ["France", "fr", 284865, "2024"], ["UAE", "ae", 270050, "2025"], ["China", "cn", 195768, "2025"],
];
const FROM = [["China", "cn", "1.14M"], ["India", "in", "953K"], ["Pakistan", "pk", "143K"]];
const Y0 = 44, RH = 39, BARW = 330;
const rows = (await Promise.all(ROWS.map(async ([n, c, v, y], i) => `<div class="row${c === "ca" ? " ca" : ""}" style="top:${Y0 + i * RH}px">
  <span class="rk">${i + 1}</span><img src="${await flag(c)}"/><span class="nm">${n}</span>
  <span class="bar" style="width:${Math.round((BARW * v) / ROWS[0][2])}px"></span><span class="val">${v.toLocaleString("en-US")}</span><span class="yr">${y}</span></div>`))).join("");
const from = (await Promise.all(FROM.map(async ([n, c, v], i) => `<div class="fr"><span class="frk">${i + 1}</span><img src="${await flag(c)}"/><span class="fn">${n}</span><span class="fv">${v}</span></div>`))).join("");

const body = `<div class="wrap">
  <div class="head"><div class="eyebrow"><span class="v">V</span>Ranked · UNESCO data, latest year</div>
  <h1>Where the World's <em>Students</em> Go</h1></div>
  <div class="board"><div class="bh"><span>ARRIVALS</span><span>International university students hosted</span><span>Year</span></div>${rows}</div>
  <div class="side"><div class="sh">✈ DEPARTURES</div><div class="ss">Most students studying abroad</div>${from}
    <div class="note">India sends <b>21×</b> more students abroad than it hosts</div></div>
  <div class="foot"><span>Internationally mobile tertiary students (latest year per country). US, Canada and Türkiye report foreign students by citizenship. Data: UNESCO Institute for Statistics.</span><span class="site">viszlyn.io</span></div></div>`;

const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:linear-gradient(160deg,#111827 0%,#0B0F19 100%)}
.head{position:absolute;left:36px;top:18px}
.eyebrow{display:flex;align-items:center;gap:12px;color:#FBBF24;font-weight:800;font-size:17px;letter-spacing:1.5px;text-transform:uppercase}
.v{display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:#FBBF24;color:#111827;font-weight:900;font-size:20px;letter-spacing:0}
h1{margin:6px 0 0;font-size:62px;line-height:1;font-weight:900;letter-spacing:-2px;text-transform:uppercase}
h1 em{font-style:normal;color:#FBBF24}
.board{position:absolute;left:28px;top:140px;width:800px;height:440px;background:#000;border-radius:14px;box-shadow:inset 0 0 0 2px #1F2937}
.bh{position:absolute;left:16px;right:16px;top:12px;display:flex;gap:16px;font-size:13px;font-weight:800;letter-spacing:1.5px;color:#9CA3AF;text-transform:uppercase}
.bh span:first-child{color:#FBBF24}.bh span:last-child{margin-left:auto}
.row{position:absolute;left:16px;width:768px;height:32px;display:flex;align-items:center;font-variant-numeric:tabular-nums}
.rk{width:28px;font-size:20px;font-weight:900;color:#FBBF24}
.row img{width:34px;height:25px;border-radius:3px;margin-right:10px;box-shadow:0 0 0 1px rgba(255,255,255,.3)}
.nm{width:170px;font-size:19px;font-weight:800}
.bar{height:20px;border-radius:3px;background:repeating-linear-gradient(90deg,#F59E0B 0 9px,#B45309 9px 11px)}
.val{margin-left:10px;font-size:19px;font-weight:900;color:#FDE68A;font-family:"Courier New",monospace;letter-spacing:-.5px}
.yr{position:absolute;right:0;font-size:15px;font-weight:700;color:#9CA3AF}
.row.ca .nm{color:#FCA5A5}.row.ca .bar{background:repeating-linear-gradient(90deg,#EF4444 0 9px,#991B1B 9px 11px)}
.side{position:absolute;left:850px;top:140px;width:322px;height:440px;background:#000;border-radius:14px;box-shadow:inset 0 0 0 2px #1F2937;padding:16px 18px}
.sh{font-size:20px;font-weight:900;letter-spacing:1.5px;color:#FBBF24}
.ss{font-size:14px;font-weight:700;color:#9CA3AF;margin:2px 0 14px}
.fr{display:flex;align-items:center;gap:10px;height:56px;border-top:1px solid #1F2937}
.frk{font-size:20px;font-weight:900;color:#FBBF24;width:16px}
.fr img{width:42px;height:31px;border-radius:3px}
.fn{font-size:22px;font-weight:800}.fv{margin-left:auto;font-size:26px;font-weight:900;color:#FDE68A;font-family:"Courier New",monospace}
.note{margin-top:18px;font-size:19px;font-weight:700;line-height:1.3;color:#E5E7EB;background:#111827;border-radius:10px;padding:12px 14px}
.note b{color:#FBBF24;font-size:24px}
.foot{position:absolute;left:36px;right:36px;bottom:12px;display:flex;justify-content:space-between;gap:24px;font-size:12px;color:#9CA3AF}
.site{font-weight:800;color:#fff;white-space:nowrap}`;
await renderHero({ slug: "countries-most-international-students-2026", css, body });
