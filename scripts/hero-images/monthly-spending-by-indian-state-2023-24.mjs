// Heroes for /rankings/monthly-spending-by-indian-state-2023-24: coin stacks, one coin = ₹500, so the
// heights are an honest scale from zero. Gold = cities, copper = villages (MoSPI HCES 2023-24).
// Two versions: top 10 + India average + lowest for the article, and a simple big one for sharing/Discover.
// Run: node scripts/hero-images/monthly-spending-by-indian-state-2023-24.mjs
import { rm } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const SLUG = "monthly-spending-by-indian-state-2023-24";
const HEROES = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../public/heroes");
const COIN = 500;
const ROWS = [
  ["Sikkim", 13927, 9377], ["Arunachal Pradesh", 9832, 5995], ["Goa", 9726, 8048], ["Himachal Pradesh", 9223, 5825],
  ["Telangana", 8978, 5435], ["Mizoram", 8709, 5963], ["Haryana", 8427, 5377], ["Tamil Nadu", 8165, 5701],
  ["Karnataka", 8076, 4903], ["Tripura", 8034, 6259],
];
const INDIA = ["India average", 6996, 4122];
const LOW = ["Chhattisgarh", 4927, 2739];
const inr = (n) => "₹" + n.toLocaleString("en-IN");
const GOLD = ["#FCD34D", "#D99A0B", "#8A5A00", "#FEF0B8"];
const COPPER = ["#F4A776", "#C2622D", "#78340F", "#FBD7BF"];

/** A stack whose height is exactly value / 500 coins; the top coin is cut short for the remainder. */
function stack(cx, base, rx, coinH, value, c, seed, rupee) {
  const ry = rx * 0.3, n = value / COIN;
  let s = `<ellipse cx="${cx}" cy="${base + 3}" rx="${rx * 1.18}" ry="${ry * 1.25}" fill="#000" opacity=".28"/>`;
  const top = base - n * coinH;
  for (let i = 0; i < n; i++) {
    const h = Math.min(1, n - i) * coinH, y = base - i * coinH;
    const dx = i + 1 >= n ? 0 : Math.sin((i + seed) * 2.3) * rx * 0.045;
    s += `<path d="M${cx + dx - rx} ${y - h} V${y} A${rx} ${ry} 0 0 0 ${cx + dx + rx} ${y} V${y - h} Z" fill="${c[1]}"/>
      <path d="M${cx + dx - rx} ${y} A${rx} ${ry} 0 0 0 ${cx + dx + rx} ${y}" fill="none" stroke="${c[2]}" stroke-width="${Math.max(1, coinH * 0.13)}"/>
      <rect x="${cx + dx - rx * 0.72}" y="${y - h + ry * 0.68}" width="${rx * 0.2}" height="${Math.max(0, h)}" fill="${c[3]}" opacity=".35"/>`;
  }
  s += `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="${c[0]}" stroke="${c[2]}" stroke-width="1.2"/>
    <ellipse cx="${cx}" cy="${top}" rx="${rx * 0.76}" ry="${ry * 0.72}" fill="none" stroke="${c[1]}" stroke-width="1.6"/>`;
  if (rupee) s += `<text transform="translate(${cx} ${top + ry * 0.42}) scale(1 .5)" text-anchor="middle" font-size="${rx * 0.95}" font-weight="900" fill="${c[2]}">₹</text>`;
  return { svg: s, top: top - ry };
}

const CSS = `.w{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter;color:#fff;
  background:radial-gradient(circle at 50% 30%,#14665E 0%,#0C423F 55%,#072B2A 100%)}
  h1{position:absolute;margin:0;font-weight:900;letter-spacing:-.025em;line-height:1}
  svg{position:absolute;left:0;top:0} svg text{font-family:Inter}
  .b{position:absolute;box-sizing:border-box}`;

