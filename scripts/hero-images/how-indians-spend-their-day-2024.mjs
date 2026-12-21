// Hero: India's 24 hours drawn as a clock-face donut (MoSPI Time Use Survey 2024).
// Run: node scripts/hero-images/how-indians-spend-their-day-2024.mjs
import { renderHero } from "./render.mjs";

// Minutes per person per day, age 6+, 2024 (MoSPI press note, Fig. 2). Published integers sum to 1,441.
const DATA = [
  { label: "Self-care, incl. sleep", min: 708, color: "#5B8DEF" },
  { label: "Employment", min: 180, color: "#F59E0B" },
  { label: "Leisure, media, sport", min: 159, color: "#22C55E" },
  { label: "Household chores", min: 129, color: "#EF4444" },
  { label: "Social & religious", min: 125, color: "#A855F7" },
  { label: "Learning", min: 89, color: "#14B8A6" },
  { label: "Care, own-use work, volunteering", min: 51, color: "#94A3B8", parts: [30, 20, 1] },
];
const TOTAL = 1441;
const hm = (m) => (m >= 60 ? `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m` : `${m}m`);

const CX = 300, CY = 382, R = 212, r = 122;
const pt = (rad, a) => [CX + rad * Math.sin(a), CY - rad * Math.cos(a)];
function arc(a0, a1) {
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const [x0, y0] = pt(R, a0), [x1, y1] = pt(R, a1), [x2, y2] = pt(r, a1), [x3, y3] = pt(r, a0);
  return `M${x0},${y0} A${R},${R} 0 ${large} 1 ${x1},${y1} L${x2},${y2} A${r},${r} 0 ${large} 0 ${x3},${y3}Z`;
}
let acc = 0;
const segs = DATA.map((d) => {
  const a0 = (acc / TOTAL) * 2 * Math.PI;
  acc += d.min;
  const a1 = (acc / TOTAL) * 2 * Math.PI;
  return `<path d="${arc(a0, a1)}" fill="${d.color}" stroke="#0B0E14" stroke-width="3"/>`;
}).join("");
// hour ticks around the ring (24 hours)
const ticks = Array.from({ length: 24 }, (_, h) => {
  const a = (h / 24) * 2 * Math.PI;
  const [x0, y0] = pt(R + 8, a), [x1, y1] = pt(R + (h % 6 === 0 ? 22 : 14), a);
  return `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#5b6475" stroke-width="${h % 6 === 0 ? 4 : 2}"/>`;
}).join("");

const svg = `<svg class="ring" width="600" height="630" viewBox="0 0 600 630">${ticks}${segs}
<text x="${CX}" y="${CY - 8}" text-anchor="middle" font-size="64" font-weight="900" fill="#fff">24h</text>
<text x="${CX}" y="${CY + 34}" text-anchor="middle" font-size="22" font-weight="600" fill="#9aa3b2">one day</text></svg>`;

const rows = DATA.map(
  (d) => `<div class="row"><i style="background:${d.color}"></i><span class="l">${d.label}</span><b>${hm(d.min)}</b></div>`
).join("");

const css = `
*{box-sizing:border-box}
.wrap{position:relative;width:1200px;height:630px;background:radial-gradient(ellipse at 25% 60%,#16203a 0%,#0B0E14 70%);font-family:Inter;color:#fff;overflow:hidden}
.ring{position:absolute;left:0;top:0}
h1{position:absolute;left:48px;right:40px;top:30px;margin:0;font-size:60px;font-weight:900;letter-spacing:-1.5px;line-height:1}
h1 span{color:#F59E0B}
.sub{position:absolute;left:50px;top:104px;font-size:22px;font-weight:600;color:#9aa3b2}
.legend{position:absolute;left:575px;top:178px;width:590px}
.row{display:flex;align-items:center;height:57px;border-bottom:1px solid #222a3a}
.row i{width:26px;height:26px;border-radius:6px;margin-right:16px;flex:none}
.row .l{flex:1;font-size:27px;font-weight:700;white-space:nowrap}
.row b{font-size:34px;font-weight:900;font-variant-numeric:tabular-nums}
.row:first-child .l,.row:first-child b{font-size:31px}
.row:first-child b{font-size:40px;color:#8fb2ff}
.foot{position:absolute;left:575px;right:35px;bottom:18px;display:flex;justify-content:space-between;font-size:16px;color:#7d8696}
.foot .site{font-weight:800;color:#cfd6e2}
`;
const body = `<div class="wrap">${svg}
<h1>How Indians Spend Their <span>24 Hours</span></h1>
<div class="sub">Average time per person per day, everyone aged 6+, 2024</div>
<div class="legend">${rows}</div>
<div class="foot"><span>Data: MoSPI Time Use Survey 2024</span><span class="site">viszlyn.io</span></div>
</div>`;

await renderHero({ slug: "how-indians-spend-their-day-2024", css, body });
