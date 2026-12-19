// Hero: a row of batteries, one per province, charged to its zero-emission share of new vehicle
// registrations in Q3 2026 (honest 0-100% charge). Alberta and NL shown as "no data". Dashed Canada line.
import { renderHero } from "./render.mjs";

const DATA = [
  ["BC", "British Columbia", 24.9],
  ["QC", "Quebec", 21.4],
  ["ON", "Ontario", 11.0],
  ["MB", "Manitoba", 7.4],
  ["PE", "Prince Edward Island", 7.3],
  ["NS", "Nova Scotia", 5.7],
  ["NB", "New Brunswick", 5.3],
  ["SK", "Saskatchewan", 3.1],
  ["AB", "Alberta", null],
  ["NL", "Newfoundland & Lab.", null],
];

const BH = 330; // battery body height (100%)
const TOP = 205; // battery body top
const CANADA = 13.7;

const cells = DATA.map(([code, , v], i) => {
  const na = v === null;
  const h = na ? 0 : (BH - 8) * (v / 100);
  return `<div class="cell${na ? " na" : ""}${i < 2 ? " lead" : ""}">
    <div class="pct">${na ? "n/a" : v.toFixed(1) + "%"}</div>
    <div class="batt"><div class="cap"></div><div class="lvl" style="height:${h}px"></div>${na ? '<div class="q">no data</div>' : ""}</div>
    <div class="code">${code}</div>
  </div>`;
}).join("");

const lineY = TOP + 4 + (BH - 8) * (1 - CANADA / 100);

const css = `
.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#0F2A1D;
  background:linear-gradient(180deg,#F2FBF5 0%,#E3F5EA 100%)}
h1{position:absolute;left:48px;top:28px;margin:0;font-size:50px;font-weight:900;letter-spacing:-1.2px;line-height:1.02}
h1 em{font-style:normal;color:#0E9F55}
.sub{position:absolute;left:50px;top:92px;font-size:19px;font-weight:600;color:#3E6B53}
.brand{position:absolute;right:44px;top:38px;font-size:20px;font-weight:800;color:#0E9F55}
.row{position:absolute;left:44px;right:44px;top:${TOP - 64}px;display:flex;justify-content:space-between}
.cell{width:96px;text-align:center}
.pct{height:56px;font-size:25px;font-weight:900;line-height:56px;color:#0B7A41}
.cell.lead .pct{font-size:29px}
.cell.na .pct{color:#9AA9A0;font-size:22px}
.batt{position:relative;margin:8px auto 0;width:76px;height:${BH}px;border:5px solid #1E3A2B;border-radius:12px;box-sizing:border-box;background:#fff}
.cap{position:absolute;top:-16px;left:22px;width:22px;height:11px;background:#1E3A2B;border-radius:4px 4px 0 0}
.lvl{position:absolute;left:3px;right:3px;bottom:3px;border-radius:6px;background:linear-gradient(180deg,#34D17E,#0E9F55)}
.cell.na .batt{border-color:#B8C6BD;border-style:dashed;background:#F4F7F5}
.cell.na .cap{background:#B8C6BD}
.q{position:absolute;top:44%;width:100%;font-size:14px;font-weight:700;color:#9AA9A0}
.code{margin-top:10px;font-size:26px;font-weight:900}
.cell.na .code{color:#9AA9A0}
.line{position:absolute;left:36px;right:36px;top:${lineY}px;border-top:3px dashed #D9480F}
.lbl{position:absolute;left:1000px;top:${lineY + 8}px;font-size:17px;font-weight:800;color:#D9480F;background:#F2FBF5;padding:0 6px}
.src{position:absolute;left:50px;bottom:14px;font-size:13px;color:#5C7E6A}
`;

const body = `<div class="wrap">
<h1>Where Canadians Are <em>Going Electric</em></h1>
<div class="sub">Zero-emission share of new vehicle registrations, July–September 2026</div>
<div class="brand">viszlyn.io</div>
<div class="row">${cells}</div>
<div class="line"></div><div class="lbl">Canada: 13.7%</div>
<div class="src">Source: Statistics Canada, Table 20-10-0025-01 · ZEV = battery-electric + plug-in hybrid · Shares: Viszlyn calculation</div>
</div>`;

await renderHero({ slug: "canada-ev-share-by-province-2026", css, body });
