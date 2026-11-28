// Sonradan Anladık · Bölüm 02 · 9 sahne + zaman çizelgesi + altyazı. Çizim parçaları sahne.js ve assets/lib/cel.js'te.
// Kural: Hz. Mûsâ ve yol arkadaşı daima arkadan/siluet; yüz yok. Video sessiz; altyazı zamanları okuma hızına göre tahmini.
let TAHTA, KUMSAL;
const SURE = 45;

// ---------- ortak: kamera, güneş parlaması, son işlem ----------
function kam(s, cx, cy, sars = [0, 0]) {
  cx = cl(cx, 540 / s, 1080 - 540 / s); cy = cl(cy, 960 / s, 1920 - 960 / s);
  ctx.setTransform(s, 0, 0, s, 540 - cx * s + sars[0], 960 - cy * s + sars[1]);
}
function gunesParla(a = .35) {
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const g = ctx.createRadialGradient(GUNES[0], GUNES[1], 20, GUNES[0], GUNES[1], 900); g.addColorStop(0, `rgba(255,190,120,${a})`); g.addColorStop(1, 'rgba(255,150,90,0)');
  ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400); ctx.restore();
}
function son(t, o = {}) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const bx = BLOOM.getContext('2d'); bx.clearRect(0, 0, 270, 480); bx.filter = 'brightness(.62) contrast(3.4)'; bx.drawImage(cv, 0, 0, 270, 480); bx.filter = 'none';
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .33; ctx.filter = 'blur(12px)'; ctx.drawImage(BLOOM, 0, 0, W, H); ctx.globalAlpha = .22; ctx.filter = 'blur(44px)'; ctx.drawImage(BLOOM, 0, 0, W, H); ctx.restore();
  if (o.sepya) { const k = document.createElement('canvas'); k.width = W; k.height = H; const kx = k.getContext('2d'); kx.filter = 'sepia(.55) saturate(.85) brightness(1.04) contrast(.92)'; kx.drawImage(cv, 0, 0); ctx.drawImage(k, 0, 0); }
  let g = ctx.createRadialGradient(560, 1000, 420, 540, 1000, 1300);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, o.sepya ? 'rgba(255,240,215,.75)' : 'rgba(10,4,6,.62)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,150,80,.16)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  const r = rng(Math.floor(t * FPS) * 7 + 3);
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .08; ctx.translate(-r() * 256, -r() * 256);
  ctx.fillStyle = ctx.createPattern(GREN, 'repeat'); ctx.fillRect(0, 0, W + 256, H + 256); ctx.restore();
}

