// Hero for /rankings/canada-non-mortgage-debt-by-province-2026: map of Canada, each province shaded
// and labelled with its average non-mortgage debt (Equifax Canada, Q3 2026). Territories: no data.
// Map: Natural Earth 1:50m admin-1 (public domain), Lambert conformal conic, pre-projected in
// assets/canada-provinces-lcc.json. Run: node scripts/hero-images/canada-non-mortgage-debt-by-province-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const DIR = path.dirname(new URL(import.meta.url).pathname);
const MAP = JSON.parse(await readFile(path.join(DIR, "assets/canada-provinces-lcc.json"), "utf8"));

// Equifax Canada Market Pulse, Q3 2026: average non-mortgage debt per consumer (C$)
const DEBT = {
  "Newfoundland and Labrador": 26266, Alberta: 25584, "Prince Edward Island": 25565, Saskatchewan: 24490,
  "New Brunswick": 24140, "British Columbia": 24019, Ontario: 23869, "Nova Scotia": 22971, Quebec: 20579, Manitoba: 19403,
};
const SHORT = { "Newfoundland and Labrador": "N.L.", "Prince Edward Island": "P.E.I.", "New Brunswick": "N.B.", "Nova Scotia": "N.S.",
  "British Columbia": "B.C.", Alberta: "Alta.", Saskatchewan: "Sask.", Manitoba: "Man.", Ontario: "Ont.", Quebec: "Que." };
const LO = 19403, HI = 26266;
const fill = (v) => {
  const t = (v - LO) / (HI - LO);
  const lerp = (a, b) => Math.round(a + (b - a) * t);
  return `rgb(${lerp(253, 165)},${lerp(208, 32)},${lerp(162, 40)})`;
};
const money = (v) => "$" + v.toLocaleString("en-US");

// map placement inside the 1200x630 frame
const S = 0.72, OX = 350, OY = -62; // north of the provinces (territories, no data) is cropped
const P = (x, y) => [OX + x * S, OY + y * S];
// label positions (map units) where the province's centre point is awkward
const NUDGE = { "British Columbia": [92, 585], Alberta: [212, 612], Saskatchewan: [305, 650], Manitoba: [418, 640],
  Ontario: [555, 715], Quebec: [735, 600], "Newfoundland and Labrador": [862, 478] };
// small Atlantic provinces get callouts off the coast (map units for the anchor, frame px for the label)
const CALLOUT = { "New Brunswick": [722, 586], "Nova Scotia": [872, 586], "Prince Edward Island": [1018, 586] };

