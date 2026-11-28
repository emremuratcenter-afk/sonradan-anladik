// Sonradan Anladık · Bölüm 02 · cel sahneleri (Canvas2D, assets/lib/cel.js yardımcılarıyla).
// Şimdilik anahtar an s04: tekne içi, şafak; delikten su fışkırır, yeşil cüppeli diz çökmüş, Mûsâ arkadan eli uzanmış, balıkçılar telaşlı.
const W = 1080, H = 1920, FPS = 30;
const cv = document.getElementById('c'), ANA = cv.getContext('2d');
let ctx = ANA;
let GREN, BLOOM, GOKDENIZ, TEKNE;
const GUNES = [700, 858], UFUK = 880;
const nrm = (x, y) => { const l = Math.hypot(x, y); return [x / l, y / l]; };
const gunesYonu = (x, y) => nrm(GUNES[0] - x, GUNES[1] - y);

// ---------- gökyüzü ve deniz (bir kez boyanır) ----------
function bulut(x, y, parcalar) {
  const p = new Path2D();
  for (const [dx, dy, rx, ry] of parcalar) p.ellipse(x + dx, y + dy, rx, ry, 0, 0, Math.PI * 2);
  return p;
}
function boyaGokDeniz() {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const b = c.getContext('2d');
  const r = rng(21);
  let g = b.createLinearGradient(0, 0, 0, UFUK);
  g.addColorStop(0, '#202C55'); g.addColorStop(.35, '#4A4877'); g.addColorStop(.68, '#C2757A'); g.addColorStop(.88, '#F2AE7C'); g.addColorStop(1, '#FFDCA0');
  b.fillStyle = g; b.fillRect(0, 0, W, UFUK);
  g = b.createRadialGradient(GUNES[0], GUNES[1], 10, GUNES[0], GUNES[1], 620);
  g.addColorStop(0, 'rgba(255,214,150,.75)'); g.addColorStop(.35, 'rgba(255,170,110,.25)'); g.addColorStop(1, 'rgba(255,150,100,0)');
  b.fillStyle = g; b.fillRect(0, 0, W, UFUK);
  // bulutlar: kabarık tepe, düz alt; birleşim raster çizilir, güneşe bakan alt kenar sıcak hilal (cel)
  const bc = document.createElement('canvas'); bc.width = W; bc.height = UFUK; const bx = bc.getContext('2d');
  for (const [x, y, w, n] of [[200, 330, 340, 7], [780, 250, 420, 9], [430, 560, 460, 8], [940, 640, 260, 5], [110, 730, 300, 6]]) {
    const p = new Path2D(), yak = 1 - Math.min(1, Math.abs(y - UFUK) / 700);
    for (let i = 0; i < n; i++) { const f = i / (n - 1), px = x - w / 2 + f * w, rad = (16 + r() * 30) * (1 - Math.abs(f - .45) * .9) + 12; p.moveTo(px + rad, y - rad * .35); p.arc(px, y - rad * .35, rad, 0, Math.PI * 2); }
    p.moveTo(x + w / 2 + 20, y); p.ellipse(x, y, w / 2 + 20, 16, 0, 0, Math.PI * 2);
    bx.clearRect(0, 0, W, UFUK); bx.save(); bx.beginPath(); bx.rect(0, 0, W, y + 12); bx.clip();
    bx.fillStyle = `rgb(255,${170 + yak * 50},${120 + yak * 30})`; bx.fill(p);
    bx.globalCompositeOperation = 'source-atop'; bx.translate(-3, -13); bx.fillStyle = `rgb(${96 + yak * 70},${80 + yak * 34},${124 + yak * 6})`; bx.fill(p);
    bx.translate(3, 13); bx.translate(4, -30); bx.fillStyle = `rgba(${150 + yak * 60},${120 + yak * 40},${160},.5)`; bx.fill(p);
    bx.restore(); b.drawImage(bc, 0, 0);
  }
  // güneş
  b.fillStyle = '#FFF3CF'; b.beginPath(); b.arc(GUNES[0], GUNES[1], 62, Math.PI, 0); b.lineTo(GUNES[0] + 62, UFUK); b.lineTo(GUNES[0] - 62, UFUK); b.fill();
  // hükümdarın filosu, ufukta (önsezi)
  for (const [x, s] of [[120, .9], [210, 1.15], [320, .8], [400, .65]]) {
    b.save(); b.translate(x, UFUK - 2); b.scale(s, s);
    b.fillStyle = '#3A2A40';
    b.fill(P('M -42 0 L 42 0 L 34 -12 L -36 -12 Z')); b.fillRect(-2, -70, 4, 60);
    b.fill(P('M -26 -66 L 26 -66 L 30 -18 L -30 -18 Z'));
    b.fillStyle = '#8A2E2E'; b.fill(P('M -8 -50 L 8 -50 L 8 -34 L -8 -34 Z'));
    b.fillStyle = '#3A2A40'; b.fill(P('M 2 -70 L 18 -76 L 2 -80 Z'));
    b.restore();
  }
  // deniz
  g = b.createLinearGradient(0, UFUK, 0, H);
  g.addColorStop(0, '#D89A84'); g.addColorStop(.06, '#7C7C96'); g.addColorStop(.25, '#3D5A78'); g.addColorStop(1, '#16293A');
  b.fillStyle = g; b.fillRect(0, UFUK, W, H - UFUK);
  for (let i = 0; i < 260; i++) {
    const y = UFUK + 4 + Math.pow(r(), 1.8) * 1000, yak = (y - UFUK) / 1000;
    const x = r() * W, w = 10 + yak * 90 + r() * 30;
    b.strokeStyle = r() < .5 ? `rgba(20,30,50,${.25 + yak * .2})` : `rgba(160,170,200,${.12 + .1 * (1 - yak)})`;
    b.lineWidth = 1 + yak * 4; b.beginPath(); b.moveTo(x - w, y); b.quadraticCurveTo(x, y - 3 - yak * 8, x + w, y); b.stroke();
  }
  // güneş yolu pırıltısı
  for (let i = 0; i < 180; i++) {
    const t = Math.pow(r(), 1.5), y = UFUK + 3 + t * 420, yay = 30 + t * 220;
    const x = GUNES[0] + (r() - .5) * 2 * yay * (.4 + r() * .6), w = 6 + t * 40 * r();
    b.fillStyle = `rgba(255,${220 + r() * 30},${160 + r() * 50},${(.9 - t * .6) * (r() * .6 + .4)})`; b.fillRect(x - w / 2, y, w, 2 + t * 3);
  }
  GOKDENIZ = c;
}