// ---------- s01 plakası: tekne döşemesi yakın ----------
function boyaTahta() {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const b = c.getContext('2d'); const r = rng(31);
  b.fillStyle = '#24150C'; b.fillRect(0, 0, W, H);
  for (let k = -1; k < 12; k++) {
    const y = -40 + k * 190, ton = r();
    b.fillStyle = `rgb(${104 + ton * 24},${70 + ton * 14},${44 + ton * 8})`; b.fillRect(-10, y + 7, W + 20, 176);
    b.save(); b.beginPath(); b.rect(-10, y + 7, W + 20, 176); b.clip();
    for (let i = 0; i < 16; i++) {
      const yy = y + 14 + r() * 162; b.strokeStyle = `rgba(${r() < .5 ? '40,22,10' : '190,130,80'},${.18 + r() * .25})`; b.lineWidth = 1 + r() * 2.5;
      b.beginPath(); b.moveTo(-10, yy); for (let x = 0; x <= W + 10; x += 60) b.lineTo(x, yy + Math.sin(x * .01 + i) * (3 + r() * 6)); b.stroke();
    }
    if (r() < .7) { const kx = 100 + r() * 880, ky = y + 50 + r() * 90; b.fillStyle = 'rgba(40,20,10,.55)'; b.fill(ell(kx, ky, 22 + r() * 16, 9 + r() * 5)); b.strokeStyle = 'rgba(40,20,10,.4)'; b.lineWidth = 2; b.stroke(ell(kx, ky, 34, 15)); }
    b.restore();
    b.fillStyle = 'rgba(255,200,140,.28)'; b.fillRect(-10, y + 7, W + 20, 3);
    for (const x of [70, 1010]) for (const dy of [40, 140]) { b.fillStyle = '#1A100A'; b.fill(circ(x, y + dy, 7)); b.fillStyle = 'rgba(255,220,170,.5)'; b.fill(circ(x - 2, y + dy - 2, 2.5)); }
  }
  let g = b.createLinearGradient(1080, 0, 0, 1920); g.addColorStop(0, 'rgba(255,190,120,.35)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,4,2,.55)');
  b.fillStyle = g; b.fillRect(0, 0, W, H);
  TAHTA = c;
}
const KESER_ANI = [.55, 1.45];
function kolAci(t) {
  const ust = 2.62, vur = 2.309; let a = ust;
  for (const ts of KESER_ANI) {
    if (t >= ts - .16 && t < ts) a = lerp(ust, vur, Math.pow((t - (ts - .16)) / .16, 2));
    else if (t >= ts && t < ts + .1) a = vur;
    else if (t >= ts + .1 && t < ts + .45) a = lerp(vur, ust, ease((t - ts - .1) / .35));
  }
  return a;
}
const OMUZ = [1250, 380], KOL = 820, KESER_K = 1.4;
function keserUcu(a, S) { const x = 214 * KESER_K, y = 86 * KESER_K; return [S[0] + KOL * Math.cos(a) + x * Math.cos(a) - y * Math.sin(a), S[1] + KOL * Math.sin(a) + x * Math.sin(a) + y * Math.cos(a)]; }
function s01(t) {
  const [HX, HY] = keserUcu(2.309, OMUZ);
  let sx = 0, sy = 0;
  for (const ts of KESER_ANI) if (t > ts) { const d = t - ts, a = 16 * Math.exp(-d * 16); sx += a * Math.sin(d * 90); sy += a * Math.cos(d * 70); }
  kam(lerp(1.06, 1.12, ease(t / 3)), 540, 1060, [sx, sy]);
  ctx.drawImage(TAHTA, 0, 0);
  // çatlak ve delik
  if (t > KESER_ANI[0]) {
    const k = t > KESER_ANI[1] ? 1 : .45;
    for (const d of ['M 0 0 L -40 -10 L -70 8 L -120 -4', 'M 0 0 L 36 8 L 64 -6 L 118 6', 'M 0 0 L -10 22 L 6 40']) { ctx.save(); ctx.translate(HX, HY); ctx.scale(k, k); stroke(d, '#140A06', 5); ctx.restore(); }
  }
  if (t > KESER_ANI[1]) {
    const su0 = ss(1.75, 2.6, t);
    ctx.save(); ctx.globalAlpha = su0; su(t, false, HX, HY + 6, .9); ctx.restore();
    fill(P(`M ${HX - 40} ${HY} L ${HX - 22} ${HY - 14} L ${HX - 4} ${HY - 8} L ${HX + 12} ${HY - 18} L ${HX + 40} ${HY - 4} L ${HX + 30} ${HY + 14} L ${HX - 12} ${HY + 18} Z`), '#0A1216');
    if (su0 > 0) su(t, true, HX, HY + 4, .9, su0 * .75);
  }
  // kıymıklar
  KESER_ANI.forEach((ts, i) => {
    if (t < ts || t > ts + .8) return;
    const d = t - ts, r = rng(40 + i);
    for (let j = 0; j < 16; j++) {
      const vx = (r() - .5) * 900, vy = -400 - r() * 700, rot = (r() - .5) * 30;
      const x = HX + vx * d, y = HY + vy * d + 1400 * d * d;
      ctx.save(); ctx.globalAlpha = 1 - d / .8; ctx.translate(x, y); ctx.rotate(rot * d + j);
      fill(`M -${8 + j % 3 * 4} -2 L ${10 + j % 4 * 3} -1 L ${8 + j % 4 * 3} 3 L -${6 + j % 3 * 4} 3 Z`, j % 2 ? '#D8A266' : '#8A5A34'); ctx.restore();
    }
    ctx.save(); ctx.globalAlpha = .5 * (1 - d / .8); fill(circ(HX, HY - 20 - d * 60, 30 + d * 140), 'rgba(220,180,140,.35)'); ctx.restore();
  });
  // yeşil kol ve keser (yol arkadaşının; yüz kadraj dışında)
  const tq = Math.floor(t * 24) / 24, a = kolAci(tq);
  const cik = ss(2.15, 2.8, t), S = [OMUZ[0] + cik * 700, OMUZ[1] - cik * 300];
  const Hx = S[0] + KOL * Math.cos(a), Hy = S[1] + KOL * Math.sin(a);
  const L = [.6, -.8];
  cel(limb(S[0], S[1], Hx, Hy, 92, 66), [{ c: YES }], { L, s: 30, h: 8, line: '#12221A', lw: 4 });
  for (const f of [.3, .55, .8]) stroke(`M ${lerp(S[0], Hx, f) - 30} ${lerp(S[1], Hy, f) - 30} l 50 50`, 'rgba(10,30,20,.45)', 4);
  ctx.save(); ctx.translate(Hx, Hy); ctx.rotate(a); ctx.scale(KESER_K, KESER_K);
  cel(P('M -10 -11 L 190 -9 L 190 9 L -10 11 Z'), [{ c: ['#7A5230', '#3E2614', '#E0A870'] }], { L: [0, -1], s: 6, h: 3, line: '#2A160A', lw: 3 });
  cel(P('M 168 -14 L 210 -16 C 222 10 226 50 214 86 L 186 82 C 194 50 190 14 168 8 Z'), [{ c: ['#8E96A0', '#4A5058', '#F2F4F6'] }], { L: [0, -1], s: 8, h: 4, line: '#1E2228', lw: 3 });
  stroke('M 188 82 L 214 86', 'rgba(255,240,200,.95)', 4);
  ctx.restore();
  EL(Hx, Hy, 40, ELRENK);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

// ---------- yandan tekne (s02, s06, s07, s09) ----------
function tekneYan(o) {
  const L = o.L || gunesYonu(o.x, o.y), lw = 2.6 / o.k;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(o.k, o.k); ctx.rotate(o.egim || 0);
  const AH = ['#5E3B22', '#2E1C10', '#E8A868'];
  stroke('M 22 -690 L -410 -76', 'rgba(30,18,10,.85)', lw * .8); stroke('M 22 -690 L 424 -96', 'rgba(30,18,10,.85)', lw * .8);
  cel(limb(20, -30, 24, -720, 13, 8), [{ c: AH }], { L, s: 6, h: 3, line: '#1E1008', lw });
  if (o.yelken === 'acik') {
    const Y = P('M -250 -650 L 290 -650 C 340 -470 330 -310 290 -160 L -230 -160 C -280 -310 -290 -470 -250 -650 Z');
    const lay = [{ c: ['#E8D6B0', '#A8946E', '#FFF4D8'] }];
    if (o.yama) lay.push({ p: 'M -150 -560 h 110 v 120 h -110 Z', c: ['#C8AE80', '#8A7450', '#F4DCB0'] }, { p: 'M 120 -360 h 90 v 110 h -90 Z', c: ['#BFA078', '#806A48', '#EED4A8'] });
    cel(Y, lay, { L, s: 30, h: 8, line: '#3A2A1A', lw });
    for (const x of [-120, 20, 160]) stroke(`M ${x} -640 C ${x + 16} -480 ${x + 16} -320 ${x} -170`, 'rgba(80,60,40,.35)', lw * .8);
    cel(P('M -270 -660 L 310 -660 L 310 -644 L -270 -644 Z'), [{ c: AH }], { L, s: 4, line: '#1E1008', lw: lw * .8 });
  } else {
    cel(P('M -240 -652 L 300 -652 L 300 -640 L -240 -640 Z'), [{ c: AH }], { L, s: 4, line: '#1E1008', lw: lw * .8 });
    cel(P('M -230 -640 L 290 -640 C 296 -616 270 -606 240 -604 C 200 -590 150 -592 120 -606 C 80 -590 20 -590 0 -606 C -40 -590 -100 -590 -120 -606 C -160 -592 -220 -596 -230 -640 Z'), [{ c: ['#C9B48E', '#8A7558', '#FFE2B0'] }], { L, s: 10, h: 4, line: '#3A2A1A', lw: lw * .8 });
  }
  if (o.insan) {
    for (const [x, sarik] of [[230, 1], [320, 0]]) {
      cel(limb(x, -20, x, -100, 30, 26), [{ c: ['#7A6A50', '#3E3426', '#E8C898'] }], { L, s: 10, h: 5, line: '#1E140E', lw });
      cel(circ(x, -132, 26), [{ c: TEN }], { L, s: 10, h: 5, line: '#3A1A10', lw });
      if (sarik) cel(P(`M ${x - 28} -132 C ${x - 30} -170 ${x + 30} -170 ${x + 28} -132 C ${x + 10} -146 ${x - 10} -146 ${x - 28} -132 Z`), [{ c: ['#A8473A', '#5E2620', '#F0907A'] }], { L, s: 6, h: 3, line: '#3A1A10', lw });
      else cel(P(`M ${x - 26} -134 C ${x - 28} -164 ${x + 28} -164 ${x + 26} -134 C ${x + 10} -146 ${x - 10} -146 ${x - 26} -134 Z`), [{ c: ['#2A1A14', '#140C08', '#6A4A38'] }], { L, s: 6, h: 3, line: '#0E0806', lw });
    }
    for (const [x, R, asa] of [[-300, KAH, 1], [-200, YES, 0]]) {
      if (asa) cel(limb(x - 34, -10, x - 44, -250, 6, 5), [{ c: ['#7A5434', '#3E2A18', '#E8B47A'] }], { L, s: 3, h: 2, line: '#1E140E', lw });
      cel(P(`M ${x - 46} -20 C ${x - 50} -70 ${x - 42} -108 ${x - 26} -118 C ${x - 32} -146 ${x - 20} -172 ${x + 2} -176 C ${x + 24} -172 ${x + 34} -146 ${x + 28} -118 C ${x + 44} -108 ${x + 50} -70 ${x + 46} -20 Z`), [{ c: R }], { L, s: 12, h: 6, line: '#1E140E', lw });
      stroke(`M ${x - 24} -118 C ${x - 8} -110 ${x + 10} -110 ${x + 26} -118`, 'rgba(10,8,6,.5)', lw);
    }
  }
  const GOV = P('M -420 -80 C -330 -20 300 -20 430 -100 C 410 -10 330 70 200 80 L -230 80 C -340 70 -400 10 -420 -80 Z');
  cel(GOV, [{ c: ['#5A3A24', '#2A180C', '#E6A868'] }], { L, s: 26, h: 7, line: '#1E1008', lw });
  ctx.save(); ctx.clip(GOV); for (const y of [-20, 20, 56]) stroke(`M -440 ${y - 30} C -300 ${y + 10} 300 ${y + 10} 450 ${y - 40}`, 'rgba(20,10,4,.6)', lw * .9); ctx.restore();
  stroke('M -420 -80 C -330 -20 300 -20 430 -100', 'rgba(255,214,150,.8)', lw * 1.2);
  if (o.yama) { fill('M 60 -16 h 90 v 46 h -90 Z', '#9A6A40'); stroke('M 60 -16 h 90 v 46 h -90 Z', '#1E1008', lw * .9); for (const [x, y] of [[68, -8], [142, -8], [68, 22], [142, 22]]) fill(circ(x, y, 3.5), '#1A100A'); }
  if (!o.kara) {
    const p = new Path2D(); p.moveTo(-600, 200);
    for (let x = -600; x <= 600; x += 20) p.lineTo(x, 36 + Math.sin(x * .03 + (o.dalga || 0)) * 7);
    p.lineTo(600, 200); p.closePath();
    fill(p, 'rgba(52,80,108,.95)');
    const q = new Path2D(); for (let x = -600; x <= 600; x += 20) { const y = 36 + Math.sin(x * .03 + (o.dalga || 0)) * 7; x === -600 ? q.moveTo(x, y) : q.lineTo(x, y); }
    stroke(q, 'rgba(230,240,240,.75)', lw);
  }
  ctx.restore();
}
function savasGemisi(x, y, k, L = [0, -1]) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); const lw = 2.6 / k;
  cel(limb(0, -40, 0, -560, 12, 9), [{ c: ['#3A2630', '#1C1218', '#C07050'] }], { L, s: 5, h: 3, line: '#0E080C', lw });
  cel(P('M -220 -520 L 220 -520 L 240 -140 L -240 -140 Z'), [{ c: ['#7A1E24', '#40101A', '#E0705A'] }], { L, s: 20, h: 6, line: '#1E0A0E', lw });
  cel(circ(0, -330, 64), [{ c: ['#C9963A', '#7A5618', '#FFE6A0'] }], { L, s: 10, h: 4, line: '#3A2608', lw });
  fill(P('M -24 -350 L 0 -390 L 24 -350 L 12 -300 L -12 -300 Z'), '#7A1E24');
  fill(P('M 4 -560 L 70 -580 L 4 -600 Z'), '#B0202A');
  const GOV = P('M -360 -110 C -260 -60 260 -60 380 -130 C 370 -40 300 40 180 50 L -200 50 C -300 40 -350 -20 -360 -110 Z');
  cel(GOV, [{ c: ['#3A2630', '#1C1218', '#B86A50'] }], { L, s: 22, h: 6, line: '#0E080C', lw });
  for (let i = -5; i <= 5; i++) stroke(`M ${i * 56} -40 l -30 90`, 'rgba(20,10,14,.7)', lw * 1.2);
  for (let i = -4; i <= 4; i++) { stroke(`M ${i * 60} -80 L ${i * 60} -190`, '#2A1A20', lw * 1.1); fill(P(`M ${i * 60 - 7} -190 L ${i * 60} -212 L ${i * 60 + 7} -190 Z`), '#9AA0A8'); fill(circ(i * 60, -96, 12), '#2A1A20'); }
  ctx.restore();
}

