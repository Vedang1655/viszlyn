// Hero for /rankings/highest-future-retirement-age-2026: an age ruler (61 → 75) with every OECD
// country's flag stacked at its future normal retirement age (men, entering work at 22 in 2024).
// Source: OECD Pensions at a Glance 2025 (FRPLF22). Run: node scripts/hero-images/highest-future-retirement-age-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (c) =>
  "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");

// age (men) -> ISO codes, all 38 OECD members
const BY_AGE = {
  74: ["dk"], 71: ["ee"], 70: ["it", "nl", "se"], 69: ["sk"], 68: ["fi", "pt", "gb"],
  67: ["au", "be", "cz", "de", "is", "no", "us", "il"], 66: ["gr", "ie"],
  65: ["ca", "at", "cl", "fr", "jp", "kr", "lv", "lt", "mx", "nz", "es", "ch", "cr", "tr", "hu", "pl"],
  62: ["lu", "si", "co"],
};
const LABEL = { 74: "Denmark", 71: "Estonia", 70: "Italy<br/>Netherlands<br/>Sweden", 69: "Slovakia", 68: "Finland<br/>Portugal<br/>UK" };
const A0 = 61, A1 = 75, X0 = 110, X1 = 1090, BASE = 548, FW = 32, FH = 24, GAP = 3, PER_COL = 8;
const x = (a) => X0 + ((a - A0) / (A1 - A0)) * (X1 - X0);

async function build() {
  let stacks = "", ticks = "", labels = "";
  for (let a = A0; a <= A1; a++) {
    ticks += `<div class="tk" style="left:${x(a)}px"></div><div class="tl${BY_AGE[a] ? " on" : ""}" style="left:${x(a)}px">${a}</div>`;
  }
  for (const [age, codes] of Object.entries(BY_AGE)) {
    const cols = Math.ceil(codes.length / PER_COL);
    for (const [i, c] of codes.entries()) {
      const col = Math.floor(i / PER_COL), row = i % PER_COL;
      const left = x(+age) - (cols * (FW + GAP) - GAP) / 2 + col * (FW + GAP);
      const top = BASE - 14 - (row + 1) * (FH + GAP);
      stacks += `<img class="f${c === "ca" ? " ca" : ""}" src="${await flag(c)}" style="left:${left}px;top:${top}px"/>`;
    }
    if (LABEL[age]) {
      const lines = LABEL[age].split("<br/>").length;
      const top = BASE - 14 - Math.min(codes.length, PER_COL) * (FH + GAP) - 8 - lines * 17;
      labels += `<div class="lab" style="left:${x(+age)}px;top:${top}px">${LABEL[age]}</div>`;
    }
  }
  const avgX = x(66.4);
  const css = `
  .wrap{position:relative;width:1200px;height:630px;background:linear-gradient(180deg,#FFF6EA 0%,#FDEBD3 100%);font-family:Inter;color:#1E293B;overflow:hidden}
  .eyebrow{position:absolute;left:56px;top:34px;font-weight:800;font-size:16px;letter-spacing:.14em;color:#C2410C}
  h1{position:absolute;left:54px;top:56px;margin:0;font-weight:900;font-size:46px;letter-spacing:-.02em;line-height:1.02;width:640px}
  .sub{position:absolute;left:56px;top:158px;width:560px;font-weight:600;font-size:17px;color:#57534E;line-height:1.35}
  .big{position:absolute;right:60px;top:44px;text-align:right}
  .big .n{font-size:78px;font-weight:900;line-height:.9;color:#C2410C;letter-spacing:-.03em}
  .big .t{font-size:16px;font-weight:700;color:#57534E}
  .axis{position:absolute;left:${X0 - 20}px;width:${X1 - X0 + 40}px;top:${BASE - 12}px;height:4px;border-radius:2px;background:#1E293B}
  .tk{position:absolute;top:${BASE - 18}px;width:2px;height:14px;background:#1E293B;transform:translateX(-1px)}
  .tl{position:absolute;top:${BASE}px;transform:translateX(-50%);font-size:17px;font-weight:700;color:#A8A29E}
  .tl.on{color:#1E293B;font-weight:900;font-size:19px}
  .f{position:absolute;width:${FW}px;height:${FH}px;border-radius:4px;box-shadow:0 1px 3px rgba(0,0,0,.25);object-fit:cover}
  .f.ca{outline:4px solid #DC2626;outline-offset:1px;z-index:2}
  .lab{position:absolute;transform:translateX(-50%);font-size:13.5px;font-weight:800;white-space:nowrap;color:#1E293B;text-align:center;line-height:17px}
  .avg{position:absolute;left:${avgX}px;top:205px;height:${BASE - 205 - 14}px;border-left:2px dashed #2563EB}
  .avgl{position:absolute;left:${avgX + 8}px;top:205px;font-size:14px;font-weight:800;color:#2563EB;line-height:1.2}
  .cal{position:absolute;left:${x(65) - 192}px;top:${BASE - 62}px;width:140px;font-size:14px;font-weight:800;color:#DC2626;text-align:right;line-height:1.2}
  .yrs{position:absolute;left:${X1 + 18}px;top:${BASE + 1}px;font-size:14px;font-weight:700;color:#57534E}
  .src{position:absolute;left:56px;bottom:14px;font-size:12.5px;font-weight:600;color:#78716C}
  .logo{position:absolute;right:56px;bottom:12px;font-weight:900;font-size:18px}`;
  const body = `<div class="wrap">
    <div class="eyebrow">OECD · FUTURE RETIREMENT AGES</div>
    <h1>Where People Will Retire Latest</h1>
    <div class="sub">Normal retirement age under current law for someone who starts work at 22 in 2024 (men; all 38 OECD countries)</div>
    <div class="big"><div class="n">74</div><div class="t">Denmark, No. 1</div></div>
    <div class="avg"></div><div class="avgl">OECD average<br/>66.4</div>
    <div class="cal">Canada: 65,<br/>no rise planned →</div>
    ${stacks}${labels}
    <div class="axis"></div>${ticks}<div class="yrs">age</div>
    <div class="src">Data: OECD, Pensions at a Glance 2025 (future normal retirement age, entry at 22 in 2024)</div>
    <div class="logo">viszlyn.io</div>
  </div>`;
  return { css, body };
}

await renderHero({ slug: "highest-future-retirement-age-2026", ...(await build()) });
