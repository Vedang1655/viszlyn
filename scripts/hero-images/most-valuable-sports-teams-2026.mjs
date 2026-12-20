// Hero: "the field". Ten columns standing on a football field, one per team in Forbes' 2026 top 10
// (tie at No. 2), height proportional to estimated value from zero. NFL green, NBA orange. No logos.
import { renderHero } from "./render.mjs";

const DATA = [
  ["1", "Dallas", "Cowboys", "NFL", 17, "$17B"],
  ["=2", "Golden State", "Warriors", "NBA", 13.5, "$13.5B"],
  ["=2", "Los Angeles", "Rams", "NFL", 13.5, "$13.5B"],
  ["4", "New York", "Knicks", "NBA", 12.6, "$12.6B"],
  ["5", "Los Angeles", "Lakers", "NBA", 12.5, "$12.5B"],
  ["6", "New York", "Giants", "NFL", 12, "$12B"],
  ["7", "New England", "Patriots", "NFL", 10.6, "$10.6B"],
  ["8", "San Francisco", "49ers", "NFL", 10.5, "$10.5B"],
  ["9", "Miami", "Dolphins", "NFL", 10.4, "$10.4B"],
  ["10", "New York", "Jets", "NFL", 10.35, "$10.35B"],
];

const BASE = 506; // ground line y
const MAXH = 330; // px for $17B
const cols = DATA.map(([rk, city, team, lg, v, label], i) => {
  const h = (v / 17) * MAXH;
  const first = i === 0;
  return `<div class="col ${lg.toLowerCase()}${first ? " first" : ""}">
    <div class="val">${label}</div>
    <div class="bar" style="height:${h}px"><span class="rk">${rk}</span></div>
    <div class="team">${team}</div><div class="city">${city}</div>
  </div>`;
}).join("");

const yard = Array.from({ length: 13 }, (_, i) => `<i style="left:${i * 100}px"></i>`).join("");

const css = `
.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;
  background:linear-gradient(180deg,#0D1B2A 0%,#13283D 52%,#1F6B3A 52%,#1A5C32 100%)}
.lines i{position:absolute;top:${BASE - 190}px;bottom:0;width:3px;background:rgba(255,255,255,.10)}
.glow{position:absolute;left:0;right:0;top:0;height:330px;background:radial-gradient(ellipse at 50% 0%,rgba(255,255,255,.14),transparent 70%)}
h1{position:absolute;left:44px;top:26px;margin:0;font-size:48px;font-weight:900;letter-spacing:-1.2px;line-height:1.02}
h1 em{font-style:normal;color:#FFD166}
.sub{position:absolute;left:46px;top:84px;font-size:18px;font-weight:600;color:#A9BCD0}
.brand{position:absolute;right:44px;top:34px;font-size:20px;font-weight:800;color:#FFD166}
.key{position:absolute;right:44px;top:72px;font-size:16px;font-weight:800;display:flex;gap:16px}
.key b{display:inline-block;width:14px;height:14px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.row{position:absolute;left:40px;right:40px;bottom:${630 - BASE - 66}px;display:flex;justify-content:space-between;align-items:flex-end}
.col{width:98px;text-align:center;display:flex;flex-direction:column;align-items:center}
.val{font-size:21px;font-weight:900;margin-bottom:6px;white-space:nowrap}
.first .val{font-size:30px;color:#FFD166}
.bar{position:relative;width:66px;border-radius:8px 8px 0 0;box-shadow:0 0 18px rgba(0,0,0,.35)}
.nfl .bar{background:linear-gradient(180deg,#7EE08A,#2E9E49)}
.nba .bar{background:linear-gradient(180deg,#FFB067,#E8661C)}
.first .bar{width:80px}
.rk{position:absolute;top:8px;left:0;right:0;font-size:20px;font-weight:900;color:rgba(0,0,0,.55)}
.team{margin-top:10px;font-size:18px;font-weight:900;line-height:1.05}
.city{font-size:13px;font-weight:600;color:#D8E9DC;line-height:1.1}
.src{position:absolute;left:46px;bottom:8px;font-size:13px;color:#CFE6D5}
`;

