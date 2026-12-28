// Hero: rockets rising to 2027 growth; pits below ground = 2026 fall. Same zero-based scale up and down.
// Data: IMF World Economic Outlook, October 2026. -full (16 economies) for the article, top 6 for sharing.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
// [name, flag, 2027 %, 2026 %]
const D = [["Iraq", "iq", 19.0, -16.0], ["Qatar", "qa", 18.8, -15.6], ["Kuwait", "kw", 17.1, -16.7], ["Guyana", "gy", 16.8, 22.3], ["Sudan", "sd", 15.0, 7.0], ["Bahrain", "bh", 13.9, -11.3], ["Uganda", "ug", 9.9, 6.2], ["Saudi Arabia", "sa", 7.9, -3.3], ["Ethiopia", "et", 7.8, 9.2], ["Guinea", "gn", 7.8, 7.2], ["UAE", "ae", 7.7, -3.9], ["Vietnam", "vn", 7.5, 8.4], ["Rwanda", "rw", 7.2, 7.4], ["Venezuela", "ve", 7.0, 5.0], ["Kyrgyzstan", "kg", 7.0, 9.0], ["India", "in", 7.0, 7.0]];
const F = {};
for (const [, c] of D) F[c] = "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");
const css = `*{box-sizing:border-box}.w{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter;color:#fff;background:linear-gradient(#0A2342 0,#1C5D7D 55%,#F2A65A 100%)}
svg{position:absolute;left:0;top:0}h1{position:absolute;margin:0;font-weight:900;letter-spacing:-2px;line-height:1.02}h1 b{color:#FFD23F}
.sub{position:absolute;font-weight:700;line-height:1.3}.sub i{font-style:normal;color:#FF9DB0}.src{position:absolute;left:36px;bottom:8px;font-size:14px;color:#F3DCC4}.logo{position:absolute;right:32px;bottom:6px;font-size:18px;font-weight:900}text{font-family:Inter}`;
function scene({ items, x0, gap, Y, K, w, vf, nf, df, fw, stagger }) {
  let s = `<rect x="0" y="${Y}" width="1200" height="${630 - Y}" fill="#4A2C2A"/><rect x="0" y="${Y}" width="1200" height="7" fill="#E08E45"/>`;
  items.forEach(([n, c, a, b], i) => {
    const x = x0 + gap * i, h = a * K, t = Y - h, nose = Math.min(w * 0.75, h * 0.42);
    if (b < 0) {
      const d = -b * K;
      s += `<path d="M${x - w * 0.72},${Y} L${x - w * 0.5},${Y + d} L${x + w * 0.5},${Y + d} L${x + w * 0.72},${Y} Z" fill="#1E0F14" stroke="#FF6B88" stroke-width="2.5"/>`;
      if (d > 60) s += `<path d="M${x - w * 0.22},${Y + 7} Q${x},${Y + 70} ${x + w * 0.22},${Y + 7} Z" fill="#FFB627"/>`;
      s += `<text x="${x}" y="${Y + (d > 60 ? d - 12 : d / 2 + df * 0.36)}" text-anchor="middle" font-size="${df}" font-weight="900" fill="#FF9DB0">−${(-b).toFixed(1)}</text>`;
    }
    s += `<path d="M${x - w * 0.42},${Y - h * 0.3} L${x - w * 0.72},${Y} L${x + w * 0.72},${Y} L${x + w * 0.42},${Y - h * 0.3} Z" fill="#E4405F"/>`;
    s += `<path d="M${x - w * 0.42},${Y} L${x - w * 0.42},${t + nose} Q${x - w * 0.4},${t + nose * 0.35} ${x},${t} Q${x + w * 0.4},${t + nose * 0.35} ${x + w * 0.42},${t + nose} L${x + w * 0.42},${Y} Z" fill="${b < 0 ? "#FFF6E6" : "#7BE0AD"}"/>`;
    s += `<circle cx="${x}" cy="${t + nose + w * 0.16}" r="${w * 0.17}" fill="#1C5D7D" stroke="#0A2342" stroke-width="2.5"/>`;
    s += `<text x="${x}" y="${t - 9}" text-anchor="middle" font-size="${vf}" font-weight="900" fill="#FFD23F" letter-spacing="-1">${a.toFixed(1)}%</text>`;
    const fh = fw * 0.75;
    s += `<image href="${F[c]}" x="${x - fw / 2}" y="${t - 14 - vf * 0.8 - fh - 4}" width="${fw}" height="${fh}"/>`;
    const off = b < 0 ? -b * K + nf * 1.15 : nf * 1.3 + (stagger && i % 2 ? nf * 1.35 : 0);
    const parts = n === "Saudi Arabia" ? ["Saudi", "Arabia"] : [n];
    parts.forEach((p, j) => (s += `<text x="${x}" y="${Y + off + 5 + j * nf}" text-anchor="middle" font-size="${nf}" font-weight="800" fill="#fff" letter-spacing="-.4">${p}</text>`));
  });
  return `<svg width="1200" height="630">${s}</svg>`;
}
const logo = `<div class="logo">viszlyn.io</div>`;
await renderHero({ slug: "fastest-growing-economies-2027-full", css, body: `<div class="w">${scene({ items: D, x0: 56, gap: 72.5, Y: 376, K: 11.2, w: 44, vf: 21.5, nf: 19, df: 15.5, fw: 38, stagger: 1 })}
<h1 style="left:452px;top:26px;font-size:62px">Fastest-Growing<br>Economies in <b>2027</b></h1><div class="sub" style="left:454px;top:160px;font-size:19px">Forecast growth. <i>Pits show how much it shrank in 2026.</i></div>
<div class="src">Forecasts, % real GDP growth. Source: IMF World Economic Outlook, October 2026</div>${logo}</div>` });
await renderHero({ slug: "fastest-growing-economies-2027", css, body: `<div class="w">${scene({ items: D.slice(0, 6), x0: 478, gap: 129, Y: 352, K: 12, w: 78, vf: 37, nf: 32, df: 28, fw: 54 })}
<h1 style="left:36px;top:34px;font-size:60px">Fastest-<br>Growing<br>Economies<br><b style="font-size:104px;letter-spacing:-4px">2027</b></h1><div class="sub" style="left:38px;top:392px;font-size:29px;width:350px">Growth forecast<br><i>Pit = fall in 2026</i></div>
<div class="src">Source: IMF, October 2026</div>${logo}</div>` });
