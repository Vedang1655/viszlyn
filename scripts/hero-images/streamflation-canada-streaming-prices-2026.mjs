// Hero for /rankings/streamflation-canada-streaming-prices-2026
// A TV screen showing a dumbbell chart: each service's Canadian launch price (hollow dot) vs today's
// cheapest ad-free price (orange dot), with the launch price adjusted for inflation (grey diamond).
// Prices in C$ a month before tax. Inflation: Statistics Canada CPI, launch month to October 2026 (170.4).
// Run: node scripts/hero-images/streamflation-canada-streaming-prices-2026.mjs
import { renderHero } from "./render.mjs";

// [name, launch, inflation-only, today, % label]
const ROWS = [
  ["Crave", 7.99, 10.74, 22.0, "+175%"],
  ["Apple TV+", 5.99, 7.48, 14.99, "+150%"],
  ["Netflix", 7.99, 11.65, 18.99, "+138%"],
  ["Paramount+", 5.99, 7.31, 11.99, "+100%"],
  ["Disney+", 8.99, 11.23, 15.99, "+78%"],
  ["DAZN", 20.0, 26.13, 34.99, "+75%"],
  ["Prime Video*", 6.58, 8.74, 11.24, "+71%"],
  ["Spotify", 9.99, 13.53, 13.99, "+40%"],
  ["Apple Music", 9.99, 13.38, 11.99, "+20%"],
  ["YouTube Premium", 11.99, 15.29, 12.99, "+8%"],
];

const AX = 380; // px for C$0..C$36
const MAX = 36;
const x = (v) => Math.round((v / MAX) * AX);
const ROW_H = 41;
const money = (v) => `$${v.toFixed(2)}`;

const rows = ROWS.map(([name, launch, infl, now, pct], i) => {
  const below = now < infl; // rose slower than inflation
  const rightEdge = Math.max(x(now), x(infl));
  return `<div class="row${below ? " below" : ""}" style="top:${i * ROW_H}px">
    <div class="name"><b>${i + 1}</b>${name}</div>
    <div class="track">
      <div class="bar" style="left:${x(launch)}px;width:${x(now) - x(launch)}px"></div>
      <div class="dia" style="left:${x(infl)}px"></div>
      <div class="dot old" style="left:${x(launch)}px"></div>
      <div class="dot new" style="left:${x(now)}px"></div>
      <div class="lab old" style="right:${AX - x(launch) + 13}px">${money(launch)}</div>
      <div class="lab new" style="left:${rightEdge + 13}px">${money(now)}</div>
    </div>
    <div class="pct">${pct}</div>
  </div>`;
}).join("");

const grid = [0, 10, 20, 30]
  .map((v) => `<div class="g" style="left:${x(v)}px"><span>$${v}</span></div>`)
  .join("");

const body = `
<div class="wrap">
  <div class="left">
    <div class="eyebrow"><span class="v">V</span>Canada · 2026</div>
    <h1>Stream&shy;flation</h1>
    <div class="sub">What 10 streaming services cost in Canada at launch vs today</div>
    <div class="legend">
      <div><i class="k old"></i>Price at launch</div>
      <div><i class="k new"></i>Price today (Dec 2026)</div>
      <div><i class="kd"></i>Launch price + inflation only</div>
      <div><i class="kg">+%</i>Green: rose slower than inflation</div>
    </div>
  </div>
  <div class="tv">
    <div class="screen">
      <div class="head"><span>C$ a month, cheapest ad-free plan</span><span>Rise</span></div>
      <div class="chart">
        <div class="grid">${grid}</div>
        ${rows}
      </div>
    </div>
    <div class="neck"></div><div class="base"></div>
  </div>
  <div class="foot"><span>Before tax · *Prime: annual membership ÷ 12 + $2.99 ad-free add-on · Sources: company pricing, Statistics Canada CPI</span><span class="site">viszlyn.io</span></div>
</div>`;

