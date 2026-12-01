// Hero (Discover + first image on the page) for /rankings/best-countries-to-live-in-2026.
// A street of houses, one per country in the UN HDI top 10 (11 countries: Belgium and Ireland tie at =10).
// House heights are equal on purpose: the whole top 10 spans 0.019 HDI points, which would be invisible on a 0-1 scale.
// Run: node scripts/hero-images/best-countries-to-live-in-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");
const ROWS = [
  ["Iceland", "is", "1", "0.975"], ["Norway", "no", "2", "0.973"], ["Switzerland", "ch", "3", "0.971"], ["Hong Kong", "hk", "4", "0.970"],
  ["Denmark", "dk", "5", "0.964"], ["Germany", "de", "6", "0.963"], ["Sweden", "se", "7", "0.962"], ["Australia", "au", "8", "0.961"],
  ["Netherlands", "nl", "9", "0.960"], ["Belgium", "be", "=10", "0.956"], ["Ireland", "ie", "=10", "0.956"],
];
const ROOFS = ["#E11D48", "#2563EB", "#F59E0B", "#059669", "#7C3AED", "#DC2626", "#0891B2", "#EA580C", "#4F46E5", "#16A34A", "#DB2777"];
const X0 = 34, SLOT = 102, W = 92, GROUND = 540, BODY = 190, ROOF = 56;
const houses = (await Promise.all(ROWS.map(async ([n, c, r, v], i) => {
  const x = X0 + i * SLOT, top = GROUND - BODY;
  return `<div class="roof" style="left:${x - 4}px;top:${top - ROOF}px;width:${W + 8}px;height:${ROOF}px;background:${ROOFS[i]}"></div>
  <div class="house${i === 0 ? " first" : ""}" style="left:${x}px;top:${top}px;width:${W}px;height:${BODY}px">
    <img src="${await flag(c)}"/><div class="rk">${r}</div><div class="val">${v}</div><div class="door"></div></div>
  <div class="nm" style="left:${x - 6}px;width:${W + 12}px">${n}</div>`;
}))).join("");

const body = `<div class="wrap"><div class="sun"></div>
  <div class="head"><div class="eyebrow"><span class="v">V</span>Ranked · UN Human Development Index 2026</div>
  <h1>The Best Countries<br>to <em>Live In</em></h1></div>
  <div class="ca"><img src="${await flag("ca")}"/><div><b>Canada: =19th</b><span>HDI 0.938</span></div></div>
  ${houses}<div class="ground"></div>
  <div class="foot"><span>HDI score (0 to 1): life expectancy, schooling and income. UNDP Human Development Report 2026, 2025 data. Hong Kong is a territory of China.</span><span class="site">viszlyn.io</span></div></div>`;

const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#0F172A;background:linear-gradient(180deg,#BAE6FD 0%,#E0F2FE 60%,#F0F9FF 100%)}
.sun{position:absolute;right:300px;top:30px;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle,#FFF7CC 0%,#FDE047 60%,rgba(253,224,71,0) 72%)}
.head{position:absolute;left:36px;top:20px}
.eyebrow{display:flex;align-items:center;gap:12px;color:#0C4A6E;font-weight:800;font-size:17px;letter-spacing:1.5px;text-transform:uppercase}
.v{display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:#0C4A6E;color:#FDE047;font-weight:900;font-size:20px;letter-spacing:0}
h1{margin:6px 0 0;font-size:64px;line-height:.98;font-weight:900;letter-spacing:-2px;text-transform:uppercase}
h1 em{font-style:normal;color:#E11D48}
.ca{position:absolute;right:36px;top:40px;display:flex;align-items:center;gap:12px;background:#fff;border:3px solid #DC2626;border-radius:14px;padding:10px 16px;box-shadow:0 6px 18px rgba(0,0,0,.12)}
.ca img{width:52px;height:39px;border-radius:4px;box-shadow:0 0 0 1px rgba(0,0,0,.2)}
.ca b{display:block;font-size:26px;font-weight:900}.ca span{font-size:18px;font-weight:700;color:#475569}
.roof{position:absolute;clip-path:polygon(50% 0,100% 100%,0 100%)}
.house{position:absolute;background:#FFFDF7;box-shadow:inset -6px 0 0 rgba(0,0,0,.06),0 4px 10px rgba(0,0,0,.12);text-align:center}
.house.first{background:#FFF7D6;box-shadow:0 0 0 4px #FDE047,0 6px 16px rgba(0,0,0,.18)}
.house img{width:48px;height:36px;border-radius:3px;margin-top:12px;box-shadow:0 0 0 1px rgba(0,0,0,.25)}
.rk{font-size:34px;font-weight:900;line-height:1.1;color:#E11D48;margin-top:4px}
.val{font-size:21px;font-weight:900;letter-spacing:-.5px}
.door{position:absolute;left:50%;bottom:0;width:26px;height:40px;margin-left:-13px;background:#78350F;border-radius:13px 13px 0 0}
.ground{position:absolute;left:0;right:0;top:${GROUND}px;height:10px;background:#65A30D}
.nm{position:absolute;top:${GROUND + 16}px;text-align:center;font-size:14px;font-weight:800;line-height:1.1}
.foot{position:absolute;left:36px;right:36px;bottom:10px;display:flex;justify-content:space-between;gap:20px;font-size:12.5px;color:#475569}
.site{font-weight:800;color:#0F172A}`;
await renderHero({ slug: "best-countries-to-live-in-2026", css, body });
