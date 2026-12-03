// Hero (Discover + first image on the page) for /rankings/best-selling-video-games-of-2026.
// A retro arcade "high scores" screen listing Circana's US year-to-date top 10 (Jan 4 to Oct 31, 2026).
// Circana publishes order only (dollar sales, no figures), so the board shows ranks, not scores. No game art or logos.
// Run: node scripts/hero-images/best-selling-video-games-of-2026.mjs
import { renderHero } from "./render.mjs";

const ROWS = [
  ["NBA 2K27", "SEP"], ["RESIDENT EVIL: REQUIEM", "FEB"], ["007 FIRST LIGHT", "MAY"], ["MLB THE SHOW 26", "MAR"], ["CRIMSON DESERT", "MAR"],
  ["CALL OF DUTY: BLACK OPS II", "JUL*"], ["FORZA HORIZON 6", "MAY"], ["TOMODACHI LIFE", "APR"], ["MADDEN NFL 27", "AUG"], ["LEGO BATMAN", "MAY"],
];
const COLORS = ["#FDE047", "#F472B6", "#A78BFA", "#60A5FA", "#34D399", "#FB923C", "#F87171", "#2DD4BF", "#C084FC", "#FACC15"];
const ORD = ["1ST", "2ND", "3RD", "4TH", "5TH", "6TH", "7TH", "8TH", "9TH", "10TH"];
const rows = ROWS.map(([g, m], i) => `<div class="row" style="color:${COLORS[i]}"><span class="o">${ORD[i]}</span><span class="g">${g}</span><span class="dots"></span><span class="m">${m}</span></div>`).join("");

const body = `<div class="wrap"><div class="scan"></div>
  <div class="left">
    <div class="eyebrow"><span class="v">V</span>Ranked · US sales, Jan to Oct 2026</div>
    <h1>The Best-<br>Selling<br><em>Games</em><br>of 2026</h1>
    <div class="note"><b>GTA VI</b> launched Nov 19,<br>after this chart closed.<br>It isn't counted yet.</div>
  </div>
  <div class="screen"><div class="hs">HIGH SCORES</div><div class="sub">RANK · GAME · RELEASED IN 2026</div>${rows}
    <div class="ins">* 2026 PORT OF THE 2012 GAME</div></div>
  <div class="foot"><span>Circana US year-to-date top 10 (Jan 4 to Oct 31, 2026), ranked by dollar sales, physical and full-game digital. Circana publishes the order only.</span><span class="site">viszlyn.io</span></div></div>`;

const css = `.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:radial-gradient(ellipse at 30% 20%,#312E81 0%,#1E1B4B 45%,#0B0A1F 100%)}
.left{position:absolute;left:40px;top:24px;width:380px}
.eyebrow{display:flex;align-items:center;gap:10px;color:#A5B4FC;font-weight:800;font-size:15px;letter-spacing:1.3px;text-transform:uppercase}
.v{display:grid;place-items:center;width:28px;height:28px;border-radius:7px;background:#A5B4FC;color:#1E1B4B;font-weight:900;font-size:18px;letter-spacing:0}
h1{margin:10px 0 0;font-size:74px;line-height:.94;font-weight:900;letter-spacing:-2.5px;text-transform:uppercase}
h1 em{font-style:normal;color:#F472B6}
.note{margin-top:22px;font-size:19px;font-weight:700;line-height:1.3;color:#E0E7FF;background:rgba(244,114,182,.15);border:2px solid #F472B6;border-radius:12px;padding:12px 14px}
.note b{color:#F472B6}
.screen{box-sizing:border-box;position:absolute;left:440px;top:24px;width:722px;height:540px;background:#05040F;border-radius:22px;border:6px solid #2E2A5C;box-shadow:0 0 0 3px #0B0A1F,0 0 50px rgba(129,140,248,.35),inset 0 0 60px rgba(99,102,241,.25);padding:20px 32px;font-family:"Courier New",monospace}
.hs{text-align:center;font-size:44px;font-weight:900;letter-spacing:6px;color:#FDE047;text-shadow:0 0 14px rgba(253,224,71,.7)}
.sub{text-align:center;font-size:14px;font-weight:700;letter-spacing:3px;color:#818CF8;margin:2px 0 12px}
.row{display:flex;align-items:baseline;gap:12px;height:39px;font-size:24px;font-weight:900;letter-spacing:.5px;text-shadow:0 0 10px currentColor}
.o{width:66px}.g{white-space:nowrap}.dots{flex:1;border-bottom:3px dotted currentColor;opacity:.45;transform:translateY(-6px)}.m{width:64px;text-align:right}
.ins{position:absolute;left:32px;bottom:14px;font-size:13px;font-weight:700;letter-spacing:2px;color:#818CF8}
.scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0 2px,transparent 2px 4px);pointer-events:none;z-index:3}
.foot{position:absolute;left:40px;right:40px;bottom:12px;display:flex;justify-content:space-between;gap:24px;font-size:12px;color:rgba(255,255,255,.65)}
.site{font-weight:800;color:#fff;white-space:nowrap}`;
await renderHero({ slug: "best-selling-video-games-of-2026", css, body });