const css = `
.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter;color:#fff;
  background:radial-gradient(ellipse at 75% 45%,#1E2A4A 0%,#0F1424 55%,#0B0E14 100%)}
.left{position:absolute;left:52px;top:50px;width:320px}
.eyebrow{display:flex;align-items:center;gap:12px;color:#FF8A6A;font-weight:800;font-size:22px;letter-spacing:2px;text-transform:uppercase}
.v{display:grid;place-items:center;width:36px;height:36px;border-radius:8px;background:#FF5D3A;color:#0B0E14;font-weight:900;font-size:22px;letter-spacing:0}
h1{margin:16px 0 0;font-weight:900;font-size:66px;line-height:.95;letter-spacing:-2.5px;color:#fff;hyphens:manual}
.sub{margin-top:18px;font-weight:700;font-size:25px;line-height:1.25;color:#D9DEEA}
.legend{margin-top:30px;display:flex;flex-direction:column;gap:12px;font-size:18px;font-weight:600;color:#C4CAD8}
.legend div{display:flex;align-items:center;gap:12px}
.k{display:inline-block;width:18px;height:18px;border-radius:50%;box-sizing:border-box}
.k.old{border:3px solid #AEB4C2;background:#0F1424}
.k.new{background:#FF5D3A}
.kg{font-style:normal;font-weight:900;font-size:16px;color:#7FD1A8;width:18px}
.kd{display:inline-block;width:13px;height:13px;border-radius:2px;background:#8A93A8;transform:rotate(45deg);margin:0 2.5px}
.tv{position:absolute;left:390px;top:30px;width:770px}
.screen{box-sizing:border-box;width:770px;height:510px;border:12px solid #2A3147;border-radius:22px;
  background:linear-gradient(180deg,#151B2E 0%,#10152A 100%);box-shadow:0 0 0 2px #3A4260,0 20px 60px rgba(0,0,0,.5),inset 0 0 60px rgba(80,110,200,.12);
  padding:14px 18px 0 18px}
.neck{width:90px;height:18px;margin:0 auto;background:#2A3147}
.base{width:260px;height:10px;margin:0 auto;border-radius:6px;background:#2A3147}
.head{display:flex;justify-content:space-between;font-size:15px;font-weight:700;color:#8A93A8;letter-spacing:.5px;text-transform:uppercase;padding:0 4px 6px 0}
.chart{position:relative;height:${ROW_H * 10}px;margin-top:4px}
.grid{position:absolute;left:170px;top:-4px;bottom:-26px;width:${AX}px}
.g{position:absolute;top:0;bottom:0;border-left:1px dashed rgba(255,255,255,.13)}
.g span{position:absolute;bottom:0;left:-12px;font-size:14px;font-weight:600;color:#7A8398}
.row{position:absolute;left:0;width:100%;height:${ROW_H}px;display:flex;align-items:center}
.name{width:170px;flex:none;font-size:19px;font-weight:800;white-space:nowrap;color:#fff}
.name b{display:inline-block;width:26px;color:#FF8A6A;font-weight:900}
.track{position:relative;width:${AX}px;height:100%;flex:none}
.bar{position:absolute;top:50%;height:6px;margin-top:-3px;background:linear-gradient(90deg,#8A93A8,#FF5D3A);border-radius:3px}
.dot{position:absolute;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;box-sizing:border-box}
.dot.old{border:3px solid #AEB4C2;background:#151B2E}
.dot.new{background:#FF5D3A;box-shadow:0 0 0 3px rgba(255,93,58,.25)}
.dia{position:absolute;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;background:#8A93A8;transform:rotate(45deg);border-radius:2px}
.lab{position:absolute;top:50%;transform:translateY(-50%);font-size:16px;font-weight:700;white-space:nowrap}
.lab.old{color:#AEB4C2}
.lab.new{color:#fff;font-weight:800}
.pct{flex:1;text-align:right;font-size:23px;font-weight:900;color:#FF5D3A;padding-right:4px}
.row.below .pct{color:#7FD1A8}
.foot{position:absolute;left:52px;right:52px;bottom:16px;display:flex;justify-content:space-between;align-items:flex-end;font-size:13px;font-weight:600;color:#7A8398}
.site{font-size:18px;font-weight:800;color:#fff}
`;

await renderHero({ slug: "streamflation-canada-streaming-prices-2026", css, body });