// ---------- s02: tekne, geniş plan ----------
function s02(t) {
  kam(lerp(1, 1.06, ease(t / 3)), 560, 1000);
  ctx.drawImage(GOKDENIZ, 0, 0);
  tekneYan({ x: 520, y: 1160 + Math.sin(t * 2) * 6, k: .92, egim: Math.sin(t * 1.6) * .012, yelken: 'sarili', insan: true, dalga: t * 3 });
  gunesParla(.3);
}

// ---------- s03 plakası ve sahnesi: hatıra, kumsalda yürüyüş ----------
function boyaKumsal() {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const b = c.getContext('2d'); const r = rng(77);
  let g = b.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, '#E9CDA4'); g.addColorStop(1, '#F6DDB0'); b.fillStyle = g; b.fillRect(0, 0, W, 800);
  g = b.createRadialGradient(560, 640, 10, 560, 640, 500); g.addColorStop(0, 'rgba(255,248,220,.95)'); g.addColorStop(.2, 'rgba(255,236,190,.6)'); g.addColorStop(1, 'rgba(255,220,170,0)'); b.fillStyle = g; b.fillRect(0, 0, W, 800);
  g = b.createLinearGradient(0, 780, 0, 960); g.addColorStop(0, '#A9BDB0'); g.addColorStop(1, '#C9CDB0'); b.fillStyle = g; b.fillRect(0, 780, W, 200);
  for (let i = 0; i < 70; i++) { const y = 790 + r() * 150, x = r() * W, w = 20 + r() * 60; b.strokeStyle = `rgba(255,250,235,${.3 + r() * .4})`; b.lineWidth = 2; b.beginPath(); b.moveTo(x - w, y); b.quadraticCurveTo(x, y - 4, x + w, y); b.stroke(); }
  const KUM = P('M 0 980 C 300 950 700 900 1080 900 L 1080 1920 L 0 1920 Z');
  g = b.createLinearGradient(0, 900, 0, H); g.addColorStop(0, '#D9BA88'); g.addColorStop(.12, '#E9CDA0'); g.addColorStop(1, '#C8A070'); b.fillStyle = g; b.fill(KUM);
  b.save(); b.clip(KUM); b.fillStyle = 'rgba(150,120,90,.35)'; b.fill(P('M 0 980 C 300 950 700 900 1080 900 L 1080 960 C 700 960 300 1010 0 1050 Z'));
  for (let i = 0; i < 2600; i++) { const x = r() * W, y = 900 + Math.pow(r(), .8) * 1020; b.fillStyle = `rgba(${r() < .5 ? '120,90,60' : '255,240,210'},${.12 + r() * .2})`; b.fillRect(x, y, 1 + (y - 900) / 600, 1 + (y - 900) / 600); }
  b.restore();
  KUMSAL = c;
}
function s03(t) {
  kam(lerp(1.02, 1.08, ease(t / 8)), 540, 1050);
  ctx.drawImage(KUMSAL, 0, 0);
  // köpük çizgisi: dalga gelip gider
  const dg = Math.sin(t * 1.4) * 12;
  ctx.save(); ctx.globalAlpha = .85; stroke(`M 0 ${984 + dg} C 300 ${954 + dg} 700 ${904 + dg} 1080 ${904 + dg}`, '#FFF8EA', 5); ctx.restore();
  const yurur = (x0, y0, x1, y1, k0, k1, faz0) => { const f = ease(cl(t / 8)); return { x: lerp(x0, x1, f), y: lerp(y0, y1, f), k: lerp(k0, k1, f), faz: t * 6.5 + faz0 }; };
  const A = yurur(440, 1260, 485, 1120, .42, .3, 0), B = yurur(612, 1280, 600, 1132, .4, .29, 1.6);
  // ayak izleri: kameraya doğru uzanan iki iz çizgisi
  for (const [p, sx0] of [[A, 420], [B, 640]]) {
    for (let i = 0; i < 18; i++) {
      const f = i / 18, x = lerp(p.x, sx0 + (sx0 - 540) * .6, f), y = lerp(p.y + 820 * p.k, 2000, f), s = lerp(p.k, .9, f);
      if (y > 1960) continue;
      fill(ell(x + (i % 2 ? 26 : -26) * s, y, 16 * s, 26 * s), 'rgba(120,86,56,.42)');
    }
    // uzun gölge kameraya doğru
    ctx.save(); ctx.globalAlpha = .22; fill(P(`M ${p.x - 70 * p.k} ${p.y + 830 * p.k} L ${p.x + 70 * p.k} ${p.y + 830 * p.k} L ${p.x + 200 * p.k} ${p.y + 830 * p.k + 520} L ${p.x - 120 * p.k} ${p.y + 830 * p.k + 520} Z`), '#5A3A22'); ctx.restore();
  }
  yolcu({ tip: 'hizir', x: B.x, y: B.y, k: B.k, yuru: B.faz, L: [0, -1] });
  yolcu({ tip: 'musa', x: A.x, y: A.y, k: A.k, yuru: A.faz, L: [0, -1] });
}

