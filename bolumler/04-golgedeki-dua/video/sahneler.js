// Sonradan Anladık · Bölüm 04 "Gölgedeki Dua" · cel, sessiz. Standart: .claude/skills/sonradan-anladik/stil-rehberi.md
// Hz. Mûsâ yalnız arkadan (arkadanYolcu, oturanArka); kızların babası yalnız siluet (siluetOturan). Kaynak: Kasas 22–28.
const SURE = 43.6;
let COL, KUYU, CADIR, VADI;

// ---------- karakterler ----------
const KIZ1 = { kadin: 1, tamBoy: 1, ten: TENLER.orta, basortusu: ['#8A2E2A', '#4E1614', '#D0605A'], kumas: ['#6A4A3A', '#3A2618', '#B08A6A'], yaka: 'elbise', iris: ['#3A2010', '#1A0E06'] };
const KIZ2 = { kadin: 1, tamBoy: 1, ten: TENLER.orta, basortusu: ['#3A4A7A', '#1E2848', '#7A8AC0'], kumas: ['#7A6A4A', '#45392A', '#C0A878'], yaka: 'elbise', iris: ['#3A2010', '#1A0E06'] };
const COBAN = (sarik, kumas) => ({ tamBoy: 1, ten: TENLER.esmer, sarik, kumas, sakal: ['#2A1A14', '#140C08', '#6A4A38'], pantolon: ['#5A4A3A', '#2E241A', '#9A8A70'] });
const COBANLAR = [COBAN(['#E8DCC4', '#A89C84', '#FFFFFF'], ['#8A6A44', '#4A3820', '#D0AA78']), COBAN(['#5A3A2A', '#2E1C14', '#9A6A50'], ['#6A6A4A', '#3A3A26', '#AAAA80']), COBAN(['#C8A050', '#7A5E24', '#F0D090'], ['#7A4A3A', '#42261C', '#C07A60'])];
const kollarSarkik = (k = 1) => [{ ust: [-150, 200, -170, 380, 40, 32], alt: [-170, 380, -150, 540, 32, 26], el: [-150, 550] }, { ust: [150, 200, 170, 380, 40, 32], alt: [170, 380, 150, 540, 32, 26], el: [150, 550] }];
const kollarOnde = [{ ust: [-150, 200, -160, 380, 40, 32], alt: [-160, 380, -40, 430, 32, 26], el: [-30, 432] }, { ust: [150, 200, 160, 380, 40, 32], alt: [160, 380, 40, 440, 32, 26], el: [30, 442] }];

