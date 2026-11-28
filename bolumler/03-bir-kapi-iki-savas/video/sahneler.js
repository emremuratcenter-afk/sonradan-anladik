// Sonradan Anladık · Bölüm 03 "Bir Kapı, İki Savaş" · 10 sahne, cel, sessiz. Yardımcılar: assets/lib/cel.js, assets/lib/insan.js.
// İşgal askerleri yalnız gri siluet (arma/sembol yok). Altyazı zamanları okuma hızına göre tahmini.
const W = 1080, H = 1920, FPS = 30, SURE = 50;
const cv = document.getElementById('c'), ANA = cv.getContext('2d');
let ctx = ANA;
let GREN, BLOOM, OFIS, SARAY, EV, HAVA, KAGIT_DOKU;

// ---------- karakterler ----------
const LAMIJA = { kadin: 1, ten: TENLER.acik, sac: ['#4A3A36', '#2A201E', '#8A7A74'], kumas: ['#5E4E5A', '#32283A', '#A894A8'], yaka: 'palto', gomlek: ['#B8A07A', '#7A6644', '#E8D0A0'], ir: 10, iris: ['#5A4026', '#2A1A0E'] };
const GOREVLI = { ten: TENLER.acik, sac: ['#8A8480', '#4E4A48', '#D0CCC8'], sakal: ['#8A8480', '#4E4A48', '#D0CCC8'], kipa: 1, gozluk: '#2A2A2A', kumas: ['#2E3A52', '#18202E', '#6A7AA0'], yaka: 'ceket', kravat: ['#6A1E2A', '#3A0E14', '#B0505A'] };
const MIRA = { kadin: 1, ten: TENLER.acik, uzunSac: 1, sac: ['#2A1A14', '#140C08', '#6A4A38'], kumas: ['#6A5040', '#3A2A20', '#B8987A'], yaka: 'palto', gomlek: ['#3E5A4A', '#22362A', '#7A9A86'], ir: 11, iris: ['#4A2A16', '#24140A'] };
const SERVET = { kadin: 1, ten: TENLER.orta, basortusu: ['#EDE6DA', '#B0A496', '#FFFFFF'], kumas: ['#5A3E5E', '#2E1E32', '#A07AA8'], yaka: 'elbise' };
const DERVIS = { ten: TENLER.orta, fes: 1, gozluk: '#3A2A1A', biyik: ['#2A1A14', '#140C08', '#6A4A38'], kumas: ['#4A443E', '#26221E', '#8E867C'], yaka: 'ceket', kravat: ['#6A1E22', '#3A0E12', '#B0504A'] };
const YASLI_MIRA = { kadin: 1, yasli: 1, ten: TENLER.acik, topuz: 1, sac: ['#C8C2BC', '#8A8480', '#F4F0EC'], gozluk: '#5A4A3A', kumas: ['#4A5A6E', '#26303E', '#8A9AB0'], yaka: 'elbise', bros: '#D9A93C' };
const OGUL = { ten: TENLER.acik, sac: ['#5A5450', '#2E2A28', '#9A948E'], biyik: ['#6A6460', '#3A3634', '#AAA49E'], kumas: ['#9A7A56', '#5A4430', '#E0BE90'], yaka: 'palto', gomlek: ['#8EA4C0', '#56687E', '#C8D6E6'] };

// ---------- ortak ----------
function kam(s, cx, cy) { cx = cl(cx, 540 / s, 1080 - 540 / s); cy = cl(cy, 960 / s, 1920 - 960 / s); ctx.setTransform(s, 0, 0, s, 540 - cx * s, 960 - cy * s); }
function son(t, o = {}) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const bx = BLOOM.getContext('2d'); bx.clearRect(0, 0, 270, 480); bx.filter = 'brightness(.62) contrast(3.4)'; bx.drawImage(cv, 0, 0, 270, 480); bx.filter = 'none';
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .3; ctx.filter = 'blur(12px)'; ctx.drawImage(BLOOM, 0, 0, W, H); ctx.globalAlpha = .2; ctx.filter = 'blur(44px)'; ctx.drawImage(BLOOM, 0, 0, W, H); ctx.restore();
  if (o.sepya) { const k = document.createElement('canvas'); k.width = W; k.height = H; const kx = k.getContext('2d'); kx.filter = `sepia(${o.sepya}) saturate(.85) contrast(.95)`; kx.drawImage(cv, 0, 0); ctx.drawImage(k, 0, 0); }
  const g = ctx.createRadialGradient(540, 1000, 420, 540, 1000, 1300); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,4,6,.6)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = o.ton || 'rgba(255,150,80,.14)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  const r = rng(Math.floor(t * FPS) * 7 + 3);
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .08; ctx.translate(-r() * 256, -r() * 256);
  ctx.fillStyle = ctx.createPattern(GREN, 'repeat'); ctx.fillRect(0, 0, W + 256, H + 256); ctx.restore();
}
function plaka() { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; }
const isik = (x, y, lx, ly) => { const l = Math.hypot(lx - x, ly - y); return [(lx - x) / l, (ly - y) / l]; };

// ---------- belge (fotokopi ya da aslı) ----------
function boyaKagitDoku() {
  const c = document.createElement('canvas'); c.width = 600; c.height = 800; const x = c.getContext('2d'), id = x.createImageData(600, 800), r = rng(5);
  for (let i = 0; i < id.data.length; i += 4) { const v = 255 - Math.pow(r(), 9) * 200 - r() * 18; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  x.putImageData(id, 0, 0); KAGIT_DOKU = c;
}
function belge(o) {
  const asil = o.tip === 'asil', ink = asil ? '#5A3A1A' : '#4A4A4A', ink2 = asil ? '#8A6A3A' : '#7A7A7A';
  ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot || 0); ctx.scale(o.k, o.k);
  ctx.save(); ctx.globalAlpha = .35; fill('M -290 -384 L 314 -380 L 318 420 L -286 416 Z', '#000'); ctx.restore();
  fill('M -300 -400 L 300 -400 L 300 400 L -300 400 Z', asil ? '#F2E6C8' : '#E6E3DA');
  if (!asil) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(KAGIT_DOKU, -300, -400); ctx.restore(); fill('M -300 -400 L 300 -400 L 300 -380 L -300 -380 Z', 'rgba(60,60,60,.25)'); }
  stroke('M -270 -370 L 270 -370 L 270 370 L -270 370 Z', ink2, 5); stroke('M -256 -356 L 256 -356 L 256 356 L -256 356 Z', ink2, 2);
  for (const sx of [1, -1]) for (let i = 0; i < 7; i++) { const a = -2.3 + i * .32; ctx.save(); ctx.scale(sx, 1); ctx.translate(Math.cos(a) * 70, -250 + Math.sin(a) * 70); ctx.rotate(a + 1.2); fill(ell(0, 0, 14, 6), asil ? '#8A9A4A' : '#8A8A8A'); ctx.restore(); }
  fill(circ(0, -250, 34), asil ? '#C9963A' : '#9A9A9A'); stroke(circ(0, -250, 34), ink, 3);
  for (const [y, w, h] of [[-150, 360, 18], [-110, 260, 10], [-50, 420, 7], [-26, 400, 7], [-2, 430, 7], [40, 300, 14], [74, 300, 14], [130, 420, 7], [154, 380, 7], [178, 410, 7]]) fill(`M ${-w / 2} ${y - h / 2} h ${w} v ${h} h ${-w} Z`, h > 12 ? ink : ink2);
  fill(circ(170, 290, 58), asil ? 'rgba(170,40,40,.85)' : 'rgba(90,90,90,.75)'); stroke(circ(170, 290, 46), asil ? '#F2D0B0' : '#CFCFCF', 2);
  stroke('M -220 300 C -190 270 -170 320 -140 290 C -120 270 -100 310 -60 280', ink, 3);
  if (o.parlak) { ctx.save(); ctx.globalAlpha = o.parlak; fill('M -300 -400 L 300 -400 L 300 400 L -300 400 Z', '#FFF6E0'); ctx.restore(); }
  ctx.restore();
}