// ---------- tekne (bir kez boyanır; iki katman: arka = döşeme, duvarlar; ön = oturak) ----------
const SOL_KUPESTE_DIS = 'M 540 994 Q 110 1110 -90 1690', SOL_KUPESTE_IC = 'M 540 1010 Q 150 1140 -30 1760';
function boyaTekne() {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const b = c.getContext('2d');
  const r = rng(5);
  const ciz = (f, sx) => { b.save(); if (sx < 0) { b.translate(W, 0); b.scale(-1, 1); } f(); b.restore(); };
  // döşeme
  const DOSEME = P('M 540 1058 Q 300 1180 120 1920 L 960 1920 Q 780 1180 540 1058 Z');
  let g = b.createLinearGradient(0, 1058, 0, H); g.addColorStop(0, '#6E4A30'); g.addColorStop(1, '#3E2616');
  b.fillStyle = g; b.fill(DOSEME);
  b.save(); b.clip(DOSEME);
  for (let k = 0; k <= 12; k++) { const x = 60 + k * 80; b.strokeStyle = 'rgba(30,16,8,.7)'; b.lineWidth = 3; b.beginPath(); b.moveTo(540, 1058); b.lineTo(x, H); b.stroke();
    b.strokeStyle = 'rgba(255,190,120,.10)'; b.lineWidth = 2; b.beginPath(); b.moveTo(541, 1058); b.lineTo(x + 6, H); b.stroke(); }
  for (let i = 0; i < 40; i++) { const y = 1100 + r() * 800, x = 540 + (r() - .5) * (y - 1058) * 1.0; b.fillStyle = 'rgba(30,16,8,.35)'; b.fillRect(x, y, 2 + r() * 3, 1.5); }
  b.restore();
  // iç duvarlar ve küpeşteler (iki yan)
  for (const sx of [1, -1]) ciz(() => {
    const DUVAR = P('M 540 1000 Q 120 1120 -60 1700 L -60 1920 L 120 1920 Q 300 1180 540 1058 Z');
    g = b.createLinearGradient(0, 1000, 0, H); g.addColorStop(0, '#5A3A24'); g.addColorStop(1, '#2A180C');
    b.fillStyle = g; b.fill(DUVAR);
    b.save(); b.clip(DUVAR);
    for (let k = 1; k < 6; k++) { const f = k / 6; b.strokeStyle = 'rgba(20,10,5,.55)'; b.lineWidth = 3; b.beginPath(); b.moveTo(540, 1000 + f * 58); b.quadraticCurveTo(lerp(120, 300, f), lerp(1120, 1180, f), lerp(-60, 120, f), lerp(1700, 1920, f)); b.stroke(); }
    for (const tt of [.25, .45, .7]) { const x1 = (1 - tt) ** 2 * 540 + 2 * tt * (1 - tt) * 120 + tt * tt * -60, y1 = (1 - tt) ** 2 * 1000 + 2 * tt * (1 - tt) * 1120 + tt * tt * 1700;
      const x2 = (1 - tt) ** 2 * 540 + 2 * tt * (1 - tt) * 300 + tt * tt * 120, y2 = (1 - tt) ** 2 * 1058 + 2 * tt * (1 - tt) * 1180 + tt * tt * 1920;
      b.fillStyle = '#3A2414'; b.beginPath(); b.moveTo(x1 - 6 - tt * 20, y1); b.lineTo(x1 + 6 + tt * 20, y1); b.lineTo(x2 + 6 + tt * 16, y2); b.lineTo(x2 - 6 - tt * 16, y2); b.fill(); }
    b.restore();
    const KUP = P(SOL_KUPESTE_DIS + ' L -30 1760 Q 150 1140 540 1010 Z');
    g = b.createLinearGradient(540, 1000, -60, 1720); g.addColorStop(0, '#F3B676'); g.addColorStop(.5, '#B0703E'); g.addColorStop(1, '#6A4024');
    b.fillStyle = g; b.fill(KUP); b.strokeStyle = '#2A160A'; b.lineWidth = 3; b.stroke(KUP);
    b.strokeStyle = 'rgba(255,220,160,.7)'; b.lineWidth = 2.5; b.stroke(P(SOL_KUPESTE_DIS));
  }, sx);
  // pruva direği
  b.fillStyle = '#6A4226'; b.fill(P('M 528 1012 C 526 980 530 950 548 922 C 556 930 558 940 552 952 C 546 970 552 990 554 1012 Z'));
  b.strokeStyle = '#2A160A'; b.lineWidth = 3; b.stroke(P('M 528 1012 C 526 980 530 950 548 922 C 556 930 558 940 552 952 C 546 970 552 990 554 1012 Z'));
  b.fillStyle = 'rgba(255,214,150,.7)'; b.fill(P('M 550 926 C 556 934 556 944 550 954 L 548 950 C 552 942 552 934 548 928 Z'));
  TEKNE = c;
}

