// Hero for /rankings/government-debt-per-person-2026: area-true bubbles (circle AREA = debt per person).
// Two versions from one script: "-full" (all 10, exact dollars, shown in the article) and a simple
// share/OG image (top 5, big, readable on a phone in Google Discover).
// Run: node scripts/hero-images/government-debt-per-person-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (code) =>
  "data:image/svg+xml;base64," +
  (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${code}.svg`))).toString("base64");

// [name, short name, flag code, US$ per person, 2026] — IMF WEO Oct 2026; per person = Viszlyn calculation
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
const MAX = ROWS[0][3];

// Colour runs from deep red (highest) to warm orange (lowest of the ten)
const colour = (v) => {
  const t = (v - 55000) / (MAX - 55000); // 0..1
  const mix = (a, b) => Math.round(a + (b - a) * Math.min(1, Math.sqrt(t)));
  return `rgb(${mix(242, 190)},${mix(140, 38)},${mix(70, 45)})`;
};

const CFG = {
  // all 10, two rows, exact dollars
  full: {
    rMax: 110,
    rows: [
      { idx: [0, 1, 2, 3, 4], base: 400 },
      { idx: [5, 6, 7, 8, 9], base: 582 },
    ],
    gap: 22,
    val: (v) => "$" + v.toLocaleString("en-US"),
    name: (r) => r[1],
    valScale: 0.25,
    nameScale: 0.17,
    note: "",
  },
  // top 5 only, bigger
  share: {
    rMax: 128,
    rows: [{ idx: [0, 1, 2, 3, 4], base: 552 }],
    gap: 16,
    val: (v) => "$" + Math.round(v / 1000) + "K",
    name: (r) => r[1],
    valScale: 0.3,
    nameScale: 0.19,
    note: "Next: Italy, UK, France, Iceland, Austria",
  },
};

async function build(c) {
  const rad = (v) => c.rMax * Math.sqrt(v / MAX); // area-true
  let bubbles = "";
  for (const row of c.rows) {
    const rs = row.idx.map((i) => rad(ROWS[i][3]));
    const total = rs.reduce((a, r) => a + 2 * r, 0) + c.gap * (rs.length - 1);
    let x = (1200 - total) / 2;
    for (const [k, i] of row.idx.entries()) {
      const r = rs[k];
      const [name, , code, v] = ROWS[i];
      const cx = x + r, cy = row.base - r;
      x += 2 * r + c.gap;
      const isCa = code === "ca";
      const fs = Math.max(15, r * c.valScale), ns = Math.max(12, r * c.nameScale), fw = Math.max(26, r * 0.36);
      bubbles += `
      <div class="b${isCa ? " ca" : ""}" style="left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px;background:${colour(v)}">
        <img src="${await flag(code)}" style="width:${fw}px"/>
        <div class="v" style="font-size:${fs}px">${c.val(v)}</div>
        <div class="n" style="font-size:${ns}px">${i + 1}. ${c.name(ROWS[i])}</div>
      </div>`;
    }
  }
  const css = `
  .wrap{position:relative;width:1200px;height:630px;background:#F6F1E7;font-family:Inter;color:#1B2433;overflow:hidden}
  .eyebrow{position:absolute;left:56px;top:34px;font-weight:800;font-size:17px;letter-spacing:.14em;color:#C0392B}
  h1{position:absolute;left:54px;top:54px;margin:0;font-weight:900;font-size:56px;letter-spacing:-.02em;line-height:1}
  .sub{position:absolute;left:56px;top:118px;font-weight:600;font-size:19px;color:#5B6472}
  .key{position:absolute;right:56px;top:40px;width:250px;font-size:14px;font-weight:600;color:#5B6472;text-align:right;line-height:1.35}
  .key b{color:#1B2433}
  .b{position:absolute;box-sizing:border-box;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;
     color:#fff;text-align:center;box-shadow:0 6px 18px rgba(60,30,20,.18),inset 0 -8px 18px rgba(0,0,0,.12)}
  .b img{border-radius:3px;box-shadow:0 0 0 2px rgba(255,255,255,.85);margin-bottom:4px}
  .b .v{font-weight:900;letter-spacing:-.02em;line-height:1.05}
  .b .n{font-weight:700;opacity:.95;margin-top:2px;white-space:nowrap}
  .b.ca{border:5px solid #1B2433}
  .note{position:absolute;right:56px;bottom:20px;font-size:14px;font-weight:600;color:#5B6472}
  .src{position:absolute;left:56px;bottom:20px;font-size:13px;font-weight:600;color:#7A818C}
  .logo{position:absolute;right:56px;bottom:${c.note ? 42 : 20}px;font-weight:900;font-size:18px;color:#1B2433}`;
  const body = `<div class="wrap">
    <div class="eyebrow">RANKED · 2026</div>
    <h1>Government Debt Per Person</h1>
    <div class="sub">Each resident's share of government debt, in US dollars</div>
    <div class="key">Circle <b>area</b> = debt per person.<br/>Dark outline: <b>Canada, No. 5</b></div>
    ${bubbles}
    <div class="src">Data: IMF World Economic Outlook, Oct 2026 (projections) · per person: Viszlyn calculation</div>
    ${c.note ? `<div class="note">${c.note}</div>` : ""}
    <div class="logo">viszlyn.io</div>
  </div>`;
  return { css, body };
}

await renderHero({ slug: "government-debt-per-person-2026-full", ...(await build(CFG.full)) });
await renderHero({ slug: "government-debt-per-person-2026", ...(await build(CFG.share)) });
