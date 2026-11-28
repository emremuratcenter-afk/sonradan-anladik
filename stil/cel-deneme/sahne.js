// Sonradan Anladık · cel deneme (5 sn). Saatçi dükkânı, gece; masa lambası tek sıcak ışık, pencereden soğuk arka ışık.
// Karakterler: genç Tilki (önde, solda) ve yaşlı Porsuk (tezgâh arkasında, sağda). Hepsi Canvas2D yollarıyla çizilir.
// Cel kuralı (Lemo-Opuscar cel-anime): dolgu -> siluetin ışığa kaydırılmış kopyasıyla sert gölge hilali -> ters yönde ışık hilali -> renkli kontur.
const W = 1080, H = 1920, FPS = 30, DUR = 5;
window.DURATION = DUR;
const cv = document.getElementById('c'), ANA = cv.getContext('2d'); let ctx = ANA;
let AG = null, BG, EM, FG, NOISE, BLOOM;

const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const T = (x, y) => new DOMMatrix().translate(x, y);
const MIR = new DOMMatrix([-1, 0, 0, 1, 0, 0]);
const R = 'M -5000 -5000 H 5000 V 5000 H -5000 Z';
const P = d => new Path2D(d);
function mir(p) { const q = new Path2D(); q.addPath(p, MIR); return q; }
function both(d) { const p = P(d), q = new Path2D(p); q.addPath(p, MIR); return q; }
// Sağ yarıyı (0,y0)'dan başlayıp x=0'a dönen bezierlerle ver; sol yarı aynalanır.
function sym(y0, segs) {
  let d = `M 0 ${y0}`; const pts = [[0, y0]];
  for (const s of segs) { d += ` C ${s[0]} ${s[1]} ${s[2]} ${s[3]} ${s[4]} ${s[5]}`; pts.push([s[4], s[5]]); }
  for (let i = segs.length - 1; i >= 0; i--) { const s = segs[i], st = pts[i]; d += ` C ${-s[2]} ${s[3]} ${-s[0]} ${s[1]} ${-st[0]} ${st[1]}`; }
  return P(d + ' Z');
}
// Çok malzemeli cel: siluet tek, gölge/ışık/kenar ışığı hilalleri siluetten; her katman kendi bölgesine kırpılır.
function cel(sil, layers, o) {
  const sh = new Path2D(R); sh.addPath(sil, T(o.L[0] * o.s, o.L[1] * o.s));
  const hi = new Path2D(R); hi.addPath(sil, T(-o.L[0] * (o.h || 0), -o.L[1] * (o.h || 0)));
  let rim = null;
  if (o.r) { rim = new Path2D(R); rim.addPath(sil, T(-o.L2[0] * o.r, -o.L2[1] * o.r)); }
  ctx.save(); ctx.clip(sil);
  for (const l of layers) {
    ctx.save(); if (l.p) ctx.clip(l.p);
    ctx.fillStyle = l.c[0]; ctx.fill(sil);
    if (o.s) { ctx.fillStyle = l.c[1]; ctx.fill(sh, 'evenodd'); }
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
function ell(x, y, rx, ry) { const p = new Path2D(); p.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); return p; }
function castShadow(target, caster, dx, dy, c) { ctx.save(); ctx.clip(target); const q = new Path2D(); q.addPath(caster, T(dx, dy)); fill(q, c); ctx.restore(); }

// ---------- zaman çizelgesi ----------
const LAMBA = [545, 1190];
const env = (kim, t) => { const z = AG.zarf[kim]; const i = Math.round(t * FPS); return i >= 0 && i < z.length ? z[i] : 0; };
const agiz = e => e < .1 ? 0 : e < .35 ? 1 : e < .65 ? 2 : 3;
function blink(t, at) { for (const a of at) { const d = t - a; if (d >= 0 && d < .25) return d < .08 ? .55 : d < .17 ? 1 : .55; } return 0; }
const ALT = [
  ['BABAMI', .30, .72], ['ARARIM', .72, 1.06], ['BİR ARA…', 1.06, 2.5],
  ['ON YILDIR', 2.62, 3.48, 1], ['“BİR ARA”', 3.48, 3.94], ['DİYORSUN', 3.94, 5.2]];

// ---------- arka plan: bir kez boyanır (renk + emissive plaka) ----------
const M = 60;
function plate() { const c = document.createElement('canvas'); c.width = W + 2 * M; c.height = H + 2 * M; const x = c.getContext('2d'); x.translate(M, M); return [c, x]; }
function paintBG() {
  const [bc, b] = plate(), [ec, e] = plate();
  const r = rng(11);
  // duvar
  let g = b.createLinearGradient(0, -M, 0, H + M);
  g.addColorStop(0, '#170D09'); g.addColorStop(.55, '#2C190F'); g.addColorStop(1, '#170D08');
  b.fillStyle = g; b.fillRect(-M, -M, W + 2 * M, H + 2 * M);
  for (let x = -M; x < W + M; x += 84) {
    b.fillStyle = `rgba(0,0,0,${.18 + r() * .12})`; b.fillRect(x, -M, 3, H + 2 * M);
    b.fillStyle = `rgba(255,190,120,${.02 + r() * .03})`; b.fillRect(x + 6, -M, 30 + r() * 30, H + 2 * M);
  }
  g = b.createRadialGradient(LAMBA[0], LAMBA[1], 20, LAMBA[0], LAMBA[1], 760);
  g.addColorStop(0, 'rgba(255,165,80,.42)'); g.addColorStop(.5, 'rgba(200,100,40,.12)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  b.fillStyle = g; b.fillRect(-M, -M, W + 2 * M, H + 2 * M);
  // pencere (porsuğun arkasında)
  const wx0 = 520, wx1 = 1040, wy0 = 196, wy1 = 1010;
  b.fillStyle = '#1F120B'; b.fillRect(wx0 - 22, wy0 - 22, wx1 - wx0 + 44, wy1 - wy0 + 44);
  b.fillStyle = 'rgba(255,170,100,.10)'; b.fillRect(wx0 - 22, wy0 - 22, 4, wy1 - wy0 + 44);
  g = b.createLinearGradient(0, wy0, 0, wy1);
  g.addColorStop(0, '#0F1530'); g.addColorStop(.6, '#1E2848'); g.addColorStop(1, '#3A3150');
  b.fillStyle = g; b.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  e.fillStyle = 'rgba(40,60,110,.35)'; e.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  b.save(); b.beginPath(); b.rect(wx0, wy0, wx1 - wx0, wy1 - wy0); b.clip();
  e.save(); e.beginPath(); e.rect(wx0, wy0, wx1 - wx0, wy1 - wy0); e.clip();
  // karşı binalar ve ışıklı pencereleri
  for (let x = wx0 - 20; x < wx1; ) {
    const bw = 70 + r() * 110, top = 250 + r() * 300;
    b.fillStyle = r() < .5 ? '#0C1022' : '#111630'; b.fillRect(x, top, bw, wy1 - top);
    for (let yy = top + 24; yy < wy1 - 120; yy += 46) for (let xx = x + 12; xx < x + bw - 20; xx += 34) {
      if (r() < .32) { const a = .5 + r() * .5; b.fillStyle = `rgba(255,196,110,${a})`; b.fillRect(xx, yy, 14, 20); e.fillStyle = `rgba(255,170,80,${a * .8})`; e.fillRect(xx, yy, 14, 20); }
    }
    x += bw + 6;
  }
  // sokak lambası bokehleri
  b.filter = 'blur(5px)'; e.filter = 'blur(5px)';
  for (let i = 0; i < 16; i++) {
    const x = wx0 + r() * (wx1 - wx0), y = 760 + r() * 230, rr = 10 + r() * 30, a = .25 + r() * .45;
    b.fillStyle = `rgba(255,${150 + r() * 50},${70 + r() * 40},${a})`; b.fill(circ(x, y, rr));
    e.fillStyle = `rgba(255,160,80,${a})`; e.fill(circ(x, y, rr));
  }
  b.filter = 'none'; e.filter = 'none';
  g = b.createLinearGradient(wx0, wy0, wx1, wy1);
  g.addColorStop(.3, 'rgba(255,255,255,0)'); g.addColorStop(.42, 'rgba(200,220,255,.07)'); g.addColorStop(.5, 'rgba(255,255,255,0)');
  b.fillStyle = g; b.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  b.restore(); e.restore();
  // kayıtlar (kasa)
  b.fillStyle = '#1A0F09';
  b.fillRect(772, wy0, 16, wy1 - wy0); b.fillRect(wx0, 452, wx1 - wx0, 14);
  b.fillStyle = 'rgba(150,170,220,.14)'; b.fillRect(788, wy0, 2, wy1 - wy0); b.fillRect(wx0, 466, wx1 - wx0, 2);
  b.fillStyle = '#3A2213'; b.fillRect(wx0 - 34, wy1 + 10, wx1 - wx0 + 68, 24);
  b.fillStyle = 'rgba(255,180,110,.25)'; b.fillRect(wx0 - 34, wy1 + 10, wx1 - wx0 + 68, 3);
  // regülatör duvar saati (sol)
  const k = b;
  k.save();
  rr(k, 150, 150, 260, 680, 18); k.fillStyle = '#3F2112'; k.fill();
  k.strokeStyle = 'rgba(255,170,100,.28)'; k.lineWidth = 4; k.stroke();
  k.fillStyle = '#2E170C'; k.beginPath(); k.moveTo(150, 168); k.quadraticCurveTo(280, 70, 410, 168); k.closePath(); k.fill();
  k.fillStyle = 'rgba(255,170,90,.2)'; k.fillRect(398, 160, 8, 660);
  rr(k, 196, 446, 168, 340, 10); k.fillStyle = '#130905'; k.fill(); k.strokeStyle = '#8A6230'; k.lineWidth = 5; k.stroke();
  k.restore();
  // kadran
  b.fillStyle = '#B88A3E'; b.fill(circ(280, 300, 112));
  b.fillStyle = '#D8C49A'; b.fill(circ(280, 300, 98));
  e.fillStyle = 'rgba(255,200,130,.18)'; e.fill(circ(280, 300, 98));
  g = b.createRadialGradient(330, 360, 10, 280, 300, 100); g.addColorStop(0, 'rgba(255,200,130,.25)'); g.addColorStop(1, 'rgba(90,50,20,.35)');
  b.fillStyle = g; b.fill(circ(280, 300, 98));
  b.strokeStyle = '#3A2414';
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * Math.PI * 2, l = i % 5 ? 6 : 16; b.lineWidth = i % 5 ? 2 : 5;
    b.beginPath(); b.moveTo(280 + Math.sin(a) * 90, 300 - Math.cos(a) * 90); b.lineTo(280 + Math.sin(a) * (90 - l), 300 - Math.cos(a) * (90 - l)); b.stroke();
  }
  b.fillStyle = '#3A2414'; b.font = '600 24px CormorantSC, serif'; b.textAlign = 'center'; b.textBaseline = 'middle';
  [['XII', 0], ['III', 3], ['VI', 6], ['IX', 9]].forEach(([s, h]) => { const a = h / 12 * Math.PI * 2; b.fillText(s, 280 + Math.sin(a) * 58, 300 - Math.cos(a) * 58); });
  // sol kenarda küçük saatler
  for (const [x, y, rad] of [[62, 330, 46], [70, 560, 34], [40, 700, 28]]) {
    b.fillStyle = '#8E6A32'; b.fill(circ(x, y, rad + 7)); b.fillStyle = '#B9A47C'; b.fill(circ(x, y, rad));
    b.strokeStyle = '#3A2414'; b.lineWidth = 3; b.beginPath(); b.moveTo(x, y); b.lineTo(x + rad * .5, y - rad * .4); b.moveTo(x, y); b.lineTo(x - rad * .1, y - rad * .75); b.stroke();
  }
  // alt raf (tilkinin kulaklarının arkası)
  b.fillStyle = '#3B2213'; b.fillRect(-M, 900, 540 + M, 22); b.fillStyle = 'rgba(255,170,100,.3)'; b.fillRect(-M, 900, 540 + M, 3);
  for (const [x, w, h, c] of [[20, 70, 90, '#5A3A22'], [104, 40, 130, '#2B3A3A'], [330, 110, 76, '#6A4424'], [450, 46, 60, '#3A2A2A']]) { b.fillStyle = c; b.fillRect(x, 900 - h, w, h); b.fillStyle = 'rgba(255,190,120,.18)'; b.fillRect(x + w - 6, 900 - h, 6, h); }
  b.fillStyle = '#8E6A32'; b.fill(circ(240, 852, 44)); b.fillStyle = '#C8B48A'; b.fill(circ(240, 852, 36));
  // sıva dokusu
  const nz = document.createElement('canvas'); nz.width = 60; nz.height = 108; const nx = nz.getContext('2d'); const id = nx.createImageData(60, 108);
  for (let i = 0; i < id.data.length; i += 4) { const v = 128 + (r() - .5) * 90; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  nx.putImageData(id, 0, 0);
  b.globalAlpha = .16; b.globalCompositeOperation = 'overlay'; b.imageSmoothingQuality = 'high'; b.drawImage(nz, -M, -M, W + 2 * M, H + 2 * M);
  b.globalAlpha = 1; b.globalCompositeOperation = 'source-over';
  BG = bc; EM = ec;
}
function rr(x, a, b, w, h, r) { x.beginPath(); x.roundRect(a, b, w, h, r); }

// ön plaka: tezgâh + lamba (porsuğun önünde, tilkinin arkasında)
function paintFG() {
  const [fc, f] = plate();
  const top = 1292;
  let g = f.createLinearGradient(-M, 0, W + M, 0);
  g.addColorStop(0, '#3A1F10'); g.addColorStop(.5, '#8A5026'); g.addColorStop(1, '#3E2110');
  f.fillStyle = g; f.fillRect(-M, top, W + 2 * M, 26);
  f.fillStyle = 'rgba(255,200,130,.55)'; f.fillRect(-M, top + 24, W + 2 * M, 3);
  g = f.createLinearGradient(0, top + 27, 0, H + M); g.addColorStop(0, '#2C170C'); g.addColorStop(1, '#0E0704');
  f.fillStyle = g; f.fillRect(-M, top + 27, W + 2 * M, H + M - top);
  for (let x = -20; x < W + M; x += 260) {
    f.strokeStyle = 'rgba(0,0,0,.45)'; f.lineWidth = 6; f.strokeRect(x + 20, top + 70, 220, 360);
    f.strokeStyle = 'rgba(255,170,100,.08)'; f.lineWidth = 2; f.strokeRect(x + 26, top + 76, 208, 348);
  }
  g = f.createRadialGradient(LAMBA[0], top + 10, 5, LAMBA[0], top + 10, 330);
  g.addColorStop(0, 'rgba(255,214,150,.75)'); g.addColorStop(.4, 'rgba(255,170,90,.28)'); g.addColorStop(1, 'rgba(255,150,80,0)');
  f.fillStyle = g; f.fillRect(LAMBA[0] - 340, top, 680, 28);
  g = f.createRadialGradient(LAMBA[0], top + 40, 5, LAMBA[0], top + 40, 380);
  g.addColorStop(0, 'rgba(255,170,90,.22)'); g.addColorStop(1, 'rgba(255,150,80,0)');
  f.fillStyle = g; f.fillRect(LAMBA[0] - 400, top + 27, 800, 400);
  // lamba
  const x = LAMBA[0];
  f.fillStyle = '#6E521F'; f.fill(ell(x, top + 6, 50, 11)); f.fillStyle = '#D9AE5C'; f.fill(ell(x - 12, top + 2, 26, 4));
  f.fillStyle = '#7A5A22'; f.fillRect(x - 6, 1226, 12, top - 1226);
  f.fillStyle = 'rgba(255,220,150,.6)'; f.fillRect(x - 6, 1226, 3, top - 1226);
  const sh = P(`M ${x - 32} 1146 L ${x + 32} 1146 L ${x + 74} 1226 Q ${x} 1244 ${x - 74} 1226 Z`);
  g = f.createLinearGradient(0, 1146, 0, 1236); g.addColorStop(0, '#F8D38C'); g.addColorStop(1, '#E58A3A');
  f.fillStyle = g; f.fill(sh); f.strokeStyle = '#6E3E16'; f.lineWidth = 3; f.stroke(sh);
  f.fillStyle = 'rgba(255,250,220,.6)'; f.fill(P(`M ${x - 22} 1152 L ${x - 8} 1152 L ${x - 30} 1224 L ${x - 50} 1222 Z`));
  f.fillStyle = '#B28838'; f.fill(circ(x, 1140, 9));
  f.fillStyle = '#FFF1C8'; f.fill(ell(x, 1232, 58, 8));
  // tezgâhta açık cep saati
  f.fillStyle = '#A57A2C'; f.fill(ell(800, top + 10, 34, 10)); f.fillStyle = '#E8D8B0'; f.fill(ell(800, top + 8, 26, 7));
  f.strokeStyle = '#D0A550'; f.lineWidth = 3; f.beginPath(); f.moveTo(830, top + 10); f.bezierCurveTo(870, top + 22, 900, top + 18, 930, top + 8); f.stroke();
  // emissive: abajur, ampul, ışık havuzu
  EM.getContext('2d').save();
  const e = EM.getContext('2d'); e.setTransform(1, 0, 0, 1, M, M);
  e.fillStyle = 'rgba(255,190,110,.95)'; e.fill(sh); e.fillStyle = '#FFF0C0'; e.fill(ell(x, 1232, 70, 14));
  g = e.createRadialGradient(x, top + 10, 5, x, top + 10, 260); g.addColorStop(0, 'rgba(255,200,130,.6)'); g.addColorStop(1, 'rgba(255,150,80,0)');
  e.fillStyle = g; e.fillRect(x - 300, top - 10, 600, 50);
  e.restore();
  FG = fc;
}

// ---------- TİLKİ ----------
const FX = {
  fur: ['#D9722F', '#8E3F27', '#FFB066'], wht: ['#F3E3CC', '#B48A7C', '#FFF4E2'], drk: ['#3B2119', '#22120E', '#6A4030'],
  hood: ['#2E3B57', '#18203A', '#58709A'], hoodIn: ['#202A42', '#121829', '#33405E'], strap: ['#7B4A2A', '#45281A', '#B87C4A'],
  line: '#4A1F12', lineW: '#7A5446', lineC: '#10162A'
};
const F_HEAD = sym(-196, [[8, -176, 18, -160, 32, -150], [80, -150, 128, -115, 136, -48], [148, -10, 172, 22, 196, 50], [178, 52, 166, 58, 162, 64], [170, 72, 176, 82, 180, 94], [150, 96, 128, 104, 106, 116], [72, 140, 36, 158, 0, 162]]);
const F_WHITE = sym(270, [[90, 270, 170, 270, 270, 270], [270, 180, 270, 80, 270, -6], [150, -2, 92, 18, 58, 32], [42, 42, 26, 60, 18, 78], [12, 78, 6, 78, 0, 78]]);
const F_EAR = 'M 62 -112 C 92 -170 128 -236 152 -272 C 168 -222 168 -140 140 -54 Z';
const F_EARIN = 'M 80 -112 C 102 -160 128 -212 145 -242 C 152 -198 150 -140 128 -78 Z';
const F_EARTIP = 'M 0 -420 L 320 -420 L 320 -196 C 210 -206 150 -214 0 -204 Z';
const F_BODY = P('M -88 128 C -150 168 -250 188 -296 254 C -336 320 -350 560 -360 900 L 360 900 C 350 560 336 320 296 254 C 250 188 150 168 88 128 Z');
const F_HOOD = P('M -178 136 C -200 238 -70 284 0 284 C 70 284 200 238 178 136 C 140 198 -140 198 -178 136 Z');
const F_FLUFF = P('M -74 118 C -72 170 -52 204 -36 228 L -20 210 L -8 246 L 6 214 L 20 242 L 34 210 C 52 190 72 160 74 118 Z');
const F_STRAP = P('M 196 214 C 214 300 214 500 202 900 L 150 900 C 162 500 160 300 150 230 Z');
const F_EYE = P('M 30 -4 C 38 -30 78 -38 100 -16 C 94 6 62 18 30 -4 Z');
const F_LASH = 'M 26 -2 C 36 -30 80 -42 102 -18 L 112 -28';

function eye(sx, path, cx, cy, o) {
  const p = sx < 0 ? mir(path) : path; const ex = sx * cx;
  fill(p, o.scl);
  ctx.save(); ctx.clip(p);
  const lidS = new Path2D(R); lidS.addPath(p, T(0, 9)); fill(lidS, o.sclS, 'evenodd');
  const ix = ex + o.gx, iy = cy + o.gy;
  fill(circ(ix, iy, o.ir), o.iris[0]);
  ctx.save(); ctx.clip(circ(ix, iy, o.ir)); const q = new Path2D(R); q.addPath(circ(ix, iy, o.ir), T(0, o.ir * .45)); fill(q, o.iris[1], 'evenodd'); ctx.restore();
  fill(circ(ix, iy + 1, o.ir * .46), '#140906');
  fill(circ(ix - o.ir * .34, iy - o.ir * .36, o.ir * .3), '#FFFFFF');
  fill(circ(ix + o.ir * .32, iy + o.ir * .3, o.ir * .14), 'rgba(255,255,255,.85)');
  if (o.lid > 0) { const lid = new Path2D(R); lid.addPath(p, T(0, o.lid * o.eh)); fill(lid, o.lidC, 'evenodd'); }
  ctx.restore();
  ctx.save(); if (sx < 0) ctx.scale(-1, 1);
  ctx.translate(0, o.lid * o.eh * .9);
  stroke(o.lash, o.lashC, o.lashW);
  ctx.restore();
  ctx.save(); if (sx < 0) ctx.scale(-1, 1); stroke(o.lower, o.lineC, 2.5); ctx.restore();
}

function tilki(t) {
  const tq = Math.floor(t * 12) / 12;
  const e = env('tilki', tq), m = agiz(e);
  const sad = ss(3.55, 4.15, tq);
  const nefes = Math.sin(tq * 2.4) * 3;
  const L = [.97, -.24];
  ctx.save(); ctx.translate(270, 1190); ctx.scale(1.1, 1.1);
  // gövde
  ctx.save(); ctx.translate(0, nefes * .4);
  cel(F_BODY, [{ c: FX.hood }], { L, s: 30, h: 6, line: FX.lineC, lw: 3.2 });
  cel(F_HOOD, [{ c: FX.hoodIn }], { L, s: 18, h: 5, line: FX.lineC, lw: 3 });
  stroke('M -40 262 C -44 320 -46 380 -46 418', '#D9D0BE', 6); stroke('M 40 262 C 44 318 48 370 48 408', '#D9D0BE', 6);
  fill('M -52 414 h 12 v 22 h -12 Z', '#B8AE9A'); fill('M 42 404 h 12 v 22 h -12 Z', '#B8AE9A');
  cel(F_STRAP, [{ c: FX.strap }], { L, s: 12, h: 4, line: '#2A160C', lw: 3 });
  fill('M 150 412 h 58 v 34 h -58 Z', '#C9A25A'); stroke('M 160 420 h 38 v 18 h -38 Z', '#5A3A18', 3);
  cel(F_FLUFF, [{ c: FX.wht }], { L, s: 12, h: 4, line: FX.lineW, lw: 2.5 });
  castShadow(F_FLUFF, F_HEAD, -10, 26, 'rgba(70,30,30,.45)');
  castShadow(F_HOOD, F_HEAD, -14, 34, 'rgba(5,5,15,.45)');
  ctx.restore();
  // kafa
  const bob = e * 5, tilt = -.05 + (tq > .25 && tq < 2.3 ? Math.sin(tq * 8.5) * .012 : 0) + sad * .035;
  ctx.translate(0, -bob + nefes * .5 + sad * 10); ctx.rotate(tilt);
  // kulaklar (arkada)
  for (const sx of [1, -1]) {
    ctx.save(); ctx.scale(sx, 1); ctx.translate(100, -90); ctx.rotate(sad * .32 + (sx < 0 ? .02 : 0) + Math.sin(tq * 3 + sx) * .01); ctx.translate(-100, 90);
    const ear = P(F_EAR);
    cel(ear, [{ c: FX.fur }, { p: P(F_EARTIP), c: FX.drk }], { L: [L[0] * sx, L[1]], s: 18, h: 5, line: FX.line, lw: 3 });
    cel(P(F_EARIN), [{ c: ['#E9CDB4', '#A57A68', null] }], { L: [L[0] * sx, L[1]], s: 10, line: null });
    ctx.restore();
  }
  cel(F_HEAD, [{ c: FX.fur }, { p: F_WHITE, c: FX.wht }], { L, s: 28, h: 6, line: FX.line, lw: 3.4 });
  // yanak tüyü çizgileri
  for (const sx of [1, -1]) { ctx.save(); ctx.scale(sx, 1); stroke('M 150 46 C 160 54 166 60 170 70', FX.lineW, 2.2); stroke('M 120 90 C 132 94 140 96 152 96', FX.lineW, 2); stroke('M 108 -86 C 114 -74 118 -66 122 -58', '#A8502C', 2.2); ctx.restore(); }
  // kaşlar (endişe: iç uç yukarı)
  const worry = .55 + sad * .45;
  for (const sx of [1, -1]) { ctx.save(); ctx.scale(sx, 1); stroke(`M 34 ${-48 - worry * 20} C 52 ${-58 - worry * 10} 72 -64 92 ${-58 + worry * 6}`, '#5E2412', 8); ctx.restore(); }
  // gözler
  const bl = blink(t, [1.55, 3.7]);
  const gx = lerp(7, 2, sad), gy = lerp(-6, 7, sad);
  const lid = Math.max(bl, .1 + sad * .3);
  for (const sx of [1, -1]) eye(sx, F_EYE, 64, -10, { scl: '#FBF1DF', sclS: '#D9BFA6', ir: 19, iris: ['#BF6A20', '#6E3410'], gx, gy, lid, eh: 34, lidC: FX.fur[0], lash: F_LASH, lashC: '#2A120A', lashW: 6, lower: 'M 36 2 C 56 12 80 8 96 -12', lineC: '#8A4A30' });
  // burun ve ağız
  if (m === 0) { const ky = 124 + 12 * sad, my = 134 - 12 * sad; stroke(`M 0 112 L 0 124 M -26 ${ky} C -14 ${my} -4 ${my - 2} 0 124 C 4 ${my - 2} 14 ${my} 26 ${ky}`, FX.line, 3.6); }
  else {
    const h = [0, 14, 24, 32][m], w = [0, 20, 25, 22][m];
    const mp = P(`M ${-w} 124 C ${-w * .5} 119 ${w * .5} 119 ${w} 124 C ${w * .9} ${124 + h} ${w * .4} ${124 + h * 1.2} 0 ${124 + h * 1.2} C ${-w * .4} ${124 + h * 1.2} ${-w * .9} ${124 + h} ${-w} 124 Z`);
    fill(mp, '#3A1212'); ctx.save(); ctx.clip(mp); fill(ell(0, 124 + h * 1.1, w * .7, h * .5), '#C4585A'); ctx.restore();
    ctx.strokeStyle = FX.line; ctx.lineWidth = 3; ctx.stroke(mp); stroke('M 0 112 L 0 120', FX.line, 3.4);
  }
  const nose = P('M -19 94 C -19 82 19 82 19 94 C 19 106 6 114 0 114 C -6 114 -19 106 -19 94 Z');
  fill(nose, '#2A1510'); fill(ell(-6, 89, 7, 3.5), '#8A6A60');
  for (const sx of [1, -1]) for (const [x, y] of [[34, 112], [44, 104], [46, 118]]) fill(circ(sx * x, y, 2.2), '#9A7466');
  ctx.restore();
}

// ---------- PORSUK ----------
const BX = {
  wht: ['#ECE2D0', '#9A8A84', '#FFF3DE', '#B8C6E6'], str: ['#2C272B', '#161318', '#6A5246', '#4E5C80'], gry: ['#9A9086', '#5C534F', '#D1B89A', '#8E9CC0'],
  card: ['#556043', '#2C3424', '#8C9460', '#56688A'], shirt: ['#E6D8BE', '#9E8C76', '#FFF0D2', '#AFC0E0'], line: '#3A2E2E'
};
const B_HEAD = sym(-150, [[70, -152, 140, -128, 158, -70], [170, -30, 176, 6, 184, 28], [170, 30, 162, 34, 156, 40], [160, 58, 152, 74, 142, 86], [114, 112, 72, 130, 42, 150], [26, 160, 16, 172, 0, 174]]);
const B_STR = both('M 12 152 C 24 112 32 60 42 8 C 52 -40 70 -104 92 -170 L 190 -170 C 160 -100 128 -40 110 22 C 96 74 72 124 44 170 Z');
const B_GRY = both('M 176 -60 C 170 10 162 70 112 120 L 300 300 L 300 -60 Z');
const B_EYE = P('M 50 -6 C 56 -22 88 -26 100 -8 C 92 4 64 8 50 -6 Z');
const B_BODY = P('M -88 150 C -150 172 -232 196 -258 262 C -278 322 -282 560 -282 760 L 282 760 C 282 560 278 322 258 262 C 232 196 150 172 88 150 Z');
const B_SHIRT = P('M -80 156 L 0 372 L 80 156 Z');
const B_ARM = P('M -262 276 C -296 390 -262 520 -214 596 L -100 590 C -148 490 -170 390 -176 300 Z');
const B_PAW = P('M -208 598 C -214 580 -204 566 -190 562 C -186 548 -170 546 -164 556 C -158 544 -140 544 -136 556 C -128 546 -112 550 -112 564 C -98 570 -94 584 -98 598 C -130 604 -176 604 -208 598 Z');

function porsuk(t) {
  const tq = Math.floor(t * 12) / 12;
  const e = env('porsuk', tq), m = agiz(e);
  const nefes = Math.sin(tq * 1.9 + 1) * 3;
  const L = [-.47, .88], L2 = [.7, -.7];
  const ust = { L, s: 24, h: 6, L2, r: 5 };
  ctx.save(); ctx.translate(776, 745); ctx.scale(.92, .92);
  // gövde ve kollar
  ctx.save(); ctx.translate(0, nefes * .5);
  cel(B_BODY, [{ c: BX.card }], { ...ust, s: 30, line: '#1A1E14', lw: 3.2 });
  ctx.save(); ctx.clip(B_BODY); ctx.globalAlpha = .13; for (let x = -280; x < 290; x += 16) stroke(`M ${x} 180 L ${x} 760`, '#10140C', 2.5); ctx.restore();
  cel(B_SHIRT, [{ c: BX.shirt }], { L, s: 10, h: 4, line: '#6A5A48', lw: 2.5 });
  for (const sx of [1, -1]) { ctx.save(); ctx.scale(sx, 1); cel(P('M 80 154 L 22 236 L 6 176 Z'), [{ c: BX.shirt }], { L: [L[0] * sx, L[1]], s: 6, h: 3, line: '#6A5A48', lw: 2.5 }); stroke('M 80 156 L 6 372', '#2A3020', 5); ctx.restore(); }
  for (const y of [420, 500, 580]) { fill(circ(6, y, 9), '#C9A35A'); fill(circ(3, y - 3, 3), '#FFE6A8'); }
  stroke('M 70 430 C 110 470 160 470 200 440', '#D3A84E', 3.5);
  for (const sx of [1, -1]) { ctx.save(); ctx.scale(sx, 1); cel(B_ARM, [{ c: BX.card }], { ...ust, L: [L[0] * sx, L[1]], L2: [L2[0] * sx, L2[1]], line: '#1A1E14', lw: 3 }); ctx.restore(); }
  castShadow(B_SHIRT, B_HEAD, 6, 30, 'rgba(40,30,40,.5)'); castShadow(B_BODY, B_HEAD, 10, 34, 'rgba(10,10,15,.45)');
  ctx.restore();
  // kafa
  const dikkat = ss(.95, 1.25, tq);  // saate bakmayı bırakıp tilkiye döner
  const kas = ss(2.6, 2.85, tq) * (1 - ss(3.4, 3.9, tq) * .6);
  const bob = e * 4, tilt = -.06 + (tq > 2.55 ? Math.sin(tq * 7) * e * .015 : 0) - (1 - dikkat) * .04;
  ctx.translate(0, -bob + nefes * .4 + (1 - dikkat) * 8); ctx.rotate(tilt);
  for (const sx of [1, -1]) { fill(circ(sx * 126, -120, 36), '#E6DCCB'); fill(circ(sx * 126, -118, 24), '#1E1A1D'); }
  cel(B_HEAD, [{ c: BX.wht }, { p: B_GRY, c: BX.gry }, { p: B_STR, c: BX.str }], { ...ust, line: BX.line, lw: 3.4 });
  // alın tüyleri
  for (const [x, y] of [[-14, -118], [8, -132], [0, -98]]) stroke(`M ${x} ${y} l 6 -14`, '#B9AC9C', 2.4);
  // gözler (ağır kapak = bilge, yorgun)
  const bl = blink(t, [.95, 4.45]);
  const gx = lerp(0, -5, dikkat), gy = lerp(7, 3, dikkat);
  const lid = Math.max(bl, .42 - kas * .22);
  for (const sx of [1, -1]) eye(sx, B_EYE, 75, -9, { scl: '#E6D6BB', sclS: '#A8957E', ir: 10, iris: ['#4A2C18', '#24140C'], gx, gy, lid, eh: 26, lidC: BX.str[0], lash: 'M 46 -4 C 56 -24 90 -28 104 -8', lashC: '#0B090A', lashW: 4.5, lower: 'M 54 -3 C 66 4 86 4 98 -6', lineC: '#0B090A' });
  // gür beyaz kaşlar
  for (const sx of [1, -1]) {
    ctx.save(); ctx.scale(sx, 1); ctx.translate(0, -kas * 10);
    const br = P('M 38 -38 C 48 -60 80 -68 110 -58 L 124 -48 L 106 -46 L 116 -36 L 96 -40 C 76 -44 56 -36 38 -38 Z');
    cel(br, [{ c: ['#F4EDE0', '#B5A898', '#FFFFFF'] }], { L: [L[0] * sx, L[1]], s: 6, h: 2, line: '#8A7E74', lw: 2 });
    ctx.restore();
  }
  // burun, ağız
  const nose = P('M -28 124 C -28 106 28 106 28 124 C 28 140 12 150 0 150 C -12 150 -28 140 -28 124 Z');
  fill(nose, '#1C181A'); fill(ell(-9, 116, 9, 4), '#6E6872');
  if (m === 0) stroke('M 0 150 L 0 158 M -22 158 C -10 166 -3 165 0 158 C 3 165 10 166 22 158', '#1A1416', 3.2);
  else {
    const h = [0, 7, 11, 14][m], w = [0, 15, 18, 16][m];
    const mp = P(`M ${-w} 158 C ${-w * .5} 155 ${w * .5} 155 ${w} 158 C ${w * .9} ${158 + h} ${w * .4} ${158 + h * 1.2} 0 ${158 + h * 1.2} C ${-w * .4} ${158 + h * 1.2} ${-w * .9} ${158 + h} ${-w} 158 Z`);
    fill(mp, '#2A1214'); ctx.strokeStyle = '#1A1416'; ctx.lineWidth = 3; ctx.stroke(mp); stroke('M 0 150 L 0 156', '#1A1416', 3);
  }
  for (const sx of [1, -1]) { ctx.save(); ctx.scale(sx, 1); ctx.globalAlpha = .55; stroke('M 34 146 C 70 140 100 142 130 150', '#D9CFC0', 1.6); stroke('M 34 152 C 70 154 96 160 124 172', '#D9CFC0', 1.6); ctx.restore(); }
  // yarım ay okuma gözlüğü
  for (const sx of [1, -1]) {
    ctx.save(); ctx.scale(sx, 1);
    const ln = P('M 26 34 L 98 34 C 98 62 78 74 62 74 C 46 74 26 62 26 34 Z');
    fill(ln, 'rgba(255,236,200,.12)'); ctx.save(); ctx.clip(ln); stroke('M 40 66 L 66 40', 'rgba(255,255,255,.5)', 3); ctx.restore();
    ctx.strokeStyle = '#D4A64E'; ctx.lineWidth = 4; ctx.stroke(ln); stroke('M 98 38 L 150 18', '#B88A3A', 3.5);
    ctx.restore();
  }
  stroke('M -26 38 C -14 28 14 28 26 38', '#D4A64E', 4);
  ctx.restore();
}
function porsukPati(t) {
  const tq = Math.floor(t * 12) / 12;
  ctx.save(); ctx.translate(776, 745); ctx.scale(.92, .92);
  for (const sx of [1, -1]) {
    ctx.save(); ctx.scale(sx, 1);
    const kip = sx > 0 ? 0 : Math.sin(tq * 6) * 2 * (1 - ss(.9, 1.2, tq));
    ctx.translate(0, kip); ctx.translate(-153, 600); ctx.scale(.8, .8); ctx.translate(153, -600);
    cel(B_PAW, [{ c: ['#3A3236', '#1E1A1E', '#8A766A'] }], { L: [-.47 * sx, .88], s: 10, h: 4, line: '#0E0B0D', lw: 2.5 });
    for (const x of [-186, -160, -134, -112]) stroke(`M ${x} 600 l -1 8`, '#E8DCC4', 3.4);
    ctx.restore();
  }
  ctx.restore();
}

// ---------- duvar saatinin hareketli parçaları ----------
function saat(t) {
  const a = .11 * Math.cos(2 * Math.PI * (t - .12));
  ctx.save(); ctx.beginPath(); ctx.roundRect(196, 446, 168, 340, 10); ctx.clip();
  ctx.translate(280, 452); ctx.rotate(a);
  stroke('M 0 0 L 0 250', '#9A7434', 5); fill(circ(0, 270, 30), '#B88A3E'); fill(circ(-8, 262, 10), 'rgba(255,230,160,.6)');
  ctx.restore();
  fill(P('M 200 450 L 250 450 L 210 780 L 200 780 Z'), 'rgba(200,220,255,.05)');
  const sn = Math.floor(Math.max(0, t - .12) * 2) / 2;
  const hand = (ang, len, w, c) => { ctx.save(); ctx.translate(280, 300); ctx.rotate(ang); stroke(`M 0 12 L 0 ${-len}`, c, w); ctx.restore(); };
  hand(-.3 * Math.PI * 2 / 12 * 1 + Math.PI * 2 * 11.95 / 12, 52, 7, '#2A180E');
  hand(Math.PI * 2 * 57 / 60, 78, 5, '#2A180E');
  hand(Math.PI * 2 * (40 + sn * 2) / 60, 84, 2, '#8A2A1A');
  fill(circ(280, 300, 6), '#2A180E');
}

// ---------- kamera, ışık, son işlem ----------
function kamera(t) {
  const k = ss(2.2, 3.4, t);
  return { s: lerp(1.04, 1.1, ease(cl(t / DUR))), cx: lerp(505, 590, k), cy: lerp(1010, 950, k) };
}
function setCam(c, f) { const s = 1 + (c.s - 1) * f, cx = 540 + (c.cx - 540) * f, cy = 960 + (c.cy - 960) * f; ctx.setTransform(s, 0, 0, s, 540 - cx * s, 960 - cy * s); }
const TOZ = (() => { const r = rng(5); return Array.from({ length: 46 }, () => ({ x: 380 + r() * 340, y: 1000 + r() * 300, v: 6 + r() * 14, p: r() * 6.28, s: 1.2 + r() * 2.4 })); })();

function altyazi(t) {
  for (const [s, a, b, sari] of ALT) {
    if (t < a || t >= b) continue;
    const k = ss(a, a + .12, t), sc = 1.22 - .22 * k;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(540, 1540); ctx.scale(sc, sc); ctx.globalAlpha = k;
    ctx.font = 'italic 900 112px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowOffsetY = 8; ctx.shadowBlur = 14;
    ctx.strokeStyle = '#0B0604'; ctx.lineWidth = 20; ctx.strokeText(s, 0, 0);
    ctx.shadowColor = 'transparent'; ctx.fillStyle = sari ? '#FFC53A' : '#FFFFFF'; ctx.fillText(s, 0, 0);
    ctx.restore();
  }
}

function ciz(t) {
  const c = kamera(t);
  const flick = 1 + Math.sin(t * 23) * .015 + Math.sin(t * 7.3) * .02;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  setCam(c, .8); ctx.drawImage(BG, -M, -M); saat(t);
  setCam(c, 1);
  porsuk(t);
  ctx.drawImage(FG, -M, -M);
  porsukPati(t);
  // ışık konisi + toz
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  let g = ctx.createLinearGradient(0, 1226, 0, 1300); g.addColorStop(0, `rgba(255,210,140,${.32 * flick})`); g.addColorStop(1, 'rgba(255,180,100,0)');
  ctx.fillStyle = g; ctx.fill(P(`M ${LAMBA[0] - 70} 1228 L ${LAMBA[0] + 70} 1228 L ${LAMBA[0] + 190} 1300 L ${LAMBA[0] - 190} 1300 Z`));
  for (const d of TOZ) {
    const y = d.y - ((t * d.v) % 300), x = d.x + Math.sin(t * .8 + d.p) * 14;
    const a = .25 + .25 * Math.sin(t * 2 + d.p);
    ctx.fillStyle = `rgba(255,220,160,${a * (1 - Math.abs(x - LAMBA[0]) / 200)})`; ctx.fill(circ(x, y < 1000 ? y + 300 : y, d.s));
  }
  ctx.restore();
  tilki(t);
  // sıcak lamba parlaması (screen) + bloom
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const bx = BLOOM.getContext('2d'); bx.setTransform(1, 0, 0, 1, 0, 0); bx.clearRect(0, 0, 270, 480);
  const kb = .25, s = c.s, cam = [s * kb, 0, 0, s * kb, (540 - c.cx * s) * kb, (960 - c.cy * s) * kb];
  bx.setTransform(...cam); bx.drawImage(EM, -M, -M);
  bx.globalCompositeOperation = 'destination-out'; ctx = bx;
  bx.setTransform(...cam); porsuk(t); bx.setTransform(...cam); tilki(t);
  ctx = ANA; bx.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .55 * flick; ctx.filter = 'blur(10px)'; ctx.drawImage(BLOOM, 0, 0, W, H);
  ctx.filter = 'blur(40px)'; ctx.globalAlpha = .35 * flick; ctx.drawImage(BLOOM, 0, 0, W, H); ctx.restore();
  setCam(c, 1);
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  g = ctx.createRadialGradient(LAMBA[0], 1210, 10, LAMBA[0], 1210, 520);
  g.addColorStop(0, `rgba(255,170,90,${.30 * flick})`); g.addColorStop(1, 'rgba(255,120,60,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 600, W, 1300); ctx.restore();
  // vinyet, sıcak ton, gren
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  g = ctx.createRadialGradient(560, 1050, 380, 540, 1000, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(8,3,2,.72)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,150,70,.18)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  const r = rng(Math.floor(t * FPS) * 7 + 3);
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .09; ctx.translate(-r() * 256, -r() * 256);
  ctx.fillStyle = ctx.createPattern(NOISE, 'repeat'); ctx.fillRect(0, 0, W + 256, H + 256); ctx.restore();
  altyazi(t);
}

function kur() {
  NOISE = document.createElement('canvas'); NOISE.width = NOISE.height = 256;
  const nx = NOISE.getContext('2d'), id = nx.createImageData(256, 256), r = rng(99);
  for (let i = 0; i < id.data.length; i += 4) { const v = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  nx.putImageData(id, 0, 0);
  BLOOM = document.createElement('canvas'); BLOOM.width = 270; BLOOM.height = 480;
  paintBG(); paintFG();
}

const fontlar = [
  new FontFace('Montserrat', 'url(../../assets/fonts/Montserrat-BlackItalic.ttf)', { style: 'italic', weight: '900' }),
  new FontFace('CormorantSC', 'url(../../assets/fonts/CormorantSC-SemiBold.ttf)', { weight: '600' })];
Promise.all([...fontlar.map(f => f.load().then(x => document.fonts.add(x))), fetch('agiz.json').then(r => r.json()).then(j => AG = j)]).then(() => {
  kur();
  window.renderFrame = f => ciz(f / FPS);
  ciz(0); window.ready = true;
});
