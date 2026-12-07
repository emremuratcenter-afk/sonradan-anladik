// Sonradan Anladık · Bölüm 07 "Üç Dost" (Mevlânâ'dan) · cel, sessiz. Standart: .claude/skills/sonradan-anladik/stil-rehberi.md
// Mal = altın sandık, aile = eş ve çocuklar, amel = kandil ışığı. Ölüm ve kabir sembolle (kum saati, mezarlık kapısı); son yolculuk arkadan.
const SURE = 47.5; // anlatim.mp3 (0,4 sn gecikmeli) son kelime 45,54 + imza 1,95
let ODA, SOKAK, YOL, GECE;

// ---------- karakterler ----------
const ADAM = { ten: TENLER.orta, sarik: ['#E8E0CC', '#A89E88', '#FFF6E0'], sakal: ['#3A2A20', '#1E140E', '#7A5A44'], kumas: ['#6A4A3A', '#3A2618', '#B08A6A'], yaka: 'palto', gomlek: ['#D8CCB0', '#9A8E72', '#FFF6DE'] };
const ADAM_YASLI = { ...ADAM, yasli: 1, sakal: ['#E8E2D8', '#A8A098', '#FFFFFF'], kasRenk: '#D8D0C4' };
const ESI = { kadin: 1, ten: TENLER.orta, basortusu: ['#8A4A3A', '#4E2418', '#C87A62'], kumas: ['#4A5A6A', '#26303A', '#8A9AAA'], yaka: 'elbise' };
const COCUK1 = { ten: TENLER.acik, sac: ['#3A2418', '#1E120A', '#7A5A44'], kumas: ['#7A8A4A', '#46502A', '#B8C27A'] };
const COCUK2 = { kadin: 1, ten: TENLER.acik, basortusu: ['#C8A050', '#7A5E24', '#F0D090'], kumas: ['#8A5A7A', '#4E2E44', '#C08AAA'], yaka: 'elbise' };
const FAKIR = { ten: TENLER.esmer, yasli: 1, sarik: ['#8A7A6A', '#4E443A', '#B8A890'], sakal: ['#9A948E', '#5A5450', '#D0CCC8'], kumas: ['#6A6A5A', '#3A3A30', '#A0A08A'], yama: [[-120, 300, 70, 60, '#8A7A5A'], [60, 420, 60, 50, '#5A5A4A']] };
const BEYAZ = [['#EDE6D6', '#A89E8C', '#FFFFFF', '#FFE2B0'], ['#E0D8C6', '#9A907E', '#FFFFFF', '#FFE2B0']];
const tq12 = t => Math.floor(t * 12) / 12;
const goz = (t, f = 0) => { const d = (t + f) % 3.4; return d < .1 ? .85 : 0; };
const kollarSarkik = [{ ust: [-150, 200, -170, 380, 40, 32], alt: [-170, 380, -150, 540, 32, 26], el: [-150, 550] }, { ust: [150, 200, 170, 380, 40, 32], alt: [170, 380, 150, 540, 32, 26], el: [150, 550] }];

