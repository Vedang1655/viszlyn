// Heroes for /rankings/cpp-amount-by-age-2027: a staircase to the sunset. Each step's height is the maximum
// monthly CPP for that starting age, drawn from zero. -full (11 ages) for the article, three big steps for sharing.
// Run: node scripts/hero-images/cpp-amount-by-age-2027.mjs
import { rm } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const SLUG = "cpp-amount-by-age-2027";
const HEROES = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../public/heroes");
const AT65 = 1578.42;
const amount = (age) => AT65 * (1 + (age < 65 ? 0.072 : 0.084) * (age - 65));
const dollars = (n) => "$" + Math.round(n).toLocaleString("en-CA");

const CSS = `.w{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter;color:#3B1D4A;
  background:linear-gradient(#FFD98A 0%,#FFB35C 42%,#F57F5B 78%,#C9506B 100%)}
  svg{position:absolute;left:0;top:0}text{font-family:Inter;font-weight:900}
  h1,.t{position:absolute;margin:0;font-weight:900;line-height:1}`;

/** Sun with soft rings. */
const sun = (x, y, r) =>
  [2.1, 1.65, 1.3].map((k, i) => `<circle cx="${x}" cy="${y}" r="${r * k}" fill="#FFF3C4" opacity="${0.16 + i * 0.08}"/>`).join("") +
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF6D6"/>`;

/** One step: dark wooden front, lighter tread on top. */
function step(x, w, base, h, hot) {
  const y = base - h;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${hot ? "#6B2E6E" : "#4A2358"}"/>`;
  s += `<rect x="${x}" y="${y}" width="3" height="${h}" fill="#2E1339" opacity=".55"/>`;
  s += `<rect x="${x - 4}" y="${y - 11}" width="${w + 8}" height="13" rx="3" fill="${hot ? "#FFD84D" : "#E9A03B"}"/>`;
  return s;
}
/** Simple walking figure with a cane, standing at (x, y). */
const walker = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="#2E1339" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none">
  <circle cx="6" cy="-98" r="12" fill="#2E1339" stroke="none"/><path d="M4 -80 L0 -42"/><path d="M0 -42 L14 -22 L12 0"/><path d="M0 -42 L-12 -20 L-22 0"/>
  <path d="M4 -74 L20 -56 L33 -58"/><path d="M33 -60 L40 0" stroke-width="5"/><path d="M3 -74 L-13 -54"/></g>`;

function full() {
  const base = 630, scale = 400 / amount(70), w = 101, x0 = 44;
  let s = sun(930, 150, 62);
  for (let age = 60; age <= 70; age++) {
    const i = age - 60, x = x0 + i * w, h = amount(age) * scale, key = age % 5 === 0;
    s += step(x, w, base, h, key);
    s += `<text x="${x + w / 2}" y="${base - h + 32}" text-anchor="middle" font-size="${key ? 27 : 25}" fill="${key ? "#FFD84D" : "#fff"}" letter-spacing="-.5">${dollars(amount(age))}</text>`;
    s += `<text x="${x + w / 2}" y="564" text-anchor="middle" font-size="${key ? 46 : 36}" fill="${key ? "#FFD84D" : "#F3CFE3"}">${age}</text>`;
  }
  s += walker(x0 + 2.4 * w, base - amount(62) * scale - 12, 0.62);
  return `<div class="w"><svg width="1200" height="630">${s}</svg>
    <h1 style="left:40px;top:26px;font-size:104px;letter-spacing:-5px;color:#4A2358">CANADA</h1>
    <h1 style="left:44px;top:138px;font-size:45px;letter-spacing:-1.6px;line-height:1.05">Maximum CPP a Month<br>by the Age You Start, 2027</h1>
    <div class="t" style="left:46px;top:246px;font-size:21px;font-weight:800">Before tax. Most people get less.</div>
    <div class="t" style="left:44px;bottom:16px;font-size:14px;font-weight:700;color:#F3CFE3">Age 65: Service Canada, January 2027. Other ages: Viszlyn calculation from Canada.ca rules. Rounded to the dollar</div>
    <div class="t" style="right:44px;bottom:15px;font-size:19px;color:#fff">viszlyn.io</div></div>`;
}

function simple() {
  const base = 630, scale = 446 / amount(70), w = 236, x0 = 452;
  let s = sun(640, 130, 58);
  [60, 65, 70].forEach((age, i) => {
    const x = x0 + i * w, h = amount(age) * scale;
    s += step(x, w + (i === 2 ? 60 : 0), base, h, true);
    s += `<text x="${x + w / 2}" y="${base - h + 72}" text-anchor="middle" font-size="66" fill="#FFD84D" letter-spacing="-2">${dollars(amount(age))}</text>`;
    s += `<text x="${x + w / 2}" y="582" text-anchor="middle" font-size="44" fill="#fff">at ${age}</text>`;
  });
  s += walker(x0 + w * 0.5, base - amount(60) * scale - 12, 1.02);
  return `<div class="w"><svg width="1200" height="630">${s}</svg>
    <h1 style="left:38px;top:40px;font-size:98px;letter-spacing:-5px;color:#4A2358">CANADA</h1>
    <h1 style="left:42px;top:168px;font-size:76px;letter-spacing:-3px;line-height:1.02">Maximum<br>CPP in<br>2027</h1>
    <div class="t" style="left:44px;top:424px;font-size:32px;font-weight:800;line-height:1.2">A month, by the<br>age you start</div>
    <div class="t" style="left:44px;bottom:16px;font-size:14px;font-weight:700;color:#FFE9F2">Service Canada rules, before tax, rounded</div>
    <div class="t" style="right:40px;bottom:12px;font-size:19px;color:#fff">viszlyn.io</div></div>`;
}

await renderHero({ slug: `${SLUG}-full`, css: CSS, body: full() });
await rm(path.join(HEROES, `${SLUG}-full-og.png`), { force: true });
await renderHero({ slug: SLUG, css: CSS, body: simple() });
await rm(path.join(HEROES, `${SLUG}.webp`), { force: true });