// ---------- plakalar ----------
function boyaOfis() {
  const [c, b] = plaka(), r = rng(3);
  let g = b.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#7A867E'); g.addColorStop(1, '#4E5852'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  // pencere
  b.fillStyle = '#D8D4C8'; b.fillRect(620, 280, 420, 720);
  g = b.createLinearGradient(0, 300, 0, 980); g.addColorStop(0, '#C2CED6'); g.addColorStop(1, '#E6E8E2'); b.fillStyle = g; b.fillRect(642, 302, 376, 676);
  b.fillStyle = '#9AA6A8'; b.fill(P('M 642 860 C 720 820 820 840 900 810 C 960 800 1000 820 1018 830 L 1018 978 L 642 978 Z'));
  for (let x = 650; x < 1018; x += 46 + r() * 30) { const h = 40 + r() * 70; b.fillStyle = r() < .5 ? '#7A8286' : '#868E90'; b.fillRect(x, 978 - h, 40, h); b.fillStyle = '#8A5A4A'; b.fill(P(`M ${x - 4} ${978 - h} L ${x + 20} ${978 - h - 18} L ${x + 44} ${978 - h} Z`)); }
  b.fillStyle = '#D8D4C8'; b.fillRect(822, 302, 16, 676); b.fillRect(642, 620, 376, 14);
  b.fillStyle = 'rgba(255,255,255,.25)'; b.fillRect(642, 302, 4, 676);
  // kitaplık
  b.fillStyle = '#4A3020'; b.fillRect(40, 220, 410, 960);
  for (let s = 0; s < 4; s++) {
    const y0 = 250 + s * 232; b.fillStyle = '#2A1A10'; b.fillRect(56, y0, 378, 204);
    for (let x = 64; x < 420;) { const w = 18 + r() * 26, h = 130 + r() * 60, col = ['#7A2A2A', '#2A4A6A', '#6A5A2A', '#3A5A3A', '#8A6A4A', '#4A3A5A'][Math.floor(r() * 6)];
      b.fillStyle = col; b.fillRect(x, y0 + 204 - h, w, h); b.fillStyle = 'rgba(255,240,200,.25)'; b.fillRect(x + 3, y0 + 204 - h + 14, w - 6, 4); x += w + 2; }
    b.fillStyle = '#5A3A24'; b.fillRect(40, y0 + 204, 410, 18);
  }
  // takvim 1999
  b.fillStyle = '#F2EEE4'; b.fillRect(478, 330, 120, 160); b.fillStyle = '#A83030'; b.fillRect(478, 330, 120, 42);
  b.fillStyle = '#FFFFFF'; b.font = '700 30px FiraSans'; b.textAlign = 'center'; b.textBaseline = 'middle'; b.fillText('1999', 538, 352);
  b.fillStyle = '#8A8A8A'; for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) b.fillRect(490 + i * 21, 390 + j * 22, 12, 10);
  // masa
  b.fillStyle = '#7A5236'; b.fill(P('M -10 1470 L 1090 1470 L 1090 1560 L -10 1560 Z'));
  b.fillStyle = 'rgba(255,220,170,.4)'; b.fillRect(-10, 1470, 1100, 4);
  g = b.createLinearGradient(0, 1560, 0, H); g.addColorStop(0, '#4A3020'); g.addColorStop(1, '#2A180E'); b.fillStyle = g; b.fillRect(-10, 1560, 1100, 400);
  b.strokeStyle = 'rgba(0,0,0,.35)'; b.lineWidth = 4; b.strokeRect(80, 1620, 400, 260); b.strokeRect(600, 1620, 400, 260);
  b.fillStyle = '#E8E4DA'; b.fill(P('M 110 1478 L 330 1474 L 336 1520 L 104 1524 Z')); b.fillStyle = '#F4F0E6'; b.fill(P('M 120 1470 L 330 1468 L 334 1510 L 114 1514 Z'));
  OFIS = c;
}
function telefon(kalk) {
  fill('M 880 1470 C 870 1430 900 1410 960 1410 C 1020 1410 1050 1430 1040 1470 Z', '#D8CCB0'); stroke('M 880 1470 C 870 1430 900 1410 960 1410 C 1020 1410 1050 1430 1040 1470 Z', '#5A503E', 3);
  fill(circ(960, 1440, 18), '#B8AC90');
  if (!kalk) { cel(P('M 880 1408 C 880 1386 900 1380 920 1384 L 1000 1384 C 1020 1380 1040 1386 1040 1408 C 1020 1400 1000 1400 990 1404 L 930 1404 C 920 1400 900 1400 880 1408 Z'), [{ c: ['#D8CCB0', '#9A8E72', '#FFF6DE'] }], { L: [0, -1], s: 6, h: 3, line: '#5A503E', lw: 3 }); }
}
function boyaSaray() {
  const [c, b] = plaka(), r = rng(8);
  let g = b.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#0C1230'); g.addColorStop(1, '#2A3260'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) { b.fillStyle = `rgba(255,255,240,${.3 + r() * .6})`; b.fill(circ(r() * W, r() * 800, .8 + r() * 1.6)); }
  g = b.createRadialGradient(820, 300, 10, 820, 300, 260); g.addColorStop(0, 'rgba(220,230,255,.5)'); g.addColorStop(1, 'rgba(200,210,255,0)'); b.fillStyle = g; b.fillRect(500, 0, 580, 600);
  b.fillStyle = '#EEF0FF'; b.fill(circ(820, 300, 46));
  b.fillStyle = '#161C38'; b.fill(P('M 0 900 C 200 820 400 860 600 830 C 800 800 950 850 1080 820 L 1080 1200 L 0 1200 Z'));
  for (let i = 0; i < 40; i++) { const x = r() * W, y = 860 + r() * 120; b.fillStyle = '#10142A'; b.fillRect(x, y, 16 + r() * 20, 16 + r() * 14); }
  // cami
  b.fillStyle = '#1C2240'; b.fill(P('M 440 1100 L 440 880 C 440 750 680 750 680 880 L 680 1100 Z')); b.fill(P('M 540 770 L 560 730 L 580 770 Z'));
  b.fill(P('M 700 1100 L 700 520 L 694 520 L 710 430 L 726 520 L 720 520 L 720 1100 Z')); b.fillRect(690, 640, 40, 12);
  b.fillStyle = 'rgba(200,210,255,.4)'; b.fill(P('M 664 880 C 664 820 630 786 590 776 C 646 790 676 830 676 880 Z')); b.fillRect(718, 520, 2, 580);
  // evler (sol ve sağ, çıkma katlı)
  const ev = (x0, x1, y0, sag) => {
    b.fillStyle = '#2A2228'; b.fillRect(x0, y0, x1 - x0, H - y0);
    b.fillStyle = '#3A2E30'; b.fillRect(sag ? x0 - 30 : x0, y0 + 40, x1 - x0 + 30, 300);
    b.fillStyle = '#1A1418'; b.fill(P(`M ${(sag ? x0 - 60 : x0 - 20)} ${y0 + 44} L ${(x0 + x1) / 2} ${y0 - 160} L ${(sag ? x1 + 20 : x1 + 60)} ${y0 + 44} Z`));
    for (let i = 0; i < 5; i++) { b.fillStyle = '#20181C'; b.fillRect(x0 + i * (x1 - x0) / 5, y0 + 40, 8, 300); }
    for (let i = 0; i < 2; i++) { b.fillStyle = '#141018'; b.fillRect(x0 + 60 + i * 150, y0 + 420, 90, 140); }
  };
  ev(-20, 380, 1000, 0); ev(700, 1100, 980, 1);
  b.fillStyle = '#FFC46A'; b.fillRect(820, 1080, 110, 140); b.fillStyle = '#3A2A20'; b.fillRect(870, 1080, 8, 140); b.fillRect(820, 1146, 110, 8);
  // kaldırım taşları
  b.fillStyle = '#1E1A22'; b.fill(P('M 380 1180 L 700 1180 L 1080 1920 L 0 1920 Z'));
  for (let row = 0; row < 26; row++) {
    const f = row / 26, y = 1190 + Math.pow(f, 1.6) * 730, hw = lerp(160, 560, Math.pow(f, 1.3)), h = 6 + f * 40;
    for (let x = 540 - hw; x < 540 + hw; x += h * 1.4) { b.fillStyle = `rgba(${70 + r() * 30},${64 + r() * 24},${80 + r() * 20},.9)`; b.beginPath(); b.roundRect(x + (row % 2) * h * .7, y, h * 1.25, h * .8, h * .25); b.fill(); }
  }
  // sokak lambası
  b.fillStyle = '#141014'; b.fillRect(366, 1150, 30, 8); b.fill(P('M 386 1158 L 400 1158 L 410 1200 L 376 1200 Z'));
  g = b.createRadialGradient(392, 1200, 4, 392, 1200, 260); g.addColorStop(0, 'rgba(255,190,110,.55)'); g.addColorStop(1, 'rgba(255,170,90,0)'); b.fillStyle = g; b.fillRect(100, 900, 600, 700);
  SARAY = c;
}
function boyaEv() {
  const [c, b] = plaka(), r = rng(13);
  let g = b.createLinearGradient(0, 0, 0, 1560); g.addColorStop(0, '#5A3E2C'); g.addColorStop(1, '#8A6446'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  for (let i = 0; i < 7; i++) { b.fillStyle = '#2A1A10'; b.fillRect(-10, i * 22, W + 20, 12); }
  b.fillStyle = '#3A2414'; b.fillRect(-10, 150, W + 20, 26);
  // kapı boşluğu (gece) ve kasa
  g = b.createLinearGradient(0, 580, 0, 1540); g.addColorStop(0, '#0E1428'); g.addColorStop(1, '#1C2238'); b.fillStyle = g; b.fillRect(100, 580, 300, 960);
  b.fillStyle = '#26203A'; b.fill(P('M 100 1100 L 400 1080 L 400 1540 L 100 1540 Z')); b.fillStyle = '#FFC46A'; b.fillRect(280, 1000, 30, 40);
  b.fillStyle = '#3A2414'; b.fillRect(70, 550, 30, 1010); b.fillRect(400, 550, 30, 1010); b.fillRect(70, 550, 360, 30);
  // pencere
  b.fillStyle = '#C8B898'; b.fillRect(690, 500, 340, 600);
  g = b.createLinearGradient(0, 520, 0, 1080); g.addColorStop(0, '#0E1430'); g.addColorStop(1, '#1E2848'); b.fillStyle = g; b.fillRect(712, 522, 296, 556);
  for (let i = 0; i < 8; i++) { b.fillStyle = `rgba(255,200,120,${.3 + r() * .4})`; b.fill(circ(730 + r() * 260, 900 + r() * 150, 2 + r() * 4)); }
  b.fillStyle = '#C8B898'; b.fillRect(852, 522, 14, 556); b.fillRect(712, 790, 296, 12);
  b.fillStyle = 'rgba(240,228,206,.85)'; b.fill(P('M 700 500 L 790 500 C 780 700 760 900 800 1100 L 700 1100 Z'));
  b.strokeStyle = 'rgba(180,160,130,.6)'; b.lineWidth = 2; for (let y = 540; y < 1100; y += 30) { b.beginPath(); b.arc(744, y, 10, 0, Math.PI * 2); b.stroke(); }
  // hat levhası (soyut kıvrımlar)
  b.fillStyle = '#2A1A10'; b.fillRect(520, 250, 260, 170); b.fillStyle = '#E8D8B0'; b.fillRect(534, 264, 232, 142);
  b.strokeStyle = '#8A6A2A'; b.lineWidth = 6; b.lineCap = 'round';
  b.beginPath(); b.moveTo(560, 360); b.bezierCurveTo(600, 290, 660, 380, 700, 300); b.bezierCurveTo(720, 270, 740, 330, 740, 360); b.stroke();
  b.beginPath(); b.moveTo(580, 380); b.lineTo(720, 380); b.stroke(); b.fillStyle = '#8A6A2A'; b.fill(circ(640, 320, 6));
  // sedir
  b.fillStyle = '#7A2A22'; b.fillRect(440, 1380, 660, 180); b.fillStyle = '#9A3A2A'; b.fillRect(440, 1380, 660, 26);
  for (let x = 470; x < 1080; x += 150) { b.fillStyle = '#B8863A'; b.beginPath(); b.roundRect(x, 1310, 120, 90, 20); b.fill(); b.fillStyle = '#7A2A22'; b.fill(P(`M ${x + 60} 1322 L ${x + 96} 1355 L ${x + 60} 1388 L ${x + 24} 1355 Z`)); }
  // kilim
  b.fillStyle = '#7A1E1E'; b.fill(P('M 0 1560 L 1080 1560 L 1080 1920 L 0 1920 Z'));
  for (let y = 1580; y < 1920; y += 90) for (let x = -40; x < 1120; x += 120) { b.fillStyle = (x / 120 + y / 90) % 2 < 1 ? '#C8A04A' : '#2A3A5A'; b.fill(P(`M ${x} ${y + 40} L ${x + 50} ${y} L ${x + 100} ${y + 40} L ${x + 50} ${y + 80} Z`)); }
  b.fillStyle = 'rgba(0,0,0,.25)'; b.fillRect(0, 1560, W, 30);
  // lamba ışığı
  g = b.createRadialGradient(600, 1300, 20, 600, 1300, 900); g.addColorStop(0, 'rgba(255,190,110,.45)'); g.addColorStop(1, 'rgba(40,20,10,.35)'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  EV = c;
}
function lamba(x, y, t) {
  fill(`M ${x - 50} ${y} L ${x + 50} ${y} L ${x + 40} ${y + 160} L ${x - 40} ${y + 160} Z`, '#4A2A16');
  fill(ell(x, y, 40, 10), '#B08838'); fill(P(`M ${x - 22} ${y} C ${x - 30} ${y - 60} ${x - 14} ${y - 90} ${x - 12} ${y - 130} L ${x + 12} ${y - 130} C ${x + 14} ${y - 90} ${x + 30} ${y - 60} ${x + 22} ${y} Z`), 'rgba(255,240,210,.55)');
  const fl = 1 + Math.sin(t * 17) * .06; fill(ell(x, y - 50, 9 * fl, 22 * fl), '#FFE8A0'); fill(ell(x, y - 46, 5, 12), '#FFFFFF');
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x, y - 50, 4, x, y - 50, 300); g.addColorStop(0, `rgba(255,200,120,${.45 * fl})`); g.addColorStop(1, 'rgba(255,160,80,0)'); ctx.fillStyle = g; ctx.fillRect(x - 320, y - 370, 640, 640); ctx.restore();
}
function boyaHava() {
  const [c, b] = plaka(), r = rng(17);
  b.fillStyle = '#C8CACC'; b.fillRect(0, 0, W, 320);
  for (let i = -6; i <= 6; i++) { b.strokeStyle = 'rgba(255,255,255,.8)'; b.lineWidth = 10; b.beginPath(); b.moveTo(540 + i * 30, 300); b.lineTo(540 + i * 160, -20); b.stroke(); }
  let g = b.createLinearGradient(0, 320, 0, 1000); g.addColorStop(0, '#A8C8E4'); g.addColorStop(1, '#E4EEF4'); b.fillStyle = g; b.fillRect(0, 320, W, 820);
  b.fillStyle = '#8E9498'; b.fillRect(0, 1000, W, 150); b.fillStyle = '#F4F0C8'; for (let x = 0; x < W; x += 120) b.fillRect(x, 1070, 60, 6);
  // uçak (logosuz)
  b.save(); b.translate(560, 900);
  b.fillStyle = '#B8C0C8'; b.fill(P('M -120 10 L 80 10 L 260 120 L 190 120 Z'));
  b.fillStyle = '#F4F6F8'; b.beginPath(); b.roundRect(-560, -50, 1000, 100, 50); b.fill();
  b.fillStyle = '#F4F6F8'; b.fill(P('M 300 -40 L 420 -40 L 470 -230 L 400 -230 Z')); b.fillStyle = '#3A6AA8'; b.fill(P('M 420 -120 L 444 -120 L 470 -230 L 446 -230 Z'));
  b.fillStyle = '#3A6AA8'; b.fillRect(-560, 6, 1000, 12);
  b.fillStyle = '#2A3A50'; for (let x = -460; x < 300; x += 40) { b.beginPath(); b.roundRect(x, -24, 18, 22, 6); b.fill(); }
  b.fillStyle = '#C8CED4'; b.beginPath(); b.roundRect(-180, 40, 140, 60, 30); b.fill();
  b.restore();
  b.fillStyle = '#5A6066'; for (let x = 0; x <= W; x += 180) b.fillRect(x - 6, 320, 12, 830); b.fillRect(0, 320, W, 14); b.fillRect(0, 1136, W, 14);
  // varış tabelası (ikon)
  b.fillStyle = '#20262C'; b.fillRect(60, 380, 300, 110); b.fillStyle = '#F2C230'; b.save(); b.translate(150, 435); b.rotate(.5);
  b.fill(P('M -40 -6 L 40 -6 L 50 0 L 40 6 L -40 6 Z')); b.fill(P('M -6 -6 L 10 -40 L 20 -40 L 12 -6 Z')); b.fill(P('M -6 6 L 10 40 L 20 40 L 12 6 Z')); b.restore();
  b.fillRect(240, 410, 8, 50); b.fill(P('M 226 455 L 262 455 L 244 476 Z'));
  // kalabalık ve korkuluk
  for (let i = 0; i < 16; i++) { const x = r() * W, y = 1180 + r() * 60; b.fillStyle = `rgba(${120 + r() * 60},${120 + r() * 50},${130 + r() * 40},.55)`; b.beginPath(); b.roundRect(x - 26, y, 52, 150, 24); b.fill(); b.fill(circ(x, y - 18, 22)); }
  g = b.createLinearGradient(0, 1150, 0, H); g.addColorStop(0, '#D8D2C6'); g.addColorStop(1, '#B8B0A2'); b.fillStyle = g; b.fillRect(0, 1150, W, 770);
  for (let i = -8; i <= 8; i++) { b.strokeStyle = 'rgba(120,110,96,.35)'; b.lineWidth = 2; b.beginPath(); b.moveTo(540 + i * 40, 1150); b.lineTo(540 + i * 260, H); b.stroke(); }
  for (let y = 1180; y < H; y += (y - 1100) * .2) { b.strokeStyle = 'rgba(120,110,96,.3)'; b.beginPath(); b.moveTo(0, y); b.lineTo(W, y); b.stroke(); }
  b.fillStyle = 'rgba(255,255,255,.25)'; b.fillRect(0, 1160, W, 60);
  b.strokeStyle = '#B8C0C8'; b.lineWidth = 8; b.beginPath(); b.moveTo(0, 1330); b.lineTo(W, 1330); b.stroke();
  for (let x = 40; x < W; x += 160) { b.beginPath(); b.moveTo(x, 1330); b.lineTo(x, 1420); b.stroke(); }
  HAVA = c;
}

// ---------- asker silueti (yüzsüz, armasız) ----------
function devriye(x, y, k, faz, renk = '#12141C', kenar = 'rgba(180,190,230,.6)') {
  const bob = -Math.abs(Math.sin(faz)) * 8;
  ctx.save(); ctx.translate(x, y + bob * k); ctx.scale(k, k);
  for (const [sx, ph] of [[-1, 0], [1, Math.PI]]) { const a = Math.sin(faz + ph) * .3; ctx.save(); ctx.translate(sx * 40, 360); ctx.rotate(a); fill('M -26 0 L 26 0 L 22 300 L -22 300 Z', renk); fill('M -30 290 L 40 290 L 40 316 L -30 316 Z', renk); ctx.restore(); }
  fill('M -110 40 C -130 120 -140 260 -120 400 L 120 400 C 140 260 130 120 110 40 C 70 20 -70 20 -110 40 Z', renk);
  stroke('M 110 40 C 130 120 140 260 120 400', kenar, 4);
  fill(circ(0, -30, 56), renk);
  fill('M -92 -40 C -96 -140 -40 -170 0 -170 C 40 -170 96 -140 92 -40 C 100 -34 108 -26 112 -16 L -112 -16 C -108 -26 -100 -34 -92 -40 Z', renk);
  stroke('M 92 -40 C 96 -100 70 -150 20 -166', kenar, 4);
  stroke('M 70 40 L 140 -200', renk, 14);
  ctx.restore();
}

// ---------- sahneler ----------
function s01(t) {
  kam(lerp(1, 1.08, ease(cl(t / 5.2))), 560, 1060);
  ctx.drawImage(OFIS, 0, 0);
  const uzat = ease(ss(.6, 2.2, t)), tq = Math.floor(t * 12) / 12;
  const o = { ...LAMIJA, x: 560, y: 1080, k: .74, L: isik(560, 1080, 900, 500), gx: 0, gy: lerp(2, -2, uzat), kas: .6, lid: .18 + blink(tq), agiz: -1, basEgim: .03,
    kollar: [{ ust: [-160, 200, -150, 360, 40, 32], alt: [-150, 360, -70, lerp(440, 520, uzat), 32, 26], el: [-60, lerp(450, 530, uzat)] }, { ust: [160, 200, 150, 360, 40, 32], alt: [150, 360, 70, lerp(440, 520, uzat), 32, 26], el: [60, lerp(450, 530, uzat)] }] };
  insan({ ...o, kollar: [] });
  ctx.drawImage(OFIS, 0, 1460, W, 460, 0, 1460, W, 460);
  belge({ x: 560, y: lerp(1450, 1500, uzat), k: lerp(.32, .42, uzat), rot: lerp(.06, -.02, uzat), tip: 'fotokopi' });
  insan({ ...o, sadeceKol: 1 });
  arkaBas({ x: 150, y: 1730, k: 1.15, sac: ['#8A8480', '#4E4A48', '#D0CCC8'], kumas: ['#2E3A52', '#18202E', '#6A7AA0'], ten: TENLER.acik, kipa: 1, L: [.6, -.8] });
}
function blink(t) { const d = (t % 3.1); return d < .1 ? .9 : 0; }
function s02(t) {
  const yak = ease(ss(1.6, 3.8, t));
  kam(lerp(1, 1.9, yak), lerp(540, 690, yak), lerp(960, 1220, yak));
  ctx.fillStyle = '#6A4630'; ctx.fillRect(-200, -200, W + 400, H + 400);
  belge({ x: 540, y: 980, k: 1.5, rot: -.04, tip: 'fotokopi' });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,.2)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function s03(t) {
  kam(lerp(1, 1.1, ease(cl(t / 5))), lerp(540, 700, ease(cl(t / 5))), lerp(1000, 1080, ease(cl(t / 5))));
  ctx.drawImage(SARAY, 0, 0);
  // ışıldak
  const a = -1.9 + Math.sin(t * .7) * .5;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(120, 1150); ctx.rotate(a);
  const g = ctx.createLinearGradient(0, 0, 1400, 0); g.addColorStop(0, 'rgba(200,210,255,.35)'); g.addColorStop(1, 'rgba(200,210,255,0)');
  ctx.fillStyle = g; ctx.fill(P('M 0 -8 L 1400 -110 L 1400 110 L 0 8 Z')); ctx.restore();
  const f = t / 5;
  devriye(lerp(260, 560, f), 1290, .5, t * 6);
  devriye(lerp(140, 440, f), 1310, .52, t * 6 + 1.2);
}
function s04(t) {
  const tq = Math.floor(t * 12) / 12;
  kam(lerp(1, 1.05, ease(cl(t / 4.2))), 540, 1000);
  ctx.drawImage(EV, 0, 0);
  // kapı aralanır, Mira eşikte
  const ac = ease(ss(.1, 1.1, t)), gir = ease(ss(1, 2.4, t));
  insan({ ...MIRA, tamBoy: 1, x: lerp(250, 300, gir), y: lerp(1000, 930, gir), k: lerp(.5, .58, gir), L: isik(300, 960, 600, 1250), gx: 6, gy: 1, kas: .9, lid: blink(tq + .7), agiz: -1, basEgim: -.04,
    kollar: [{ ust: [-150, 200, -170, 360, 40, 32], alt: [-170, 360, -60, 330, 32, 26], el: [-50, 326] }, { ust: [150, 200, 150, 360, 40, 32], alt: [150, 360, 40, 340, 32, 26], el: [30, 336] }] });
  const kw = lerp(300, 70, ac);
  cel(P(`M 100 580 L ${100 + kw} ${580 + (300 - kw) * .08} L ${100 + kw} ${1540 - (300 - kw) * .08} L 100 1540 Z`), [{ c: ['#6A4426', '#3A2414', '#B88A5A'] }], { L: [1, 0], s: 10, h: 4, line: '#1E1008', lw: 3 });
  if (kw > 120) { stroke(`M ${100 + kw * .15} 660 L ${100 + kw * .85} 660 L ${100 + kw * .85} 1000 L ${100 + kw * .15} 1000 Z`, 'rgba(20,10,4,.6)', 4); fill(circ(100 + kw * .88, 1080, 10), '#C9A35A'); }
  lamba(980, 1370, t);
  // Servet karşılar (eli Mira'ya), Derviş buyur eder
  insan({ ...SERVET, tamBoy: 1, x: 560, y: 912, k: .6, L: isik(560, 1000, 980, 1300), gx: -8, gy: 2, kas: .35, lid: .1 + blink(tq), agiz: -3, basEgim: -.05,
    kollar: [{ ust: [-150, 200, -230, 300, 40, 32], alt: [-230, 300, -330, lerp(330, 260, gir), 32, 26], el: [-342, lerp(330, 256, gir)] }, { ust: [150, 200, 160, 380, 40, 32], alt: [160, 380, 80, 470, 32, 26], el: [70, 476] }] });
  insan({ ...DERVIS, tamBoy: 1, x: 820, y: 890, k: .62, L: isik(820, 960, 980, 1300), gx: -9, gy: 2, kas: .2, lid: blink(tq + 1.4), agiz: -1, basEgim: -.04,
    kollar: [{ ust: [-160, 200, -260, 280, 42, 34], alt: [-260, 280, -330, lerp(300, 220, gir), 34, 28], el: [-342, lerp(296, 214, gir)] }, { ust: [160, 200, 170, 380, 42, 34], alt: [170, 380, 120, 520, 34, 28], el: [116, 530] }] });
}
function s05(t) {
  const tq = Math.floor(t * 12) / 12;
  kam(1.42, 850, 860);
  ctx.drawImage(EV, 0, 0);
  // pencere dışında geçen devriye
  ctx.save(); ctx.beginPath(); ctx.rect(712, 522, 296, 556); ctx.clip();
  devriye(lerp(640, 1120, t / 2.4), 840, .34, t * 6, '#05070E', 'rgba(140,150,200,.5)');
  devriye(lerp(560, 1040, t / 2.4), 850, .35, t * 6 + 1.3, '#05070E', 'rgba(140,150,200,.5)');
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(150,170,255,${.12 + .1 * Math.sin(t * 3)})`; ctx.fillRect(712, 522, 296, 556); ctx.restore();
  const rahat = ss(1.6, 2.3, t);
  insan({ ...MIRA, tamBoy: 1, x: 700, y: 860, k: .6, L: isik(700, 880, 400, 1200), gx: 9, gy: 0, kas: lerp(.9, .5, rahat), lid: lerp(0, .3, rahat), agiz: -1, basEgim: .06,
    kollar: [{ ust: [-150, 200, -150, 360, 40, 32], alt: [-150, 360, -40, 300, 32, 26], el: [-30, 296] }, { ust: [150, 200, 200, 300, 40, 32], alt: [200, 300, 250, 160, 32, 26], el: [254, 150] }] });
  fill(P('M 790 500 L 900 500 C 880 700 880 900 900 1100 L 780 1100 C 770 900 770 700 790 500 Z'), 'rgba(238,226,204,.93)');
  stroke('M 810 520 C 800 700 800 900 812 1090', 'rgba(170,150,120,.5)', 3); stroke('M 850 520 C 840 700 840 900 852 1090', 'rgba(170,150,120,.5)', 3);
}
function s06(t) {
  const tq = Math.floor(t * 12) / 12;
  kam(lerp(1.04, 1, ease(cl(t / 4.4))), 540, 1000);
  ctx.drawImage(EV, 0, 0);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(200,220,255,.4)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  const yaz = Math.sin(tq * 9) * 10;
  const o = { ...YASLI_MIRA, x: 540, y: 1000, k: .7, L: [.4, -.9], gx: 2, gy: 9, lid: .45, kas: .3, agiz: -1, basEgim: .04,
    kollar: [{ ust: [-150, 200, -200, 380, 40, 32], alt: [-200, 380, -60, 520, 32, 26], el: [-50, 526] }, { ust: [150, 200, 210, 380, 40, 32], alt: [210, 380, 90 + yaz, 520, 32, 26], el: [96 + yaz, 524] }] };
  insan({ ...o, kollar: [] });
  fill(P('M -20 1320 L 1100 1320 L 1100 1940 L -20 1940 Z'), '#5A3A24'); fill(P('M -20 1320 L 1100 1320 L 1100 1336 L -20 1336 Z'), 'rgba(255,220,170,.4)');
  ctx.save(); ctx.translate(540, 1440); ctx.rotate(-.04);
  fill('M -230 -110 L 230 -110 L 240 180 L -240 180 Z', '#F4EEDC'); stroke('M -230 -110 L 230 -110 L 240 180 L -240 180 Z', '#8A7A5A', 2);
  const n = Math.floor(ss(0, 4, t) * 9);
  for (let i = 0; i < n; i++) { const w = i === n - 1 ? 380 * ((t * 2) % 1) : 380; stroke(`M -190 ${-80 + i * 28} C ${-190 + w * .3} ${-84 + i * 28} ${-190 + w * .6} ${-76 + i * 28} ${-190 + w} ${-80 + i * 28}`, '#2A3A6A', 3); }
  ctx.restore();
  insan({ ...o, sadeceKol: 1 });
  const [px, py] = elDunya(o, 1); stroke(`M ${px - 4} ${py + 6} L ${px + 40} ${py - 60}`, '#1A1A1A', 8);
}
function s07(t) {
  kam(lerp(1.02, 1.08, ease(cl(t / 4.8))), 540, 1060);
  const g = ctx.createRadialGradient(540, 900, 50, 540, 1000, 1100); g.addColorStop(0, '#5A3A2A'); g.addColorStop(1, '#1A0E0A'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
  // silik portre (çift pozlama selamı)
  const p = ss(.6, 2.4, t) * .55;
  ctx.save(); ctx.globalAlpha = p; ctx.globalCompositeOperation = 'screen';
  insan({ ...DERVIS, x: 390, y: 560, k: .62, L: [0, -1], lid: .15, agiz: -3, kollar: [] });
  insan({ ...SERVET, x: 690, y: 580, k: .6, L: [0, -1], lid: .15, agiz: -3, kollar: [] });
  ctx.restore();
  ctx.save(); ctx.globalAlpha = p * .6; ctx.fillStyle = '#C89A6A'; ctx.globalCompositeOperation = 'multiply'; ctx.fillRect(0, 300, W, 800); ctx.restore();
  fill(P('M -20 1500 L 1100 1500 L 1100 1940 L -20 1940 Z'), '#3A2418');
  cel(P('M 270 960 L 810 960 L 810 1660 L 270 1660 Z'), [{ c: ['#2A1A10', '#140A06', '#C9963A'] }], { L: [0, -1], s: 10, h: 6, line: '#0A0604', lw: 3 });
  belge({ x: 540, y: 1310, k: .78, rot: 0, tip: 'asil', parlak: (1 - ss(0, .8, t)) * .6 });
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g2 = ctx.createLinearGradient(270, 960, 810, 1660); const sx = ss(1.2, 3.2, t);
  g2.addColorStop(Math.max(0, sx - .1), 'rgba(255,240,200,0)'); g2.addColorStop(sx, 'rgba(255,240,200,.35)'); g2.addColorStop(Math.min(1, sx + .1), 'rgba(255,240,200,0)'); ctx.fillStyle = g2; ctx.fillRect(270, 960, 540, 700); ctx.restore();
}
function s08(t) {
  const tq = Math.floor(t * 12) / 12;
  kam(lerp(1.06, 1, ease(cl(t / 7.2))), 620, 1000);
  ctx.drawImage(OFIS, 0, 0);
  // pencereden uçak geçer
  const u = ss(4.6, 7.2, t);
  if (u > 0 && u < 1) { ctx.save(); ctx.beginPath(); ctx.rect(642, 302, 376, 676); ctx.clip(); ctx.translate(lerp(600, 1100, u), lerp(720, 520, u)); ctx.rotate(-.35);
    fill('M -70 -6 C -60 -14 60 -12 74 -4 C 60 6 -60 6 -70 -6 Z', '#5A6068'); fill('M -10 -6 L 20 -6 L -10 30 L -24 30 Z', '#5A6068'); fill('M -10 -6 L 20 -6 L -10 -36 L -24 -36 Z', '#5A6068'); fill('M -66 -6 L -56 -6 L -64 -26 L -72 -26 Z', '#5A6068'); ctx.restore(); }
  const tani = ss(1.6, 2.2, tq), kalk = ss(3.4, 3.9, tq);
  const o = { ...GOREVLI, x: 600, y: 1060, k: .74, L: isik(600, 1060, 900, 500), gx: lerp(0, 0, tani), gy: lerp(8, -2, tani), kas: lerp(.1, .9, tani) * (1 - kalk * .5), lid: lerp(.35, 0, tani), agiz: tani > .5 && kalk < .5 ? 0 : -1,
    basEgim: lerp(.06, -.02, tani),
    kollar: [{ ust: [-160, 200, -170, 370, 42, 34], alt: [-170, 370, -70, 440, 34, 28], el: [-60, 446] },
      { ust: [160, 200, lerp(170, 200, kalk), lerp(370, 220, kalk), 42, 34], alt: [lerp(170, 200, kalk), lerp(370, 220, kalk), lerp(70, 120, kalk), lerp(440, 20, kalk), 34, 28], el: [lerp(60, 116, kalk), lerp(446, 10, kalk)] }] };
  insan({ ...o, kollar: [] });
  ctx.drawImage(OFIS, 0, 1460, W, 460, 0, 1460, W, 460);
  telefon(kalk > .5);
  belge({ x: lerp(600, 470, kalk), y: lerp(1420, 1520, kalk), k: lerp(.4, .34, kalk), rot: lerp(.02, .12, kalk), tip: 'fotokopi' });
  insan({ ...o, sadeceKol: 1 });
  if (kalk > .5) { const [hx, hy] = elDunya(o, 1); cel(P(`M ${hx - 10} ${hy - 50} C ${hx + 30} ${hy - 60} ${hx + 40} ${hy + 50} ${hx + 10} ${hy + 60} L ${hx - 4} ${hy + 40} C ${hx + 14} ${hy + 20} ${hx + 14} ${hy - 20} ${hx - 4} ${hy - 30} Z`), [{ c: ['#D8CCB0', '#9A8E72', '#FFF6DE'] }], { L: [0, -1], s: 5, h: 3, line: '#5A503E', lw: 3 }); }
}
function s09(t) {
  const tq = Math.floor(t * 12) / 12;
  kam(lerp(1, 1.05, ease(cl(t / 4))), 540, 1000);
  ctx.drawImage(HAVA, 0, 0);
  const f = ease(cl(t / 3.2));
  const kad = { ...LAMIJA, tamBoy: 1, adim: f < 1 ? tq * 6 : null, x: lerp(300, 380, f), y: lerp(1180, 1210, f) - Math.abs(Math.sin(tq * 6)) * 8 * (1 - ss(.9, 1, f)), k: lerp(.46, .52, f), L: [.3, -1], gx: 7, gy: 0, kas: .55, lid: .15, agiz: -1,
    kollar: [{ ust: [-150, 200, -170, 380, 40, 32], alt: [-170, 380, -170, 540, 32, 26], el: [-170, 550] }, { ust: [150, 200, 160, 380, 40, 32], alt: [160, 380, 150, 520, 32, 26], el: [150, 530] }] };
  insan(kad);
  const [bx, by] = elDunya(kad, 0);
  cel(P(`M ${bx - 70} ${by + 10} L ${bx + 70} ${by + 10} L ${bx + 70} ${by + 200} L ${bx - 70} ${by + 200} Z`), [{ c: ['#5A2A2A', '#2E1414', '#A85A5A'] }], { L: [.3, -1], s: 10, h: 4, line: '#1A0A0A', lw: 3 });
  stroke(`M ${bx - 30} ${by + 10} L ${bx - 30} ${by - 6} L ${bx + 30} ${by - 6} L ${bx + 30} ${by + 10}`, '#1A0A0A', 5);
  const og = { ...OGUL, tamBoy: 1, x: 780, y: 1150, k: .7, L: [-.3, -1], gx: -8, gy: 1, kas: .35, lid: blink(tq), agiz: -1, basEgim: -.04,
    kollar: [{ ust: [-160, 200, -230, 330, 42, 34], alt: [-230, 330, -170, 250, 34, 28], el: [-170, 240] }, { ust: [160, 200, 230, 330, 42, 34], alt: [230, 330, 150, 250, 34, 28], el: [150, 240] }] };
  insan({ ...og, kollar: [] });
  const [l1, l2] = [elDunya(og, 0), elDunya(og, 1)];
  ctx.save(); ctx.translate((l1[0] + l2[0]) / 2, l1[1] - 70); ctx.rotate(.02);
  cel(P('M -170 -70 L 170 -70 L 170 70 L -170 70 Z'), [{ c: ['#F4F0E6', '#C8C0AE', '#FFFFFF'] }], { L: [0, -1], s: 6, h: 3, line: '#5A5040', lw: 3 });
  ctx.fillStyle = '#1A2A5A'; ctx.font = '700 58px FiraSans'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('KORKUT', 0, 4); ctx.restore();
  insan({ ...og, sadeceKol: 1 });
}
function s10(t) {
  const tq = Math.floor(t * 12) / 12;
  kam(lerp(1.0, 1.06, ease(cl(t / 9))), 540, 1000);
  ctx.drawImage(HAVA, 0, 0);
  ctx.save(); ctx.filter = 'blur(6px)'; ctx.globalAlpha = .6; ctx.drawImage(HAVA, 0, 0); ctx.restore();
  // hayaletler: Mira ve Korkut çifti, silik çift pozlama
  const m = ss(1, 2.2, t) * (1 - ss(4.4, 5.4, t)) * .5, k = ss(3.4, 4.6, t) * .5;
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha = m; insan({ ...MIRA, x: 330, y: 470, k: .5, L: [0, -1], gx: 0, kas: .2, agiz: -3, kollar: [] });
  ctx.globalAlpha = k; insan({ ...DERVIS, x: 660, y: 480, k: .44, L: [0, -1], agiz: -3, kollar: [] }); insan({ ...SERVET, x: 880, y: 500, k: .42, L: [0, -1], agiz: -3, kollar: [] });
  ctx.restore();
  const yakin = ease(ss(.3, 2, t)), duygu = ss(4.4, 6, t);
  const og = { ...OGUL, tamBoy: 1, x: 320, y: 1080, k: .82, L: [.4, -1], gx: 9, gy: 0, kas: .4 + duygu * .3, lid: .1 + duygu * .25, agiz: duygu > .4 ? -3 : -1, basEgim: .05,
    kollar: [{ ust: [-160, 200, -170, 380, 42, 34], alt: [-170, 380, -120, 540, 34, 28], el: [-116, 550] }, { ust: [160, 200, 230, 330, 42, 34], alt: [230, 330, lerp(260, 300, yakin), 390, 34, 28], el: [lerp(270, 312, yakin), 392] }] };
  const kad = { ...LAMIJA, tamBoy: 1, x: 770, y: 1100, k: .8, L: [-.4, -1], gx: -9, gy: 0, kas: .5 + duygu * .3, lid: .1 + duygu * .25, agiz: duygu > .4 ? -3 : -1, basEgim: -.05,
    kollar: [{ ust: [-150, 200, -220, 330, 40, 32], alt: [-220, 330, lerp(-280, -330, yakin), 380, 32, 26], el: [lerp(-290, -340, yakin), 382] }, { ust: [150, 200, 160, 380, 40, 32], alt: [160, 380, 130, 540, 32, 26], el: [126, 550] }] };
  insan(og); insan(kad);
  if (duygu > .3) for (const [x, y] of [[og.x + 50 * og.k, og.y + 10 * og.k], [kad.x - 50 * kad.k, kad.y + 10 * kad.k]]) { ctx.save(); ctx.globalAlpha = duygu; fill(P(`M ${x} ${y} C ${x - 6} ${y + 14} ${x - 6} ${y + 22} ${x} ${y + 26} C ${x + 6} ${y + 22} ${x + 6} ${y + 14} ${x} ${y} Z`), 'rgba(200,230,255,.9)'); ctx.restore(); }
  const im = ss(7.3, 7.9, t);
  if (im > 0) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(14,8,10,${im * .8})`; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = im; ctx.font = 'italic 400 92px Newsreader'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFE2B0'; ctx.fillText('Sonradan Anladık', 540, 940);
    ctx.globalAlpha = im * .7; ctx.fillStyle = '#FFC53A'; ctx.fillRect(440, 1010, 200, 3); ctx.restore();
  }
}