// ---------- nesneler ----------
function parilti(x, y, r, a, renk = '255,200,110') {
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, `rgba(${renk},${a})`); g.addColorStop(1, `rgba(${renk},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
}
function sandik(x, y, k, kapak = 0, altin = 1) {
  // kapak: 0 açık (kapak arkada dik), 1 kapalı; altın kapandıkça gizlenir
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  const L = [-.4, -1], AH = ['#7A4A2A', '#45281A', '#C08050'], ust = -60 - 150 * (1 - kapak);
  if (kapak < .97) { cel(P(`M -156 -60 L 156 -60 L 150 ${ust} L -150 ${ust} Z`), [{ c: ['#5A341C', '#2E1A0C', '#9A6A40'] }], { L, s: 8, h: 4, line: '#1E1008', lw: 3 });
    stroke(`M -150 ${lerp(-60, ust, .5)} L 150 ${lerp(-60, ust, .5)}`, '#B88A3A', 7); }
  const ag = altin * (1 - kapak);
  if (ag > .02) { parilti(0, -90, 260, .5 * ag); for (let i = 0; i < 14; i++) { const r = rng(i + 7), cx = (r() - .5) * 220, cy = -60 - r() * 50 * ag; fill(ell(cx, cy, 26, 10), i % 3 ? '#E8B840' : '#FFD870'); stroke(ell(cx, cy, 26, 10), '#7A5410', 2); } }
  cel(P('M -150 -60 L 150 -60 L 150 90 L -150 90 Z'), [{ c: AH }], { L, s: 14, h: 5, line: '#1E1008', lw: 3 });
  for (const yy of [-30, 30]) stroke(`M -150 ${yy} L 150 ${yy}`, '#B88A3A', 8);
  fill('M -20 -40 h 40 v 40 h -40 Z', '#C9A03A'); fill(circ(0, -18, 6), '#3A2410');
  if (kapak >= .97) { cel(P('M -156 -60 C -156 -120 156 -120 156 -60 Z'), [{ c: AH }], { L, s: 10, h: 5, line: '#1E1008', lw: 3 }); stroke('M -156 -74 C -100 -110 100 -110 156 -74', '#B88A3A', 7); }
  ctx.restore();
}
function kandilCiz(x, y, k, yanik = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  if (yanik > 0) parilti(70, -40, 380, .65 * yanik, '255,196,110');
  cel(P('M -110 0 C -110 -40 60 -44 100 -14 C 130 4 110 34 40 40 C -40 46 -110 34 -110 0 Z'), [{ c: ['#B87A44', '#6A4024', '#F0B078'] }], { L: [-.3, -1], s: 10, h: 5, line: '#2A1608', lw: 3 });
  cel(P('M 96 -12 L 136 -34 L 124 -4 Z'), [{ c: ['#B87A44', '#6A4024', '#F0B078'] }], { L: [-.3, -1], s: 4, h: 2, line: '#2A1608', lw: 3 });
  fill(ell(-20, -22, 30, 8), '#2A1608');
  if (yanik > 0) { const f = 1 + Math.sin(t * 15) * .08 + Math.sin(t * 6.3) * .05; ctx.save(); ctx.globalAlpha = yanik;
    fill(P(`M 124 -36 C ${110 - 6 * f} ${-70 * f} ${134} ${-120 * f} ${138} ${-128 * f} C ${146} ${-104 * f} ${158} ${-70 * f} 144 -36 Z`), '#FFD27A'); fill(ell(134, -52, 6, 14), '#FFFFFF'); ctx.restore(); }
  ctx.restore();
}
function kumSaati(x, y, k, p) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  const cam = P('M -90 -200 L 90 -200 C 90 -100 14 -40 14 0 C 14 40 90 100 90 200 L -90 200 C -90 100 -14 40 -14 0 C -14 -40 -90 -100 -90 -200 Z');
  fill(cam, 'rgba(200,220,240,.15)');
  ctx.save(); ctx.clip(cam);
  const ust = -200 + 170 * p; fill(`M -100 ${ust + 40} L 100 ${ust + 40} L 100 -10 L -100 -10 Z`, '#E0B070');
  fill(P(`M -100 200 L 100 200 L 100 ${200 - 150 * p} C 40 ${170 - 170 * p} -40 ${170 - 170 * p} -100 ${200 - 150 * p} Z`), '#E0B070');
  if (p < .99) fill('M -3 0 h 6 v 200 h -6 Z', '#E0B070');
  ctx.restore();
  stroke(cam, 'rgba(230,240,255,.7)', 5);
  for (const yy of [-210, 210]) cel(P(`M -130 ${yy - 16} L 130 ${yy - 16} L 130 ${yy + 16} L -130 ${yy + 16} Z`), [{ c: ['#6A4024', '#3A2010', '#B07A48'] }], { L: [-.4, -1], s: 6, h: 3, line: '#1E1008', lw: 3 });
  for (const xx of [-120, 120]) fill(`M ${xx - 8} -200 h 16 v 400 h -16 Z`, '#5A3820');
  ctx.restore();
}
function mum(x, y, k, ates, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  cel(P('M -26 -160 L 26 -160 L 26 0 L -26 0 Z'), [{ c: ['#EDE2C8', '#B8A888', '#FFFFFF'] }], { L: [-.4, -1], s: 6, h: 3, line: '#6A5A44', lw: 2.5 });
  stroke('M 0 -160 L 0 -176', '#2A1A10', 4);
  if (ates > 0) { const f = (1 + Math.sin(t * 17) * .1) * ates; ctx.save(); ctx.globalAlpha = ates; parilti(0, -200, 200, .6);
    fill(P(`M -8 -178 C -10 ${-200 * 1} 0 ${-178 - 56 * f} 0 ${-178 - 60 * f} C 4 ${-210} 12 -196 8 -178 Z`), '#FFD27A'); ctx.restore(); }
  else { ctx.save(); ctx.globalAlpha = .35; stroke(`M 0 -178 C 10 -220 -10 -250 6 -300`, '#C8C8D0', 4); ctx.restore(); }
  ctx.restore();
}
function ekmek(x, y, k) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cel(ell(0, 0, 60, 34), [{ c: ['#D89A54', '#9A6430', '#F8C888'] }], { L: [-.4, -1], s: 8, h: 5, line: '#5A3410', lw: 3 }); stroke('M -30 -6 C -10 -16 10 -16 30 -6', 'rgba(90,52,16,.6)', 3); ctx.restore(); }
function zerre(x, y, t, n = 18, yay = 200, a = .8) {
  const r = rng(3); ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < n; i++) { const f = (t * (.4 + r() * .4) + r()) % 1, xx = x + (r() - .5) * yay + Math.sin(t * 2 + i) * 14, yy = y - f * 380;
    fill(circ(xx, yy, 2 + r() * 5), `rgba(255,214,140,${(1 - f) * a})`); }
  ctx.restore();
}

// ---------- plakalar ----------
function boyaOda() {
  const [c, b] = plaka(), r = rng(41);
  let g = b.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#6A4A30'); g.addColorStop(1, '#A87A50'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  for (let i = 0; i < 300; i++) { b.fillStyle = `rgba(${r() < .5 ? '60,36,20' : '220,180,130'},${.05 + r() * .08})`; b.fillRect(r() * W, r() * 1500, 20 + r() * 40, 4 + r() * 6); }
  for (let i = 0; i < 6; i++) { b.fillStyle = '#3A2414'; b.fillRect(-10, 40 + i * 20, W + 20, 12); }
  // duvar nişi ve raf
  b.fillStyle = '#4A3020'; b.fill(P('M 300 860 L 300 560 C 300 440 780 440 780 560 L 780 860 Z'));
  b.fillStyle = '#5A3A26'; b.fill(P('M 320 860 L 320 570 C 320 470 760 470 760 570 L 760 860 Z'));
  b.fillStyle = '#7A5236'; b.fillRect(290, 852, 500, 22); b.fillStyle = 'rgba(255,220,170,.35)'; b.fillRect(290, 852, 500, 4);
  // pencere (akşam)
  b.fillStyle = '#3A2414'; b.fillRect(40, 520, 200, 300); g = b.createLinearGradient(0, 540, 0, 800); g.addColorStop(0, '#3A3A6A'); g.addColorStop(1, '#C8806A'); b.fillStyle = g; b.fillRect(56, 536, 168, 268);
  b.fillStyle = '#3A2414'; b.fillRect(134, 536, 12, 268); b.fillRect(56, 664, 168, 12);
  // sedir, kilim, zemin
  b.fillStyle = '#7A2A22'; b.fillRect(-10, 1380, W + 20, 160); b.fillStyle = '#9A3A2A'; b.fillRect(-10, 1380, W + 20, 22);
  b.fillStyle = '#6A1E1E'; b.fillRect(0, 1540, W, 380);
  for (let y = 1560; y < H; y += 90) for (let x = -40; x < W + 40; x += 120) { b.fillStyle = (x / 120 + y / 90) % 2 < 1 ? '#C8A04A' : '#2A3A5A'; b.fill(P(`M ${x} ${y + 40} L ${x + 50} ${y} L ${x + 100} ${y + 40} L ${x + 50} ${y + 80} Z`)); }
  g = b.createRadialGradient(540, 1100, 40, 540, 1100, 1000); g.addColorStop(0, 'rgba(255,190,110,.3)'); g.addColorStop(1, 'rgba(20,8,4,.45)'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  ODA = c;
}
function boyaSokak() {
  const [c, b] = plaka(), r = rng(42);
  let g = b.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#4A4A7A'); g.addColorStop(1, '#F0A070'); b.fillStyle = g; b.fillRect(0, 0, W, 900);
  b.fillStyle = '#5A4A60'; for (const [x, w, h] of [[0, 220, 160], [200, 160, 220], [380, 260, 140], [640, 200, 200], [860, 240, 170]]) b.fillRect(x, 900 - h, w, h);
  b.beginPath(); b.arc(520, 760, 70, Math.PI, 0); b.fill(); b.fillRect(600, 600, 14, 160); b.beginPath(); b.moveTo(594, 600); b.lineTo(607, 540); b.lineTo(620, 600); b.fill();
  g = b.createLinearGradient(0, 900, 0, H); g.addColorStop(0, '#B89070'); g.addColorStop(1, '#6A4A34'); b.fillStyle = g; b.fillRect(0, 900, W, H - 900);
  // ev cephesi ve açık kapı (sağ)
  b.fillStyle = '#C89A6A'; b.fillRect(560, 560, 540, 1100); b.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 30; i++) b.fillRect(570 + r() * 500, 580 + r() * 1060, 40, 4);
  b.fillStyle = '#3A2414'; b.fillRect(640, 820, 360, 840); b.fillStyle = '#FFC878'; b.fillRect(670, 850, 300, 810);
  g = b.createRadialGradient(820, 1300, 20, 820, 1300, 500); g.addColorStop(0, 'rgba(255,200,120,.6)'); g.addColorStop(1, 'rgba(255,170,90,0)'); b.fillStyle = g; b.fillRect(300, 800, 800, 1000);
  b.fillStyle = '#6A4426'; b.fill(P('M 970 850 L 1060 820 L 1060 1690 L 970 1660 Z'));
  SOKAK = c;
}
function boyaYol() {
  const [c, b] = plaka(), r = rng(43);
  let g = b.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#2A2A50'); g.addColorStop(1, '#D88A6A'); b.fillStyle = g; b.fillRect(0, 0, W, 1000);
  // mezar taşları ve selviler (kapının ardında)
  for (let i = 0; i < 14; i++) { const x = r() * W, h = 50 + r() * 60; b.fillStyle = '#5A4A5A'; b.fillRect(x, 980 - h, 22, h); b.beginPath(); b.arc(x + 11, 980 - h, 16, 0, Math.PI * 2); b.fill(); }
  for (const [x, h] of [[120, 520], [230, 420], [860, 500], [960, 560]]) { b.fillStyle = '#1E2A28'; b.beginPath(); b.moveTo(x, 1000); b.quadraticCurveTo(x - 46, 1000 - h * .5, x, 1000 - h); b.quadraticCurveTo(x + 46, 1000 - h * .5, x, 1000); b.fill(); }
  g = b.createLinearGradient(0, 960, 0, H); g.addColorStop(0, '#5A4A50'); g.addColorStop(1, '#2A2028'); b.fillStyle = g; b.fillRect(0, 960, W, H - 960);
  // taş duvar ve kemerli kapı
  b.fillStyle = '#7A6A64'; b.fillRect(0, 760, W, 420); b.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 780; y < 1180; y += 40) for (let x = (y / 40 % 2) * 40; x < W; x += 80) b.fillRect(x, y, 76, 36);
  b.fillStyle = '#1A1420'; b.fill(P('M 400 1180 L 400 900 C 400 780 680 780 680 900 L 680 1180 Z'));
  b.strokeStyle = '#A89890'; b.lineWidth = 16; b.stroke(P('M 392 1180 L 392 900 C 392 770 688 770 688 900 L 688 1180'));
  b.fillStyle = '#4A3A40'; b.fill(P('M 380 1920 L 700 1920 L 600 1180 L 480 1180 Z')); b.fillStyle = 'rgba(255,200,150,.08)'; b.fill(P('M 380 1920 L 700 1920 L 600 1180 L 480 1180 Z'));
  YOL = c;
}
function boyaGece() {
  const [c, b] = plaka(), r = rng(44);
  const g = b.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#06060E'); g.addColorStop(1, '#141220'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  for (let i = 0; i < 80; i++) { b.fillStyle = `rgba(200,210,255,${.1 + r() * .3})`; b.beginPath(); b.arc(r() * W, r() * 900, .6 + r() * 1.4, 0, Math.PI * 2); b.fill(); }
  b.fillStyle = '#1E1A28'; b.fill(P('M 380 1920 L 700 1920 L 560 1000 L 520 1000 Z'));
  GECE = c;
}

// ---------- sahneler ----------
function s01(t) {
  kam(lerp(1.0, 1.12, ease(cl(t / 4.6))), 540, 980);
  ctx.fillStyle = '#08080E'; ctx.fillRect(-100, -100, W + 200, H + 200);
  let sx = 0; for (const ts of [.9, 1.45, 2.0]) if (t > ts) sx += Math.exp(-(t - ts) * 14) * Math.sin((t - ts) * 70) * 8;
  ctx.save(); ctx.translate(sx, 0);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, 1500, 0, 1800); g.addColorStop(0, 'rgba(170,190,255,.5)'); g.addColorStop(1, 'rgba(170,190,255,0)');
  ctx.fillStyle = g; ctx.fill(P('M 360 1500 L 720 1500 L 900 1800 L 180 1800 Z')); ctx.restore();
  cel(P('M 360 520 L 720 520 L 720 1500 L 360 1500 Z'), [{ c: ['#3A2A22', '#1E140E', '#6A5040'] }], { L: [0, -1], s: 10, h: 4, line: '#06040A', lw: 4 });
  for (const [y0, h] of [[580, 380], [1020, 420]]) stroke(`M 400 ${y0} h 280 v ${h} h -280 Z`, 'rgba(0,0,0,.5)', 5);
  fill('M 352 1496 L 728 1496 L 728 1504 L 352 1504 Z', `rgba(200,215,255,${.7 + Math.sin(t * 9) * .2})`);
  fill(ell(660, 1040, 10, 16), 'rgba(200,215,255,.8)'); fill(circ(660, 1000, 14), '#8A7040');
  ctx.restore();
}
function s02(t) {
  kam(lerp(1.6, 1.7, ease(cl(t / 3.2))), 540, 720);
  ctx.drawImage(ODA, 0, 0);
  const isik = [ss(1.9, 2.2, t), ss(2.2, 2.5, t), ss(2.5, 2.8, t)];
  sandik(410, 818, .42, 1, .6 + isik[0] * .4);
  fill('M 486 690 h 108 v 140 h -108 Z', '#8A6A3A'); fill('M 496 700 h 88 v 120 h -88 Z', '#E8D8B0');
  for (const [x, y, s] of [[515, 790, 1], [538, 786, 1.1], [560, 798, .7], [574, 800, .6]]) { fill(circ(x, y - 30 * s, 9 * s), '#6A4A3A'); fill(ell(x, y, 10 * s, 20 * s), '#6A4A3A'); }
  kandilCiz(668, 846, .42, isik[2], t);
  for (let i = 0; i < 3; i++) if (isik[i] > 0) parilti([410, 540, 680][i], 770, 180, .45 * isik[i], '255,230,170');
}
function s03(t) {
  const tq = tq12(t);
  kam(lerp(1.05, 1.12, ease(cl(t / 3.8))), 560, 1080);
  ctx.drawImage(ODA, 0, 0);
  const say = Math.sin(tq * 9) * 14;
  const o = { ...ADAM, x: 520, y: 1000, k: .6, L: [.3, -1], gx: 5, gy: 9, lid: .35, kas: .1, agiz: -3,
    kollar: [{ ust: [-150, 200, -170, 380, 42, 34], alt: [-170, 380, -40, 500 + say, 34, 28], el: [-30, 506 + say] }, { ust: [150, 200, 200, 380, 42, 34], alt: [200, 380, 180, 500 - say, 34, 28], el: [180, 506 - say] }] };
  insan({ ...o, kollar: [] });
  fill('M 140 1300 L 940 1300 L 960 1340 L 120 1340 Z', '#7A5236'); fill('M 120 1340 L 960 1340 L 960 1420 L 120 1420 Z', '#4A2E1C');
  sandik(760, 1250, .5, 0, 1);
  const n = Math.floor(ss(0, 3.2, t) * 8); for (let i = 0; i < n; i++) { fill(ell(420, 1290 - i * 8, 28, 10), '#E8B840'); stroke(ell(420, 1290 - i * 8, 28, 10), '#7A5410', 2); }
  insan({ ...o, sadeceKol: 1 });
  parilti(600, 1200, 400, .3);
}
function s04(t) {
  const tq = tq12(t);
  kam(lerp(1.0, 1.06, ease(cl(t / 4.9))), 540, 1100);
  ctx.drawImage(ODA, 0, 0);
  const otur = (o, x, y, k, gx) => insan({ ...o, x, y, k, L: [0, -1], gx, gy: 3, lid: goz(tq, x / 100), agiz: -3, kas: -.05, kollar: [{ ust: [-150, 200, -170, 380, 40, 32], alt: [-170, 380, -60, 470, 32, 26], el: [-50, 476] }, { ust: [150, 200, 170, 380, 40, 32], alt: [170, 380, 60, 470, 32, 26], el: [50, 476] }] });
  otur(ADAM, 300, 1080, .56, 8); otur(ESI, 790, 1090, .54, -8); otur(COCUK1, 470, 1210, .4, 6); otur(COCUK2, 630, 1215, .38, -6);
  cel(ell(540, 1470, 330, 70), [{ c: ['#C8963A', '#7A5618', '#FFE0A0'] }], { L: [0, -1], s: 10, h: 5, line: '#3A2608', lw: 3 });
  for (const [x, c] of [[400, '#B84A2A'], [540, '#E8D8B0'], [680, '#6A8A3A']]) { fill(ell(x, 1456, 60, 22), '#E8DCC4'); fill(ell(x, 1450, 44, 14), c); }
  ekmek(540, 1500, .6);
  parilti(540, 1300, 520, .25);
}
function s05(t) {
  const tq = tq12(t), ver = ease(ss(1.0, 2.0, tq));
  kam(lerp(1.04, 1.1, ease(cl(t / 6.0))), 540, 1100);
  ctx.drawImage(SOKAK, 0, 0);
  const f = { ...FAKIR, tamBoy: 1, x: 320, y: 1000, k: .5, L: [.5, -1], gx: 8, gy: 2, lid: .2, kas: .5, agiz: ver > .9 ? -3 : -1, pantolon: ['#5A4A3A', '#2E241A', '#9A8A70'],
    kollar: [{ ust: [-150, 200, -170, 380, 40, 32], alt: [-170, 380, -150, 540, 32, 26], el: [-150, 550] }, { ust: [150, 200, 230, 330, 40, 32], alt: [230, 330, lerp(260, 330, ver), 380, 32, 26], el: [lerp(270, 340, ver), 384] }] };
  const a = { ...ADAM, tamBoy: 1, x: 760, y: 990, k: .52, L: [-.5, -1], gx: -8, gy: 3, lid: goz(tq, 1), agiz: -3, pantolon: ['#3A2A22', '#1E140E', '#7A6050'],
    kollar: [{ ust: [-150, 200, -230, 330, 40, 32], alt: [-230, 330, lerp(-320, -390, ver), 380, 32, 26], el: [lerp(-330, -400, ver), 384] }, kollarSarkik[1]] };
  insan(f); insan(a);
  const [ex, ey] = elDunya(a, 0), [fx, fy] = elDunya(f, 1);
  ekmek(lerp(ex, fx, ver * .55), lerp(ey, fy, ver * .55) - 20, .5);
  if (t > 1.8) zerre((ex + fx) / 2, ey - 20, t - 1.8, 22, 160, ss(1.8, 2.4, t));
  if (t > 2.6) { const u = ease(cl((t - 2.6) / 1.8)); parilti(lerp((ex + fx) / 2, 560, u), lerp(ey - 60, 620, u), 120, .7 * (1 - u * .5)); fill(circ(lerp((ex + fx) / 2, 560, u), lerp(ey - 60, 620, u), 10), `rgba(255,230,170,${1 - u * .4})`); }
}
function s06(t) {
  kam(1.0, 540, 960);
  ctx.fillStyle = '#0E0A10'; ctx.fillRect(-100, -100, W + 200, H + 200);
  const s = ss(1.3, 1.9, t);
  parilti(760, 760, 600, .35 * (1 - s));
  fill('M -20 1360 L 1100 1360 L 1100 1940 L -20 1940 Z', '#2A1A12');
  kumSaati(470, 1110, 1.05, lerp(.7, 1, cl(t / 1.8)));
  mum(800, 1350, 1.2, 1 - s, t);
}
function s07(t) {
  const tq = tq12(t), uzan = ease(ss(.4, 1.6, tq)), dus = ss(2.8, 4.0, t), kapan = ease(ss(4.7, 5.5, t));
  kam(lerp(1.0, 1.08, ease(cl(t / 6.0))), 560, 1080);
  ctx.drawImage(ODA, 0, 0);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(90,100,160,.55)'; ctx.fillRect(-100, -100, W + 200, H + 200); ctx.restore();
  const o = { ...ADAM_YASLI, x: 320, y: 1010, k: .56, L: [.5, -1], gx: 9, gy: 6, lid: .4, kas: .7, agiz: tq > .8 && tq < 2.2 ? (Math.floor(tq * 6) % 2 ? .2 : -1) : -2,
    kollar: [kollarSarkik[0], { ust: [150, 200, lerp(170, 300, uzan), lerp(380, 300, uzan), 40, 32], alt: [lerp(170, 300, uzan), lerp(380, 300, uzan), lerp(150, 560, uzan), lerp(540, 420, uzan), 32, 26], el: [lerp(150, 572, uzan), lerp(550, 416, uzan)] }] };
  insan({ ...o, kollar: [] });
  sandik(760, 1470, .95, lerp(0, 1, kapan), 1 - kapan * .7);
  insan({ ...o, sadeceKol: 1 });
  const [hx, hy] = elDunya(o, 1);
  for (let i = 0; i < 5; i++) { const d = cl((t - 2.8 - i * .12) / .9), y = hy + d * d * 500; if (d < 1) { fill(ell(hx + i * 10 - 20, y, 16, 6), '#E8B840'); stroke(ell(hx + i * 10 - 20, y, 16, 6), '#7A5410', 2); } }
}
function s08(t) {
  const f = ease(cl(t / 3.2)), dur = ss(2.0, 2.6, t);
  kam(lerp(1.0, 1.06, ease(cl(t / 4.5))), 540, 1100);
  ctx.drawImage(YOL, 0, 0);
  const aile = [[ESI, 370, .4], [COCUK1, 700, .4], [COCUK2, 480, .32]];
  for (const [o, x0, k] of aile) arkadanYolcu({ renk: [o.kumas.concat(['#FFD8A0']), o.kumas.concat(['#FFD8A0'])], sarik: o.basortusu || o.sac, ortu: o.basortusu || o.kumas, asa: false,
    x: x0 + (540 - x0) * .1 * f, y: lerp(1380, 1300, f * (1 - dur * .2)), k: lerp(k, k * .85, f), yuru: dur < 1 ? t * 6 + x0 : null, L: [0, -1] });
  const g = ease(cl((t - .4) / 3.6));
  arkadanYolcu({ renk: BEYAZ, sarik: BEYAZ[0], ortu: BEYAZ[1], asa: false, x: 540, y: lerp(1320, 1010, g), k: lerp(.36, .2, g), yuru: t * 6, L: [0, -1] });
}
function s09(t) {
  const gel = ease(ss(0.9, 2.3, t)), g = ease(cl(t / 6.3));
  kam(lerp(1.0, 1.08, g), 540, 1100);
  ctx.drawImage(GECE, 0, 0);
  const mx = 540, my = lerp(1300, 1120, g), mk = lerp(.36, .26, g);
  if (gel > 0) { const lx = lerp(1000, mx + 120 * mk / .36, gel), ly = lerp(1700, my + 200 * mk / .36, gel);
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const p = ctx.createRadialGradient(mx, my + 300, 10, mx, my + 300, 520 * gel); p.addColorStop(0, `rgba(255,190,110,${.45 * gel})`); p.addColorStop(1, 'rgba(255,170,90,0)'); ctx.fillStyle = p; ctx.fillRect(0, 0, W, H); ctx.restore();
    kandilCiz(lx, ly, .3 + .1 * gel, 1, t); zerre(lx + 40, ly - 30, t, 10, 80, .6 * gel); }
  arkadanYolcu({ renk: BEYAZ, sarik: BEYAZ[0], ortu: BEYAZ[1], asa: false, x: mx, y: my, k: mk, yuru: t * 5, L: [.3, -1] });
}
function s10(t) {
  kam(lerp(1.0, 1.08, ease(cl(t / 6.0))), 540, 960);
  ctx.drawImage(GECE, 0, 0);
  kandilCiz(500, 1080, 1.4, 1, t);
  zerre(620, 980, t, 24, 260, .7);
}

// Sahne başlangıçları: cümle başları - 0,3 sn (anlatim.mp3, 0,4 sn gecikme).
const SAHNELER = [
  { a: 0, b: 4.62, f: s01, y: 300 }, { a: 4.62, b: 7.84, f: s02, y: 1560 }, { a: 7.84, b: 11.68, f: s03, y: 560 }, { a: 11.68, b: 16.6, f: s04, y: 560 },
  { a: 16.6, b: 22.64, f: s05, y: 560 }, { a: 22.64, b: 24.72, f: s06, y: 520, ton: 'rgba(120,140,220,.1)' }, { a: 24.72, b: 30.72, f: s07, y: 560, ton: 'rgba(120,140,220,.12)' },
  { a: 30.72, b: 35.2, f: s08, y: 560 }, { a: 35.2, b: 41.48, f: s09, y: 560, ton: 'rgba(120,140,220,.12)' }, { a: 41.48, b: SURE, f: s10, y: 1560 }];
const SATIRLAR = [
  [0.4, 4.67, 'Ölüm kapıya dayandığında seni yalnız bırakmayacak tek dostun kim?', ['DOSTUN'], [0.4, 0.84, 1.3, 1.98, 2.42, 2.82, 3.44, 3.7, 4.14]],
  [4.92, 8.12, 'Mevlânâ anlatır: Bir adamın üç dostu varmış.', ['ÜÇ DOSTU'], [4.92, 5.44, 6.14, 6.34, 6.8, 7.04, 7.44]],
  [8.14, 11.79, 'Birincisi malıymış. Ömrü boyunca onun için koşmuş.', ['MALIYMIŞ'], [8.14, 8.62, 9.52, 9.8, 10.46, 10.68, 10.92]],
  [11.98, 16.83, 'İkincisi ailesiymiş. Onlar için yaşamış, onları çok sevmiş.', ['AİLESİYMİŞ'], [11.98, 12.58, 13.84, 14.08, 14.4, 15.32, 15.76, 16.06]],
  [16.9, 22.91, 'Üçüncüsü ise yaptığı iyilikler, yani ameliymiş. Onu çoğu zaman hatırlamamış bile.', ['AMELİYMİŞ'], [16.9, 17.5, 17.9, 18.46, 19.3, 19.76, 20.82, 21.02, 21.42, 21.68, 22.42]],
  [22.94, 24.99, 'Bir gün ölüm vakti gelip çatmış.', ['ÖLÜM'], [22.94, 23.18, 23.36, 23.74, 24.04, 24.26]],
  [25.02, 27.44, 'Adam malına dönmüş: “Benimle gel.”', ['GEL'], [25.02, 25.2, 25.58, 26.06, 26.86]],
  [27.46, 30.95, 'Malı, “Ben dünyada kalırım, seninle gelemem” demiş.', ['GELEMEM'], [27.46, 28.1, 28.3, 28.8, 29.1, 29.58, 30.12]],
  [31.02, 35.45, 'Ailesine dönmüş. “Seni ancak kabre kadar uğurlayabiliriz” demişler.', ['KABRE'], [31.02, 31.46, 32.28, 32.54, 32.98, 33.28, 33.56, 34.52]],
  [35.5, 37.33, 'Son olarak ameline dönmüş.', ['AMELİNE'], [35.5, 35.62, 36.0, 36.48]],
  [37.38, 41.59, 'Ameli, “Ben seninle kabre de girerim, mahşere de gelirim” demiş.', ['MAHŞERE'], [37.38, 38.2, 38.3, 38.76, 39.0, 39.18, 39.9, 40.16, 40.38, 40.9]],
  [41.78, 45.79, 'Bizi yarı yolda bırakmayacak tek hazine, bugün yaptığımız iyiliklerdir.', ['İYİLİKLERDİR'], [41.78, 42.1, 42.26, 42.62, 43.16, 43.34, 43.9, 44.32, 44.9]]];
bolumKur({ sure: SURE, sahneler: SAHNELER, satirlar: SATIRLAR, kaynak: 'Mevlânâ’dan · Buhârî, Rikâk 42', boya: () => { boyaOda(); boyaSokak(); boyaYol(); boyaGece(); } });