// ---------- direk ve yamalı yelken ----------
function direk() {
  fill('M 630 1240 L 652 1240 L 646 -40 L 636 -40 Z', '#5E3B22');
  fill('M 645 1240 L 652 1240 L 646 -40 L 644 -40 Z', 'rgba(255,200,140,.45)');
  stroke('M 641 300 L 250 1080', 'rgba(40,24,16,.85)', 3); stroke('M 641 300 L 960 1100', 'rgba(40,24,16,.85)', 3);
  stroke('M 641 120 L 520 1000', 'rgba(40,24,16,.6)', 2);
  // seren ve sarılı yelken
  fill('M 300 260 L 980 214 L 982 226 L 302 274 Z', '#4E301C');
  const YL = P('M 306 270 L 976 224 C 984 250 950 262 880 268 C 850 300 800 300 760 286 C 730 320 670 322 640 296 C 600 330 520 332 500 300 C 470 334 400 334 380 300 C 350 324 312 312 306 270 Z');
  cel(YL, [{ c: ['#C9B48E', '#8A7558', '#FFE2B0'] }, { p: 'M 420 260 L 500 260 L 500 340 L 420 340 Z', c: ['#A8865E', '#6E5638', '#E8C090'] }, { p: 'M 760 240 L 830 240 L 830 330 L 760 330 Z', c: ['#B8A07A', '#7A664A', '#F2D2A0'] }],
    { L: [0, -1], s: 14, h: 4, line: '#3A2A1A', lw: 2.5 });
  for (const [x, y] of [[380, 268], [500, 262], [640, 252], [760, 244], [880, 236]]) stroke(`M ${x} ${y} L ${x} ${y + 34}`, '#3A2A1A', 4);
  stroke('M 420 262 L 500 262 L 500 338 L 420 338 Z', 'rgba(60,40,20,.6)', 1.5);
}

