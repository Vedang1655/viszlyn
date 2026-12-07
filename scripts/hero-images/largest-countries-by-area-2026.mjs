// Hero (Discover + first image on the page) for /rankings/largest-countries-by-area-2026.
// Each country is a square whose AREA is proportional to its total area (UN Demographic Yearbook 2023),
// all on one scale, so the picture is "true size". Squares, not outlines: no borders to draw or dispute.
// Background: NASA Apollo 17 "Blue Marble" (1972), public domain, faint in the top-right corner only.
// Run: node scripts/hero-images/largest-countries-by-area-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");
const earth = "data:image/jpeg;base64," + (await readFile(path.join(ROOT, "scripts/hero-images/assets/blue-marble.jpg"))).toString("base64");
const C = [
  ["Russia", "ru", 17098246], ["Canada", "ca", 9984670], ["United States", "us", 9833517], ["China", "cn", 9600000],
  ["Brazil", "br", 8510417], ["Australia", "au", 7692024], ["India", "in", 3287263], ["Argentina", "ar", 2796427],
  ["Kazakhstan", "kz", 2724910], ["Algeria", "dz", 2381741],
];
const K = 272 / Math.sqrt(C[0][2]);           // px per sqrt(km²): Russia's square is 272 px wide
const side = (a) => Math.round(K * Math.sqrt(a));
const fmt = (a) => (a / 1e6).toFixed(a >= 1e7 ? 1 : 2) + "M";
const TOP = 176, GAP = 10;
// Layout: Russia on the left; Nos. 2–5 in row 1 and Nos. 6–10 in row 2, bottom-aligned on each row.
const pos = [];
pos[0] = [36, TOP];
const r1 = C.slice(1, 5).map((x) => side(x[2])), h1 = Math.max(...r1);
let x = 36 + side(C[0][2]) + 22;
r1.forEach((s, i) => { pos[i + 1] = [x, TOP + h1 - s]; x += s + GAP; });
const r2 = C.slice(5).map((x) => side(x[2])), h2 = Math.max(...r2), y2 = TOP + h1 + GAP;
x = 36 + side(C[0][2]) + 22;
r2.forEach((s, i) => { pos[i + 5] = [x, y2 + h2 - s]; x += s + GAP; });

const tiles = (await Promise.all(C.map(async ([n, c, a], i) => {
  const s = side(a), [l, t] = pos[i], small = s < 125;
  return `<div class="sq${i === 0 ? " one" : ""}${small ? " sm" : ""}" style="left:${l}px;top:${t}px;width:${s}px;height:${s}px">
    <div class="hd"><b>${i + 1}</b><img src="${await flag(c)}"/></div>
    <div class="nm">${n}</div><div class="v">${fmt(a)} km²</div></div>`;
}))).join("");

const body = `<div class="wrap"><img class="earth" src="${earth}"/>
  <div class="head"><div class="eyebrow"><span class="vv">V</span>Ranked · Total area · Drawn to true scale</div>
  <h1>The 10 <em>Largest</em> Countries<br>in the World</h1></div>
  <div class="key">Each square's area = the country's area</div>
  ${tiles}
  <div class="foot"><span>Total area (land + inland water), km². Data: UN Demographic Yearbook 2023, as reported by each country. Earth: NASA, Apollo 17.</span><span class="site">viszlyn.io</span></div></div>`;

const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:radial-gradient(ellipse at 80% 0%,#1D4ED8 0%,#0F2557 45%,#071233 100%)}
.earth{position:absolute;right:-170px;top:-250px;width:640px;height:640px;border-radius:50%;opacity:.42;filter:saturate(.9) brightness(.9);-webkit-mask-image:radial-gradient(circle,#000 58%,transparent 71%);mask-image:radial-gradient(circle,#000 58%,transparent 71%)}
.head{position:absolute;left:36px;top:18px;z-index:2}
.eyebrow{display:flex;align-items:center;gap:12px;color:#86EFAC;font-weight:800;font-size:16px;letter-spacing:1.5px;text-transform:uppercase}
.vv{display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:#86EFAC;color:#071233;font-weight:900;font-size:20px;letter-spacing:0}
h1{margin:6px 0 0;font-size:58px;line-height:.98;font-weight:900;letter-spacing:-2px;text-transform:uppercase}
h1 em{font-style:normal;color:#86EFAC}
.key{position:absolute;right:36px;top:128px;font-size:15px;font-weight:800;color:#BFDBFE;border:2px dashed rgba(191,219,254,.6);border-radius:10px;padding:6px 12px}
.sq{position:absolute;box-sizing:border-box;border-radius:8px;background:linear-gradient(160deg,#22C55E 0%,#15803D 100%);border:2px solid rgba(255,255,255,.55);padding:10px 12px;box-shadow:0 8px 24px rgba(0,0,0,.35)}
.sq.one{background:linear-gradient(160deg,#FDE047 0%,#16A34A 100%)}
.hd{display:flex;align-items:center;gap:8px}
.hd b{font-size:26px;font-weight:900;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.4)}
.hd img{width:34px;height:25px;border-radius:3px;box-shadow:0 0 0 1px rgba(255,255,255,.6)}
.nm{margin-top:6px;font-size:20px;font-weight:900;line-height:1.05;text-shadow:0 1px 3px rgba(0,0,0,.35)}
.v{margin-top:3px;font-size:19px;font-weight:800;color:#F0FDF4}
.sq.one .nm{font-size:34px}.sq.one .v{font-size:28px;color:#fff}.sq.one .hd b{font-size:40px}.sq.one .hd img{width:46px;height:34px}
.sq.sm{padding:7px 8px}.sq.sm .hd b{font-size:20px}.sq.sm .hd img{width:26px;height:19px}.sq.sm .nm{font-size:14px;margin-top:4px}.sq.sm .v{font-size:14px}
.foot{position:absolute;left:36px;right:36px;bottom:9px;display:flex;justify-content:space-between;gap:24px;font-size:12px;color:rgba(255,255,255,.65)}
.site{font-weight:800;color:#fff;white-space:nowrap}`;
await renderHero({ slug: "largest-countries-by-area-2026", css, body });