// ---------- s04: anahtar an (tekne içi) ----------
function s04(t) {
  const tq = Math.floor(t * 12) / 12;
  kam(lerp(1, 1.06, ease(t / 8)), 560, 1000);
  ctx.drawImage(GOKDENIZ, 0, 0);
  ctx.drawImage(TEKNE, 0, 0);
  direk();
  const panik = ss(.2, 1, t);
  balikci({ x: 448, y: 1046 - Math.abs(Math.sin(tq * 6)) * 6, k: .4, L: gunesYonu(448, 1046), kumas: ['#4E6676', '#28384A', '#A8C2CC', '#FFD49A'],
    gx: 4, gy: 6, kas: panik, agiz: lerp(-1, .8, panik), ir: 8, basEgim: .08 + Math.sin(tq * 5) * .02, yama: [[-120, 300, 60, 50, '#5E7A6A']],
    kollar: [{ ust: [-170, 190, -214, 40, 40, 32], alt: [-214, 40, -130, -40, 32, 26], el: [-118, -50] }, { ust: [170, 190, 214, 40, 40, 32], alt: [214, 40, 130, -40, 32, 26], el: [118, -50] }] });
  const isr = Math.sin(tq * 7) * 10;
  balikci({ x: 828, y: 1012, k: .44, L: gunesYonu(828, 1012), kumas: ['#8A7656', '#4A3C2A', '#E8CC98', '#FFD49A'], sarik: ['#A8473A', '#5E2620', '#F0907A'], sakal: ['#5E544E', '#2E2826', '#A89C90'],
    gx: -6, gy: 7, kas: .8 * panik, agiz: lerp(-1, .6, panik), ir: 8, basEgim: -.1, basY: 4, yama: [[60, 330, 70, 60, '#6E5E44']],
    kollar: [{ ust: [-168, 200, -250, 330, 42, 34], alt: [-250, 330, -330, 440 + isr, 34, 28], el: [-336, 452 + isr], isaret: [-40, 56] }, { ust: [170, 200, 236, 300, 42, 34], alt: [236, 300, 246, 170, 34, 28], el: [246, 160] }] });
  fill('M 196 1226 L 884 1226 L 896 1250 L 184 1250 Z', '#A86E40'); fill('M 184 1250 L 896 1250 L 896 1284 L 184 1284 Z', '#4A2C18');
  stroke('M 196 1226 L 884 1226', 'rgba(255,214,150,.8)', 2.5); stroke('M 184 1250 L 896 1250 L 896 1284 L 184 1284 Z', '#1E1008', 3);
  fill('M 622 1226 L 660 1226 L 662 1250 L 620 1250 Z', '#3A2414');
  su(t, false);
  hizir();
  su(t, true, 800, 1690, 1, lerp(.75, 1, ss(0, 2, t)));
  yolcu({ tip: 'musa', x: 196, y: 1186, k: 1, uzan: ss(1.9, 2.5, tq) });
  gunesParla(.35);
}

