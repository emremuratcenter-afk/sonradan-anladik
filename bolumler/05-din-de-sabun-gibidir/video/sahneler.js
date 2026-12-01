// Sonradan Anladık · Bölüm 05 "Din de Sabun Gibidir" · cel, sessiz. Standart: .claude/skills/sonradan-anladik/stil-rehberi.md
// İlk diyaloglu bölüm: konuşanın ağzı KONUSMA penceresinde oynar (seslendirme gelince ses_hizala.py ile sese oturur).
const SURE = 42.2;
let DUK_A, DUK_B, TEZGAH;

// ---------- karakterler ----------
const SABUNCU = { ten: TENLER.orta, sac: ['#3A2A22', '#1E140E', '#7A6A60'], biyik: ['#2A1A14', '#140C08', '#6A4A38'], kumas: ['#D8CCB0', '#9A8E72', '#FFF6DE'],
  onluk: ['#6A4A30', '#3A2818', '#B08A60'], ir: 10 };
const HOCA = { ten: TENLER.orta, yasli: 1, sakal: ['#E8E2D8', '#A8A098', '#FFFFFF'], sarik: ['#F2ECE0', '#B8AE9E', '#FFFFFF'], kumas: ['#3E4A3A', '#222A20', '#7A8A70'],
  yaka: 'palto', gomlek: ['#E8E2D4', '#A8A090', '#FFFFFF'], gozluk: '#5A4A3A', kasRenk: '#D8D0C4' };
const MUSTERI = { ten: TENLER.acik, sac: ['#4A3022', '#24160E', '#8A6A50'], kumas: ['#4A5A6E', '#26303E', '#8A9AB0'], yaka: 'ceket', gomlek: ['#E8E2D4', '#A8A090', '#FFFFFF'] };

// ---------- konuşma: ağız, altyazı penceresine göre ----------
const SATIRLAR = [
  [0.62, 5.57, 'Hocam, bir şey soracağım. Dinin dünyaya faydası varsa bunca kötülük niye hâlâ var?', ['KÖTÜLÜK'], [0.62, 1.04, 1.24, 1.34, 2.14, 2.3, 2.8, 3.26, 3.64, 4.12, 4.54, 4.84, 5.32]],
  [6.9, 9.89, 'O zaman senin sabunların da pek işe yaramıyor herhâlde.', ['SABUNLARIN'], [6.9, 7.18, 7.42, 7.7, 8.22, 8.44, 8.6, 8.78, 9.18]],
  [10.34, 11.65, 'Nereden çıktı şimdi o?', ['NEREDEN'], [10.34, 10.8, 10.96, 11.26]],
  [12.5, 15.81, 'İşe yarasaydı, hâlâ bu kadar kirli el olur muydu?', ['KİRLİ'], [12.5, 12.9, 13.96, 14.2, 14.32, 14.54, 14.92, 15.02, 15.24]],
  [17.1, 20.17, 'İyi de hocam, adam sabunu kullanmıyorsa benim suçum ne?', ['SUÇUM'], [17.1, 17.4, 17.52, 18.12, 18.22, 18.58, 19.2, 19.48, 19.86]],
  [22.8, 27.03, 'Peki, insan dinin öğrettiği gibi yaşamıyorsa dinin suçu ne?', ['SUÇU'], [22.8, 23.7, 23.98, 24.4, 24.88, 25.04, 25.94, 26.44, 26.7]],
  [37.8, 39.97, 'Abi, bir saniye… Fazla verdin.', ['FAZLA'], [37.8, 38.16, 38.42, 39.18, 39.44]]];
const KIM = ['S', 'H', 'S', 'H', 'S', 'H', 'S'];
function agizA(kim, t) {
  const z = (typeof AGIZ !== 'undefined' && AGIZ[kim]) || [], e = z[Math.floor(t * 30)] || 0;
  return e < .12 ? -1 : e < .35 ? .2 : e < .6 ? .55 : e < .8 ? .8 : 1;
}
const tq12 = t => Math.floor(t * 12) / 12;
const goz = (t, f = 0) => { const d = (t + f) % 3.4; return d < .1 ? .85 : 0; };