// ---------- insan yüzü (balıkçılar) ----------
const YUZ = sym(-118, [[52, -120, 92, -96, 96, -36], [100, 4, 96, 40, 82, 72], [64, 104, 34, 124, 0, 128]]);
const KULAK = both('M 90 -24 C 112 -36 122 -6 112 16 C 106 30 96 30 90 22 Z');
const SARIK = P('M -114 -26 C -128 -122 -60 -172 0 -172 C 60 -172 128 -122 114 -26 C 104 -56 80 -80 50 -86 C 20 -72 -20 -72 -50 -86 C -80 -80 -104 -56 -114 -26 Z');
const SARIK_YAN = both('M -114 -36 C -134 30 -130 110 -112 190 L -66 190 C -84 110 -94 40 -96 -10 Z');
const SAC = P('M -102 -24 C -112 -112 -50 -152 0 -152 C 60 -152 114 -110 102 -24 C 94 -58 70 -82 40 -86 C 20 -76 -20 -78 -42 -90 C -72 -80 -92 -58 -102 -24 Z');
const SAKAL = P('M -98 -12 C -102 72 -62 164 0 178 C 62 164 102 72 98 -12 C 90 26 72 46 48 52 C 28 46 -28 46 -48 52 C -72 46 -90 26 -98 -12 Z');
const GOZ = P('M 22 -8 C 30 -28 66 -30 78 -10 C 66 2 38 4 22 -8 Z');
const TEN = ['#B8784F', '#7A4632', '#FFC892'];
function bas(o) {
  const L = o.L;
  if (o.sarik) cel(SARIK_YAN, [{ c: o.sarik }], { L, s: 16, h: 5, line: '#3A1A14', lw: 3 });
  else cel(KULAK, [{ c: TEN }], { L, s: 8, h: 4, line: '#4A2418', lw: 2.5 });
  cel(YUZ, [{ c: TEN }], { L, s: 26, h: 6, line: '#4A2418', lw: 3 });
  if (o.sakal) cel(SAKAL, [{ c: o.sakal }], { L, s: 16, h: 5, line: '#2A1C16', lw: 2.5 });
  // gözler: korku = iri açık, küçük iris
  for (const sx of [1, -1]) eye(sx, GOZ, 50, -14, { scl: '#F6EAD6', sclS: '#C9AE94', ir: o.ir || 9, iris: ['#4A2A16', '#24140A'], gx: o.gx, gy: o.gy, lid: o.lid || 0, eh: 24, lidC: TEN[0], lash: 'M 18 -6 C 30 -30 66 -34 82 -10', lashC: '#1E0E08', lashW: 4.5, lower: 'M 26 -4 C 40 2 62 2 74 -8', lineC: '#6A3A28', lowerW: 2 });
  for (const sx of [1, -1]) { ctx.save(); ctx.scale(sx, 1); stroke(`M 18 ${-44 - o.kas * 14} C 38 ${-56 - o.kas * 10} 62 -58 84 ${-46 + o.kas * 2}`, '#2A160E', 9); ctx.restore(); }
  stroke('M 6 -2 C 12 22 16 40 18 52', '#7A4632', 3); stroke('M -14 54 C -6 62 6 62 16 54', '#5A2E20', 3);
  fill(P('M 6 -2 C 12 22 16 40 18 52 C 10 56 4 54 2 50 C 4 30 4 14 6 -2 Z'), 'rgba(110,60,40,.45)');
  // ağız: dehşet
  const ag = o.agiz;
  const m = P(`M -22 84 C -12 ${80 - ag * 2} 12 ${80 - ag * 2} 22 84 C 18 ${96 + ag * 16} -18 ${96 + ag * 16} -22 84 Z`);
  fill(m, '#3A1210'); ctx.save(); ctx.clip(m); fill(ell(0, 96 + ag * 14, 14, 8), '#B0504E'); fill('M -20 80 L 20 80 L 18 88 L -18 88 Z', '#E8DCC8'); ctx.restore();
  ctx.strokeStyle = '#3A1A14'; ctx.lineWidth = 2.5; ctx.stroke(m);
  if (o.sakal) cel(P('M -46 72 C -24 58 24 58 46 72 C 30 80 -30 80 -46 72 Z'), [{ c: o.sakal }], { L, s: 6, h: 3, line: '#2A1C16', lw: 2 });
  if (o.sarik) {
    cel(SARIK, [{ c: o.sarik }], { L, s: 20, h: 6, line: '#3A1A14', lw: 3 });
    for (const d of ['M -96 -60 C -60 -100 40 -110 100 -70', 'M -70 -120 C -30 -140 40 -144 80 -118']) stroke(d, 'rgba(60,20,16,.55)', 3);
  } else cel(SAC, [{ c: ['#2A1A14', '#140C08', '#6A4A38'] }], { L, s: 14, h: 6, line: '#0E0806', lw: 3 });
}
const EL = (x, y, r, c) => { cel(circ(x, y, r), [{ c }], { L: [0, -1], s: r * .4, h: 3, line: '#4A2418', lw: 2.5 }); };
function balikci(o) {
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(o.k, o.k); ctx.rotate(o.egim || 0);
  const L = o.L, kum = o.kumas;
  cel(P('M -40 86 L -44 160 L 44 160 L 40 86 Z'), [{ c: TEN }], { L, s: 10 });
  const GOV = P('M -62 128 C -132 144 -172 172 -182 232 L -194 600 L 194 600 L 182 232 C 172 172 132 144 62 128 Z');
  // arka kol
  for (const k of o.kollar.filter(k => k.arka)) { cel(limb(...k.ust), [{ c: kum }], { L, s: 14, h: 5, line: '#2A1C14', lw: 2.5 }); cel(limb(...k.alt), [{ c: kum }], { L, s: 12, h: 5, line: '#2A1C14', lw: 2.5 }); }
  cel(GOV, [{ c: kum }], { L, s: 30, h: 7, line: '#2A1C14', lw: 3 });
  stroke('M -42 132 L 0 210 L 42 132', '#2A1C14', 3);
  stroke('M -190 430 C -60 446 60 446 190 430', '#5A4430', 10);
  castShadow(GOV, YUZ, 0, 40, 'rgba(30,15,20,.35)');
  ctx.save(); ctx.translate(0, o.basY || 0); ctx.rotate(o.basEgim || 0); bas(o); ctx.restore();
  for (const k of o.kollar.filter(k => !k.arka)) {
    cel(limb(...k.ust), [{ c: kum }], { L, s: 14, h: 5, line: '#2A1C14', lw: 2.5 });
    cel(limb(...k.alt), [{ c: kum }], { L, s: 12, h: 5, line: '#2A1C14', lw: 2.5 });
    const [hx, hy] = k.el;
    if (k.isaret) { cel(limb(hx, hy, hx + k.isaret[0], hy + k.isaret[1], 9, 7), [{ c: TEN }], { L, s: 4, h: 2, line: '#4A2418', lw: 2.5 }); }
    EL(hx, hy, 28, TEN);
  }
  ctx.restore();
}