// ---------- s05: yol ayrımı, gün batımı (siluet) ----------
function s05(t) {
  kam(lerp(1, 1.04, ease(t / 3)), 540, 1000);
  ctx.drawImage(GOKDENIZ, 0, 0);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(255,150,110,.55)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  const YER = P('M 0 1170 C 220 1140 420 1180 600 1166 C 800 1150 960 1186 1080 1172 L 1080 1920 L 0 1920 Z');
  fill(YER, '#1E1418'); stroke('M 0 1170 C 220 1140 420 1180 600 1166 C 800 1150 960 1186 1080 1172', 'rgba(255,170,100,.7)', 3);
  const r = rng(9); for (let i = 0; i < 40; i++) { const x = r() * W, y = 1160 + Math.sin(x * .01) * 12; stroke(`M ${x} ${y + 8} l ${(r() - .5) * 10} ${-14 - r() * 20}`, '#1E1418', 3); }
  fill(P('M 420 1920 L 660 1920 L 556 1236 L 528 1236 Z'), '#4A3428');
  fill(P('M 528 1240 L 552 1240 L 250 1166 L 236 1168 Z'), '#4A3428'); fill(P('M 532 1240 L 556 1240 L 860 1160 L 846 1158 Z'), '#4A3428');
  const f = ease(cl((t - .6) / 2.4));
  yolcu({ tip: 'hizir', x: lerp(600, 690, f), y: lerp(1010, 1000, f), k: lerp(.26, .2, f), yuru: t > .6 ? t * 6 : null, siluet: true, L: [.4, -1] });
  yolcu({ tip: 'musa', x: 492, y: 1004, k: .27, siluet: true, egim: -.02, L: [.6, -1] });
  gunesParla(.4);
}

