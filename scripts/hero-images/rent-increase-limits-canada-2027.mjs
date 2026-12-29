// Hero: cut-away apartment building; each elevator car stops at the province's 2027 rent limit (zero-based, 1 floor = 1%).
// Dollars = limit x $1,800 (Viszlyn calculation). -full (all provinces and territories) for the article, simple one for sharing.
import { renderHero } from "./render.mjs";
// [province, short name, 2027 limit, 2026 limit]
const D = [["Nova Scotia", "N.S.", 5, "5%"], ["Manitoba", "Man.", 3, "1.8%"], ["New Brunswick", "N.B.", 3, "3%"], ["British Columbia", "B.C.", 2.2, "2.3%"], ["Prince Edward Island", "P.E.I.", 2.1, "2%"], ["Ontario", "Ont.", 1.9, "2.1%"]];
const css = `*{box-sizing:border-box}.w{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter;color:#fff;background:linear-gradient(#0D5C63,#1B8A8F 60%,#48B3A8)}
svg{position:absolute;left:0;top:0}text{font-family:Inter;font-weight:900}h1{position:absolute;margin:0;font-weight:900;line-height:1}h1 b{color:#FFD23F}
.on{position:absolute;font-weight:800;line-height:1.15;color:#FFD23F}.src{position:absolute;left:36px;bottom:9px;font-size:14px;color:#D8E6E4}.logo{position:absolute;right:36px;bottom:7px;font-size:18px;font-weight:900}`;
function building({ X, W, top, G, K, car, vf, df, nf, names, dollars, old }) {
  const n = D.length, gap = W / n, sw = gap * 0.78;
  let s = `<rect x="${X - 14}" y="${top - 16}" width="${W + 28}" height="18" rx="4" fill="#7A2E1D"/><rect x="${X}" y="${top}" width="${W}" height="${G - top}" fill="#C4553A"/>`;
  for (let y = top + 14, r = 0; y < G; y += 14, r++) { s += `<line x1="${X}" x2="${X + W}" y1="${y}" y2="${y}" stroke="#A9432B" stroke-width="1.5"/>`; for (let x = X + (r % 2 ? 17 : 34); x < X + W; x += 34) s += `<line x1="${x}" x2="${x}" y1="${y - 14}" y2="${y}" stroke="#A9432B" stroke-width="1.5"/>`; }
  s += `<rect x="0" y="${G}" width="1200" height="${630 - G}" fill="#12343B"/>`;
  D.forEach(([full, ab, v, prev], i) => {
    const cx = X + gap * (i + 0.5), x = cx - sw / 2, f = G - v * K, d = (1800 * v) / 100;
    s += `<rect x="${x}" y="${top + 8}" width="${sw}" height="${G - top - 8}" fill="#1D2B3A"/>`;
    for (let p = 1; p <= 5; p++) if (G - p * K > top + 8) s += `<line x1="${x}" x2="${x + sw}" y1="${G - p * K}" y2="${G - p * K}" stroke="#46586B" stroke-width="2" stroke-dasharray="6 6"/>`;
    s += `<rect x="${x}" y="${f}" width="${sw}" height="${v * K}" fill="#FFF1B8"/>`;
    s += `<line x1="${cx - 8}" x2="${cx - 8}" y1="${top + 8}" y2="${f - car}" stroke="#A9B8C6" stroke-width="3"/><line x1="${cx + 8}" x2="${cx + 8}" y1="${top + 8}" y2="${f - car}" stroke="#A9B8C6" stroke-width="3"/>`;
    s += `<rect x="${x + 3}" y="${f - car}" width="${sw - 6}" height="${car}" rx="7" fill="#FFD23F" stroke="#7A5B00" stroke-width="3"/>`;
    s += `<text x="${cx}" y="${f - car / 2 + vf * 0.36}" text-anchor="middle" font-size="${vf}" fill="#12343B" letter-spacing="-1.5">${v}%</text>`;
    s += `<text x="${cx}" y="${f + df * 1.12}" text-anchor="middle" font-size="${df}" fill="#B3321A" letter-spacing="-1">+${dollars(d)}</text>`;
    if (old) s += `<text x="${cx}" y="${G - 10}" text-anchor="middle" font-size="15" fill="#4A5A66" style="font-weight:800">2026: ${prev}</text>`;
    names(full, ab).forEach((l, j, a) => (s += `<text x="${cx}" y="${G + (a.length > 1 ? 22 : 30) + j * nf * 1.05 + (old ? 0 : 14)}" text-anchor="middle" font-size="${nf}" fill="#fff" letter-spacing="-.5">${l}</text>`));
  });
  return `<svg width="1200" height="630">${s}</svg>`;
}
const slug = "rent-increase-limits-canada-2027", logo = `<div class="logo">viszlyn.io</div>`;
const split = { "Nova Scotia": ["Nova", "Scotia"], "New Brunswick": ["New", "Brunswick"], "British Columbia": ["British", "Columbia"], "Prince Edward Island": ["Prince Edward", "Island"] };
await renderHero({ slug: slug + "-full", css: css + `.p{position:absolute;right:30px;top:158px;width:302px;height:366px;background:#0B3B42;border-radius:14px;padding:20px 22px;font-weight:700;font-size:18.5px;line-height:1.5;letter-spacing:-.2px}.p b{display:block;font-weight:900;font-size:23px;letter-spacing:-.6px;white-space:nowrap;color:#FFD23F;line-height:1.2;margin-bottom:6px}.p i{display:block;height:1px;background:#3C757C;margin:13px 0}.p em{font-style:normal;color:#BFE0DD;font-size:16px}`,
  body: `<div class="w">${building({ X: 40, W: 804, top: 160, G: 524, K: 59, car: 56, vf: 35, df: 25, nf: 21, old: true, dollars: (d) => "$" + d.toFixed(2).replace(".00", ""), names: (f) => split[f] ?? [f] })}
<h1 style="left:34px;top:18px;font-size:108px;letter-spacing:-5px"><b>CANADA</b></h1><h1 style="left:520px;top:27px;font-size:47px;letter-spacing:-2px;line-height:1.02">How Much Can Your Rent<br>Go Up in 2027?</h1>
<div class="p"><b>No percentage limit</b>Alberta<br>Saskatchewan<br>Newfoundland and Labrador<br>Yukon<br>Northwest Territories<br>Nunavut<i></i><b>Quebec: no fixed limit</b><em>2027 percentages not out yet</em></div>
<div class="on" style="left:870px;top:541px;font-size:22px">+$ a month on a $1,800 rent</div>
<div class="src">+$ = most a $1,800 monthly rent can go up per month (Viszlyn calculation). Some homes aren't covered. Checked Dec 29, 2026</div>${logo}</div>` });
await renderHero({ slug, css, body: `<div class="w">${building({ X: 40, W: 1120, top: 172, G: 530, K: 56, car: 68, vf: 50, df: 48, nf: 42, dollars: (d) => "$" + Math.round(d), names: (f, a) => [f === "Manitoba" || f === "Ontario" ? f : a] })}
<h1 style="left:34px;top:20px;font-size:128px;letter-spacing:-6px"><b>CANADA</b></h1><h1 style="left:606px;top:26px;font-size:57px;letter-spacing:-2.5px;line-height:1.02">Rent Increase<br>Limits 2027</h1>
<div class="on" style="left:996px;top:34px;font-size:30px">+$ a month<br>on a $1,800<br>rent</div>
<div class="src">+$ per month on a $1,800 rent, rounded (Viszlyn calculation). Six provinces with a set limit. Some homes aren't covered</div>${logo}</div>` });