// ---------- plakalar ----------
function palmiye(b, x, y, k, renk = '#2E4A2A') {
  b.save(); b.translate(x, y); b.scale(k, k); b.strokeStyle = '#4A3424'; b.lineWidth = 14; b.lineCap = 'round';
  b.beginPath(); b.moveTo(0, 0); b.quadraticCurveTo(20, -150, 6, -300); b.stroke();
  b.fillStyle = renk;
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .55; b.save(); b.translate(6, -300); b.rotate(a); b.fill(P('M 0 0 C 40 -16 110 -10 150 30 C 100 10 50 10 0 8 Z')); b.restore(); }
  b.restore();
}
function boyaCol() {
  const [c, b] = plaka(), r = rng(4);
  let g = b.createLinearGradient(0, 0, 0, 880); g.addColorStop(0, '#6E9CC4'); g.addColorStop(1, '#F4DDB0'); b.fillStyle = g; b.fillRect(0, 0, W, 900);
  g = b.createRadialGradient(250, 260, 10, 250, 260, 500); g.addColorStop(0, 'rgba(255,250,220,.9)'); g.addColorStop(.15, 'rgba(255,240,200,.5)'); g.addColorStop(1, 'rgba(255,230,180,0)'); b.fillStyle = g; b.fillRect(0, 0, W, 900);
  b.fillStyle = '#FFFBE8'; b.fill(circ(250, 260, 58));
  b.fillStyle = '#A48496'; b.fill(P('M 0 840 C 160 740 300 790 420 760 C 560 720 700 800 840 750 C 940 720 1020 760 1080 740 L 1080 900 L 0 900 Z'));
  b.fillStyle = '#C49A88'; b.fill(P('M 0 870 C 200 820 380 850 560 830 C 760 810 900 850 1080 820 L 1080 900 L 0 900 Z'));
  for (let i = 0; i < 7; i++) { b.fillStyle = '#C8A070'; b.fillRect(500 + i * 24, 846 - (i % 3) * 8, 20, 22 + (i % 3) * 8); }
  for (const [x, k] of [[490, .14], [540, .18], [640, .16], [680, .12]]) palmiye(b, x, 870, k);
  g = b.createLinearGradient(0, 870, 0, H); g.addColorStop(0, '#E8C08A'); g.addColorStop(1, '#C8925A'); b.fillStyle = g; b.fillRect(0, 870, W, H - 870);
  const kumul = (d, isik, golge) => { b.fillStyle = golge; b.fill(P(d)); };
  for (const [y0, a, lit, sh] of [[1000, 0, '#F2CC92', '#D09E62'], [1250, 1, '#EEC48A', '#C48E56'], [1560, 2, '#F0C690', '#BE8650']]) {
    const top = `M -20 ${y0 + 60} C 200 ${y0 - 40 - a * 20} 420 ${y0 + 20} 640 ${y0 - 30} C 820 ${y0 - 70} 960 ${y0 + 10} 1100 ${y0 - 20}`;
    const dg = b.createLinearGradient(0, 0, W, 0); dg.addColorStop(0, lit); dg.addColorStop(.45, lit); dg.addColorStop(.75, sh); dg.addColorStop(1, sh);
    b.fillStyle = dg; b.fill(P(top + ` L 1100 ${H} L -20 ${H} Z`));
    const dy = b.createLinearGradient(0, y0 - 60, 0, y0 + 260); dy.addColorStop(0, 'rgba(255,240,200,.25)'); dy.addColorStop(1, 'rgba(120,70,30,.12)'); b.fillStyle = dy; b.fill(P(top + ` L 1100 ${H} L -20 ${H} Z`));
    b.strokeStyle = 'rgba(255,240,210,.7)'; b.lineWidth = 3; b.stroke(P(top));
  }
  for (let i = 0; i < 1800; i++) { const x = r() * W, y = 880 + Math.pow(r(), .8) * 1040; b.fillStyle = `rgba(${r() < .5 ? '140,90,50' : '255,240,210'},${.1 + r() * .2})`; b.fillRect(x, y, 1 + (y - 880) / 500, 1 + (y - 880) / 500); }
  COL = c;
}
function boyaKuyu() {
  const [c, b] = plaka(), r = rng(9);
  let g = b.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#86B2D4'); g.addColorStop(1, '#F2DCB2'); b.fillStyle = g; b.fillRect(0, 0, W, 780);
  b.fillStyle = '#B89478'; b.fill(P('M 0 760 C 200 680 400 720 600 690 C 800 660 950 720 1080 700 L 1080 800 L 0 800 Z'));
  for (const [x, k] of [[60, .32], [130, .38], [210, .28]]) palmiye(b, x, 790, k, '#3A5A30');
  g = b.createLinearGradient(0, 760, 0, H); g.addColorStop(0, '#E2BA82'); g.addColorStop(1, '#C49058'); b.fillStyle = g; b.fillRect(0, 760, W, H - 760);
  for (let i = 0; i < 2200; i++) { const x = r() * W, y = 770 + Math.pow(r(), .8) * 1150; b.fillStyle = `rgba(${r() < .5 ? '140,90,50' : '255,240,210'},${.1 + r() * .2})`; b.fillRect(x, y, 1 + (y - 770) / 500, 1 + (y - 770) / 500); }
  // akasya: gölge, gövde, şemsiye taç
  b.fillStyle = 'rgba(70,36,14,.34)'; b.fill(ell(840, 1340, 330, 96));
  b.strokeStyle = '#4A3020'; b.lineCap = 'round';
  for (const [w, d] of [[44, 'M 900 1320 C 880 1100 900 900 860 720'], [20, 'M 870 900 C 800 820 740 760 680 690'], [18, 'M 880 840 C 960 780 1000 740 1040 690'], [14, 'M 860 760 C 840 700 830 660 820 620']]) { b.lineWidth = w; b.stroke(P(d)); }
  const tac = new Path2D(); for (const [x, y, rx, ry] of [[700, 640, 130, 44], [840, 600, 170, 56], [980, 630, 130, 46], [770, 580, 110, 36], [920, 570, 120, 38]]) { tac.moveTo(x + rx, y); tac.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); }
  const tc = document.createElement('canvas'); tc.width = W; tc.height = H; const tx = tc.getContext('2d');
  tx.fillStyle = '#9AB868'; tx.fill(tac); tx.globalCompositeOperation = 'source-atop'; tx.translate(0, 12); tx.fillStyle = '#5E7E3C'; tx.fill(tac); tx.translate(0, 14); tx.fillStyle = '#3E5A2A'; tx.fill(tac);
  b.drawImage(tc, 0, 0);
  // kuyu
  b.fillStyle = '#8A7058'; b.fill(P('M 280 1120 L 580 1120 L 580 1222 C 500 1252 360 1252 280 1222 Z'));
  b.save(); b.clip(P('M 280 1120 L 580 1120 L 580 1222 C 500 1252 360 1252 280 1222 Z'));
  for (let y = 1124; y < 1250; y += 26) for (let x = 270 + (y / 26 % 2) * 20; x < 600; x += 44) { b.fillStyle = `rgb(${130 + r() * 30},${104 + r() * 24},${80 + r() * 20})`; b.beginPath(); b.roundRect(x, y, 40, 22, 6); b.fill(); }
  b.restore();
  b.fillStyle = '#B09478'; b.fill(ell(430, 1120, 152, 44)); b.fillStyle = '#1E1410'; b.fill(ell(430, 1122, 120, 32));
  b.fillStyle = 'rgba(80,140,170,.5)'; b.fill(ell(430, 1132, 80, 14));
  b.fillStyle = '#5A3A22'; b.fillRect(300, 880, 22, 250); b.fillRect(538, 880, 22, 250); b.fillRect(286, 878, 288, 22);
  b.fillStyle = 'rgba(255,220,170,.4)'; b.fillRect(300, 880, 5, 250); b.fillRect(538, 880, 5, 250);
  b.fillStyle = '#3A2414'; b.fill(circ(430, 914, 22)); b.fillStyle = '#7A5A3A'; b.fill(circ(430, 914, 10));
  // yalak
  b.fillStyle = '#9A8268'; b.fillRect(600, 1250, 240, 56); b.fillStyle = '#6AA6C0'; b.fillRect(612, 1254, 216, 14);
  b.fillStyle = 'rgba(255,255,255,.5)'; b.fillRect(630, 1256, 60, 3);
  KUYU = c;
}
function boyaCadir() {
  const [c, b] = plaka(), r = rng(21);
  let g = b.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, '#3A2418'); g.addColorStop(1, '#7A4E32'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 90) { b.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,200,150'},.08)`; b.fillRect(x, 0, 45, 1400); }
  for (const y of [300, 330, 900, 930]) { b.fillStyle = 'rgba(140,40,30,.5)'; b.fillRect(0, y, W, 14); }
  // kapı: akşam gökyüzü
  g = b.createLinearGradient(0, 520, 0, 1380); g.addColorStop(0, '#F0A060'); g.addColorStop(1, '#6A3A4A'); b.fillStyle = g; b.fill(P('M 880 1380 L 880 600 C 920 520 1040 520 1080 600 L 1080 1380 Z'));
  b.fillStyle = '#2A1A10'; b.fill(P('M 900 1380 C 960 1300 1040 1310 1080 1340 L 1080 1380 Z'));
  // yer: kilim
  b.fillStyle = '#5A2A1E'; b.fillRect(0, 1380, W, 540);
  for (let y = 1400; y < H; y += 110) for (let x = -60; x < W + 60; x += 140) { b.fillStyle = (x / 140 + y / 110) % 2 < 1 ? '#C89A4A' : '#2A3A4A'; b.fill(P(`M ${x} ${y + 50} L ${x + 60} ${y} L ${x + 120} ${y + 50} L ${x + 60} ${y + 100} Z`)); }
  b.fillStyle = 'rgba(0,0,0,.3)'; b.fillRect(0, 1380, W, 40);
  // minderler
  for (const [x, w] of [[80, 220], [620, 220]]) { b.fillStyle = '#8A3A2A'; b.beginPath(); b.roundRect(x, 1290, w, 110, 30); b.fill(); b.fillStyle = 'rgba(255,200,140,.25)'; b.fillRect(x + 20, 1296, w - 40, 6); }
  CADIR = c;
}
function kandil(x, y, t, olcek = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(olcek, olcek);
  fill('M -60 30 L 60 30 L 50 60 L -50 60 Z', '#4A2A16');
  fill(P('M -40 0 C -40 -24 40 -24 50 0 C 56 10 40 24 0 24 C -30 24 -44 14 -40 0 Z'), '#B07A3A'); fill(P('M 50 -4 L 70 -14 L 62 4 Z'), '#B07A3A');
  const fl = 1 + Math.sin(t * 17) * .07; fill(ell(66, -34 * fl, 9 * fl, 22 * fl), '#FFE8A0'); fill(ell(66, -28, 4, 10), '#FFFFFF');
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x + 66 * olcek, y - 30 * olcek, 4, x + 66 * olcek, y - 30 * olcek, 520 * olcek);
  g.addColorStop(0, `rgba(255,200,120,${.55 * (1 + Math.sin(t * 17) * .05)})`); g.addColorStop(1, 'rgba(255,150,80,0)'); ctx.fillStyle = g; ctx.fillRect(x - 600, y - 600, 1300, 1300); ctx.restore();
}
// kalabalık sürü: [x, y, k, yön, faz]
function suru(dizi, t, egilFn) { for (const [x, y, k, yon, f] of dizi.slice().sort((a, b) => a[1] - b[1])) koyun(x + Math.sin(t * 2 + f) * 3, y, k, yon, egilFn ? egilFn(f) : (Math.sin(t * 3 + f) * .5 + .5) * .4, [0, -1]); }