// ---------- yol arkadaşı (yeşil cüppe, diz çökmüş, yüz görünmez) ----------
function hizir(t) {
  const L = gunesYonu(620, 1520), YES = ['#3C6A4A', '#1E3A2A', '#9CC488', '#FFD49A'];
  ctx.save(); ctx.translate(600, 1410);
  const ust = { L, s: 34, h: 7, line: '#12221A', lw: 3.2 };
  const GOV = P('M -40 0 C -104 12 -126 84 -136 162 C -154 262 -172 316 -196 334 L 186 334 C 162 300 150 222 132 150 C 112 90 84 24 34 2 C 10 -8 -20 -8 -40 0 Z');
  cel(GOV, [{ c: YES }], ust);
  for (const d of ['M -60 60 C -90 160 -110 260 -130 330', 'M 20 40 C 30 140 40 240 30 330', 'M 80 60 C 110 160 130 260 150 330']) stroke(d, 'rgba(10,30,20,.5)', 4);
  // başlık: yüz sağa-aşağı, deliğe dönük; açıklığı yalnız koyu bir hilal
  const KAP = P('M -66 34 C -78 -42 -22 -76 32 -66 C 86 -56 108 -2 98 52 C 76 84 -44 84 -66 34 Z');
  cel(KAP, [{ c: YES }], { ...ust, s: 22 });
  fill(P('M 70 -30 C 98 -8 104 30 92 56 C 84 40 80 10 70 -30 Z'), '#0C1810');
  stroke('M -30 -40 C 0 0 20 40 30 74', 'rgba(10,30,20,.55)', 4);
  // kol ve keser
  cel(limb(84, 110, 190, 248, 44, 32), [{ c: YES }], { ...ust, s: 18 });
  ctx.save(); ctx.translate(204, 262); ctx.rotate(.5);
  fill('M -6 -10 L 6 -10 L 10 90 L -2 90 Z', '#7A5230'); stroke('M -6 -10 L 6 -10 L 10 90 L -2 90 Z', '#2A160A', 2.5);
  fill('M -26 84 L 30 80 L 34 100 L -24 104 Z', '#8E96A0'); stroke('M -26 84 L 30 80 L 34 100 L -24 104 Z', '#2A2E34', 2.5);
  fill('M -24 100 L 34 96 L 34 100 L -24 104 Z', 'rgba(255,230,180,.9)');
  ctx.restore();
  EL(206, 262, 24, ['#A86E4A', '#6A3E2A', '#F0B884']);
  ctx.restore();
}

