// Hero: birthday cake; each candle is a birth year, height = total TFSA room on Jan 1, 2027 (zero-based).
// Room = sum of CRA yearly limits since the year a person turned 18. -full (19 birth years) for the article, 7 for sharing.
import { renderHero } from "./render.mjs";
const LIMIT = [5000, 5000, 5000, 5000, 5500, 5500, 10000, 5500, 5500, 5500, 6000, 6000, 6000, 6000, 6500, 7000, 7000, 7000, 7500]; // 2009-2027
const room = (birth) => LIMIT.slice(birth - 1991).reduce((a, b) => a + b, 0);
const COL = ["#FF5D8F", "#FFB627", "#2EC4B6", "#8E6CEF"];
const css = `*{box-sizing:border-box}.w{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter;color:#3B1C4A;background:radial-gradient(circle at 30% 30%,#FFF6DF,#FFD9C7)}
svg{position:absolute;left:0;top:0}h1{position:absolute;margin:0;font-weight:900;letter-spacing:-2px;line-height:1.02}h1 b{color:#D6246E}
.sub{position:absolute;font-weight:700;line-height:1.3;color:#6A4478}.src{position:absolute;left:36px;bottom:9px;font-size:14px;color:#FBE3F0}.logo{position:absolute;right:32px;bottom:7px;font-size:18px;font-weight:900;color:#fff}text{font-family:Inter}`;
function cake({ years, x0, gap, Y, K, w, vf, lf, sf, val, lab }) {
  let s = `<rect x="14" y="${Y}" width="1172" height="${650 - Y}" rx="26" fill="#8C3A5B"/>`;
  let drip = `M14,${Y + 24} Q14,${Y} 40,${Y} L1160,${Y} Q1186,${Y} 1186,${Y + 24}`;
  for (let x = 1186, i = 0; x > 14; x -= 58.6, i++) drip += ` q0,${i % 2 ? 24 : 12} -29.3,${i % 2 ? 24 : 12} q-29.3,0 -29.3,-${i % 2 ? 24 : 12}`;
  s += `<path d="${drip} Z" fill="#FFF" transform="translate(0,${lf + 14})"/><rect x="14" y="${Y}" width="1172" height="${lf + 26}" rx="24" fill="#FFF"/>`;
  years.forEach((b, i) => {
    const x = x0 + gap * i, h = room(b) * K, t = Y - h, c = COL[i % 4];
    s += `<clipPath id="c${i}"><rect x="${x - w / 2}" y="${t}" width="${w}" height="${h}"/></clipPath><rect x="${x - w / 2}" y="${t}" width="${w}" height="${h}" fill="${c}"/><g clip-path="url(#c${i})">`;
    for (let y = Y + w; y > t - w; y -= w * 1.5) s += `<path d="M${x - w / 2},${y} l${w},-${w * 0.7} v${w * 0.45} l-${w},${w * 0.7} Z" fill="#fff" opacity=".55"/>`;
    s += `</g><line x1="${x}" y1="${t}" x2="${x}" y2="${t - w * 0.28}" stroke="#3B1C4A" stroke-width="3"/><path d="M${x},${t - w * 1.35} Q${x + w * 0.5},${t - w * 0.55} ${x},${t - w * 0.2} Q${x - w * 0.5},${t - w * 0.55} ${x},${t - w * 1.35} Z" fill="#FF8A00"/><path d="M${x},${t - w * 0.9} Q${x + w * 0.22},${t - w * 0.45} ${x},${t - w * 0.25} Q${x - w * 0.22},${t - w * 0.45} ${x},${t - w * 0.9} Z" fill="#FFE45C"/>`;
    s += `<text x="${x}" y="${t - w * 1.35 - 7}" text-anchor="middle" font-size="${vf}" font-weight="900" fill="#3B1C4A" letter-spacing="-.8">${val(room(b))}</text>`;
    s += `<text x="${x}" y="${Y + lf + 8}" text-anchor="middle" font-size="${lf}" font-weight="900" fill="#D6246E" letter-spacing="-.5">${lab(b)}</text>`;
    if (b === 1991) s += `<text x="${x}" y="${Y + lf + 8 + sf}" text-anchor="middle" font-size="${sf}" font-weight="800" fill="#D6246E">or earlier</text>`;
  });
  return `<svg width="1200" height="630">${s}</svg>`;
}
const slug = "tfsa-contribution-room-2027-by-birth-year", logo = `<div class="logo">viszlyn.io</div>`;
await renderHero({ slug: slug + "-full", css, body: `<div class="w">${cake({ years: Array.from({ length: 19 }, (_, i) => 1991 + i), x0: 62, gap: 59.8, Y: 512, K: 0.0033, w: 30, vf: 20, lf: 24, sf: 13, val: (v) => (v / 1000).toFixed(1), lab: (b) => "’" + String(b).slice(2) })}
<h1 style="left:520px;top:20px;font-size:50px"><b style="display:block;font-size:92px;letter-spacing:-3px;line-height:.98;margin-left:-5px">CANADA</b>Your TFSA Room in 2027</h1><div class="sub" style="left:523px;top:167px;font-size:19px">By birth year, in thousands of dollars,<br>if you never put money in</div>
<div class="src">Assumes a tax resident of Canada since turning 18 (or since 2009). Viszlyn calculation from CRA limits</div>${logo}</div>` });
await renderHero({ slug, css, body: `<div class="w">${cake({ years: [1991, 1995, 1998, 2000, 2003, 2006, 2009], x0: 108, gap: 164, Y: 498, K: 0.00262, w: 58, vf: 42, lf: 40, sf: 21, val: (v) => "$" + (v / 1000).toFixed(1).replace(".0", "") + "K", lab: (b) => b })}
<h1 style="left:520px;top:14px;font-size:58px"><b style="display:block;font-size:122px;letter-spacing:-5px;line-height:.98;margin-left:-7px">CANADA</b>TFSA Room in 2027</h1><div class="sub" style="left:862px;top:206px;font-size:28px">By birth year, if you<br>never put money in</div>
<div class="src">Viszlyn calculation from Canada Revenue Agency limits</div>${logo}</div>` });
