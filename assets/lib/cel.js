// Sonradan Anladık · cel çizim yardımcıları (Canvas2D). Sahne betiği global `let ctx` tanımlar; buradaki işlevler onu kullanır.
// Cel kuralı (Lemo-Opuscar cel-anime): dolgu -> siluetin ışığa kaydırılmış kopyasıyla sert gölge hilali -> ters yönde ışık hilali
// -> kenar ışığı (ikinci ışık) -> renkli kontur. Renk dizisi: [taban, gölge, ışık, kenar].
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const T = (x, y) => new DOMMatrix().translate(x, y);
const MIR = new DOMMatrix([-1, 0, 0, 1, 0, 0]);
const RBIG = 'M -9000 -9000 H 9000 V 9000 H -9000 Z';
const P = d => new Path2D(d);
function mir(p) { const q = new Path2D(); q.addPath(typeof p === 'string' ? P(p) : p, MIR); return q; }
function both(d) { const p = typeof d === 'string' ? P(d) : d, q = new Path2D(p); q.addPath(p, MIR); return q; }
function moved(p, m) { const q = new Path2D(); q.addPath(typeof p === 'string' ? P(p) : p, m); return q; }
// Sağ yarı: (0,y0)'dan başlayıp x=0'a dönen bezierler [c1x,c1y,c2x,c2y,x,y]; sol yarı aynalanır.
function sym(y0, segs) {
  let d = `M 0 ${y0}`; const pts = [[0, y0]];
  for (const s of segs) { d += ` C ${s[0]} ${s[1]} ${s[2]} ${s[3]} ${s[4]} ${s[5]}`; pts.push([s[4], s[5]]); }
  for (let i = segs.length - 1; i >= 0; i--) { const s = segs[i], st = pts[i]; d += ` C ${-s[2]} ${s[3]} ${-s[0]} ${s[1]} ${-st[0]} ${st[1]}`; }
  return P(d + ' Z');
}
function cel(sil, layers, o) {
  sil = typeof sil === 'string' ? P(sil) : sil;
  const sh = new Path2D(RBIG); sh.addPath(sil, T(o.L[0] * o.s, o.L[1] * o.s));
  const hi = new Path2D(RBIG); hi.addPath(sil, T(-o.L[0] * (o.h || 0), -o.L[1] * (o.h || 0)));
  let rim = null;
  if (o.r) { rim = new Path2D(RBIG); rim.addPath(sil, T(-o.L2[0] * o.r, -o.L2[1] * o.r)); }
  ctx.save(); ctx.clip(sil);
  for (const l of layers) {
    ctx.save(); if (l.p) ctx.clip(typeof l.p === 'string' ? P(l.p) : l.p);
    ctx.fillStyle = l.c[0]; ctx.fill(sil);
    if (o.s && l.c[1]) { ctx.fillStyle = l.c[1]; ctx.fill(sh, 'evenodd'); }
    if (o.h && l.c[2]) { ctx.fillStyle = l.c[2]; ctx.fill(hi, 'evenodd'); }
    if (rim && l.c[3]) { ctx.fillStyle = l.c[3]; ctx.fill(rim, 'evenodd'); }
    ctx.restore();
  }
  ctx.restore();
  if (o.line) { ctx.strokeStyle = o.line; ctx.lineWidth = o.lw || 3; ctx.lineJoin = 'round'; ctx.stroke(sil); }
}
function stroke(d, c, w, cap = 'round') { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(typeof d === 'string' ? P(d) : d); }
function fill(d, c, rule = 'nonzero') { ctx.fillStyle = c; ctx.fill(typeof d === 'string' ? P(d) : d, rule); }
function circ(x, y, r) { const p = new Path2D(); p.arc(x, y, r, 0, Math.PI * 2); return p; }
function ell(x, y, rx, ry, rot = 0) { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); return p; }
function castShadow(target, caster, dx, dy, c) { ctx.save(); ctx.clip(target); fill(moved(caster, T(dx, dy)), c); ctx.restore(); }
// İki nokta arasında kalınlığı değişen uzuv (kol, bacak, asa) yolu.
function limb(x1, y1, x2, y2, w1, w2) {
  const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a), ny = Math.cos(a), p = new Path2D();
  p.moveTo(x1 + nx * w1, y1 + ny * w1); p.lineTo(x2 + nx * w2, y2 + ny * w2);
  p.arc(x2, y2, w2, a + Math.PI / 2, a - Math.PI / 2, true);
  p.lineTo(x1 - nx * w1, y1 - ny * w1);
  p.arc(x1, y1, w1, a - Math.PI / 2, a + Math.PI / 2, true);
  p.closePath(); return p;
}
// Badem göz: sx=+1 sağ, -1 sol (yol aynalanır, bakış ve parıltı aynalanmaz).
function eye(sx, path, cx, cy, o) {
  const p = sx < 0 ? mir(path) : path; const ex = sx * cx;
  fill(p, o.scl);
  ctx.save(); ctx.clip(p);
  const lidS = new Path2D(RBIG); lidS.addPath(p, T(0, o.eh * .28)); fill(lidS, o.sclS, 'evenodd');
  const ix = ex + o.gx, iy = cy + o.gy;
  fill(circ(ix, iy, o.ir), o.iris[0]);
  ctx.save(); ctx.clip(circ(ix, iy, o.ir)); const q = new Path2D(RBIG); q.addPath(circ(ix, iy, o.ir), T(0, o.ir * .45)); fill(q, o.iris[1], 'evenodd'); ctx.restore();
  fill(circ(ix, iy + o.ir * .05, o.ir * .46), '#140906');
  fill(circ(ix - o.ir * .34, iy - o.ir * .36, o.ir * .3), '#FFFFFF');
  fill(circ(ix + o.ir * .32, iy + o.ir * .3, o.ir * .14), 'rgba(255,255,255,.85)');
  if (o.lid > 0) { const lid = new Path2D(RBIG); lid.addPath(p, T(0, o.lid * o.eh)); fill(lid, o.lidC, 'evenodd'); }
  ctx.restore();
  ctx.save(); if (sx < 0) ctx.scale(-1, 1); ctx.translate(0, o.lid * o.eh * .9); stroke(o.lash, o.lashC, o.lashW); ctx.restore();
  if (o.lower) { ctx.save(); if (sx < 0) ctx.scale(-1, 1); stroke(o.lower, o.lineC, o.lowerW || 2.5); ctx.restore(); }
}
// Kelime kelime altyazı: gruplar [metin, başlangıç, bitiş, sarı?]
function altyazi(t, gruplar, y = 1540, px = 112) {
  for (const [s, a, b, sari] of gruplar) {
    if (t < a || t >= b) continue;
    const k = ss(a, a + .12, t), sc = 1.22 - .22 * k;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(540, y); ctx.scale(sc, sc); ctx.globalAlpha = k;
    ctx.font = `italic 900 ${px}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(s).width; if (w > 940) { const f = 940 / w; ctx.scale(f, f); }
    ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowOffsetY = 8; ctx.shadowBlur = 14;
    ctx.strokeStyle = '#0B0604'; ctx.lineWidth = 20; ctx.strokeText(s, 0, 0);
    ctx.shadowColor = 'transparent'; ctx.fillStyle = sari ? '#FFC53A' : '#FFFFFF'; ctx.fillText(s, 0, 0);
    ctx.restore();
  }
}
function grenKatmani(seed) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d'), id = x.createImageData(256, 256), r = rng(seed);
  for (let i = 0; i < id.data.length; i += 4) { const v = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  x.putImageData(id, 0, 0); return c;
}
