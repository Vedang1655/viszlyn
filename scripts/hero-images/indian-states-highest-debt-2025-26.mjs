// Hero for /rankings/indian-states-highest-debt-2025-26: one ring per state, filled to its debt as a
// share of the state's economy (outstanding liabilities, % of GSDP, end-March 2026, RBI budget estimates).
// A full ring = 100% of GSDP, so the rings are an honest scale. Gujarat (lowest) shown for contrast.
// Run: node scripts/hero-images/indian-states-highest-debt-2025-26.mjs
import { renderHero } from "./render.mjs";

const ROWS = [
  ["Arunachal Pradesh", 59.8], ["Nagaland", 47.0], ["Punjab", 46.4], ["Himachal Pradesh", 42.8], ["Manipur", 39.2],
  ["Meghalaya", 39.1], ["West Bengal", 38.9], ["Sikkim", 38.6], ["Bihar", 36.8], ["Rajasthan", 35.9],
];

function ring(pct, d, stroke, colour) {
  const r = (d - stroke) / 2, c = 2 * Math.PI * r;
  return `<svg width="${d}" height="${d}" viewBox="0 0 ${d} ${d}">
    <circle cx="${d / 2}" cy="${d / 2}" r="${r}" fill="none" stroke="#E6E1D6" stroke-width="${stroke}"/>
    <circle cx="${d / 2}" cy="${d / 2}" r="${r}" fill="none" stroke="${colour}" stroke-width="${stroke}" stroke-linecap="round"
      stroke-dasharray="${(c * pct) / 100} ${c}" transform="rotate(-90 ${d / 2} ${d / 2})"/>
  </svg>`;
}

function build() {
  const D = 132, ST = 15;
  let cells = "";
  ROWS.forEach(([name, pct], i) => {
    const col = i === 0 ? "#C2410C" : i < 3 ? "#EA580C" : "#F59E0B";
    cells += `<div class="cell"><div class="rg">${ring(pct, D, ST, col)}<div class="pc">${pct.toFixed(1)}%</div></div>
      <div class="nm"><span>${i + 1}</span>${name}</div></div>`;
  });
  const css = `
  .wrap{position:relative;width:1200px;height:630px;background:#FFF8EE;font-family:Inter;color:#1F2937;overflow:hidden}
  .eyebrow{position:absolute;left:56px;top:38px;font-weight:800;font-size:17px;letter-spacing:.14em;color:#C2410C}
  h1{position:absolute;left:54px;top:62px;margin:0;font-weight:900;font-size:50px;letter-spacing:-.02em;line-height:1}
  .sub{position:absolute;left:56px;top:122px;font-weight:600;font-size:19px;color:#57534E}
  .key{position:absolute;left:56px;right:56px;top:548px;text-align:center;font-size:16px;font-weight:600;color:#57534E}
  .key b{color:#1F2937}
  .grid{position:absolute;left:56px;right:56px;top:164px;display:grid;grid-template-columns:repeat(5,1fr);row-gap:14px}
  .cell{display:flex;flex-direction:column;align-items:center}
  .rg{position:relative;width:${D}px;height:${D}px}
  .pc{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:27px;letter-spacing:-.02em}
  .nm{margin-top:6px;font-weight:800;font-size:17px;white-space:nowrap}
  .nm span{display:inline-block;min-width:22px;height:22px;line-height:22px;border-radius:11px;background:#1F2937;color:#fff;
           font-size:13px;text-align:center;margin-right:6px;vertical-align:1px}
  .src{position:absolute;left:56px;bottom:18px;font-size:13px;font-weight:600;color:#78716C}
  .logo{position:absolute;right:56px;bottom:16px;font-weight:900;font-size:18px}`;
  const body = `<div class="wrap">
    <div class="eyebrow">INDIA · 2025-26</div>
    <h1>The Most Indebted Indian States</h1>
    <div class="sub">State debt as a share of the state's economy (% of GSDP), end-March 2026</div>
    <div class="key">A full ring = debt equal to <b>100%</b> of GSDP &nbsp;·&nbsp; Lowest state: <b>Gujarat, 17.9%</b> &nbsp;·&nbsp; All states and UTs: <b>29.2%</b> of India's GDP</div>
    <div class="grid">${cells}</div>
    <div class="src">Data: Reserve Bank of India, State Finances: A Study of Budgets of 2025-26 (budget estimates)</div>
    <div class="logo">viszlyn.io</div>
  </div>`;
  return { css, body };
}

await renderHero({ slug: "indian-states-highest-debt-2025-26", ...build() });