// ---------- s06: yoksul balıkçılar ağ onarır ----------
function s06(t) {
  const tq = Math.floor(t * 12) / 12;
  kam(lerp(1.04, 1, ease(t / 4)), lerp(520, 560, t / 4), 1000);
  ctx.drawImage(GOKDENIZ, 0, 0);
  const KUM = P('M 0 1120 C 300 1100 700 1130 1080 1096 L 1080 1920 L 0 1920 Z');
  const g = ctx.createLinearGradient(0, 1100, 0, H); g.addColorStop(0, '#C99A6E'); g.addColorStop(1, '#6E4A30'); fill(KUM, g);
  stroke('M 0 1120 C 300 1100 700 1130 1080 1096', 'rgba(255,230,180,.6)', 3);
  tekneYan({ x: 560, y: 1110, k: .46, egim: -.04, yelken: 'sarili', yama: true, kara: true });
  const el = j => Math.sin(tq * 7 + j) * 8;
  const oturan = (x, y, k, ek, j) => ({ x, y, k, L: gunesYonu(x, y), gx: 0, gy: 9, lid: .35, kas: .25, agiz: -1, ir: 8, ...ek,
    kollar: [{ ust: [-170, 200, -200, 380, 42, 34], alt: [-200, 380, -80, 470 + el(j), 34, 28], el: [-70, 476 + el(j)] }, { ust: [170, 200, 200, 380, 42, 34], alt: [200, 380, 90, 460 - el(j), 34, 28], el: [80, 466 - el(j)] }] });
  const A = oturan(300, 1250, .78, { kumas: ['#4E6676', '#28384A', '#A8C2CC', '#FFD49A'], yama: [[-130, 280, 70, 60, '#5E7A6A'], [60, 420, 60, 50, '#6A6A5A']] }, 0);
  const B = oturan(790, 1226, .82, { kumas: ['#8A7656', '#4A3C2A', '#E8CC98', '#FFD49A'], sarik: ['#A8473A', '#5E2620', '#F0907A'], sakal: ['#5E544E', '#2E2826', '#A89C90'], yama: [[70, 300, 70, 70, '#6E5E44'], [-150, 400, 60, 60, '#9A8A6A']] }, 2);
  const elY = (p, kol) => [p.x + p.kollar[kol].el[0] * p.k, p.y + p.kollar[kol].el[1] * p.k];
  balikci({ ...A, kollar: [] }); balikci({ ...B, kollar: [] });
  // ağ: ellerden kucağa sarkar
  const [a1, a2, b1, b2] = [elY(A, 0), elY(A, 1), elY(B, 0), elY(B, 1)];
  const AG = P(`M -20 1760 C 80 1700 ${a1[0] - 40} ${a1[1] + 30} ${a1[0]} ${a1[1]} L ${a2[0]} ${a2[1]} C ${a2[0] + 80} ${a2[1] + 120} ${b1[0] - 80} ${b1[1] + 120} ${b1[0]} ${b1[1]} L ${b2[0]} ${b2[1]} C ${b2[0] + 60} ${b2[1] + 40} 1000 1700 1100 1740 L 1100 1940 L -20 1940 Z`);
  fill(AG, 'rgba(176,150,100,.92)');
  ctx.save(); ctx.clip(AG); for (let x = -1000; x < 2100; x += 30) { stroke(`M ${x} 1100 L ${x + 900} 2000`, 'rgba(70,52,30,.75)', 2.5); stroke(`M ${x} 1100 L ${x - 900} 2000`, 'rgba(70,52,30,.75)', 2.5); } ctx.restore();
  stroke(AG, 'rgba(70,52,30,.9)', 3);
  for (const p of [A, B]) balikci({ ...p, sadeceKol: true });
  for (const [x, y] of [[540, 1640]]) { fill(ell(x, y, 90, 30), '#6A4A2A'); cel(P(`M ${x - 90} ${y} L ${x - 70} ${y + 90} L ${x + 70} ${y + 90} L ${x + 90} ${y} Z`), [{ c: ['#9A7040', '#5A3E20', '#E0B070'] }], { L: [0, -1], s: 14, h: 4, line: '#2A1A0A', lw: 3 });
    for (let i = 0; i < 3; i++) cel(ell(x - 34 + i * 34, y - 6, 30, 10, -.2 + i * .2), [{ c: ['#A8B4BC', '#5E6870', '#F4F8FA'] }], { L: [0, -1], s: 4, h: 3, line: '#2A3038', lw: 2 }); }
  gunesParla(.25);
}

// ---------- s07: hükümdar ----------
function s07(t) {
  const tq = Math.floor(t * 12) / 12;
  kam(lerp(1, 1.06, ease(t / 4)), 560, 1000);
  ctx.drawImage(GOKDENIZ, 0, 0);
  const f = ease(cl(t / 4));
  tekneYan({ x: lerp(400, 330, f), y: 950, k: .26, yelken: 'acik', insan: false, dalga: t * 3 });
  stroke(`M ${lerp(400, 330, f) - 100} 950 C 260 980 200 990 140 1000`, 'rgba(30,18,10,.8)', 3);
  savasGemisi(110, 1080, .9, gunesYonu(110, 900));
  savasGemisi(1010, 1020, .75, gunesYonu(1010, 900));
  balikci({ x: 610, y: 1240, k: .95, L: gunesYonu(610, 1240), tac: true, sac: ['#1E120E', '#0C0605', '#4A3226'], sakal: ['#1E120E', '#0C0605', '#4A3226'],
    kumas: ['#7A1E2A', '#3E0E16', '#E0707A', '#FFD49A'], pelerin: ['#4A1020', '#22060E', '#B04050'], trim: '#D9A93C',
    gx: -8, gy: 0, kas: -.9, lid: .32, agiz: -2, ir: 8, basEgim: -.05,
    kollar: [{ ust: [-170, 200, -300, 220, 44, 36], alt: [-300, 220, -440, 170 + Math.sin(tq * 3) * 6, 36, 30], el: [-452, 166 + Math.sin(tq * 3) * 6], isaret: [-66, -14] }, { ust: [170, 200, 250, 340, 44, 36], alt: [250, 340, 170, 440, 36, 30], el: [160, 446] }] });
  fill(P('M 0 1720 L 1080 1680 L 1080 1920 L 0 1920 Z'), '#2A1810'); stroke('M 0 1720 L 1080 1680', '#D9A93C', 6); stroke('M 0 1744 L 1080 1704', 'rgba(255,214,150,.35)', 2);
  gunesParla(.3);
}

