// Hero / Discover image for /rankings/biggest-stock-market-crashes-2026.
// Bars hang down from a 0% line; bar LENGTH is proportional to the Dow's one-day % fall (closing basis).
// Data: S&P Dow Jones Indices closes (via WSJ / FRED), see the article's source note.
// Run: node scripts/hero-images/biggest-stock-market-crashes-2026.mjs
import { renderHero } from "./render.mjs";

const D = [
  ["Oct 19", "1987", 22.61, "BLACK MONDAY"], ["Mar 16", "2020", 12.93, "COVID-19"], ["Oct 28", "1929", 12.82, ""],
  ["Oct 29", "1929", 11.73, "BLACK TUESDAY"], ["Mar 12", "2020", 9.99, "COVID-19"], ["Nov 6", "1929", 9.92, ""],
  ["Aug 12", "1932", 8.4, ""], ["Oct 26", "1987", 8.04, ""], ["Oct 15", "2008", 7.87, ""], ["Jul 21", "1933", 7.84, ""],
];
const X0 = 40, COLW = 112, BASE = 214, MAXH = 300;
const cols = D.map(([d, y, v, tag], i) => {
  const h = MAXH * v / 22.61, x = X0 + i * COLW, top = i === 0;
  return `<div class="lbl ${top ? "t" : ""}" style="left:${x}px"><b>${d}</b><span>${y}</span></div>
  <div class="bar ${top ? "t" : ""}" style="left:${x + 14}px;height:${h}px"><div class="rk">${i + 1}</div></div>
  <div class="val ${top ? "t" : ""}" style="left:${x}px;top:${BASE + h + 6}px">−${v.toFixed(2)}%</div>
  ${tag ? `<div class="tg ${top ? "t" : ""}" style="left:${x}px;top:${BASE + h + (top ? 46 : 34)}px">${tag}</div>` : ""}`;
}).join("");

const body = `<div class="wrap">
  <div class="title"><div class="eb"><span class="v0">V</span>RANKED · DOW JONES, ONE-DAY % FALL</div>
  <h1>THE 10 BIGGEST<br><em>STOCK MARKET CRASHES</em></h1></div>
  <div class="hook">Not 1929.<br>Not 2008.<br>Not 2020.</div>
  <div class="zero"></div><div class="zl">0%</div>
  ${cols}
  <div class="foot"><span>Dow Jones Industrial Average, close vs previous close, 30-stock Dow since Oct 1928 · Data: S&P Dow Jones Indices (via WSJ, FRED); Federal Reserve History</span><span class="site">viszlyn.io</span></div>
</div>`;

const css = `
.wrap{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;background:radial-gradient(ellipse at 20% 100%,#3A0A0A 0%,#140A0E 55%,#0A0A10 100%)}
.wrap:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 1px 36px)}
.title{position:absolute;left:30px;top:16px}
.eb{display:flex;align-items:center;gap:10px;font-size:13.5px;font-weight:800;letter-spacing:2px;color:#E8C0C0}
.v0{display:grid;place-items:center;width:24px;height:24px;border-radius:6px;background:#FF5D3A;color:#0B0E14;font-weight:900;font-size:15px;letter-spacing:0}
h1{margin:6px 0 0;font-size:52px;line-height:.98;font-weight:900;letter-spacing:-1.5px;text-shadow:0 4px 18px rgba(0,0,0,.6)}
h1 em{font-style:normal;color:#FF4D4D}
.hook{position:absolute;right:34px;top:22px;text-align:right;font-size:24px;line-height:1.08;font-weight:900;color:#FFD24A;transform:rotate(-3deg)}
.zero{position:absolute;left:30px;right:30px;top:${BASE}px;height:3px;background:#E5E5E5}
.zl{position:absolute;right:34px;top:${BASE - 22}px;font-size:13px;font-weight:800;color:#bbb}
.lbl{position:absolute;top:${BASE - 50}px;width:${COLW - 8}px;text-align:center;line-height:1.05}
.lbl b{display:block;font-size:16px;font-weight:900}.lbl span{font-size:14px;font-weight:700;color:#D9B3B3}
.lbl.t b{color:#FFD24A}
.bar{position:absolute;top:${BASE + 3}px;width:${COLW - 36}px;border-radius:0 0 8px 8px;background:linear-gradient(180deg,#9F1D1D,#E23B3B)}
.bar.t{background:linear-gradient(180deg,#C21E1E,#FF3B3B);box-shadow:0 0 40px rgba(255,59,59,.5)}
.rk{position:absolute;top:6px;left:0;right:0;text-align:center;font-size:15px;font-weight:900;color:rgba(255,255,255,.85)}
.val{position:absolute;width:${COLW - 8}px;text-align:center;font-size:19px;font-weight:900}
.val.t{font-size:34px;color:#FFD24A;letter-spacing:-1px;width:${COLW + 30}px;margin-left:-19px}
.tg{position:absolute;width:${COLW - 8}px;text-align:center;font-size:10.5px;font-weight:800;letter-spacing:1px;color:#F3A0A0}
.tg.t{font-size:13px;color:#FFD24A;width:${COLW + 30}px;margin-left:-19px}
.foot{position:absolute;left:30px;right:30px;bottom:10px;display:flex;justify-content:space-between;align-items:flex-end;gap:16px;font-size:10.5px;color:#9A8C95}
.site{font-size:15px;font-weight:900;color:#fff;white-space:nowrap}`;

await renderHero({ slug: "biggest-stock-market-crashes-2026", css, body });
