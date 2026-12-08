// Heroes for /rankings/largest-economies-world-2026. Bump chart of the largest economies by nominal GDP
// (current US$) in 1980, 2000 and 2026 (IMF projection), a line linking each country's rank across years.
// Two versions from one script:
//   - FULL (top 10, detailed)   -> public/heroes/largest-economies-world-2026-full.webp  (inside the article)
//   - SHARE (top 6, large text) -> public/heroes/largest-economies-world-2026-og.png     (Discover / social)
// Data: IMF World Economic Outlook, October 2026 (NGDPD). 1980 Germany = West Germany (IMF series).
// Run: node scripts/hero-images/largest-economies-world-2026.mjs
import { readFile, rm } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");
const YEARS = {
  1980: [["US", "us", 2857.3], ["JP", "jp", 1155.2], ["DE", "de", 856.8], ["FR", "fr", 695.5], ["GB", "gb", 602.3], ["IT", "it", 480.0], ["CN", "cn", 306.7], ["CA", "ca", 276.1], ["MX", "mx", 242.2], ["AR", "ar", 233.7]],
  2000: [["US", "us", 10251.0], ["JP", "jp", 5042.4], ["DE", "de", 1967.8], ["GB", "gb", 1668.1], ["FR", "fr", 1361.6], ["CN", "cn", 1223.8], ["IT", "it", 1150.2], ["CA", "ca", 744.6], ["MX", "mx", 742.1], ["BR", "br", 655.5]],
  2026: [["US", "us", 32642.4], ["CN", "cn", 21546.4], ["DE", "de", 5471.3], ["JP", "jp", 4342.0], ["GB", "gb", 4268.4], ["IN", "in", 4060.2], ["FR", "fr", 3554.2], ["RU", "ru", 2861.2], ["IT", "it", 2701.7], ["BR", "br", 2654.8]],
};
const LONG = { US: "United States", JP: "Japan", DE: "Germany", FR: "France", GB: "United Kingdom", IT: "Italy", CN: "China", CA: "Canada", MX: "Mexico", AR: "Argentina", BR: "Brazil", IN: "India", RU: "Russia" };
const SHORT = { ...LONG, US: "USA", GB: "UK" };
const COL = { US: "#3B82F6", CN: "#EF4444", JP: "#F472B6", DE: "#F59E0B", GB: "#6366F1", FR: "#38BDF8", IT: "#22C55E", CA: "#FB7185", MX: "#14B8A6", AR: "#93C5FD", BR: "#A3E635", IN: "#FB923C", RU: "#A78BFA" };
const HOT = new Set(["CN", "IN"]);
const fmt = (b) => (b >= 1000 ? `$${(b / 1000).toFixed(b >= 10000 ? 1 : 2)}T` : `$${Math.round(b)}B`);

const CFG = {
  full: { N: 10, XS: { 1980: 60, 2000: 455, 2026: 850 }, PW: 290, Y0: 168, RH: 41, PH: 33, names: LONG, hot: 9, cool: 5, dash: "2 9",
    h1: 41, yrTop: 133, yr: 24, yrSmall: 12, rad: 17, border: 2.5, badge: 30, badgeFont: 15, flagW: 28, flagH: 21, name: 16, val: 16, gap: 8, pad: 10, out: 12, outLabel: "outside the top 10 ↓" },
  share: { N: 6, XS: { 1980: 26, 2000: 426, 2026: 826 }, PW: 350, Y0: 186, RH: 64, PH: 52, names: SHORT, hot: 13, cool: 7, dash: "3 12",
    h1: 48, yrTop: 140, yr: 32, yrSmall: 14, rad: 26, border: 3, badge: 48, badgeFont: 24, flagW: 40, flagH: 30, name: 21, val: 23, gap: 10, pad: 14, out: 15, outLabel: "outside the top 6 ↓" },
};

