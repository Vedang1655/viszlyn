// Hero for /rankings/government-debt-per-person-2026.
// Ten stacks of banknotes; each stack's height is proportional (from zero) to 2026 general government
// gross debt per person in US$ (IMF WEO October 2026; per-person figure is a Viszlyn calculation).
// Two versions from one script: "-full" (exact dollars, shown in the article) and the simple share/OG image.
// Run: node scripts/hero-images/government-debt-per-person-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (code) =>
  "data:image/svg+xml;base64," +
  (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${code}.svg`))).toString("base64");

// [full name, short name, flag code, US$ per person]
const ROWS = [
  ["Singapore", "Singapore", "sg", 181566],
  ["United States", "US", "us", 120729],
  ["Belgium", "Belgium", "be", 71123],
  ["Japan", "Japan", "jp", 70587],
  ["Canada", "Canada", "ca", 69481],
  ["Italy", "Italy", "it", 63277],
  ["United Kingdom", "UK", "gb", 62331],
  ["France", "France", "fr", 60966],
  ["Iceland", "Iceland", "is", 58677],
  ["Austria", "Austria", "at", 55222],
];

const CFG = {
  full: { maxH: 300, val: (v) => "$" + v.toLocaleString("en-US"), valSize: 23, nameSize: 17, name: (r) => r[0], h1: 58 },
  share: { maxH: 268, val: (v) => "$" + Math.round(v / 1000) + "K", valSize: 34, nameSize: 22, name: (r) => r[1], h1: 66 },
};

async function build(c) {
  const cols = (
    await Promise.all(
      ROWS.map(async (r, i) => {
        const v = r[3];
        const h = Math.round((v / ROWS[0][3]) * c.maxH);
        return `<div class="col${i === 0 ? " first" : ""}${r[2] === "ca" ? " ca" : ""}">
      <div class="val">${c.val(v)}</div>
      <div class="stack" style="height:${h}px"><div class="band"></div></div>
      <div class="base"><span class="rk">${i + 1}</span><img src="${await flag(r[2])}"/></div>
      <div class="nm">${c.name(r)}</div>
    </div>`;
      })
    )
  ).join("");

  const body = `
<div class="wrap">
  <div class="head">
    <div class="eyebrow"><span class="v">V</span>Ranked · 2026</div>
    <h1>Government Debt <em>Per Person</em></h1>
    <p class="sub">Each resident's share of government debt, in US dollars</p>
  </div>
  <div class="floor"></div>
  <div class="cols">${cols}</div>
  <div class="foot"><span>Data: IMF World Economic Outlook, Oct 2026 (projections) · per-person: Viszlyn calculation</span><span class="site">viszlyn.io</span></div>
</div>`;

  const css = `
.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;
  background:radial-gradient(ellipse at 50% -10%,#1F4D3A 0%,#0F2A20 55%,#08140F 100%)}
.head{position:absolute;left:52px;right:52px;top:26px}
.eyebrow{display:flex;align-items:center;gap:12px;color:#9BE3B5;font-weight:800;font-size:22px;letter-spacing:2px;text-transform:uppercase}
.v{display:grid;place-items:center;width:38px;height:38px;border-radius:8px;background:#5FD08A;color:#08140F;font-weight:900;font-size:24px;letter-spacing:0}
h1{margin:8px 0 0;font-size:${c.h1}px;line-height:1.02;font-weight:900;letter-spacing:-1.4px}
h1 em{font-style:normal;color:#7CF0A6}
.sub{margin:8px 0 0;font-size:24px;font-weight:700;color:#CFEFDB}
.floor{position:absolute;left:0;right:0;bottom:0;height:120px;background:linear-gradient(180deg,#183A2C 0%,#0C1E16 100%);box-shadow:0 -3px 0 #2E6B4F}
.cols{position:absolute;left:60px;right:60px;bottom:34px;display:flex;justify-content:space-between;align-items:flex-end}
.col{width:104px;display:flex;flex-direction:column;align-items:center}
.val{font-size:${c.valSize}px;font-weight:900;margin-bottom:8px;white-space:nowrap;text-shadow:0 2px 6px rgba(0,0,0,.6)}
.col.first .val{color:#FFE066;font-size:${c.valSize + 5}px}
.col.ca .val{color:#FF9C9C}
.stack{position:relative;width:84px;border-radius:3px;
  background:repeating-linear-gradient(180deg,#CFE8C2 0px,#CFE8C2 4px,#7FAF7A 4px,#7FAF7A 5px,#A9D29A 5px,#A9D29A 9px,#5E8F5C 9px,#5E8F5C 10px);
  box-shadow:inset -10px 0 0 rgba(0,0,0,.18),inset 0 0 0 2px rgba(255,255,255,.25),0 6px 14px rgba(0,0,0,.5)}
.band{position:absolute;left:-3px;right:-3px;top:42%;height:18px;background:#E9C46A;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,.25)}
.col.first .stack{box-shadow:inset -10px 0 0 rgba(0,0,0,.18),0 0 0 4px #FFE066,0 6px 14px rgba(0,0,0,.5)}
.col.ca .stack{box-shadow:inset -10px 0 0 rgba(0,0,0,.18),0 0 0 4px #FF6B6B,0 6px 14px rgba(0,0,0,.5)}
.base{display:flex;align-items:center;gap:6px;margin-top:12px}
.rk{font-size:22px;font-weight:900}
.base img{width:36px;height:27px;border-radius:3px;box-shadow:0 0 0 1px rgba(255,255,255,.4)}
.nm{margin-top:4px;font-size:${c.nameSize}px;font-weight:800;text-align:center;white-space:nowrap}
.foot{position:absolute;left:52px;right:52px;bottom:8px;display:flex;justify-content:space-between;font-size:14px;color:rgba(255,255,255,.72)}
.site{font-weight:800;color:#fff}
`;
  return { css, body };
}

await renderHero({ slug: "government-debt-per-person-2026-full", ...(await build(CFG.full)) });
await renderHero({ slug: "government-debt-per-person-2026", ...(await build(CFG.share)) });