// ---------- nesneler ----------
function sabunKalip(x, y, k, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  const r = o.renk || ['#EADFC4', '#B8A882', '#FFF8E6'], L = [-.5, -1];
  if (o.sarili) {
    cel(P('M -64 -30 L 56 -30 L 76 -48 L -44 -48 Z'), [{ c: ['#F4EEE0', '#C8BEA8', '#FFFFFF'] }], { L, s: 4, h: 2, line: '#6A5A44', lw: 2.5 });
    cel(P('M -64 -30 L 56 -30 L 56 30 L -64 30 Z'), [{ c: ['#EDE6D6', '#B8AE98', '#FFFFFF'] }], { L, s: 10, h: 3, line: '#6A5A44', lw: 2.5 });
    cel(P('M 56 -30 L 76 -48 L 76 12 L 56 30 Z'), [{ c: ['#C8BEA8', '#9A907A', '#E8E0D0'] }], { L, s: 3, line: '#6A5A44', lw: 2.5 });
    stroke('M -4 -48 L -4 30 M -64 0 L 56 0', '#A8462E', 4); stroke('M -4 -48 C 6 -60 18 -58 10 -48', '#A8462E', 3);
  } else {
    cel(P('M -60 -26 L 54 -26 L 72 -44 L -42 -44 Z'), [{ c: [r[2], r[0], '#FFFFFF'] }], { L, s: 4, h: 2, line: '#5A4A30', lw: 2.5 });
    cel(P('M -60 -26 L 54 -26 L 54 28 L -60 28 Z'), [{ c: r }], { L, s: 10, h: 3, line: '#5A4A30', lw: 2.5 });
    cel(P('M 54 -26 L 72 -44 L 72 10 L 54 28 Z'), [{ c: [r[1], r[1], r[0]] }], { L, s: 3, line: '#5A4A30', lw: 2.5 });
    stroke(ell(-3, 1, 26, 14), 'rgba(90,70,40,.5)', 3); fill(circ(-3, 1, 5), 'rgba(90,70,40,.4)');
  }
  ctx.restore();
}
function para(x, y, k, parla = 0, gumus = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  cel(ell(0, 0, 40, 16), [{ c: gumus ? ['#C8CCD0', '#8A9098', '#FFFFFF'] : ['#D9A93C', '#8A6418', '#FFF0A8'] }], { L: [-.4, -1], s: 5, h: 3, line: '#4A3208', lw: 2.5 });
  stroke(ell(0, 0, 28, 10), 'rgba(80,50,10,.45)', 2);
  if (parla > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = parla;
    const g = ctx.createRadialGradient(10, -6, 2, 10, -6, 90); g.addColorStop(0, 'rgba(255,240,180,1)'); g.addColorStop(1, 'rgba(255,200,100,0)'); ctx.fillStyle = g; ctx.fillRect(-100, -100, 200, 200);
    stroke('M 10 -60 L 10 48 M -44 -6 L 64 -6', 'rgba(255,250,220,.95)', 4); ctx.restore();
  }
  ctx.restore();
}
function zil(x, y, k, a) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  stroke('M -60 0 C -60 -40 0 -40 0 -10 C 0 10 -20 14 -30 4', '#3A2814', 8); stroke('M -60 0 L -60 -60', '#3A2814', 10);
  ctx.translate(0, -6); ctx.rotate(a);
  stroke('M 0 0 L 0 26', '#5A4020', 4);
  cel(P('M -34 90 C -34 50 -26 26 0 26 C 26 26 34 50 34 90 C 40 96 40 100 34 102 L -34 102 C -40 100 -40 96 -34 90 Z'), [{ c: ['#D9A93C', '#8A6418', '#FFF0A8'] }], { L: [-.5, -1], s: 10, h: 5, line: '#4A3208', lw: 3 });
  fill(circ(Math.sin(a * 3) * 10, 106, 9), '#6A4A18');
  ctx.restore();
}
// Yakın plan el: yen + manşet + el; isaret: işaret parmağı uzanır. (x, y) parmak ucu bölgesi, rot el yönü.
function el(x, y, k, kumas, rot = 0, isaret = false) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  const L = [-.4, -1], ten = TENLER.orta;
  cel(P('M -420 -60 L -150 -46 L -150 46 L -420 70 Z'), [{ c: kumas }], { L, s: 12, h: 5, line: '#2A1C14', lw: 3 });
  cel(P('M -160 -50 L -130 -48 L -130 48 L -160 50 Z'), [{ c: [kumas[1], kumas[1], kumas[0]] }], { L, s: 3, line: '#2A1C14', lw: 3 });
  cel(P('M -132 -40 C -90 -52 -30 -50 0 -36 C 20 -26 22 -6 4 2 C 30 10 30 30 6 36 C -40 46 -100 44 -132 40 Z'), [{ c: ten }], { L, s: 8, h: 4, line: '#4A2418', lw: 3 });
  if (isaret) cel(limb(-10, -30, 96, -40, 15, 12), [{ c: ten }], { L, s: 5, h: 3, line: '#4A2418', lw: 3 });
  for (const yy of [-8, 12, 30]) stroke(`M -30 ${yy} C -10 ${yy + 2} 4 ${yy + 2} 12 ${yy}`, 'rgba(90,40,20,.45)', 2.5);
  cel(P('M -92 -44 C -70 -70 -40 -76 -20 -60 C -30 -50 -50 -40 -70 -36 Z'), [{ c: ten }], { L, s: 4, h: 2, line: '#4A2418', lw: 2.5 });
  ctx.restore();
}

