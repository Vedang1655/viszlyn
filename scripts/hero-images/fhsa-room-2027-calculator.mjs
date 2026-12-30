// Hero: savings jars; fill height = the most you can put in an FHSA in 2027 if you never put money in (zero-based, full jar = $16,000).
// -full (five opening years) for the article, two big jars for sharing.
import { renderHero } from "./render.mjs";
const css = `*{box-sizing:border-box}.w{position:relative;width:1200px;height:630px;overflow:hidden;font-family:Inter;color:#17324D;background:linear-gradient(#DDF3EA,#B9E4D3 78%,#8A5A3C 78%,#744A30)}
svg{position:absolute;left:0;top:0}text{font-family:Inter;font-weight:900}h1{position:absolute;margin:0;font-weight:900;line-height:1}h1 b{color:#0B7A5B}
.sub{position:absolute;font-weight:800;line-height:1.2;color:#17324D}.src{position:absolute;left:36px;bottom:9px;font-size:15px;color:#F6E7DC}.logo{position:absolute;right:36px;bottom:8px;font-size:19px;font-weight:900;color:#fff}`;
const logo = `<div class="logo">viszlyn.io</div>`, slug = "fhsa-room-2027-calculator";
function jar({ cx, base, w, h, v, id, vf, top, tf, sub, sf }) {
  const x = cx - w / 2, y = base - h, fh = (h * v) / 16000, fy = base - fh, r = w * 0.13, cr = w * 0.105;
  let s = `<clipPath id="j${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><ellipse cx="${cx}" cy="${base + 4}" rx="${w * 0.56}" ry="${w * 0.05}" fill="#0004"/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#F4FFFB" opacity=".75"/><g clip-path="url(#j${id})"><rect x="${x}" y="${fy}" width="${w}" height="${fh}" fill="#E9A800"/>`;
  for (let ry = base - cr * 0.7, k = 0; ry > fy + cr * 0.6; ry -= cr * 1.15, k++) for (let c = x + (k % 2 ? cr : 0); c < x + w + cr; c += cr * 2) s += `<circle cx="${c}" cy="${ry}" r="${cr}" fill="#FFC928" stroke="#C98A00" stroke-width="2.5"/><circle cx="${c}" cy="${ry}" r="${cr * 0.62}" fill="none" stroke="#E0A100" stroke-width="2"/>`;
  s += `</g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#17324D" stroke-width="5"/><rect x="${x + w * 0.07}" y="${y + h * 0.1}" width="${w * 0.05}" height="${h * 0.6}" rx="${w * 0.025}" fill="#fff" opacity=".7"/>`;
  s += `<path d="M${cx - w * 0.5},${y - w * 0.02} L${cx},${y - w * 0.3} L${cx + w * 0.5},${y - w * 0.02} Z" fill="#D9482B" stroke="#17324D" stroke-width="5" stroke-linejoin="round"/>`;
  const ph = vf * 1.35, pw = w * 0.9, py = base - Math.min(fh, h) / 2 - ph / 2;
  s += `<rect x="${cx - pw / 2}" y="${py}" width="${pw}" height="${ph}" rx="${ph * 0.2}" fill="#fff" stroke="#17324D" stroke-width="4"/><text x="${cx}" y="${py + ph / 2 + vf * 0.36}" text-anchor="middle" font-size="${vf}" fill="#0B7A5B" letter-spacing="-1.5">$${(v / 1000).toFixed(0)},000</text>`;
  s += `<text x="${cx}" y="${base + tf * 1.2}" text-anchor="middle" font-size="${tf}" fill="#fff" letter-spacing="-.5">${top}</text>`;
  if (sub) s += `<text x="${cx}" y="${base + tf * 1.2 + sf * 1.25}" text-anchor="middle" font-size="${sf}" fill="#FFE2CC">${sub}</text>`;
  return s;
}
const Y = [2023, 2024, 2025, 2026, 2027];
await renderHero({ slug: slug + "-full", css, body: `<div class="w"><svg width="1200" height="630">${Y.map((y, i) => jar({ id: i, cx: 140 + i * 230, base: 512, w: 186, h: 236, v: y < 2027 ? 16000 : 8000, vf: 39, top: y, tf: 38, sub: y < 2027 ? "opened" : "or not opened yet", sf: 18 })).join("")}</svg>
<h1 style="left:36px;top:20px;font-size:118px;letter-spacing:-6px"><b>CANADA</b></h1><h1 style="left:566px;top:26px;font-size:50px;letter-spacing:-2px;line-height:1.02">Your First Home Savings<br>Account Room in 2027</h1><div class="sub" style="left:40px;top:146px;font-size:23px">By the year you opened it, if you never put money in</div>
<div class="src">Viszlyn calculation from Canada Revenue Agency rules. Lifetime limit $40,000</div>${logo}</div>` });
await renderHero({ slug, css, body: `<div class="w"><svg width="1200" height="630">${jar({ id: 0, cx: 640, base: 505, w: 290, h: 345, v: 16000, vf: 56, top: "By end of 2026", tf: 40 })}${jar({ id: 1, cx: 1000, base: 505, w: 290, h: 345, v: 8000, vf: 56, top: "In 2027", tf: 40 })}</svg>
<h1 style="left:36px;top:34px;font-size:104px;letter-spacing:-6px"><b>CANADA</b></h1><h1 style="left:40px;top:158px;font-size:74px;letter-spacing:-3px;line-height:1.02">FHSA<br>Room<br>in 2027</h1><div class="sub" style="left:40px;top:400px;font-size:31px">When did you open<br>your account?</div>
<div class="src">If you never put money in. Viszlyn calculation from CRA rules</div>${logo}</div>` });