// ---------- Hz. Mûsâ (arkadan, kapüşonlu, asalı; yüz görünmez) ----------
function musa(t) {
  const L = gunesYonu(200, 1300), KAH = ['#6E5442', '#36261C', '#A8845E', '#FFCC90'];
  const uzan = 1;
  ctx.save(); ctx.translate(196, 1186);
  const ust = { L, s: 40, h: 8, line: '#1E140E', lw: 3.4 };
  // asa (sol elde)
  cel(limb(-236, -140, -246, 820, 12, 14), [{ c: ['#7A5434', '#3E2A18', '#E8B47A'] }], { L, s: 8, h: 4, line: '#1E140E', lw: 2.5 });
  const CUB = P('M -62 22 C -152 60 -232 112 -252 202 C -272 302 -282 600 -302 820 L 332 820 C 322 600 302 302 272 202 C 252 122 172 60 72 22 Z');
  cel(CUB, [{ c: KAH }, { p: 'M -40 0 L 40 0 L 60 820 L -60 820 Z', c: ['#5E4636', '#2E2016', '#987452', '#FFC488'] }], ust);
  for (const d of ['M -150 220 C -170 400 -180 600 -190 820', 'M 160 230 C 180 420 190 620 200 820', 'M -20 240 C -26 450 -30 650 -34 820']) stroke(d, 'rgba(20,12,8,.5)', 4);
  // başlık (arkadan)
  const KAP = P('M -120 150 C -112 70 -98 0 -70 -40 C -48 -70 -14 -84 6 -90 C 30 -80 66 -64 88 -30 C 112 10 124 80 132 150 C 60 176 -50 176 -120 150 Z');
  cel(KAP, [{ c: KAH }], { ...ust, s: 26 });
  for (const d of ['M 6 -86 C -6 -20 -12 60 -20 160', 'M -60 -30 C -80 40 -90 100 -96 150', 'M 70 -20 C 90 40 100 100 104 156']) stroke(d, 'rgba(20,12,8,.5)', 4);
  // sol el asada
  cel(limb(-244, 196, -238, 250, 40, 34), [{ c: KAH }], { ...ust, s: 14 });
  EL(-236, 262, 30, ['#B07650', '#6E3E2A', '#FFC48E']);
  // sağ kol yol arkadaşına uzanır (itiraz)
  cel(limb(222, 176, lerp(260, 372, uzan), lerp(300, 278, uzan), 66, 46), [{ c: KAH }], { ...ust, s: 22 });
  ctx.save(); ctx.translate(lerp(262, 398, uzan), lerp(310, 290, uzan)); ctx.rotate(-.35);
  const ELP = P('M -26 -26 C -6 -34 18 -30 30 -18 L 62 -30 C 70 -30 72 -22 66 -18 L 38 -4 L 70 0 C 78 2 78 10 70 12 L 38 12 L 62 24 C 68 28 66 36 58 34 L 30 26 C 20 36 -10 38 -26 26 Z');
  cel(ELP, [{ c: ['#B07650', '#6E3E2A', '#FFC48E'] }], { L: [L[0], L[1]], s: 10, h: 4, line: '#4A2418', lw: 2.5 });
  ctx.restore();
  ctx.restore();
}