// ---------- plakalar ----------
function kule(b, x, y, n, r) {
  const renkler = [['#EADFC4', '#C8B88E'], ['#A8AC6A', '#7A7E44'], ['#D8A88E', '#A87A62'], ['#F2EEE2', '#C8C0AE']];
  for (let i = 0; i < n; i++) { const [a, c] = renkler[Math.floor(r() * 4)], yy = y - (i + 1) * 30, xx = x + (r() - .5) * 6;
    b.fillStyle = a; b.fillRect(xx, yy, 66, 28); b.fillStyle = c; b.fillRect(xx, yy + 20, 66, 8); b.fillStyle = 'rgba(255,255,255,.35)'; b.fillRect(xx, yy, 66, 3);
    b.strokeStyle = 'rgba(60,40,20,.5)'; b.lineWidth = 2; b.strokeRect(xx, yy, 66, 28); }
}
function boyaDukA() {
  const [c, b] = plaka(), r = rng(15);
  let g = b.createLinearGradient(0, 0, 1080, 1300); g.addColorStop(0, '#D8B48A'); g.addColorStop(1, '#8A6440'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  g = b.createRadialGradient(-100, 500, 50, -100, 500, 1100); g.addColorStop(0, 'rgba(255,236,190,.55)'); g.addColorStop(1, 'rgba(255,220,160,0)'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  for (const y of [430, 690, 950]) {
    for (let x = 60; x < 1000; x += 78) { if (r() < .2) { b.fillStyle = '#F4EEE0'; b.fillRect(x, y - 52, 66, 50); b.strokeStyle = '#A8462E'; b.lineWidth = 3; b.beginPath(); b.moveTo(x + 33, y - 52); b.lineTo(x + 33, y - 2); b.moveTo(x, y - 27); b.lineTo(x + 66, y - 27); b.stroke(); }
      else kule(b, x, y, 2 + Math.floor(r() * 4), r); }
    b.fillStyle = '#5A3A22'; b.fillRect(30, y, 1020, 24); b.fillStyle = 'rgba(255,220,170,.4)'; b.fillRect(30, y, 1020, 4); b.fillStyle = 'rgba(0,0,0,.25)'; b.fillRect(30, y + 24, 1020, 14);
  }
  // asılı terazi
  b.strokeStyle = '#6A4A20'; b.lineWidth = 4; b.beginPath(); b.moveTo(900, 0); b.lineTo(900, 120); b.moveTo(800, 130); b.lineTo(1000, 130); b.stroke();
  for (const x of [800, 1000]) { b.beginPath(); b.moveTo(x, 130); b.lineTo(x - 36, 210); b.moveTo(x, 130); b.lineTo(x + 36, 210); b.stroke(); b.fillStyle = '#B08838'; b.beginPath(); b.ellipse(x, 214, 46, 12, 0, 0, Math.PI * 2); b.fill(); }
  // tezgâh
  b.fillStyle = '#9A6A40'; b.fillRect(-10, 1296, W + 20, 44); b.fillStyle = 'rgba(255,220,170,.5)'; b.fillRect(-10, 1296, W + 20, 4);
  g = b.createLinearGradient(0, 1340, 0, 1780); g.addColorStop(0, '#5A3A22'); g.addColorStop(1, '#3A2414'); b.fillStyle = g; b.fillRect(-10, 1340, W + 20, 440);
  for (let x = 40; x < W; x += 340) { b.strokeStyle = 'rgba(0,0,0,.35)'; b.lineWidth = 5; b.strokeRect(x, 1380, 300, 340); b.strokeStyle = 'rgba(255,200,150,.1)'; b.lineWidth = 2; b.strokeRect(x + 8, 1388, 284, 324); }
  b.fillStyle = '#7A5A3E'; b.fillRect(-10, 1780, W + 20, 140);
  for (let x = -40; x < W; x += 120) { b.fillStyle = 'rgba(0,0,0,.12)'; b.fillRect(x, 1780, 4, 140); }
  // tezgâh üstü: kâğıt destesi, ip makarası
  b.fillStyle = '#F2ECDC'; b.fillRect(120, 1268, 150, 30); b.fillStyle = '#E4DCC8'; b.fillRect(126, 1262, 140, 8);
  b.fillStyle = '#A8462E'; b.beginPath(); b.ellipse(960, 1276, 30, 22, 0, 0, Math.PI * 2); b.fill(); b.fillStyle = '#6A2A1A'; b.beginPath(); b.ellipse(960, 1276, 10, 8, 0, 0, Math.PI * 2); b.fill();
  DUK_A = c;
}
function boyaDukB() {
  const [c, b] = plaka(), r = rng(16);
  let g = b.createLinearGradient(0, 0, 0, 1520); g.addColorStop(0, '#C8A27A'); g.addColorStop(1, '#8A6440'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  // kapı
  b.fillStyle = '#3A2414'; b.fillRect(150, 400, 380, 1130);
  g = b.createLinearGradient(0, 460, 0, 920); g.addColorStop(0, '#FFF4DA'); g.addColorStop(1, '#F0DCB4'); b.fillStyle = g; b.fillRect(190, 450, 300, 470);
  b.fillStyle = '#D8C4A0'; for (let i = 0; i < 4; i++) { const h = 80 + r() * 160; b.fillRect(200 + i * 72, 920 - h, 60, h); }
  b.fillStyle = '#3A2414'; b.fillRect(334, 450, 12, 470); b.fillRect(190, 680, 300, 12);
  b.fillStyle = '#6A4426'; b.fillRect(190, 930, 300, 580); b.strokeStyle = 'rgba(0,0,0,.35)'; b.lineWidth = 5; b.strokeRect(220, 970, 240, 220); b.strokeRect(220, 1230, 240, 240);
  b.fillStyle = '#D9A93C'; b.beginPath(); b.arc(462, 1200, 12, 0, Math.PI * 2); b.fill();
  // vitrin
  b.fillStyle = '#3A2414'; b.fillRect(620, 440, 410, 680);
  g = b.createLinearGradient(0, 470, 0, 1090); g.addColorStop(0, '#FFF6E0'); g.addColorStop(1, '#F2E0BA'); b.fillStyle = g; b.fillRect(650, 470, 350, 620);
  for (let x = 660; x < 990; x += 74) kule(b, x, 1090, 2 + Math.floor(r() * 3), r);
  b.fillStyle = '#3A2414'; b.fillRect(820, 470, 12, 620);
  b.fillStyle = 'rgba(180,60,40,.55)'; b.fill(P('M 650 470 L 740 470 C 720 640 720 820 760 1090 L 650 1090 Z'));
  // ışık hüzmeleri ve zemin
  b.fillStyle = 'rgba(255,240,200,.18)'; b.fill(P('M 650 470 L 1000 470 L 1080 1600 L 560 1600 Z'));
  g = b.createLinearGradient(0, 1520, 0, H); g.addColorStop(0, '#8A6A4A'); g.addColorStop(1, '#5A4028'); b.fillStyle = g; b.fillRect(0, 1520, W, 400);
  for (let y = 1540; y < H; y += 70) for (let x = (y / 70 % 2) * 60; x < W; x += 120) { b.fillStyle = 'rgba(0,0,0,.08)'; b.fillRect(x, y, 60, 70); }
  g = b.createRadialGradient(340, 700, 40, 340, 700, 900); g.addColorStop(0, 'rgba(255,236,190,.35)'); g.addColorStop(1, 'rgba(255,220,160,0)'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  DUK_B = c;
}
function boyaTezgah() {
  const [c, b] = plaka(), r = rng(17);
  for (let y = -40; y < H; y += 180) { const t = r(); b.fillStyle = `rgb(${130 + t * 20},${86 + t * 12},${52 + t * 8})`; b.fillRect(0, y, W, 176);
    for (let i = 0; i < 10; i++) { const yy = y + r() * 176; b.strokeStyle = `rgba(60,30,10,${.15 + r() * .2})`; b.lineWidth = 1 + r() * 2; b.beginPath(); b.moveTo(0, yy); for (let x = 0; x <= W; x += 60) b.lineTo(x, yy + Math.sin(x * .01 + i) * 5); b.stroke(); }
    b.fillStyle = 'rgba(30,14,6,.6)'; b.fillRect(0, y + 176, W, 4); }
  const g = b.createRadialGradient(400, 700, 60, 540, 960, 1300); g.addColorStop(0, 'rgba(255,230,180,.35)'); g.addColorStop(1, 'rgba(20,8,4,.55)'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  TEZGAH = c;
}
function onTezgah(y) { fill(`M -20 ${y} L 1100 ${y} L 1100 1940 L -20 1940 Z`, '#3A2414'); fill(`M -20 ${y} L 1100 ${y} L 1100 ${y + 8} L -20 ${y + 8} Z`, 'rgba(255,220,170,.45)'); }

// ---------- çekimler ----------
function sabuncuYakin(t, a0, ek = {}) {
  const tq = tq12(t);
  const o = { ...SABUNCU, x: 620, y: 860, k: .78, L: [-.5, -1], gx: -8, gy: 2, lid: goz(tq, .3), kas: .2, agiz: agizA('S', a0 + t), basEgim: -.03, kollar: ek.kollar || [], ...ek };
  insan({ ...o, kollar: [] });
  return o;
}
function hocaYakin(t, a0, ek = {}) {
  const tq = tq12(t);
  ctx.drawImage(DUK_B, 0, 0);
  const o = { ...HOCA, x: 560, y: 960, k: 1.0, L: [-.4, -1], gx: 7, gy: 1, lid: .18 + goz(tq, 1.1), kas: .1, agiz: agizA('H', a0 + t), basEgim: .03, ...ek };
  insan({ ...o, kollar: [] });
  return o;
}
function s01(t) {
  const tq = tq12(t);
  kam(lerp(1.12, 1.2, ease(cl(t / 7))), 600, 1000);
  ctx.drawImage(DUK_A, 0, 0);
  const sar = ss(.6, 3.2, tq), bak = ss(.3, .9, tq);
  const o = sabuncuYakin(t, 0, { gx: lerp(0, -8, bak), gy: lerp(8, 2, bak), kas: .35,
    kollar: [{ ust: [-160, 200, -190, 380, 42, 34], alt: [-190, 380, -100 + Math.sin(tq * 8) * 14 * (1 - ss(3, 3.3, tq)), 540, 34, 28], el: [-92 + Math.sin(tq * 8) * 14 * (1 - ss(3, 3.3, tq)), 548] },
      { ust: [160, 200, 190, 380, 42, 34], alt: [190, 380, 100 - Math.sin(tq * 8) * 14 * (1 - ss(3, 3.3, tq)), 540, 34, 28], el: [92 - Math.sin(tq * 8) * 14 * (1 - ss(3, 3.3, tq)), 548] }] });
  // kâğıt ve sabun: kanatlar kapanır
  const kx = 620, ky = 1288;
  fill(`M ${kx - 150} ${ky + 6} L ${kx + 150} ${ky + 6} L ${kx + 130} ${ky - 22} L ${kx - 130} ${ky - 22} Z`, 'rgba(0,0,0,.2)');
  if (sar < 1) fill(`M ${kx - 140 * (1 - sar * .6)} ${ky + 4} L ${kx + 140 * (1 - sar * .6)} ${ky + 4} L ${kx + 120 * (1 - sar * .6)} ${ky - 30} L ${kx - 120 * (1 - sar * .6)} ${ky - 30} Z`, '#F2ECDC');
  sabunKalip(kx, ky - 30, .9, 0, { sarili: sar > .7 });
  insan({ ...o, sadeceKol: 1 });
  arkaBas({ x: 150, y: 1700, k: 1.35, sac: HOCA.sakal, kumas: HOCA.kumas, ten: HOCA.ten, sarik: HOCA.sarik, L: [.4, -.9] });
}
function s02(t) {
  const tq = tq12(t), al = ss(.1, .8, tq), cevir = Math.sin(tq * 2.4) * .5 * al;
  kam(1.06, 560, 1060);
  const o = hocaYakin(t, 6.0, { gx: lerp(0, 7, ss(1, 1.4, tq)), gy: lerp(8, 1, ss(1, 1.4, tq)),
    kollar: [{ ust: [-160, 200, -230, 380, 44, 36], alt: [-230, 380, lerp(-200, -110, al), lerp(520, 300, al), 36, 30], el: [lerp(-196, -100, al), lerp(530, 290, al)] }] });
  const [hx, hy] = elDunya(o, 0);
  sabunKalip(hx + 30, hy - 50, 1.1, cevir);
  insan({ ...o, sadeceKol: 1 });
  onTezgah(1640);
}
function s03(t) {
  const tq = tq12(t);
  kam(1.42, 620, 900);
  ctx.drawImage(DUK_A, 0, 0);
  const kalk = ss(.3, .7, tq);
  const o = sabuncuYakin(t, 9.8, { kas: .85, gx: -7, gy: 1,
    kollar: [{ ust: [-160, 200, -190, 380, 42, 34], alt: [-190, 380, -100, 540, 34, 28], el: [-92, 548] },
      { ust: [160, 200, lerp(190, 240, kalk), lerp(380, 300, kalk), 42, 34], alt: [lerp(190, 240, kalk), lerp(380, 300, kalk), lerp(100, 260, kalk), lerp(540, 200, kalk), 34, 28], el: [lerp(92, 266, kalk), lerp(548, 188, kalk)] }] });
  sabunKalip(620, 1258, .9, 0, { sarili: true });
  insan({ ...o, sadeceKol: 1 });
}
function s04(t) {
  const tq = tq12(t), goster = ss(.4, 1.2, tq);
  kam(lerp(1.06, 1.12, ease(cl(t / 5.4))), 560, 1040);
  const o = hocaYakin(t, 11.9, { gx: 6, gy: 1, kas: .25,
    kollar: [{ ust: [-160, 200, -230, 340, 44, 36], alt: [-230, 340, lerp(-110, -170, goster), lerp(300, 120, goster), 36, 30], el: [lerp(-100, -170, goster), lerp(290, 106, goster)] }] });
  const [hx, hy] = elDunya(o, 0);
  sabunKalip(hx + 20, hy - 54, 1.1, -.15 + Math.sin(tq * 1.6) * .08);
  insan({ ...o, sadeceKol: 1 });
  onTezgah(1640);
}
function s05(t) {
  const tq = tq12(t), birak = ss(.1, .9, tq), avuc = ss(1.2, 1.6, tq) * (1 - ss(4.0, 4.4, tq));
  kam(1.0, 540, 960);
  ctx.drawImage(DUK_A, 0, 0);
  const s = { ...SABUNCU, x: 760, y: 900, k: .62, L: [-.5, -1], gx: -8, gy: 2, lid: goz(tq, .5), kas: .45, agiz: agizA('S', 16.0 + t), basEgim: -.04,
    kollar: [{ ust: [-160, 200, -210, 360, 42, 34], alt: [-210, 360, lerp(-120, -260, avuc), lerp(lerp(380, 560, birak), 330, avuc), 34, 28], el: [lerp(-112, -272, avuc), lerp(lerp(370, 566, birak), 322, avuc)] },
      { ust: [160, 200, 210, 360, 42, 34], alt: [210, 360, lerp(130, 260, avuc), lerp(540, 330, avuc), 34, 28], el: [lerp(124, 272, avuc), lerp(548, 322, avuc)] }] };
  insan({ ...s, kollar: [] });
  const [bx, by] = elDunya(s, 0);
  if (birak < 1) sabunKalip(bx, by - 26, .7, 0, { sarili: true }); else sabunKalip(668, 1270, .7, 0, { sarili: true });
  insan({ ...s, sadeceKol: 1 });
  const h = { ...HOCA, tamBoy: 1, x: 300, y: 1040, k: .64, L: [.3, -1], gx: 8, gy: 1, lid: .2 + goz(tq, 1.7), kas: .1, agiz: -1, basEgim: .04, pantolon: ['#2E2C32', '#16141A', '#6A6874'],
    kollar: [{ ust: [-160, 200, -190, 380, 44, 36], alt: [-190, 380, -150, 540, 36, 30], el: [-150, 550] }, { ust: [160, 200, 210, 360, 44, 36], alt: [210, 360, 260, 300, 36, 30], el: [270, 292] }] };
  insan(h);
  const [hx, hy] = elDunya(h, 1); sabunKalip(hx + 14, hy - 30, .62, -.1);
}
function s06(t) {
  const tq = tq12(t);
  if (t < 1.8) {
    kam(1.0, 540, 960); ctx.drawImage(TEZGAH, 0, 0);
    const k = ease(cl(t / 1.6)), y = lerp(760, 1060, k);
    ctx.save(); ctx.globalAlpha = .25 + k * .4; fill(ell(560, 1110, 220 - (1 - k) * 60, 60 - (1 - k) * 20), '#1A0A04'); ctx.restore();
    sabunKalip(560, y, 2.6, lerp(-.2, 0, k));
    el(470 + lerp(0, 40, k), y - 30, 2.2, HOCA.kumas, .2);
    return;
  }
  const tt = t - 1.8;
  kam(lerp(1.06, 1.22, ease(cl(tt / 5.2))), 560, 960);
  hocaYakin(tt, 22.4, { gx: 6, gy: 1, kas: .45, lid: .1 + goz(tq12(tt), .6) });
  onTezgah(1640);
}
function s07(t) {
  const tq = tq12(t);
  if (t < 3.2) {
    kam(lerp(1.42, 1.55, ease(cl(t / 3.2))), 620, 880);
    ctx.drawImage(DUK_A, 0, 0);
    const ac = ss(.5, .8, tq) * (1 - ss(1.4, 1.8, tq)), dus = ss(1.9, 2.6, tq);
    const o = sabuncuYakin(t, 27.4, { agiz: ac > .3 ? .35 : -1, kas: lerp(.5, .15, dus), gx: lerp(-7, -2, dus), gy: lerp(1, 9, dus), lid: Math.max(dus * .45, goz(tq, 2.4)),
      kollar: [{ ust: [-160, 200, -190, 380, 42, 34], alt: [-190, 380, -100, 540, 34, 28], el: [-92, 548] }, { ust: [160, 200, 190, 380, 42, 34], alt: [190, 380, 100, 540, 34, 28], el: [92, 548] }] });
    sabunKalip(668, 1258, .9, 0, { sarili: true });
    insan({ ...o, sadeceKol: 1 });
    return;
  }
  const tt = t - 3.2, cal = tt * 9, sal = Math.sin(cal) * .5 * Math.exp(-tt * 1.4);
  kam(2.1, 360, 560); ctx.drawImage(DUK_B, 0, 0);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .5 * ss(0, .6, tt); fill('M 490 450 L 530 450 L 560 1520 L 490 1520 Z', 'rgba(255,240,200,.8)'); ctx.restore();
  zil(390, 400, 1.05, sal);
  ctx.save(); ctx.globalAlpha = Math.exp(-tt * 1.6) * .9; for (const [dx, a] of [[-70, -.5], [70, .5]]) stroke(`M ${390 + dx} ${470} q ${dx * .4} ${-30} ${dx * .2} ${-70}`, '#FFE2B0', 5); ctx.restore();
}
function s08(t) {
  const tq = tq12(t);
  if (t < 2.6) {
    kam(1.0, 540, 960); ctx.drawImage(DUK_A, 0, 0);
    const al = ss(.2, .8, tq), koy = ss(1.0, 1.4, tq), git = ss(1.7, 2.6, t);
    insan({ ...SABUNCU, x: 760, y: 900, k: .62, L: [-.5, -1], gx: lerp(-6, -9, git), gy: lerp(6, 2, git), lid: goz(tq, .2), kas: .2, agiz: -1,
      kollar: [{ ust: [-160, 200, -190, 380, 42, 34], alt: [-190, 380, -100, 540, 34, 28], el: [-92, 548] }, { ust: [160, 200, 190, 380, 42, 34], alt: [190, 380, 100, 540, 34, 28], el: [92, 548] }] });
    for (let i = 0; i < 5; i++) if (koy > i * .2) para(560 + i * 26, 1288 - (i % 2) * 6, .5, 0, i % 3 === 0);
    const m = { ...MUSTERI, tamBoy: 1, adim: git > 0 && git < 1 ? tq * 6 : null, x: lerp(420, -160, git), y: 1040, k: .64, L: [.3, -1], gx: lerp(8, -8, ss(1.6, 1.8, t)), gy: 2, lid: goz(tq, 1), agiz: -1,
      kollar: [{ ust: [-160, 200, -190, 380, 42, 34], alt: [-190, 380, -150, 540, 34, 28], el: [-150, 548] },
        { ust: [160, 200, 220, 330, 42, 34], alt: [220, 330, lerp(340, 260, al), lerp(380, 440, al) - koy * 40 * (1 - ss(1.4, 1.6, tq)), 34, 28], el: [lerp(350, 270, al), lerp(380, 450, al) - koy * 40 * (1 - ss(1.4, 1.6, tq))] }] };
    insan(m);
    if (al > .5) { const [hx, hy] = elDunya(m, 1); sabunKalip(hx + 10, hy - 24, .6, 0, { sarili: true }); } else sabunKalip(668, 1270, .7, 0, { sarili: true });
    insan({ ...HOCA, tamBoy: 1, x: 120, y: 1060, k: .6, L: [.3, -1], gx: 8, gy: 2, lid: .2, kas: .1, agiz: -1, kollar: [{ ust: [-160, 200, -190, 380, 44, 36], alt: [-190, 380, -150, 540, 36, 30], el: [-150, 550] }, { ust: [160, 200, 180, 380, 44, 36], alt: [180, 380, 120, 520, 36, 30], el: [116, 528] }], pantolon: ['#2E2C32', '#16141A', '#6A6874'] });
    return;
  }
  const tt = t - 2.6;
  kam(lerp(1.0, 1.06, ease(cl(tt / 2.4))), 540, 960); ctx.drawImage(TEZGAH, 0, 0);
  // beş para sırada; parmak tek tek aşağı çeker; beşinci (fazladan olan) çekilince parlar
  const say = ss(.05, 1.5, tt) * 5;
  const sira = [[200, 820], [370, 790], [540, 830], [710, 800], [880, 826]];
  sira.forEach(([x, y], i) => { const g = cl(say - i), yy = y + ease(g) * 330, xx = x + ease(g) * (i - 2) * -50;
    para(xx, yy, 2.3, i === 4 ? ss(1.45, 1.7, tt) * (.8 + .2 * Math.sin(tt * 9)) : 0, i === 1 || i === 3); });
  const i = Math.min(4, Math.floor(say)), g = cl(say - i), [x0, y0] = sira[i];
  const ex = x0 + ease(g) * (i - 2) * -50 + 10, ey = y0 - 20 + ease(g) * 330 - (say >= 5 ? 60 : 0);
  el(ex + 120, ey + 80, 1.5, SABUNCU.kumas, -2.2, true);
}
function s09(t) {
  const tq = tq12(t), uzat = ss(.1, .7, tq);
  kam(lerp(1.04, 1.12, ease(cl(t / 5))), 600, 960);
  ctx.drawImage(DUK_A, 0, 0);
  const s = { ...SABUNCU, x: 720, y: 880, k: .72, L: [-.5, -1], gx: -9, gy: 1, lid: goz(tq, .4), kas: .3, agiz: agizA('S', 37.4 + t), basEgim: -.05,
    kollar: [{ ust: [-160, 200, -260, 260, 42, 34], alt: [-260, 260, lerp(-150, -440, uzat), lerp(520, 200, uzat), 34, 28], el: [lerp(-140, -452, uzat), lerp(530, 190, uzat)] },
      { ust: [160, 200, 190, 380, 42, 34], alt: [190, 380, 100, 540, 34, 28], el: [92, 548] }] };
  insan({ ...s, kollar: [] });
  insan({ ...s, sadeceKol: 1 });
  const [px, py] = elDunya(s, 0); para(px - 10, py - 30, .8, .6 + Math.sin(tq * 6) * .2, false);
  insan({ ...HOCA, x: 190, y: 1000, k: .7, L: [.3, -1], gx: 9, gy: 1, lid: ss(1.2, 1.8, tq) * .3, kas: -.05, agiz: ss(1.4, 1.8, tq) > .5 ? -3 : -1, basEgim: .04, kollar: [] });
}

const SAHNELER = [
  { a: 0, b: 6.0, f: s01, y: 1580 }, { a: 6.0, b: 9.8, f: s02, y: 1580 }, { a: 9.8, b: 11.9, f: s03, y: 1580 }, { a: 11.9, b: 16.0, f: s04, y: 1580 },
  { a: 16.0, b: 20.6, f: s05, y: 1580 }, { a: 20.6, b: 27.4, f: s06, y: 1580 }, { a: 27.4, b: 32.4, f: s07, y: 1580 }, { a: 32.4, b: 37.4, f: s08, y: 1580 },
  { a: 37.4, b: 42.2, f: s09, y: 1580 }];
// Zaman çizelgesi patronun repliklerine göre (ses/montaj.py REPLIK); altyazı kelimeleri araclar/ses_hizala.py ile.
bolumKur({ sure: SURE, sahneler: SAHNELER, satirlar: SATIRLAR, boya: () => { boyaDukA(); boyaDukB(); boyaTezgah(); } });