const body = `<div class="wrap"><div class="glow"></div><div class="lines">${yard}</div>
<h1>The World's Most <em>Valuable Sports Teams</em></h1>
<div class="sub">Forbes 2026 · estimated value in US dollars · tie at No. 2</div>
<div class="brand">viszlyn.io</div>
<div class="key"><span><b style="background:#4CC160"></b>NFL</span><span><b style="background:#F08A3C"></b>NBA</span></div>
<div class="row">${cols}</div>
<div class="src">Source: Forbes, The World's 50 Most Valuable Sports Teams 2026 · Estimates of enterprise value, not sale prices</div>
</div>`;

await renderHero({ slug: "most-valuable-sports-teams-2026-full", css, body });

// ---- Share / Discover version: two rows of five, bigger labels, same $-scale from zero in both rows ----
const ROW_MAX = 150; // px for $17B in both rows
const card = ([rk, city, team, lg, v, label]) => {
  const h = (v / 17) * ROW_MAX;
  return `<div class="c ${lg.toLowerCase()}${rk === "1" ? " first" : ""}">
    <div class="v">${label}</div>
    <div class="b" style="height:${h}px"><span>${rk}</span></div>
    <div class="t">${team}</div>
  </div>`;
};
const row1 = DATA.slice(0, 5).map(card).join("");
const row2 = DATA.slice(5).map(card).join("");
const css2 = `
.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;
  background:linear-gradient(180deg,#0D1B2A 0%,#123049 100%)}
h1{position:absolute;left:40px;top:20px;margin:0;font-size:44px;font-weight:900;letter-spacing:-1px;line-height:1}
h1 em{font-style:normal;color:#FFD166}
.brand{position:absolute;right:40px;top:28px;font-size:20px;font-weight:800;color:#FFD166}
.key{position:absolute;right:40px;top:58px;font-size:17px;font-weight:800;display:flex;gap:14px}
.key b{display:inline-block;width:15px;height:15px;border-radius:3px;margin-right:6px;vertical-align:-2px}
.r{position:absolute;left:40px;right:40px;display:flex;justify-content:space-between;align-items:flex-end;
  border-bottom:4px solid #2E9E49;padding-bottom:0}
.r1{top:76px;height:228px}.r2{top:336px;height:228px}
.c{width:210px;display:flex;flex-direction:column;align-items:center;position:relative}
.v{font-size:30px;font-weight:900;margin-bottom:6px;white-space:nowrap}
.first .v{color:#FFD166;font-size:34px}
.b{position:relative;width:110px;border-radius:9px 9px 0 0}
.b span{position:absolute;top:6px;left:0;right:0;text-align:center;font-size:22px;font-weight:900;color:rgba(0,0,0,.55)}
.nfl .b{background:linear-gradient(180deg,#7EE08A,#2E9E49)}
.nba .b{background:linear-gradient(180deg,#FFB067,#E8661C)}
.t{position:absolute;bottom:-34px;font-size:25px;font-weight:900;white-space:nowrap}
.src{position:absolute;left:40px;bottom:6px;font-size:13px;color:#9FB3C8}
`;
const body2 = `<div class="wrap">
<h1>The World's Most <em>Valuable Sports Teams</em></h1>
<div class="brand">viszlyn.io</div>
<div class="key"><span><b style="background:#4CC160"></b>NFL</span><span><b style="background:#F08A3C"></b>NBA</span></div>
<div class="r r1">${row1}</div>
<div class="r r2">${row2}</div>
<div class="src">Forbes 2026 · estimated value, US$ · same scale in both rows</div>
</div>`;
await renderHero({ slug: "most-valuable-sports-teams-2026", css: css2, body: body2 });