function build() {
  let shapes = "", labels = "";
  for (const [name, p] of Object.entries(MAP.provinces)) {
    const v = DEBT[name];
    shapes += `<path d="${p.d}" fill="${v ? fill(v) : "#D9DCE1"}" stroke="#fff" stroke-width="${1.6 / S}" stroke-linejoin="round"/>`;
    if (!v) continue;
    const dark = (v - LO) / (HI - LO) > 0.45;
    if (CALLOUT[name]) {
      const [ax, ay] = P(p.cx, p.cy), [lx, ly] = CALLOUT[name];
      labels += `<svg class="ln"><line x1="${ax}" y1="${ay}" x2="${lx + 55}" y2="${ly - 20}" stroke="#1B2433" stroke-width="1.5"/><circle cx="${ax}" cy="${ay}" r="3" fill="#1B2433"/></svg>
        <div class="lab co" style="left:${lx}px;top:${ly - 22}px"><span class="sw" style="background:${fill(v)}"></span><b>${SHORT[name]}</b> ${money(v)}</div>`;
    } else {
      const [x, y] = P(...(NUDGE[name] || [p.cx, p.cy]));
      labels += `<div class="lab in${dark ? " dk" : ""}" style="left:${x}px;top:${y}px"><b>${SHORT[name]}</b><span>${money(v)}</span></div>`;
    }
  }
  const [tx, ty] = P(330, 455);
  labels += `<div class="nod" style="left:${tx}px;top:${ty}px">Territories: no data</div>`;

  const css = `
  .wrap{position:relative;width:1200px;height:630px;background:#EEF4FA;font-family:Inter;color:#1B2433;overflow:hidden}
  .map{position:absolute;left:0;top:0;width:1200px;height:630px}
  .eyebrow{position:absolute;left:56px;top:40px;font-weight:800;font-size:17px;letter-spacing:.14em;color:#B3261E}
  h1{position:absolute;left:54px;top:68px;margin:0;width:360px;font-weight:900;font-size:40px;letter-spacing:-.02em;line-height:1.05}
  .sub{position:absolute;left:56px;top:166px;width:300px;font-weight:600;font-size:18px;color:#4F5968;line-height:1.35}
  .card{position:absolute;left:56px;width:290px;box-sizing:border-box;padding:12px 16px;border-radius:12px;background:#fff;
        box-shadow:0 4px 14px rgba(27,36,51,.08)}
  .card .k{font-size:12.5px;font-weight:700;color:#4F5968;letter-spacing:.04em;text-transform:uppercase}
  .card .v{font-size:30px;font-weight:900;letter-spacing:-.02em;margin-top:2px}
  .card .v small{font-size:17px;font-weight:700;color:#4F5968;margin-left:6px}
  .leg{position:absolute;left:56px;top:548px;width:290px}
  .leg .bar{height:12px;border-radius:6px;background:linear-gradient(90deg,${fill(LO)},${fill(HI)})}
  .leg .t{display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:#4F5968;margin-top:5px}
  .lab{position:absolute;transform:translate(-50%,-50%);text-align:center;line-height:1.05;white-space:nowrap}
  .lab.in b{display:block;font-size:15px;font-weight:800}
  .lab.in{text-shadow:0 0 3px rgba(255,255,255,.9),0 0 6px rgba(255,255,255,.7)}
  .lab.dk{text-shadow:0 0 3px rgba(80,10,10,.9),0 0 6px rgba(80,10,10,.6)}
  .lab.in span{display:block;font-size:19px;font-weight:900;letter-spacing:-.01em}
  .lab.dk{color:#fff}
  .lab.co{transform:none;font-size:16px;font-weight:700;background:#fff;padding:4px 9px;border-radius:8px;
          box-shadow:0 3px 10px rgba(27,36,51,.12)}
  .lab.co b{font-weight:900}
  .sw{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:6px;vertical-align:0}
  .ln{position:absolute;left:0;top:0;width:1200px;height:630px;overflow:visible}
  .nod{position:absolute;transform:translate(-50%,-50%);font-size:14px;font-weight:700;color:#7A818C;font-style:italic}
  .src{position:absolute;left:56px;bottom:16px;font-size:13px;font-weight:600;color:#7A818C}
  .logo{position:absolute;right:56px;top:40px;font-weight:900;font-size:18px}`;

  const body = `<div class="wrap">
    <svg class="map" viewBox="0 0 1200 630"><g transform="translate(${OX},${OY}) scale(${S})">${shapes}</g></svg>
    ${labels}
    <div class="eyebrow">CANADA · Q3 2026</div>
    <h1>Non-Mortgage Debt by Province</h1>
    <div class="sub">Average debt per consumer, excluding mortgages (C$)</div>
    <div class="card" style="top:262px"><div class="k">Highest · N.L.</div><div class="v">${money(26266)}</div></div>
    <div class="card" style="top:352px"><div class="k">Canada average</div><div class="v">${money(23282)}</div></div>
    <div class="card" style="top:442px"><div class="k">Lowest · Manitoba</div><div class="v">${money(19403)}</div></div>
    <div class="leg"><div class="bar"></div><div class="t"><span>${money(LO)}</span><span>${money(HI)}</span></div></div>
    <div class="src">Data: Equifax Canada Market Pulse, Q3 2026 · Map: Natural Earth</div>
    <div class="logo">viszlyn.io</div>
  </div>`;
  return { css, body };
}

await renderHero({ slug: "canada-non-mortgage-debt-by-province-2026", ...build() });
