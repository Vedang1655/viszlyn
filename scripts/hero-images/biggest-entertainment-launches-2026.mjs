// Hero / Discover image for /rankings/biggest-entertainment-launches-2026.
// Artwork: the owner's illustrated version (assets/entertainment-launches-bg.webp, 2000x1040),
// fitted to 1200x630. The artwork's own bars are out of date, so a panel with bars drawn from DATA covers them.
// Content on the artwork: ten bars (first-3-days worldwide earnings, to scale) beside a tall unranked
// tower for GTA VI's day-one retail sales.
// Data (as of Dec 30, 2026): Box Office Mojo (films); Disney (Avengers: Doomsday); Take-Two and Activision (games); Take-Two SEC Form 8-K, Nov 20, 2026 (GTA VI).
// (The earlier coin-stack version is in git history for this file.)
// Run: node scripts/hero-images/biggest-entertainment-launches-2026.mjs
import { readFileSync } from "node:fs";
import { renderHero } from "./render.mjs";

const bg = "data:image/webp;base64," + readFileSync(new URL("./assets/entertainment-launches-bg.webp", import.meta.url)).toString("base64");

// [rank label, name, US$ millions, value label, film?]
const DATA = [
  ["No. 1", "Avengers: Endgame", 1223.641414, "$1,223.6M", 1], ["2", "GTA V", 1000, "$1,000M+", 0],
  ["3", "Avengers: Doomsday", 977.2, "$977.2M", 1], ["4", "Spider-Man: Brand New Day", 932.091572, "$932.1M", 1],
  ["5", "Call of Duty: MW II", 800, "$800M+", 0], ["6", "Red Dead Redemption 2", 725, "$725M+", 0],
  ["7", "Avengers: Infinity War", 640.521291, "$640.5M", 1], ["=8", "Spider-Man: No Way Home", 600.506041, "$600.5M", 1],
  ["=8", "Call of Duty: MW (2019)", 600, "$600M+", 0], ["10", "Zootopia 2", 560.333554, "$560.3M", 1],
];
const MAX_H = 134; // px for No. 1; every bar starts from zero. The artwork's GTA VI tower is ~415px, 3.1x this
const bars = DATA.map(([rk, name, v, label, film]) => `<div class="col"><div class="val">${label}</div>
  <div class="bar ${film ? "film" : "game"}" style="height:${((v / DATA[0][2]) * MAX_H).toFixed(1)}px">${rk}</div><div class="nm">${name}</div></div>`).join("");

const body = `
<div class="wrap">
  <div class="art"></div>
  <div class="patch"></div>
  <div class="strip"></div>
  <div class="panel">${bars}</div>
  <div class="foot"><span>Bar height ∝ US$ · "+" = "more than" · GTA VI: company estimate incl. pre-orders (SEC 8-K) · Box Office Mojo, Disney, Take-Two, Activision · As of Dec 30, 2026</span><span class="site">viszlyn.io</span></div>
</div>`;

const css = `
.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:#0B0714}
.art{position:absolute;inset:0;background:url(${bg}) center/cover no-repeat}
/* covers the stray clapperboard icon that floats above the No. 1 bar */
.patch{position:absolute;left:256px;top:288px;width:88px;height:88px;
  background:#150D29;-webkit-mask-image:radial-gradient(circle,#000 0 38%,transparent 68%);mask-image:radial-gradient(circle,#000 0 38%,transparent 68%)}
/* hides the artwork's own footnote, which had typos, and carries the corrected one */
.strip{position:absolute;left:0;right:0;bottom:0;height:40px;background:#0B0714}
.panel{position:absolute;left:280px;top:342px;width:914px;height:246px;box-sizing:border-box;padding:0 6px;border-radius:14px;
  background:linear-gradient(180deg,#120B26,#0B0718);border:1.5px solid rgba(251,191,36,.35);display:flex}
.bar{border-radius:7px 7px 0 0;color:#150D29;font-weight:900;font-size:20px;text-align:center;padding-top:8px;box-sizing:border-box}
.film{background:linear-gradient(180deg,#FF9A5C,#F9682A)}.game{background:linear-gradient(180deg,#6FF0DB,#22BFA6)}
.col{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:stretch}
.col .bar{margin:0 6px}
.val{text-align:center;font-weight:900;font-size:16.5px;letter-spacing:-.4px;margin-bottom:5px;white-space:nowrap}
.nm{height:62px;padding-top:6px;box-sizing:border-box;text-align:center;font-weight:700;font-size:13.5px;line-height:1.15}
.foot{position:absolute;left:30px;right:30px;bottom:10px;display:flex;justify-content:space-between;gap:14px;font-size:11.5px;white-space:nowrap;color:rgba(255,255,255,.82)}
.site{font-weight:800;color:#fff;font-size:16px;white-space:nowrap}
`;
await renderHero({ slug: "biggest-entertainment-launches-2026", css, body });