// ---------- sahneler ----------
// s01: iki çekimli açılış. A: dev güneşin önünde asa kuma iner, ayak basar (sarsıntı, kum). B: tepe üstünde siluet, vadide Medyen açılır.
function boyaVadi() {
  const [c, b] = plaka(), r = rng(44);
  let g = b.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#4E5E8E'); g.addColorStop(.55, '#D8946E'); g.addColorStop(1, '#FFD08A'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  g = b.createRadialGradient(320, 900, 20, 320, 900, 760); g.addColorStop(0, 'rgba(255,240,190,.95)'); g.addColorStop(.18, 'rgba(255,200,120,.55)'); g.addColorStop(1, 'rgba(255,160,90,0)'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  b.fillStyle = '#FFF6D8'; b.fill(circ(320, 900, 96));
  b.fillStyle = '#9A6A78'; b.fill(P('M 0 980 C 160 900 300 950 460 910 C 620 870 760 940 900 900 C 980 880 1040 900 1080 890 L 1080 1100 L 0 1100 Z'));
  b.fillStyle = '#B88070'; b.fill(P('M 0 1030 C 220 990 420 1020 620 1000 C 820 980 940 1010 1080 990 L 1080 1100 L 0 1100 Z'));
  g = b.createLinearGradient(0, 1020, 0, 1600); g.addColorStop(0, '#E0A870'); g.addColorStop(1, '#C88A52'); b.fillStyle = g; b.fillRect(0, 1020, W, 900);
  // Medyen: palmiyeler, evler, kuyu ve kalabalık
  for (let i = 0; i < 9; i++) { b.fillStyle = i % 2 ? '#C89466' : '#B8845A'; b.fillRect(560 + i * 50, 1130 - (i % 3) * 14, 44, 40 + (i % 3) * 14); b.fillStyle = 'rgba(60,30,20,.5)'; b.fillRect(574 + i * 50, 1150 - (i % 3) * 14, 12, 16); }
  for (const [x, k] of [[540, .3], [600, .36], [880, .34], [960, .28], [1020, .32], [700, .26]]) palmiye(b, x, 1170, k, '#3A5A30');
  b.fillStyle = '#8A7058'; b.fill(ell(790, 1290, 40, 12)); b.fillStyle = '#1E1410'; b.fill(ell(790, 1290, 30, 8));
  for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2, d = 50 + r() * 90, x = 790 + Math.cos(a) * d * 1.6, y = 1300 + Math.sin(a) * d * .35;
    if (i < 7) { b.fillStyle = ['#E8DCC4', '#5A3A2A', '#C8A050'][i % 3]; b.fillRect(x - 3, y - 18, 6, 18); b.fillStyle = '#7A4A30'; b.fill(circ(x, y - 22, 4)); }
    else { b.fillStyle = '#F2E8D4'; b.fill(ell(x, y, 7, 4)); } }
  for (let i = 0; i < 1600; i++) { const x = r() * W, y = 1040 + r() * 880; b.fillStyle = `rgba(${r() < .5 ? '140,90,50' : '255,240,210'},${.08 + r() * .15})`; b.fillRect(x, y, 2, 2); }
  VADI = c;
}
function kumSavrulma(t, x0, y0, x1, y1, n, a = .5) {
  const r = rng(7);
  for (let i = 0; i < n; i++) { const f = (t * (.6 + r() * .6) + r()) % 1, sx = lerp(x0, x1, r()), sy = lerp(y0, y1, r()) - f * 30;
    ctx.save(); ctx.globalAlpha = (1 - f) * a; stroke(`M ${sx + f * 420} ${sy} l ${40 + r() * 60} ${-4 - r() * 6}`, '#FFE4B0', 2 + r() * 2); ctx.restore(); }
}
function s01(t) {
  const tq = Math.floor(t * 24) / 24;
  if (t < 1.5) {
    // A: asa ve ayak, dev güneş
    const vur = .34, bas = .86;
    let sx = 0, sy = 0; for (const ts of [vur, bas]) if (t > ts) { const d = t - ts, a = (ts === vur ? 18 : 10) * Math.exp(-d * 14); sx += a * Math.sin(d * 80); sy += a * Math.cos(d * 64); }
    kam(lerp(1.04, 1.12, ease(t / 1.5)), 540, 1100, [sx, sy]);
    let g = ctx.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, '#5A5A86'); g.addColorStop(.6, '#F0A070'); g.addColorStop(1, '#FFE0A0'); ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200);
    g = ctx.createRadialGradient(540, 1220, 40, 540, 1220, 900); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(.36, 'rgba(255,214,140,.8)'); g.addColorStop(1, 'rgba(255,170,100,0)'); ctx.fillStyle = g; ctx.fillRect(-100, 200, W + 200, 1800);
    fill(circ(540, 1220, 360), '#FFF4D0');
    const TEPE = P('M -100 1480 C 200 1420 400 1470 620 1440 C 820 1410 980 1460 1180 1430 L 1180 2100 L -100 2100 Z');
    fill(TEPE, '#7A4422'); stroke('M -100 1480 C 200 1420 400 1470 620 1440 C 820 1410 980 1460 1180 1430', '#FFD08A', 6);
    ctx.save(); ctx.clip(TEPE); const g2 = ctx.createLinearGradient(0, 1430, 0, 1920); g2.addColorStop(0, 'rgba(255,190,120,.35)'); g2.addColorStop(1, 'rgba(30,10,4,.5)'); ctx.fillStyle = g2; ctx.fillRect(-100, 1400, W + 200, 600); ctx.restore();
    kumSavrulma(t, -100, 1380, 900, 1460, 40, .7);
    // asa iner
    const ai = ease(cl(t / vur)), ucY = lerp(900, 1452, ai);
    cel(limb(530, ucY - 1400, 556, ucY, 22, 18), [{ c: ['#4A2E1A', '#24160C', '#FFC070'] }], { L: [0, 1], s: 6, h: 5, line: '#140A04', lw: 3 });
    if (t > vur) { const d = t - vur, r = rng(3); for (let i = 0; i < 60; i++) { const vx = (r() - .5) * 1100, vy = -300 - r() * 900, x = 556 + vx * d, y = 1452 + vy * d + 1800 * d * d;
      ctx.save(); ctx.globalAlpha = Math.max(0, 1 - d / .8); fill(circ(x, y, 4 + r() * 10), r() < .5 ? '#FFE2B0' : '#8A4E28'); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = Math.max(0, .6 - d * .6); fill(ell(556, 1440 - d * 40, 60 + d * 260, 20 + d * 60), 'rgba(255,214,160,.5)'); ctx.restore(); }
    // cüppe eteği ve sandaletli ayak
    const bi = ease(cl((t - .5) / (bas - .5))), ay = lerp(1200, 1470, bi), ax = lerp(820, 760, bi);
    if (t > .5) {
      // rüzgârda dalgalanan etek: alt kenar dalgalı, kıvrımlar; güneş tarafında kenar ışığı
      const dl = x => Math.sin(tq * 9 + x * .03) * 14;
      let d = `M ${ax - 190} ${ay - 1700} C ${ax - 210} ${ay - 560} ${ax - 200} ${ay - 300} ${ax - 176} ${ay - 96 + dl(0)}`;
      for (let k = 1; k <= 6; k++) { const x = ax - 176 + k * 60, y = ay - 96 + dl(k * 60) + (k % 2 ? 22 : -6); d += ` Q ${x - 30} ${y + (k % 2 ? 20 : -14)} ${x} ${y}`; }
      d += ` C ${ax + 210} ${ay - 300} ${ax + 190} ${ay - 600} ${ax + 160} ${ay - 1700} Z`;
      cel(P(d), [{ c: ['#6E5442', '#36261C', '#FFC48A'] }], { L: [-.5, -1], s: 22, h: 10, line: '#140A06', lw: 3 });
      for (const k of [-110, -40, 30, 100]) stroke(`M ${ax + k} ${ay - 1680} C ${ax + k - 10} ${ay - 600} ${ax + k + 10 + dl(k) * .6} ${ay - 300} ${ax + k + dl(k)} ${ay - 90}`, 'rgba(20,10,6,.45)', 5);
      cel(P(`M ${ax - 96} ${ay - 60} C ${ax - 104} ${ay - 20} ${ax - 84} ${ay + 8} ${ax - 30} ${ay + 12} L ${ax + 150} ${ay + 14} C ${ax + 178} ${ay - 2} ${ax + 166} ${ay - 34} ${ax + 116} ${ay - 44} C ${ax + 50} ${ay - 56} ${ax + 20} ${ay - 84} ${ax - 96} ${ay - 60} Z`), [{ c: ['#A86E4A', '#6A3E2A', '#FFC890'] }], { L: [-.3, -1], s: 8, h: 5, line: '#3A1A10', lw: 3 });
      for (const k of [0, 1, 2, 3]) fill(ell(ax + 130 - k * 4, ay + 2 - k * 12, 16, 10), '#B87A52');
      stroke(`M ${ax - 80} ${ay + 14} L ${ax + 160} ${ay + 16}`, '#3A2210', 12); stroke(`M ${ax + 10} ${ay - 56} L ${ax + 60} ${ay + 10}`, '#5A3418', 8); stroke(`M ${ax + 90} ${ay - 40} L ${ax + 60} ${ay + 10}`, '#5A3418', 8);
      if (t > bas) { const d = t - bas; ctx.save(); ctx.globalAlpha = Math.max(0, .7 - d); fill(ell(ax + 30, ay - d * 30, 90 + d * 200, 18 + d * 40), 'rgba(255,220,170,.55)'); ctx.restore(); }
    }
    if (t > 1.38) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,246,220,${ss(1.38, 1.5, t)})`; ctx.fillRect(0, 0, W, H); }
  } else {
    // B: tepe üstünde siluet; vadide Medyen
    const tb = t - 1.5, f = ease(cl(tb / 2.3));
    kam(lerp(1.3, 1.0, f), lerp(380, 540, f), lerp(1180, 1000, f));
    ctx.drawImage(VADI, 0, 0);
    const SIRT = P('M -60 1510 C 120 1470 300 1440 430 1452 C 560 1466 650 1560 740 1700 C 800 1800 840 1880 860 1990 L -60 1990 Z');
    cel(SIRT, [{ c: ['#6A3A1E', '#3A1E0E', '#FFC07A'] }], { L: isik(300, 1500, 320, 900), s: 20, h: 10, line: '#1E0E06', lw: 3 });
    kumSavrulma(tb, 200, 1430, 700, 1520, 34, .6);
    arkadanYolcu({ tip: 'musa', siluet: true, x: 300, y: 1060, k: .5, L: isik(300, 1060, 320, 900) });
    if (tb < .25) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,246,220,${1 - tb / .25})`; ctx.fillRect(0, 0, W, H); }
  }
}
const SURU_KALABALIK = [[620, 1290, .5, 1, 0], [700, 1300, .55, -1, 1], [760, 1290, .5, 1, 2], [650, 1360, .6, 1, 3], [800, 1370, .62, -1, 4], [520, 1400, .64, 1, 5], [880, 1420, .66, -1, 6], [600, 1480, .72, 1, 7], [720, 1500, .74, -1, 8], [460, 1540, .78, 1, 9], [860, 1560, .8, -1, 10]];
function cobanlar(t, gor = 1) {
  if (gor <= 0) return;
  ctx.save(); ctx.globalAlpha = gor;
  const tq = Math.floor(t * 12) / 12, ip = Math.sin(tq * 5) * 30;
  insan({ ...COBANLAR[0], x: 360, y: 900, k: .3, L: [0, -1], gx: 3, gy: 6, lid: .2, agiz: -1,
    kollar: [{ ust: [-150, 200, -120, 60 + ip, 40, 32], alt: [-120, 60 + ip, -20, -40 + ip, 32, 26], el: [-10, -50 + ip] }, { ust: [150, 200, 120, 60 - ip, 40, 32], alt: [120, 60 - ip, 20, -40 - ip, 32, 26], el: [10, -50 - ip] }] });
  insan({ ...COBANLAR[1], x: 220, y: 960, k: .34, L: [0, -1], gx: 6, gy: 4, agiz: -1, kollar: kollarSarkik() });
  insan({ ...COBANLAR[2], x: 960, y: 980, k: .36, L: [0, -1], gx: -6, gy: 6, agiz: -1, kollar: kollarOnde });
  ctx.restore();
}
function s02(t) {
  kam(lerp(1.08, 1.02, ease(cl(t / 3.2))), 560, 1060);
  ctx.drawImage(KUYU, 0, 0);
  cobanlar(t);
  suru(SURU_KALABALIK, t, f => (f % 3 === 0 ? .9 : (Math.sin(t * 3 + f) * .5 + .5) * .6));
}
const SURU_KIZLAR = [[150, 1440, .44, 1, 0], [260, 1460, .46, 1, 1], [90, 1500, .5, 1, 2], [220, 1530, .5, 1, 3]];
function kizlar(t, o = {}) {
  const tq = Math.floor(t * 12) / 12;
  insan({ ...KIZ1, x: 110, y: 1110, k: .44, L: [.4, -1], gx: 6, gy: 6, lid: .35 + blinkK(tq, 0), kas: .3, agiz: -1, basEgim: .03,
    kollar: [{ ust: [-150, 200, -170, 380, 40, 32], alt: [-170, 380, -160, 540, 32, 26], el: [-160, 550] }, { ust: [150, 200, 220, 330, 40, 32], alt: [220, 330, 300, 420, 32, 26], el: [310, 424] }], ...o.k1 });
  insan({ ...KIZ2, x: 290, y: 1124, k: .42, L: [.4, -1], gx: 4, gy: 7, lid: .4 + blinkK(tq, 1.3), kas: .4, agiz: -1, basEgim: -.03, kollar: kollarOnde, ...o.k2 });
  stroke('M 262 1290 L 316 1610', '#5A3A22', 6);
}
const blinkK = (t, f) => { const d = (t + f) % 3.3; return d < .1 ? .7 : 0; };
function s03(t) {
  const f = ease(cl(t / 4.6));
  kam(1.3, lerp(520, 330, f), 1180);
  ctx.drawImage(KUYU, 0, 0);
  cobanlar(t);
  suru(SURU_KALABALIK, t + 3);
  suru(SURU_KIZLAR, t, ff => .1);
  kizlar(t);
}
function s04(t) {
  const tq = Math.floor(t * 12) / 12;
  kam(1.18, 520, 1100);
  ctx.drawImage(KUYU, 0, 0);
  // kova: kuyudan çıkar, yalağa dökülür
  const cek = ss(0, 1.1, tq), tas = ss(1.1, 1.6, tq), dok = ss(1.6, 2.0, tq) * (1 - ss(2.4, 2.7, tq));
  const kx = lerp(430, 610, tas), ky = lerp(lerp(1110, 960, cek), 1190, tas);
  stroke(`M 430 914 L ${kx} ${ky - 40}`, '#8A7050', 3);
  suru(SURU_KIZLAR.map(([x, y, k, yon, f]) => [x + 500, y - 190, k, yon, f]), t, ff => .95);
  if (dok > .05) { ctx.save(); ctx.globalAlpha = dok; stroke(`M ${kx + 30} ${ky + 10} C ${kx + 60} ${ky + 40} ${kx + 70} 1220 ${kx + 74} 1258`, '#9AD0E4', 12); stroke(`M ${kx + 30} ${ky + 10} C ${kx + 60} ${ky + 40} ${kx + 70} 1220 ${kx + 74} 1258`, 'rgba(255,255,255,.8)', 3); ctx.restore(); }
  ctx.save(); ctx.translate(kx, ky); ctx.rotate(dok * 1.1);
  cel(P('M -30 -40 L 30 -40 L 24 20 L -24 20 Z'), [{ c: ['#7A5434', '#3E2A18', '#C89A6A'] }], { L: [0, -1], s: 6, h: 3, line: '#2A160A', lw: 2.5 });
  ctx.restore();
  const yuru = ss(2.2, 4.0, t);
  arkadanYolcu({ tip: 'musa', x: lerp(470, 820, yuru), y: lerp(980, 1000, yuru), k: lerp(.4, .34, yuru), yuru: yuru > 0 && yuru < 1 ? t * 6 : null, L: [0, -1], egim: yuru > 0 ? 0 : -.04 });
  kizlar(t, { k1: { gx: 9, gy: 2 }, k2: { gx: 9, gy: 3 } });
}
function s05(t) {
  const tq = Math.floor(t * 12) / 12;
  kam(lerp(1.62, 1.75, ease(cl(t / 6.9))), 820, 1140);
  ctx.drawImage(KUYU, 0, 0);
  const dua = ease(ss(.2, 1.4, tq));
  oturanArka({ x: 800, y: 1080, k: .34, dua, L: [-.3, -1], asa: 1 });
  // yaprak gölgesinden ışık benekleri
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const r = rng(12);
  for (let i = 0; i < 26; i++) { const x = 560 + r() * 560, y = 880 + r() * 560, rr = 8 + r() * 22, s = Math.sin(t * 1.3 + i) * .5 + .5; fill(ell(x + Math.sin(t * .7 + i) * 10, y, rr, rr * .6), `rgba(255,220,150,${.12 + s * .18})`); }
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(800, 1000, 20, 800, 1000, 420); g.addColorStop(0, `rgba(255,214,150,${.18 * dua})`); g.addColorStop(1, 'rgba(255,200,140,0)'); ctx.fillStyle = g; ctx.fillRect(300, 500, 1000, 1100); ctx.restore();
}
function s06(t) {
  const tq = Math.floor(t * 12) / 12, f = ease(cl(t / 4.2)), gos = ss(4.6, 5.4, tq);
  kam(lerp(1.12, 1.2, ease(cl(t / 7.9))), 620, 1120);
  ctx.drawImage(KUYU, 0, 0);
  insan({ ...KIZ1, adim: f < 1 ? tq * 5 : null, x: lerp(210, 470, f), y: lerp(960, 1010, f) - Math.abs(Math.sin(tq * 5)) * 6 * (1 - ss(.9, 1, f)), k: lerp(.3, .42, f), L: [.3, -1],
    gx: lerp(4, 7, gos), gy: lerp(8, 4, gos), lid: .45 + blinkK(tq, .4), kas: .2, agiz: gos > .3 ? (Math.floor(tq * 6) % 2 ? 0 : -1) : -1, basEgim: .05,
    kollar: [{ ust: [-150, 200, lerp(-160, -240, gos), lerp(380, 250, gos), 40, 32], alt: [lerp(-160, -240, gos), lerp(380, 250, gos), lerp(-40, -380, gos), lerp(430, 200, gos), 32, 26], el: [lerp(-30, -392, gos), lerp(432, 196, gos)] }, kollarOnde[1]] });
  oturanArka({ x: 800, y: 1080, k: .34, dua: 0, L: [-.3, -1], asa: 1 });
}
function s07(t) {
  const tq = Math.floor(t * 12) / 12;
  kam(lerp(1.04, 1.1, ease(cl(t / 5.4))), 520, 1060);
  ctx.drawImage(CADIR, 0, 0);
  kandil(470, 900, t, 1.0);
  const konus = ss(2.4, 2.8, tq) * (1 - ss(5, 5.4, tq));
  siluetOturan({ x: 420, y: 1000, k: .62, el: konus * (Math.sin(tq * 6) * .3 + .7), L2: isik(420, 1000, 536, 870), kenar: '#FFD08A' });
  oturanArka({ x: 790, y: 1240, k: .5, dua: 0, L: isik(790, 1240, 536, 870), asa: 0 });
}
function s08(t) {
  const tq = Math.floor(t * 12) / 12, don = ss(.3, 1, tq), konus = ss(1.8, 2.1, tq) * (1 - ss(4.2, 4.5, tq));
  kam(lerp(1.06, 1.12, ease(cl(t / 5.8))), 560, 1020);
  ctx.drawImage(CADIR, 0, 0);
  kandil(470, 900, t, 1.0);
  siluetOturan({ x: 420, y: 1000, k: .62, el: 0, L2: isik(420, 1000, 536, 870), kenar: '#FFD08A' });
  insan({ ...KIZ2, x: 760, y: 820, k: .52, L: isik(760, 820, 536, 870), gx: lerp(0, -9, don), gy: lerp(6, 1, don), lid: lerp(.4, .15, don) + blinkK(tq, .7), kas: .2,
    agiz: konus > .3 ? (Math.floor(tq * 7) % 3 === 0 ? -1 : Math.floor(tq * 7) % 2 ? .3 : .1) : -1, basEgim: lerp(.02, -.08, don),
    kollar: [{ ust: [-150, 200, -200, 330, 40, 32], alt: [-200, 330, lerp(-120, -300, konus), lerp(440, 300, konus), 32, 26], el: [lerp(-110, -314, konus), lerp(446, 296, konus)] }, kollarOnde[1]] });
  oturanArka({ x: 1010, y: 1320, k: .48, dua: 0, L: isik(1010, 1320, 536, 870), asa: 0 });
}
function s09(t) {
  const f = ease(cl(t / 6.4));
  kam(lerp(1, 1.08, ease(cl(t / 8))), 560, 1000);
  ctx.drawImage(COL, 0, 0);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(255,140,90,.6)'; ctx.fillRect(-200, -200, W + 400, H + 400); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(700, 820, 10, 700, 820, 700); g.addColorStop(0, 'rgba(255,190,120,.6)'); g.addColorStop(1, 'rgba(255,150,90,0)'); ctx.fillStyle = g; ctx.fillRect(-200, 0, W + 400, 1400); ctx.restore();
  // ev: ışığı yanan kapı
  cel(P('M 450 1010 L 450 900 L 690 900 L 690 1010 Z'), [{ c: ['#B07A52', '#6A4430', '#F0B888'] }], { L: [.5, -1], s: 12, h: 4, line: '#3A2214', lw: 3 });
  fill('M 440 900 L 700 900 L 690 884 L 450 884 Z', '#7A5038');
  fill('M 548 1010 L 548 944 C 548 930 592 930 592 944 L 592 1010 Z', '#FFD58A');
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g2 = ctx.createRadialGradient(570, 980, 4, 570, 980, 160); g2.addColorStop(0, 'rgba(255,200,120,.7)'); g2.addColorStop(1, 'rgba(255,170,90,0)'); ctx.fillStyle = g2; ctx.fillRect(400, 820, 340, 340); ctx.restore();
  fill('M 640 950 h 26 v 22 h -26 Z', '#FFD58A');
  ctx.save(); ctx.globalAlpha = 1; ctx.restore();
  for (let i = 0; i < 6; i++) { const q = (i % 3) / 3, x = lerp(520 + i * 30, 540 + i * 14, f), y = lerp(1180 + (i % 3) * 20, 1040 + (i % 3) * 8, f), k = lerp(.34, .2, f); koyun(x + Math.sin(t * 6 + i) * 3, y - Math.abs(Math.sin(t * 6 + i)) * 4, k, i % 2 ? 1 : -1, .1, [.3, -1]); }
  arkadanYolcu({ tip: 'musa', x: lerp(560, 572, f), y: lerp(1260, 1080, f), k: lerp(.5, .3, f), yuru: f < 1 ? t * 6 : null, L: [.4, -1] });
}