// ---------- su: delik, havuz, fışkırma ----------
function su(t, on) {
  const HX = 800, HY = 1690;
  if (!on) {
    ctx.save(); ctx.globalAlpha = .6;
    const HV = P(`M ${HX - 250} ${HY + 60} C ${HX - 200} ${HY - 20} ${HX + 120} ${HY - 40} ${HX + 200} ${HY + 10} C ${HX + 260} ${HY + 60} ${HX + 120} ${HY + 130} ${HX - 60} ${HY + 130} C ${HX - 200} ${HY + 126} ${HX - 280} ${HY + 100} ${HX - 250} ${HY + 60} Z`); const hg = ctx.createLinearGradient(0, HY - 40, 0, HY + 130); hg.addColorStop(0, '#F0B488'); hg.addColorStop(1, '#6FA8BC'); fill(HV, hg); ctx.globalAlpha = .9; ctx.save(); ctx.clip(HV); for (let i = 0; i < 7; i++) stroke(`M ${HX - 200 + i * 50} ${HY + 20 + (i % 3) * 30} l ${40 + (i % 2) * 30} -4`, 'rgba(255,214,160,.8)', 3); ctx.restore();
    ctx.restore();
    for (let i = 0; i < 5; i++) { const k = (t * .6 + i / 5) % 1; ctx.save(); ctx.globalAlpha = (1 - k) * .7; stroke(ell(HX, HY + 6, 40 + k * 170, 10 + k * 46), '#CFF2F8', 2.5); ctx.restore(); }
    fill(P(`M ${HX - 34} ${HY} L ${HX - 20} ${HY - 10} L ${HX - 4} ${HY - 6} L ${HX + 10} ${HY - 14} L ${HX + 34} ${HY - 4} L ${HX + 26} ${HY + 10} L ${HX - 10} ${HY + 14} Z`), '#0E1A20');
    for (const [dx, dy, a] of [[-60, -20, .4], [50, 30, -.6], [-30, 40, 1.2], [70, -10, .9]]) { ctx.save(); ctx.translate(HX + dx, HY + dy); ctx.rotate(a); fill('M -14 -3 L 14 -2 L 12 3 L -12 4 Z', '#C9965E'); ctx.restore(); }
    return;
  }
  // fışkırma: hafif eğik ana fıskı + iki ince yan fıskı, uçlarında köpük
  const tq = Math.floor(t * 12) / 12;
  for (const [a, h, w] of [[.32, 130, 9], [-.42, 110, 8], [.06, 215, 17]]) {
    const hh = h * (1 + Math.sin(tq * 9 + a * 7) * .06), tx = HX + Math.sin(a) * hh, ty = HY - Math.cos(a) * hh;
    const p = P(`M ${HX - w} ${HY} C ${HX - w * 1.2} ${HY - hh * .4} ${tx - w * .9 - 6} ${ty + hh * .25} ${tx - w * .5} ${ty} L ${tx + w * .5} ${ty} C ${tx + w * .9 + 6} ${ty + hh * .25} ${HX + w * 1.2} ${HY - hh * .4} ${HX + w} ${HY} Z`);
    cel(p, [{ c: ['#A8DEEA', '#62A4BA', '#F4FFFF'] }], { L: [-.3, -1], s: w * .6, h: 3, line: 'rgba(70,140,160,.7)', lw: 2 });
    for (const [dx, dy, rr] of [[0, 0, w * 1.3], [-w, w * .6, w * .9], [w, w * .5, w], [0, -w, w * .8]]) fill(circ(tx + dx, ty + dy, rr * (1 + Math.sin(tq * 11 + dx) * .12)), 'rgba(242,252,255,.95)');
  }
  const r = rng(Math.floor(t * 12) + 3);
  for (let i = 0; i < 22; i++) { const a = (r() - .5) * 1.6, d = 120 + r() * 260; fill(circ(HX + Math.sin(a) * d, HY - Math.cos(a) * d * .9 + r() * 40, 3 + r() * 7), r() < .5 ? '#DFF6FA' : '#8ACADC'); }
}

// ---------- s04: anahtar an ----------
const ALT_S04 = [['AMA', 0, .5], ['GEMİNİN', .5, 1.0], ['DELİNDİĞİNİ', 1.0, 1.7], ['GÖRÜNCE', 1.7, 2.2], ['DAYANAMADI', 2.2, 3.2, 1],
  ['BOĞULMASINDAN', 3.4, 4.3], ['KORKTU', 4.3, 5.2, 1], ['NEDEN', 5.4, 6.1], ['YAPTIĞINI', 6.1, 6.8], ['SORDU', 6.8, 8]];