// ---------- zaman çizelgesi, altyazı ----------
const SAHNELER = [
  { a: 0, b: 5.2, f: s01, y: 560, ton: 'rgba(160,190,220,.12)' }, { a: 5.2, b: 9, f: s02, y: 1640, sepyaF: t => ss(2.4, 3.8, t) * .8 },
  { a: 9, b: 14, f: s03, y: 560, ton: 'rgba(120,140,220,.1)' }, { a: 14, b: 18.2, f: s04, y: 520 }, { a: 18.2, b: 20.6, f: s05, y: 1620 },
  { a: 20.6, b: 25, f: s06, y: 540 }, { a: 25, b: 29.8, f: s07, y: 1780 }, { a: 29.8, b: 37, f: s08, y: 540, ton: 'rgba(160,190,220,.12)' },
  { a: 37, b: 41, f: s09, y: 560, ton: 'rgba(255,220,170,.1)' }, { a: 41, b: 50, f: s10, y: 600, ton: 'rgba(255,200,150,.14)' }];
function satir(metin, a, b, sarilar = []) {
  const ks = metin.replace(/[,.]/g, '').split(/\s+/).filter(Boolean), gr = [];
  for (let i = 0; i < ks.length; i++) { let w = ks[i]; while (w.split(' ').pop().length <= 3 && i + 1 < ks.length && (w + ' ' + ks[i + 1]).length <= 15) w += ' ' + ks[++i]; gr.push(w.toLocaleUpperCase('tr-TR')); }
  const ag = gr.map(w => w.length + 4), top = ag.reduce((x, y) => x + y, 0);
  let t = a; return gr.map((w, i) => { const d = (b - a) * ag[i] / top, g = [w, t, t + d, sarilar.some(s => w.includes(s)) ? 1 : 0]; t += d; return g; });
}
const SATIRLAR = [
  [.3, 5.0, 'Kosova’dan kaçan bir kadın, yardım istemek için eski bir belgenin fotokopisini gösterdi.', ['FOTOKOPİSİNİ']],
  [5.4, 8.7, 'O belgenin hikâyesi, İkinci Dünya Savaşı’nda başlamıştı.', ['SAVAŞI']],
  [9.2, 13.8, 'Saraybosna işgal altındayken Müslüman bir çift, Derviş ve Servet Korkut,', ['MÜSLÜMAN']],
  [14.1, 17.9, 'Mira adında genç bir Yahudi kadını evlerinde sakladı.', ['YAHUDİ', 'SAKLADI']],
  [18.4, 20.4, 'Mira hayatta kaldı.', ['HAYATTA']],
  [20.8, 24.7, 'Yıllar sonra, kendisini kimin kurtardığını bir mektupla anlattı.', ['MEKTUPLA']],
  [25.2, 29.5, 'Bu tanıklık sayesinde Korkut çiftine bir onur belgesi verildi.', ['ONUR']],
  [30.0, 36.7, '1999’da Makedonya’daki Yahudi cemaati o belgeyi görünce, Kosova’dan kaçan ailenin İsrail’e ulaşmasına yardım etti.', ['YARDIM']],
  [37.2, 40.7, 'Havalimanında kadını hiç tanımadığı bir adam karşıladı.', ['TANIMADIĞI']],
  [41.2, 43.6, 'Adam, Mira’nın oğluydu.', ['OĞLUYDU']],
  [44.0, 48.2, 'Kosova’dan kaçan kadın ise Derviş ve Servet’in kızı.', ['KIZI']]];