// ---------- s08: asker delikli tekneye bakıp geçer ----------
function s08(t) {
  const tq = Math.floor(t * 12) / 12;
  kam(lerp(1, 1.05, ease(t / 4)), 560, 1000);
  ctx.drawImage(GOKDENIZ, 0, 0);
  savasGemisi(860, 900, .42, gunesYonu(860, 700));
  ctx.drawImage(TEKNE, 0, 0);
  direk();
  const gecti = ss(2.9, 3.6, t);
  balikci({ x: 448, y: 1046, k: .4, L: gunesYonu(448, 1046), kumas: ['#4E6676', '#28384A', '#A8C2CC', '#FFD49A'],
    gx: -8, gy: 2, kas: lerp(.7, .2, gecti), agiz: -1, ir: 8, basEgim: .04, yama: [[-120, 300, 60, 50, '#5E7A6A']],
    kollar: [{ ust: [-170, 190, -190, 360, 40, 32], alt: [-190, 360, -40, 400, 32, 26], el: [-30, 404] }, { ust: [170, 190, 190, 360, 40, 32], alt: [190, 360, 40, 400, 32, 26], el: [30, 404] }] });
  balikci({ x: 828, y: 1012, k: .44, L: gunesYonu(828, 1012), kumas: ['#8A7656', '#4A3C2A', '#E8CC98', '#FFD49A'], sarik: ['#A8473A', '#5E2620', '#F0907A'], sakal: ['#5E544E', '#2E2826', '#A89C90'],
    gx: -9, gy: 3, kas: lerp(.6, .1, gecti), agiz: -1, ir: 8, basEgim: -.06, basY: 4, yama: [[60, 330, 70, 60, '#6E5E44']],
    kollar: [{ ust: [-168, 200, -200, 380, 42, 34], alt: [-200, 380, -60, 430, 34, 28], el: [-50, 436] }, { ust: [170, 200, 200, 380, 42, 34], alt: [200, 380, 60, 430, 34, 28], el: [50, 436] }] });
  fill('M 196 1226 L 884 1226 L 896 1250 L 184 1250 Z', '#A86E40'); fill('M 184 1250 L 896 1250 L 896 1284 L 184 1284 Z', '#4A2C18');
  stroke('M 196 1226 L 884 1226', 'rgba(255,214,150,.8)', 2.5); stroke('M 184 1250 L 896 1250 L 896 1284 L 184 1284 Z', '#1E1008', 3);
  su(t, false);
  su(t, true, 800, 1690, 1, .35);
  // asker: deliğe bakar, burun kıvırır, elini sallar, döner gider
  const salla = ss(1.5, 1.9, tq) * (1 - ss(2.5, 2.9, tq)), git = ss(2.9, 4, t);
  const sk = Math.sin(tq * 22) * 40 * salla;
  balikci({ x: 300 - git * 560, y: 1300, k: 1, L: gunesYonu(300, 1300), kask: true, biyik: ['#1E120E', '#0C0605', '#4A3226'],
    kumas: ['#6A5A44', '#36291C', '#C8AC7C', '#FFD49A'], zirh: true, pelerin: ['#7A1E24', '#3E0C12', '#D0605A'], mizrak: -230,
    gx: lerp(9, -2, git), gy: lerp(9, 2, git), kas: -.5, lid: .3, agiz: salla > .1 ? -2 : -1, ir: 8, basEgim: lerp(.12, -.05, git),
    kollar: [{ ust: [-170, 200, -220, 330, 44, 36], alt: [-220, 330, -236, 230, 36, 30], el: [-236, 220] },
      { ust: [170, 200, lerp(230, 280, salla), lerp(360, 250, salla), 44, 36], alt: [lerp(230, 280, salla), lerp(360, 250, salla), lerp(220, 360 + sk, salla), lerp(470, 120, salla), 36, 30], el: [lerp(220, 368 + sk, salla), lerp(480, 108, salla)] }] });
  gunesParla(.35);
}