function full() {
  const base = 520, cw = 92, x0 = 52, coinH = 11.6, rx = 18;
  let g = "", d = "";
  [...ROWS, INDIA, LOW].forEach(([name, city, village], i) => {
    const ex = i >= 10 ? 14 : 0, cx = x0 + cw * i + cw / 2 - 4 + ex;
    if (i >= 10) g += `<rect x="${cx - 43}" y="176" width="86" height="408" rx="12" fill="#fff" opacity="${i === 10 ? 0.13 : 0.07}"/>`;
    const a = stack(cx - 20.5, base, rx, coinH, city, GOLD, i, false), b = stack(cx + 20.5, base, rx, coinH, village, COPPER, i + 5, false);
    g += a.svg + b.svg;
    g += `<text x="${cx - (i ? 13.5 : 8)}" y="${a.top - 8}" text-anchor="middle" font-size="18" font-weight="900" fill="#FDE68A">${inr(city)}</text>`;
    g += `<text x="${cx + 25}" y="${b.top - 6}" text-anchor="middle" font-size="13.5" font-weight="800" fill="#FDC9A5">${inr(village)}</text>`;
    const label = i < 10 ? `<span style="color:#9FD3CA">No. ${i + 1}</span><br>${name}` : i === 11 ? `<span style="color:#9FD3CA">Lowest</span><br>${name}` : `<span style="color:#9FD3CA">India</span><br>average`;
    d += `<div class="b" style="left:${cx - 46}px;width:92px;top:538px;text-align:center;font-weight:800;font-size:${name.length > 11 && i < 10 ? 13.5 : 14.5}px;line-height:1.15">${label}</div>`;
  });
  return `<div class="w"><svg width="1200" height="630">${g}</svg>${d}
    <h1 style="left:300px;top:40px;font-size:45px;width:860px">How Much Do People Spend<br>Every Month in Each Indian State?</h1>
    <div class="b" style="left:302px;top:140px;font-size:19px;font-weight:600;color:#CDE7E2">Average per person, 2023-24. Top 10 states by city spending. One coin = ₹500</div>
    <div class="b" style="left:560px;top:180px;font-size:20px;font-weight:800;display:flex;gap:26px"><span style="color:#FCD34D">● Cities</span><span style="color:#F4A776">● Villages</span></div>
    <div class="b" style="left:44px;bottom:16px;font-size:13px;font-weight:600;color:#A9CFC8">Data: MoSPI, Household Consumption Expenditure Survey 2023-24. Free items from government schemes not counted.</div>
    <div class="b" style="right:44px;bottom:14px;font-size:18px;font-weight:900">viszlyn.io</div></div>`;
}

function simple() {
  const base = 500, coinH = 11.1, rx = 50;
  let g = "", d = "";
  [["Sikkim", 13927, 9377, "HIGHEST"], ["India average", 6996, 4122, ""], ["Chhattisgarh", 4927, 2739, "LOWEST"]].forEach(([name, city, village, tag], i) => {
    const cx = 215 + 385 * i, a = stack(cx - 66, base, rx, coinH, city, GOLD, i, true), b = stack(cx + 66, base, rx, coinH, village, COPPER, i + 4, true);
    g += a.svg + b.svg;
    g += `<text x="${cx - 72}" y="${a.top - 10}" text-anchor="middle" font-size="42" font-weight="900" fill="#FDE68A">${inr(city)}</text>`;
    g += `<text x="${cx + 74}" y="${b.top - 9}" text-anchor="middle" font-size="35" font-weight="900" fill="#FDC9A5">${inr(village)}</text>`;
    d += `<div class="b" style="left:${cx - 190}px;width:380px;top:526px;text-align:center;font-weight:900;font-size:38px;letter-spacing:-.02em">${name}</div>`;
    if (tag) d += `<div class="b" style="left:${cx - 190}px;width:380px;top:570px;text-align:center;font-weight:800;font-size:19px;letter-spacing:.14em;color:#9FD3CA">${tag}</div>`;
  });
  return `<div class="w"><svg width="1200" height="630">${g}</svg>${d}
    <h1 style="right:48px;top:34px;font-size:62px;text-align:right">What Indians Spend<br>in a Month</h1>
    <div class="b" style="right:50px;top:176px;font-size:25px;font-weight:700;color:#CDE7E2;text-align:right">Per person, 2023-24</div>
    <div class="b" style="right:50px;top:216px;font-size:28px;font-weight:900;display:flex;gap:28px"><span style="color:#FCD34D">● Cities</span><span style="color:#F4A776">● Villages</span></div>
    <div class="b" style="left:36px;bottom:12px;font-size:14px;font-weight:600;color:#A9CFC8">Data: MoSPI</div>
    <div class="b" style="right:36px;bottom:10px;font-size:19px;font-weight:900">viszlyn.io</div></div>`;
}

await renderHero({ slug: `${SLUG}-full`, css: CSS, body: full() });
await rm(path.join(HEROES, `${SLUG}-full-og.png`), { force: true });
await renderHero({ slug: SLUG, css: CSS, body: simple() });
await rm(path.join(HEROES, `${SLUG}.webp`), { force: true });