// ---------- zaman çizelgesi, altyazı (standart: assets/lib/bolum.js) ----------
const SAHNELER = [
  { a: 0, b: 3.0, f: s01, y: 600 },
  { a: 3.0, b: 5.5, f: s02, y: 560 },
  { a: 5.5, b: 9.82, f: s03, y: 560 },
  { a: 9.82, b: 13.98, f: s04, y: 560 },
  { a: 13.98, b: 19.56, f: s05, y: 1620, ton: 'rgba(255,170,90,.18)' },
  { a: 19.56, b: 25.64, f: s06, y: 560 },
  { a: 25.64, b: 31.52, f: s07, y: 560 },
  { a: 31.52, b: 36.2, f: s08, y: 560 },
  { a: 36.2, b: 43.6, f: s09, y: 600, ton: 'rgba(255,140,80,.18)' }];
// Zamanlar patronun seslendirmesinden (ses/seslendirme.wav, videoda 0,3 sn'de başlar); kelime başlangıçları faster-whisper ile.
const SATIRLAR = [
  [0.3, 3.05, 'Hazreti Musa, Mısır’dan ayrılıp Medyen’e vardı.', ['MEDYEN'], [0.3, 0.88, 1.14, 1.66, 2.02, 2.44]],
  [3.3, 5.78, 'Suyun başında herkes hayvanlarını suluyordu.', [], [3.3, 3.52, 3.9, 4.26, 4.92]],
  [5.8, 9.85, 'İki kadınsa sürülerini geride tutmuş, kalabalığın dağılmasını bekliyordu.', ['BEKLİYORDU'], [5.8, 6.02, 6.44, 6.88, 7.26, 7.74, 8.14, 8.88]],
  [10.12, 11.94, 'Musa onların hayvanlarını suladı.', ['SULADI'], [10.12, 10.32, 10.7, 11.34]],
  [11.96, 14.11, 'Sonra gölgeye çekildi.', ['GÖLGEYE'], [11.96, 12.14, 12.62]],
  [14.28, 16.33, 'Kendi ihtiyacını orada dile getirdi.', ['İHTİYACINI'], [14.28, 14.5, 15.08, 15.36, 15.56]],
  [16.48, 19.25, '“Rabbim, bana vereceğin her hayra muhtacım.”', ['MUHTACIM'], [16.48, 17.12, 17.42, 17.94, 18.16, 18.36]],
  [19.86, 22.19, 'Bir süre sonra kadınlardan biri geri geldi.', ['GERİ'], [19.86, 20.08, 20.3, 20.54, 21.12, 21.3, 21.6]],
  [22.46, 25.92, 'Babası, yaptığı yardımın karşılığını vermek için Musa’yı evine çağırıyordu.', ['EVİNE'], [22.46, 22.76, 23.12, 23.62, 24.04, 24.44, 24.56, 24.92, 25.14]],
  [25.94, 31.8, 'Musa başından geçenleri anlatınca adam ona artık korkmasına gerek olmadığını söyledi.', ['KORKMASINA'], [25.94, 26.96, 27.4, 27.94, 28.6, 28.86, 29.32, 29.62, 30.24, 30.48, 31.02]],
  [31.82, 36.29, 'Kızlarından biri de babasına dönüp, “Onu işe al. Güçlü ve güvenilir biri,” dedi.', ['GÜVENİLİR'], [31.82, 32.32, 32.5, 32.66, 33.02, 33.76, 33.82, 34.2, 34.66, 34.96, 35.1, 35.6, 35.72]],
  [36.5, 41.63, 'Suyun başında iki yabancıya yardım eden Musa, Medyen’de bir iş ve bir yuva buldu.', ['YUVA'], [36.5, 36.7, 37.16, 37.46, 38.0, 38.26, 38.48, 39.8, 40.2, 40.42, 40.58, 40.8, 40.94, 41.08]]];
bolumKur({ sure: SURE, sahneler: SAHNELER, satirlar: SATIRLAR, kaynak: 'Kasas Suresi, 22–28. ayetler', boya: () => { boyaCol(); boyaKuyu(); boyaCadir(); boyaVadi(); } });