// ---------- s09: tekne yoluna devam eder; Mûsâ kıyıdan arkadan bakar ----------
function s09(t) {
  kam(lerp(1, 1.08, ease(cl(t / 8))), 580, 1000);
  ctx.drawImage(GOKDENIZ, 0, 0);
  tekneYan({ x: lerp(600, 760, t / 8), y: 935 + Math.sin(t * 2) * 2, k: .22, yelken: 'acik', yama: true, insan: true, dalga: t * 3 });
  const KAYA = P('M -20 1440 C 120 1390 260 1404 380 1462 C 480 1514 560 1600 640 1720 C 680 1800 700 1880 720 1940 L -20 1940 Z');
  cel(KAYA, [{ c: ['#3A2C2C', '#1E1618', '#C08060'] }], { L: gunesYonu(300, 1500), s: 40, h: 8, line: '#0E0A0A', lw: 3 });
  for (const d of ['M 60 1520 C 120 1500 200 1520 240 1580', 'M 300 1600 C 360 1620 420 1700 430 1800', 'M 520 1660 C 560 1720 590 1800 600 1900']) stroke(d, 'rgba(10,8,8,.6)', 4);
  cel(P('M 760 1940 C 780 1820 860 1760 960 1770 C 1040 1780 1100 1840 1100 1940 Z'), [{ c: ['#3A2C2C', '#1E1618', '#C08060'] }], { L: gunesYonu(900, 1800), s: 30, h: 8, line: '#0E0A0A', lw: 3 });
  for (let i = 0; i < 4; i++) { const k = (t * .4 + i / 4) % 1; ctx.save(); ctx.globalAlpha = (1 - k) * .6; stroke(`M ${560 + k * 60} ${1640 + k * 30} C ${640 + k * 80} ${1600 + k * 20} ${760 + k * 40} ${1660} ${800 + k * 40} ${1760}`, '#F4E6D0', 3); ctx.restore(); }
  fill(ell(300, 1806, 200, 22), 'rgba(10,6,6,.55)');
  yolcu({ tip: 'musa', x: 290, y: 1290, k: .62 });
  gunesParla(.4);
  // seri imzası
  const im = ss(6.1, 6.7, t);
  if (im > 0) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(14,8,10,${im * .78})`; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = im; ctx.font = 'italic 400 92px Newsreader'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFE2B0'; ctx.fillText('Sonradan Anladık', 540, 940);
    ctx.globalAlpha = im * .7; ctx.fillStyle = '#FFC53A'; ctx.fillRect(440, 1010, 200, 3); ctx.restore();
  }
}

// ---------- zaman çizelgesi ve altyazı ----------
const SAHNELER = [
  { a: 0, b: 3, f: s01, y: 1560 }, { a: 3, b: 6, f: s02, y: 700 }, { a: 6, b: 14, f: s03, y: 560, sepya: 1 }, { a: 14, b: 22, f: s04, y: 700 },
  { a: 22, b: 25, f: s05, y: 640 }, { a: 25, b: 29, f: s06, y: 640 }, { a: 29, b: 33, f: s07, y: 600 }, { a: 33, b: 37, f: s08, y: 700 }, { a: 37, b: 45, f: s09, y: 700 }];
function satir(metin, a, b, sarilar = []) {
  const ks = metin.replace(/Hz\./g, 'Hz§').replace(/[,.]/g, '').replace(/Hz§/g, 'Hz.').split(/\s+/).filter(Boolean);
  const gr = [];
  for (let i = 0; i < ks.length; i++) { let w = ks[i]; while (w.split(' ').pop().length <= 3 && i + 1 < ks.length && (w + ' ' + ks[i + 1]).length <= 15) w += ' ' + ks[++i]; gr.push(w.toLocaleUpperCase('tr-TR')); }
  const ag = gr.map(w => w.length + 4), top = ag.reduce((x, y) => x + y, 0);
  let t = a; return gr.map((w, i) => { const d = (b - a) * ag[i] / top, g = [w, t, t + d, sarilar.some(s => w.includes(s)) ? 1 : 0]; t += d; return g; });
}
const ALTYAZI = [
  ...satir('Bir adam bindiği gemiyi deldi.', .25, 2.9, ['DELDİ']),
  ...satir('Hz. Mûsâ da o gemideydi.', 3.15, 5.9),
  ...satir('Yolculuğa çıkmadan önce bir söz vermişti.', 6.3, 9.0, ['SÖZ']),
  ...satir('Yol arkadaşı, yaptıklarının sebebini kendisi anlatana kadar ona soru sormayacaktı.', 9.2, 13.9, ['SORU']),
  ...satir('Ama geminin delindiğini görünce dayanamadı.', 14.2, 17.2, ['DAYANAMADI']),
  ...satir('İçindekilerin boğulmasından korktu.', 17.4, 19.4, ['KORKTU']),
  ...satir('Bunu neden yaptığını sordu.', 19.6, 21.9, ['SORDU']),
  ...satir('Cevabı ancak ayrılacakları zaman öğrendi.', 22.1, 24.9, ['AYRILACAKLARI']),
  ...satir('O gemi, denizde çalışarak geçinen yoksul insanlara aitti.', 25.1, 28.9, ['YOKSUL']),
  ...satir('İlerideyse sağlam gemilere zorla el koyan bir hükümdar vardı.', 29.1, 32.9, ['HÜKÜMDAR']),
  ...satir('Gemi sağlam kalsaydı, hükümdar onu da alacaktı.', 33.1, 36.9, ['ALACAKTI']),
  ...satir('Hz. Mûsâ o deliğin gemiyi neden kurtaracağını işte o zaman anladı.', 37.3, 42.8, ['KURTARACAĞINI', 'ANLADI'])];

function ciz(t) {
  const S = SAHNELER.find(s => t >= s.a && t < s.b) || SAHNELER[SAHNELER.length - 1];
  const tl = t - S.a;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  S.f(tl);
  son(t, { sepya: S.sepya });
  if (S.sepya) { const k = Math.min(ss(0, .35, tl), 1 - ss(7.7, 8, tl)); if (k < 1) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,246,228,${1 - k})`; ctx.fillRect(0, 0, W, H); } }
  altyazi(t, ALTYAZI.filter(g => g[1] >= S.a - .01 && g[1] < S.b), S.y);
}

window.DURATION = SURE;
const fontlar = [new FontFace('Montserrat', 'url(../../../assets/fonts/Montserrat-BlackItalic.ttf)', { style: 'italic', weight: '900' }),
  new FontFace('Newsreader', 'url(../../../assets/fonts/Newsreader-Italic.ttf)', { style: 'italic', weight: '400' })];
Promise.all(fontlar.map(f => f.load().then(x => document.fonts.add(x)))).then(() => {
  GREN = grenKatmani(99); BLOOM = document.createElement('canvas'); BLOOM.width = 270; BLOOM.height = 480;
  boyaGokDeniz(); boyaTekne(); boyaTahta(); boyaKumsal();
  window.renderFrame = f => ciz(f / FPS);
  ciz(0); window.ready = true;
});