async function build(c) {
  const OUT = c.Y0 + c.N * c.RH + 16, yOf = (r) => c.Y0 + r * c.RH + c.PH / 2;
  let paths = "";
  for (const [a, b] of [[1980, 2000], [2000, 2026]]) {
    const A = YEARS[a].slice(0, c.N), B = YEARS[b].slice(0, c.N);
    for (const id of new Set([...A, ...B].map((r) => r[0]))) {
      const ra = A.findIndex((r) => r[0] === id), rb = B.findIndex((r) => r[0] === id);
      const x1 = c.XS[a] + c.PW, x2 = c.XS[b], y1 = ra >= 0 ? yOf(ra) : OUT, y2 = rb >= 0 ? yOf(rb) : OUT, mx = (x1 + x2) / 2, hot = HOT.has(id);
      paths += `<path d="M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}" stroke="${COL[id]}" stroke-width="${hot ? c.hot : c.cool}" fill="none" stroke-linecap="round" opacity="${hot ? 1 : 0.7}" ${ra < 0 || rb < 0 ? `stroke-dasharray="${c.dash}"` : ""}/>`;
    }
  }
  const pills = (await Promise.all(Object.entries(YEARS).flatMap(([yr, rows]) => rows.slice(0, c.N).map(async ([id, cc, v], i) => {
    const name = yr === "1980" && id === "DE" ? "W. Germany" : c.names[id];
    return `<div class="pill${HOT.has(id) ? " hot" : ""}" style="left:${c.XS[yr]}px;top:${c.Y0 + i * c.RH}px;border-color:${COL[id]}">
      <b style="background:${COL[id]}">${i + 1}</b><img src="${await flag(cc)}"/><span class="n">${name}</span><span class="v">${fmt(v)}</span></div>`;
  })))).join("");
  const heads = Object.keys(YEARS).map((y) => `<div class="yr" style="left:${c.XS[y]}px">${y}${y === "2026" ? "<small> IMF projection</small>" : ""}</div>`).join("");
  const body = `<div class="wrap">
    <div class="head"><div class="eyebrow"><span class="vv">V</span>Ranked · Nominal GDP, current US$ · IMF</div>
    <h1>The World's <em>Largest Economies</em><br>1980 → 2000 → 2026</h1></div>
    ${heads}<svg class="lines" width="1200" height="630">${paths}</svg>${pills}
    <div class="out" style="top:${OUT - 6}px">${c.outLabel}</div>
    <div class="foot"><span>Nominal GDP in current US dollars for each year (not inflation-adjusted). 1980 Germany = West Germany. India on fiscal-year basis. Data: IMF WEO, Oct 2026.</span><span class="site">viszlyn.io</span></div></div>`;
  const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:radial-gradient(ellipse at 50% 0%,#1E293B 0%,#0F172A 55%,#020617 100%)}
  .head{position:absolute;left:40px;top:10px;z-index:3}
  .eyebrow{display:flex;align-items:center;gap:12px;color:#FBBF24;font-weight:800;font-size:15px;letter-spacing:1.5px;text-transform:uppercase}
  .vv{display:grid;place-items:center;width:28px;height:28px;border-radius:7px;background:#FBBF24;color:#0F172A;font-weight:900;font-size:19px;letter-spacing:0}
  h1{margin:4px 0 0;font-size:${c.h1}px;line-height:1;font-weight:900;letter-spacing:-1.5px;text-transform:uppercase}
  h1 em{font-style:normal;color:#FBBF24}
  .yr{position:absolute;top:${c.yrTop}px;width:${c.PW}px;text-align:center;font-size:${c.yr}px;font-weight:900;color:#E2E8F0;z-index:3}
  .yr small{font-size:${c.yrSmall}px;font-weight:700;color:#FBBF24;letter-spacing:.5px}
  .lines{position:absolute;left:0;top:0;z-index:1}
  .pill{position:absolute;z-index:2;width:${c.PW}px;height:${c.PH}px;box-sizing:border-box;display:flex;align-items:center;gap:${c.gap}px;padding:0 ${c.pad}px 0 0;border-radius:${c.rad}px;background:#0F172A;border:${c.border}px solid}
  .pill b{display:grid;place-items:center;width:${c.badge}px;height:${c.badge}px;margin-left:-1px;border-radius:50%;font-size:${c.badgeFont}px;font-weight:900;color:#0F172A;flex:none}
  .pill img{width:${c.flagW}px;height:${c.flagH}px;border-radius:2px;box-shadow:0 0 0 1px rgba(255,255,255,.4);flex:none}
  .pill .n{flex:1;font-size:${c.name}px;font-weight:800;white-space:nowrap;overflow:hidden}
  .pill .v{font-size:${c.val}px;font-weight:900;color:#F1F5F9}
  .pill.hot{background:#1E1B2E;box-shadow:0 0 14px rgba(251,146,60,.45)}
  .out{position:absolute;left:0;right:0;text-align:center;font-size:${c.out}px;font-weight:700;color:rgba(255,255,255,.5);z-index:2}
  .foot{position:absolute;left:40px;right:40px;bottom:8px;display:flex;justify-content:space-between;gap:24px;font-size:11.5px;color:rgba(255,255,255,.62)}
  .site{font-weight:800;color:#fff;white-space:nowrap}`;
  return { css, body };
}

const H = path.join(ROOT, "public/heroes");
await renderHero({ slug: "largest-economies-world-2026-full", ...(await build(CFG.full)) });
await renderHero({ slug: "largest-economies-world-2026", ...(await build(CFG.share)) });
// keep only the files the article uses
await rm(path.join(H, "largest-economies-world-2026-full-og.png"), { force: true });
await rm(path.join(H, "largest-economies-world-2026.webp"), { force: true });
