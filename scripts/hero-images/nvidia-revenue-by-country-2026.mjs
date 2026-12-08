// Hero for /rankings/nvidia-revenue-by-country-2026.
// A chip whose die is split into blocks sized by Nvidia's fiscal 2026 revenue by customer headquarters
// (area-true treemap), plus a panel showing China's share falling. No company logo.
// Data: Nvidia Form 10-K, fiscal year ended Jan 25, 2026 (US$ millions). Shares = Viszlyn calculation.
// Run: node scripts/hero-images/nvidia-revenue-by-country-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");
const TOTAL = 215938;
const R = { us: 149617, tw: 42345, cn: 19677, ot: 4299 };
const X = 92, Y = 184, S = 368; // die square
const wUS = Math.round(S * R.us / TOTAL), wR = S - wUS;
const rest = R.tw + R.cn + R.ot;
const hTW = Math.round(S * R.tw / rest), hCN = Math.round(S * R.cn / rest), hOT = S - hTW - hCN;
const pct = (v) => (v / TOTAL * 100).toFixed(1) + "%";
const pins = [];
for (let i = 0; i < 12; i++) {
  const p = 26 + i * ((S + 56 - 52) / 11);
  pins.push(`<i style="left:${X - 28 + p}px;top:${Y - 46}px"></i><i style="left:${X - 28 + p}px;top:${Y + S + 30}px"></i>`);
  pins.push(`<i class="h" style="left:${X - 46}px;top:${Y - 28 + p}px"></i><i class="h" style="left:${X + S + 30}px;top:${Y - 28 + p}px"></i>`);
}
const body = `<div class="wrap">
  <div class="head"><div class="eyebrow"><span class="vv">V</span>Revenue by customer HQ · Fiscal 2026 · SEC filing</div>
  <h1>Where <em>Nvidia</em> Makes<br>Its Money</h1></div>
  ${pins.join("")}
  <div class="pkg" style="left:${X - 28}px;top:${Y - 28}px;width:${S + 56}px;height:${S + 56}px"></div>
  <div class="t us" style="left:${X}px;top:${Y}px;width:${wUS - 4}px;height:${S}px"><img src="${await flag("us")}"/><b>United States</b><span class="v">$149.6B</span><span class="p">${pct(R.us)}</span></div>
  <div class="t tw" style="left:${X + wUS}px;top:${Y}px;width:${wR}px;height:${hTW - 4}px"><img src="${await flag("tw")}"/><b>Taiwan</b><span class="v">$42.3B</span><span class="p">${pct(R.tw)}</span></div>
  <div class="t cn" style="left:${X + wUS}px;top:${Y + hTW}px;width:${wR}px;height:${hCN - 4}px"><img src="${await flag("cn")}"/><b>China*</b><span class="v">$19.7B</span><span class="p">${pct(R.cn)}</span></div>
  <div class="t ot" style="left:${X + wUS}px;top:${Y + hTW + hCN}px;width:${wR}px;height:${hOT}px"></div>
  <div class="otl" style="left:${X + S + 40}px;top:${Y + S - 16}px">← Other $4.3B · 2.0%</div>
  <div class="panel">
    <div class="big">$215.9B</div><div class="sub">total revenue, fiscal 2026</div>
    <div class="ph">China's share halved</div>
    <div class="row"><span>FY2025</span><div class="bar"><div style="width:${19.19 * 5}%"></div></div><em>19.2%</em></div>
    <div class="row"><span>FY2026</span><div class="bar"><div style="width:${9.11 * 5}%"></div></div><em>9.1%</em></div>
    <div class="note">Counted by where customers are headquartered, not where chips go: Nvidia estimates 76% of data-center revenue from Taiwan-based customers was for end users in the US and Europe.</div>
  </div>
  <div class="foot"><span>*China including Hong Kong. Fiscal year ended Jan 25, 2026. Data: Nvidia Form 10-K (SEC). Shares: Viszlyn calculation.</span><span class="site">viszlyn.io</span></div></div>`;

const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:radial-gradient(ellipse at 25% 60%,#14532D 0%,#0A1F14 45%,#050B08 100%)}
.head{position:absolute;left:40px;top:14px;z-index:3}
.eyebrow{display:flex;align-items:center;gap:12px;color:#A3E635;font-weight:800;font-size:15px;letter-spacing:1.5px;text-transform:uppercase}
.vv{display:grid;place-items:center;width:28px;height:28px;border-radius:7px;background:#A3E635;color:#050B08;font-weight:900;font-size:19px;letter-spacing:0}
h1{margin:4px 0 0;font-size:50px;line-height:.98;font-weight:900;letter-spacing:-1.5px;text-transform:uppercase}
h1 em{font-style:normal;color:#A3E635}
i{position:absolute;width:12px;height:16px;background:linear-gradient(#D4D4D8,#71717A);border-radius:2px}
i.h{width:16px;height:12px}
.pkg{position:absolute;border-radius:14px;background:#18181B;border:2px solid #3F3F46;box-shadow:0 0 40px rgba(163,230,53,.18)}
.t{position:absolute;box-sizing:border-box;border-radius:6px;padding:12px;display:flex;flex-direction:column;gap:2px;overflow:hidden}
.t img{width:38px;height:28px;border-radius:3px;box-shadow:0 0 0 1px rgba(255,255,255,.5);margin-bottom:6px}
.t b{font-size:20px;font-weight:900;line-height:1.05}
.t .v{font-size:30px;font-weight:900;letter-spacing:-.5px}
.t .p{font-size:20px;font-weight:800;opacity:.9}
.us{background:linear-gradient(150deg,#84CC16,#3F6212);justify-content:flex-end}
.us b{font-size:28px}.us .v{font-size:58px;line-height:1}.us .p{font-size:30px}
.tw{background:linear-gradient(150deg,#22D3EE,#0E7490)}.tw .v{font-size:25px}
.cn{background:linear-gradient(150deg,#F87171,#991B1B);padding:8px 10px}
.cn img{width:28px;height:21px;margin-bottom:2px}.cn b{font-size:16px}.cn .v{font-size:20px}.cn .p{display:none}
.ot{background:#A1A1AA;padding:0}
.otl{position:absolute;font-size:14px;font-weight:800;color:#D4D4D8;white-space:nowrap}
.panel{position:absolute;left:660px;top:150px;width:500px;box-sizing:border-box;padding:4px 0}
.big{font-size:64px;font-weight:900;letter-spacing:-2px;line-height:1;color:#A3E635}
.sub{font-size:18px;font-weight:700;color:#D9F99D;margin-bottom:26px}
.ph{font-size:24px;font-weight:900;margin-bottom:10px}
.row{display:flex;align-items:center;gap:12px;margin:8px 0}
.row span{width:76px;font-size:17px;font-weight:800;color:#E4E4E7}
.row .bar{flex:1;height:30px;background:rgba(255,255,255,.08);border-radius:6px;overflow:hidden}
.row .bar div{height:100%;background:linear-gradient(90deg,#F87171,#DC2626)}
.row em{font-style:normal;width:70px;font-size:22px;font-weight:900;text-align:right}
.note{margin-top:22px;font-size:15px;line-height:1.35;color:rgba(255,255,255,.75);border-left:3px solid #A3E635;padding-left:12px}
.foot{position:absolute;left:40px;right:40px;bottom:9px;display:flex;justify-content:space-between;gap:24px;font-size:12px;color:rgba(255,255,255,.62)}
.site{font-weight:800;color:#fff;white-space:nowrap}`;
await renderHero({ slug: "nvidia-revenue-by-country-2026", css, body });