const ALTYAZI = SATIRLAR.flatMap(([a, b, m, s]) => satir(m, a, b, s));

function ciz(t) {
  const S = SAHNELER.find(s => t >= s.a && t < s.b) || SAHNELER[SAHNELER.length - 1];
  const tl = t - S.a;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  S.f(tl);
  son(t, { ton: S.ton, sepya: S.sepyaF ? S.sepyaF(tl) : 0 });
  if (S.f === s02) { const k = ss(3.3, 3.8, tl); if (k > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,240,215,${k})`; ctx.fillRect(0, 0, W, H); } }
  if (S.f === s03) { const k = 1 - ss(0, .5, tl); if (k > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,240,215,${k})`; ctx.fillRect(0, 0, W, H); } }
  altyazi(t, ALTYAZI.filter(g => g[1] >= S.a - .01 && g[1] < S.b), S.y);
}

window.DURATION = SURE;
const fontlar = [new FontFace('Montserrat', 'url(../../../assets/fonts/Montserrat-BlackItalic.ttf)', { style: 'italic', weight: '900' }),
  new FontFace('Newsreader', 'url(../../../assets/fonts/Newsreader-Italic.ttf)', { style: 'italic', weight: '400' }),
  new FontFace('FiraSans', 'url(../../../assets/fonts/FiraSans-Bold.ttf)', { weight: '700' })];
Promise.all(fontlar.map(f => f.load().then(x => document.fonts.add(x)))).then(() => {
  GREN = grenKatmani(99); BLOOM = document.createElement('canvas'); BLOOM.width = 270; BLOOM.height = 480;
  boyaKagitDoku(); boyaOfis(); boyaSaray(); boyaEv(); boyaHava();
  window.renderFrame = f => ciz(f / FPS);
  ciz(0); window.ready = true;
});