function s04(t) {
  const tq = Math.floor(t * 12) / 12;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(GOKDENIZ, 0, 0);
  ctx.drawImage(TEKNE, 0, 0);
  direk();
  // balıkçılar: yaşlı (sarıklı, sakallı) deliği gösterir; genç elleri başında
  balikci({ x: 448, y: 1046, k: .4, L: gunesYonu(448, 1046), kumas: ['#4E6676', '#28384A', '#A8C2CC', '#FFD49A'], sarik: null, sakal: null,
    gx: 4, gy: 6, kas: 1, agiz: .8, ir: 8, basEgim: .08 + Math.sin(tq * 5) * .02,
    kollar: [{ ust: [-170, 190, -214, 40, 40, 32], alt: [-214, 40, -130, -40, 32, 26], el: [-118, -50] }, { ust: [170, 190, 214, 40, 40, 32], alt: [214, 40, 130, -40, 32, 26], el: [118, -50] }] });
  balikci({ x: 828, y: 1012, k: .44, L: gunesYonu(828, 1012), kumas: ['#8A7656', '#4A3C2A', '#E8CC98', '#FFD49A'], sarik: ['#A8473A', '#5E2620', '#F0907A'], sakal: ['#5E544E', '#2E2826', '#A89C90'],
    gx: -6, gy: 7, kas: .8, agiz: .6, ir: 8, basEgim: -.1, basY: 4,
    kollar: [{ ust: [-168, 200, -250, 330, 42, 34], alt: [-250, 330, -330, 440, 34, 28], el: [-336, 452], isaret: [-40, 56] }, { ust: [170, 200, 236, 300, 42, 34], alt: [236, 300, 246, 170, 34, 28], el: [246, 160] }] });
  // oturak (balıkçıların önünde)
  fill('M 196 1226 L 884 1226 L 896 1250 L 184 1250 Z', '#A86E40'); fill('M 184 1250 L 896 1250 L 896 1284 L 184 1284 Z', '#4A2C18');
  stroke('M 196 1226 L 884 1226', 'rgba(255,214,150,.8)', 2.5); stroke('M 184 1250 L 896 1250 L 896 1284 L 184 1284 Z', '#1E1008', 3);
  fill('M 622 1226 L 660 1226 L 662 1250 L 620 1250 Z', '#3A2414');
  su(t, false);
  hizir(t);
  su(t, true);
  musa(t);
  // ışık: güneşten sıcak süzme + bloom, vinyet, ton, gren
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  let g = ctx.createRadialGradient(GUNES[0], GUNES[1], 20, GUNES[0], GUNES[1], 900); g.addColorStop(0, 'rgba(255,190,120,.35)'); g.addColorStop(1, 'rgba(255,150,90,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  const bx = BLOOM.getContext('2d'); bx.clearRect(0, 0, 270, 480); bx.filter = 'brightness(.62) contrast(3.4)'; bx.drawImage(cv, 0, 0, 270, 480); bx.filter = 'none';
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .35; ctx.filter = 'blur(12px)'; ctx.drawImage(BLOOM, 0, 0, W, H); ctx.globalAlpha = .25; ctx.filter = 'blur(44px)'; ctx.drawImage(BLOOM, 0, 0, W, H); ctx.restore();
  g = ctx.createRadialGradient(600, 1000, 420, 540, 1000, 1300); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,4,6,.62)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,150,80,.16)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  const r = rng(Math.floor(t * FPS) * 7 + 3);
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .08; ctx.translate(-r() * 256, -r() * 256);
  ctx.fillStyle = ctx.createPattern(GREN, 'repeat'); ctx.fillRect(0, 0, W + 256, H + 256); ctx.restore();
  altyazi(t, ALT_S04, 700);
}

window.DURATION = 8;
const fontlar = [new FontFace('Montserrat', 'url(../../../assets/fonts/Montserrat-BlackItalic.ttf)', { style: 'italic', weight: '900' })];
Promise.all(fontlar.map(f => f.load().then(x => document.fonts.add(x)))).then(() => {
  GREN = grenKatmani(99); BLOOM = document.createElement('canvas'); BLOOM.width = 270; BLOOM.height = 480;
  boyaGokDeniz(); boyaTekne();
  window.renderFrame = f => s04(f / FPS);
  s04(0); window.ready = true;
});
