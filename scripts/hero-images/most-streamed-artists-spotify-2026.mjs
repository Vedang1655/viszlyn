// Hero (Discover + first image on the page) for /rankings/most-streamed-artists-spotify-2026.
// A "now playing" style top-10: No. 1 gets its own card with the only published stream count;
// Nos. 2–10 are tracklist rows in Spotify's order (order only, no bars, since no counts exist).
// Canadian rows are marked in red and India's row in saffron. No logos or app UI.
// Run: node scripts/hero-images/most-streamed-artists-spotify-2026.mjs
import { readFile } from "node:fs/promises";
import path from "node:path";
import { renderHero } from "./render.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const flag = async (c) => "data:image/svg+xml;base64," + (await readFile(path.join(ROOT, `node_modules/flag-icons/flags/4x3/${c}.svg`))).toString("base64");
const ROWS = [
  ["Drake", "ca"], ["Taylor Swift", "us"], ["The Weeknd", "ca"], ["BTS", "kr"], ["Justin Bieber", "ca"],
  ["Bruno Mars", "us"], ["Ariana Grande", "us"], ["Arijit Singh", "in"], ["Michael Jackson", "us"],
];
const TAG = { ca: "Canada", in: "India" };
const rows = (await Promise.all(ROWS.map(async ([n, c], i) => {
  const col = i < 5 ? 0 : 1, r = i < 5 ? i : i - 5;
  const cls = c === "ca" ? " ca" : c === "in" ? " in" : "";
  return `<div class="row${cls}" style="left:${470 + col * 350}px;top:${196 + r * 74}px">
    <div class="rk">${i + 2}</div><img src="${await flag(c)}"/><div class="nm">${n}${TAG[c] ? `<span>${TAG[c]}</span>` : ""}</div></div>`;
}))).join("");

const eq = Array.from({ length: 14 }, (_, i) => `<i style="height:${[22, 40, 30, 52, 34, 46, 26, 58, 38, 30, 48, 24, 42, 32][i]}px"></i>`).join("");

const body = `<div class="wrap">
  <div class="head"><div class="eyebrow"><span class="v">V</span>Ranked · Spotify Wrapped 2026 · Global top artists</div>
  <h1>The Most-Streamed <em>Artists</em><br>on Spotify 2026</h1></div>
  <div class="note"><img src="${await flag("ca")}"/><div><b>3 Canadians</b> in the top 6</div></div>
  <div class="one">
    <div class="np">Now playing · No. 1</div>
    <div class="who"><img src="${await flag("pr")}"/>Bad Bunny</div>
    <div class="big">19.5B+</div>
    <div class="sub">streams in 2026 · record 5th year at No. 1</div>
    <div class="eq">${eq}</div>
  </div>
  ${rows}
  <div class="foot"><span>Spotify's published order. Spotify gives a stream count only for No. 1. Data: Spotify Wrapped 2026 (Spotify Newsroom, Dec 2, 2026).</span><span class="site">viszlyn.io</span></div></div>`;

const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:radial-gradient(ellipse at 15% 100%,#5B1A7A 0%,#22103A 50%,#0C0718 100%)}
.head{position:absolute;left:40px;top:22px;z-index:2}
.eyebrow{display:flex;align-items:center;gap:12px;color:#5EEAD4;font-weight:800;font-size:17px;letter-spacing:1.5px;text-transform:uppercase}
.v{display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:#5EEAD4;color:#0C0718;font-weight:900;font-size:20px;letter-spacing:0}
h1{margin:6px 0 0;font-size:62px;line-height:.98;font-weight:900;letter-spacing:-2px;text-transform:uppercase}
h1 em{font-style:normal;color:#F0ABFC}
.x{position:absolute;left:250px;top:250px;width:330px;height:330px;border-radius:50%;background:repeating-radial-gradient(circle,#18101F 0 3px,#231830 3px 5px);box-shadow:0 0 0 2px rgba(255,255,255,.08)}
.y{content:"";position:absolute;left:115px;top:115px;width:100px;height:100px;border-radius:50%;background:#F0ABFC;box-shadow:inset 0 0 0 42px #F0ABFC,inset 0 0 0 46px #0C0718}
.one{position:absolute;left:40px;top:196px;width:400px;height:348px;box-sizing:border-box;padding:22px 26px;border-radius:22px;background:linear-gradient(160deg,rgba(240,171,252,.22),rgba(94,234,212,.10));border:2px solid rgba(240,171,252,.7);backdrop-filter:blur(2px);z-index:1}
.np{font-size:15px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#5EEAD4}
.who{display:flex;align-items:center;gap:14px;margin-top:12px;font-size:44px;font-weight:900;letter-spacing:-1px}
.who img{width:52px;height:39px;border-radius:4px;box-shadow:0 0 0 1px rgba(255,255,255,.4)}
.big{margin-top:6px;font-size:92px;line-height:1;font-weight:900;letter-spacing:-3px;color:#F0ABFC}
.sub{margin-top:6px;font-size:17px;font-weight:700;color:rgba(255,255,255,.85)}
.eq{position:absolute;left:26px;bottom:20px;display:flex;align-items:flex-end;gap:6px;height:60px}
.eq i{display:block;width:14px;border-radius:3px 3px 0 0;background:linear-gradient(#5EEAD4,#0D9488)}
.row{position:absolute;width:330px;height:62px;box-sizing:border-box;display:flex;align-items:center;gap:14px;padding:0 16px;border-radius:14px;background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.12)}
.row.ca{background:rgba(239,68,68,.18);border-color:#F87171}
.row.in{background:rgba(251,146,60,.2);border-color:#FB923C}
.rk{width:34px;font-size:30px;font-weight:900;color:#5EEAD4;text-align:right}
.row img{width:38px;height:28px;border-radius:3px;box-shadow:0 0 0 1px rgba(255,255,255,.4)}
.nm{font-size:23px;font-weight:800;letter-spacing:-.3px;line-height:1.05}
.nm span{display:block;font-size:12px;font-weight:800;letter-spacing:1px;text-transform:uppercase;margin-top:2px}
.ca .nm span{color:#FCA5A5}.in .nm span{color:#FDBA74}
.note{position:absolute;left:820px;top:492px;width:330px;height:62px;box-sizing:border-box;display:flex;align-items:center;gap:12px;padding:0 16px;border-radius:14px;border:2px dashed #F87171;font-size:19px;white-space:nowrap;font-weight:700;color:#FECACA}
.note b{color:#fff;font-weight:900}.note img{width:34px;height:25px;border-radius:3px}
.foot{position:absolute;left:40px;right:40px;bottom:12px;display:flex;justify-content:space-between;gap:24px;font-size:12.5px;color:rgba(255,255,255,.7)}
.site{font-weight:800;color:#fff;white-space:nowrap}`;
await renderHero({ slug: "most-streamed-artists-spotify-2026", css, body });
