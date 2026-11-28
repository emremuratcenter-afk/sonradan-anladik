// Sonradan Anladik · Bolum 01 anahtar karesi, 30'lar lastik kol (Lemo-Opuscar rubber-hose motoru).
// Motordan: ekran uzayinda sabit cizgi + 12 fps kaynama, turta gozler, beyaz eldiven, lastik uzuvlar, gri suluboya arka plan,
// film kapisi + titreme + cizik + toz. Dikey Reels icin 4:3 kapi 3:4'e cevrildi. Karakterler bizim: anne ve ogul.
import * as T from './toon.js';
import { P, pieEye, brow, mouth, glove, shoe, hose, ribbon } from './chars.js';
import { wash, makeBG, withCanvas } from './bg.js';
import { fatTitle, subPlate } from './ui.js';
import { hash, vnoise, clamp, seg, back, TAU } from './lib.js';
const { shape, stroke, ell, arc, spline, rr, rect, push, pop, translate, rotate, scale } = T;

const W = 1080, H = 1920, GATE = { x: 40, y: 230, w: 1000, h: 1333, r: 30 };
const main = document.getElementById('c'), g = main.getContext('2d');
const scene = document.createElement('canvas'); scene.width = W; scene.height = H; const sg = scene.getContext('2d');

// ---------- arka plan: bir kez boyanan gri suluboya dolmus ici ----------
function boyaDolmus() {
  T.init(scene);
  const bg = makeBG(0, 0, W, H, 1.25);
  withCanvas(bg, (c, raw) => {
    wash(rect(-10, -10, W + 20, H + 20), '#8C8981', { line: false, seed: 1, edge: 0 });
    wash(rect(-10, 220, W + 20, 120), '#3E3D3A', { seed: 2, edge: 0 });
    wash(rect(-10, 336, W + 20, 14), '#5A5853', { seed: 3 });
    // duvar: ince dikey seritler (eski tren kaplamasi)
    raw(); for (let x = 0; x < W; x += 60) { c.fillStyle = 'rgba(255,253,245,.06)'; c.fillRect(x, 350, 20, 620); }
    // iki pencere: koyu cerceve, acik gri gok, soyut sehir + minare + kubbe
    for (const [x, w, s] of [[64, 450, 0], [560, 456, 1]]) {
      wash(rr(x, 470, w, 410, 28), '#4A4844', { seed: 10 + s });
      wash(rr(x + 16, 486, w - 32, 378, 20), '#D6D3CA', { seed: 12 + s, edge: .12 });
      for (let i = 0; i < 5; i++) {
        const bx = x + 30 + i * (w - 60) / 5, bh = 80 + hash(i * 7 + s * 3) * 120;
        wash(rect(bx, 864 - bh, (w - 60) / 5 - 8, bh), i % 2 ? '#A9A69E' : '#B8B5AD', { seed: 20 + i + s * 9, edge: .08, lw: 2.4 });
        raw(); c.fillStyle = 'rgba(40,38,34,.35)'; for (let k = 0; k < 2; k++) c.fillRect(bx + 14, 864 - bh + 18 + k * 34, 16, 18);
      }
      if (s === 0) { wash(rect(250, 600, 18, 264), '#C8C5BC', { seed: 40, lw: 2.4 }); wash([[246, 602], [259, 540], [272, 602]], '#9A978F', { seed: 41, lw: 2.4 }); wash(rect(242, 650, 34, 10), '#C8C5BC', { seed: 42, lw: 2 }); }
      else wash(arc(800, 864, 110, 90, Math.PI, TAU, 20), '#9A978F', { seed: 43, lw: 2.4 });
      // perde: dalgali bant + puskuller
      const P2 = [[x - 6, 462], [x + w + 6, 462], [x + w + 6, 520]]; const n = 6;
      for (let i = n; i > 0; i--) P2.push([x + w * (i - .5) / n, 556], [x + w * (i - 1) / n, 520]);
      wash(P2, '#5E5C57', { seed: 50 + s });
      for (let i = 0; i <= n; i++) wash(ell(x + w * i / n, 540, 9, 12), '#3B3A37', { seed: 60 + i + s * 9, edge: 0, lw: 2.4 });
    }
    // gunes huzmesi: pencereden icerye capraz acik seritler
    raw(); c.fillStyle = 'rgba(255,253,245,.08)';
    for (const [a, b] of [[560, 1016], [64, 514]]) { c.beginPath(); c.moveTo(a + 40, 880); c.lineTo(b, 880); c.lineTo(b - 160, 1250); c.lineTo(a - 120, 1250); c.fill(); }
    // tutunma halkalari
    raw(); c.strokeStyle = '#2A2927'; c.lineWidth = 4; for (const x of [250, 540, 830]) { c.beginPath(); c.moveTo(x, 350); c.lineTo(x, 400); c.stroke(); }
    for (const x of [250, 540, 830]) wash(ell(x, 426, 24, 26), '#5E5C57', { seed: x, edge: 0 });
    // koltuk sirti, oturak onu, kauçuk cizgili taban
    wash(rr(44, 960, 992, 250, 40), '#5E5C57', { seed: 70, edge: .2 });
    raw(); c.strokeStyle = 'rgba(20,18,16,.3)'; c.lineWidth = 2.5; for (let x = 120; x < 1000; x += 110) { c.beginPath(); c.moveTo(x, 985); c.lineTo(x, 1190); c.stroke(); }
    wash(rect(44, 1196, 992, 60), '#3F3E3A', { seed: 71 });
    wash(rect(-10, 1256, W + 20, 330), '#6B6963', { seed: 72, line: false, edge: 0 });
    raw(); c.strokeStyle = 'rgba(25,24,22,.45)'; c.lineWidth = 5; for (let y = 1280; y < 1580; y += 26) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  });
  return bg;
}

// ---------- OGUL: yuvarlak kafa, turta gozler, kazak; merakla annenin eline bakar ----------
function ogul(t, br) {
  push(); translate(300, 1160); scale(1, 1 + br); translate(-300, -1160);
  hose([276, 1176], [238, 1340], 34, 18); hose([326, 1176], [364, 1340], -34, 18);
  shoe(232, 1346, -1, 1.7); shoe(370, 1346, 1, 1.7);
  shape(spline([[228, 1004], [300, 978], [372, 1004], [398, 1100], [384, 1182], [300, 1196], [216, 1182], [202, 1100]], true, 8),
    { fill: P.dark, shade: () => T.g.fillRect(0, 0, 0, 0) });
  shape(spline([[262, 990], [300, 1012], [338, 990], [332, 974], [300, 986], [268, 974]], true, 5), { fill: P.white });   // yaka
  for (let i = 0; i < 3; i++) stroke([[220 + i * 4, 1070 + i * 30], [380 - i * 4, 1070 + i * 30]], T.S.lw * .55, { line: P.mid });   // kazak seridi
  hose([236, 1026], [276, 1142], 26, 15); glove(276, 1142, 0.4, 'fist', 1.15);
  hose([364, 1026], [326, 1146], -26, 15); glove(326, 1146, 2.7, 'fist', 1.15, { flip: true });
  // kafa
  shape(ell(214, 888, 17, 24), { fill: P.white }); shape(ell(386, 888, 17, 24), { fill: P.white });
  shape(ell(300, 878, 84, 90), { fill: P.white, shade: () => { const c = T.g; c.fillStyle = P.pale; c.beginPath(); c.ellipse(T.tx(352, 0)[0], T.tx(0, 900)[1], 40, 110, 0, 0, TAU); c.fill(); } });
  shape(spline([[218, 862], [222, 812], [262, 788], [312, 784], [358, 798], [384, 838], [388, 864], [360, 842], [330, 852], [300, 836], [270, 852], [242, 842]], true, 8), { fill: P.ink });
  shape(spline([[300, 790], [292, 760], [314, 748], [326, 766], [312, 772]], false, 6), { closed: false, lw: T.S.lw });   // kivrik tutam
  const ex = .75 * clamp((t - .8) / .4);
  pieEye(274, 886, 21, 30, { lx: ex, ly: .2, type: 'wide' }); pieEye(326, 886, 21, 30, { lx: ex, ly: .2, type: 'wide' });
  brow(274, 838, 30, 'up', -1); brow(326, 836, 30, 'up', 1);
  shape(ell(318, 934, 13, 10), { fill: P.ink }); shape(ell(315, 931, 3.4, 2.4), { fill: P.white, stroke: false, boil: 0 });
  mouth(314, 968, 42, 'o', { open: 1 });
  pop();
}

// ---------- ANNE: basortulu yuvarlak kafa, yari kapali huzunlu turta gozler, palto; kolu lastik gibi sofore uzanir ----------
function anne(t, br) {
  push(); translate(650, 1160); scale(1, 1 + br); translate(-650, -1160);
  hose([624, 1236], [598, 1346], 22, 18); hose([676, 1236], [704, 1346], -22, 18);
  shoe(592, 1352, -1, 1.6); shoe(710, 1352, 1, 1.6);
  shape(spline([[578, 1004], [650, 976], [722, 1004], [758, 1110], [774, 1236], [650, 1252], [526, 1236], [542, 1110]], true, 8),
    { fill: P.mid, shade: () => { const c = T.g; c.fillStyle = P.dmid; c.beginPath(); c.moveTo(...T.tx(712, 990)); c.lineTo(...T.tx(800, 990)); c.lineTo(...T.tx(800, 1260)); c.lineTo(...T.tx(724, 1260)); c.fill(); } });
  for (const y of [1060, 1120, 1180]) { shape(ell(650, y, 9, 9), { fill: P.white }); }
  hose([592, 1030], [628, 1150], 24, 15); glove(628, 1152, 0.2, 'open', 1.05);
  // basortusu: basi saran kumas, cenede dugum, iki uc; kucuk cicek benekler
  const ortu = spline([[650, 778], [712, 786], [748, 830], [758, 900], [768, 968], [800, 1030], [740, 1044], [690, 1020], [650, 1000], [610, 1020], [560, 1044], [500, 1030], [532, 968], [542, 900], [552, 830], [588, 786]], true, 8);
  shape(ortu, { fill: P.light, shade: () => { const c = T.g; c.fillStyle = P.mid; for (let i = 0; i < 26; i++) { const x = 540 + hash(i * 3.3) * 230, y = 780 + hash(i * 7.1) * 220; const [sx, sy] = T.tx(x, y); c.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; c.moveTo(sx, sy); c.arc(sx + Math.cos(a) * 4, sy + Math.sin(a) * 4, 3, 0, TAU); } c.fill(); } } });
  shape(ell(650, 890, 62, 72), { fill: P.white, shade: () => { const c = T.g; c.fillStyle = P.pale; c.beginPath(); c.ellipse(T.tx(690, 0)[0], T.tx(0, 900)[1], 26, 90, 0, 0, TAU); c.fill(); } });
  stroke(arc(650, 890, 74, 84, Math.PI * 1.05, Math.PI * 1.95, 20), T.S.lw * .7, { line: P.dark });   // ortunun katlanmis on kenari
  shape(spline([[628, 990], [672, 990], [680, 1018], [650, 1030], [620, 1018]], true, 5), { fill: P.light });            // dugum
  shape(spline([[632, 1020], [610, 1076], [632, 1086], [648, 1028]], true, 5), { fill: P.light });
  shape(spline([[656, 1028], [676, 1084], [698, 1074], [670, 1020]], true, 5), { fill: P.light });
  pieEye(628, 892, 18, 25, { lx: .7, ly: .5, lid: .5, lidCol: P.white, lidTilt: .12 }); pieEye(674, 892, 18, 25, { lx: .7, ly: .5, lid: .5, lidCol: P.white, lidTilt: -.12 });
  brow(628, 852, 28, 'sad', -1); brow(674, 852, 28, 'sad', 1);
  shape(ell(662, 930, 11, 8), { fill: P.ink }); shape(ell(659, 928, 3, 2), { fill: P.white, stroke: false, boil: 0 });
  mouth(656, 962, 34, 'frown');
  stroke(arc(610, 940, 10, 8, Math.PI * .7, Math.PI * 1.3, 6), T.S.lw * .45, { line: P.mid }); stroke(arc(700, 940, 10, 8, -Math.PI * .3, Math.PI * .3, 6), T.S.lw * .45, { line: P.mid });
  pop();
}
// lastik kol: omuzdan sofore dogru uzayan tek kivrim, orgu manset, eldivende iki para
function uzananKol(t) {
  const k = back(seg(t, .3, 1.0), 1.6), tip = [720 + 196 * k, 1030 - 130 * k];
  const c = spline([[714, 1032], [780 + 30 * k, 1078], [860 * k + 720 * (1 - k), 1030 - 30 * k], tip], false, 10);
  shape(ribbon(c, 16, 16), { fill: P.ink, lw: T.S.lw * .8 });
  const a = Math.atan2(tip[1] - c[c.length - 4][1], tip[0] - c[c.length - 4][0]);
  push(); translate(tip[0], tip[1]); rotate(a);   // orgu manset (bordo -> koyu gri)
  shape(rr(-18, -16, 26, 32, 6), { fill: P.dmid }); for (const dx of [-10, -2, 6]) stroke([[dx, -14], [dx, 14]], T.S.lw * .45, { line: P.ink });
  pop();
  glove(tip[0] + Math.cos(a) * 8, tip[1] + Math.sin(a) * 8, a - .25, 'open', 1.35, { flip: true });
  return [tip[0] + Math.cos(a) * 52, tip[1] + Math.sin(a) * 52 - 26];
}
function paralar(t, [x, y]) {
  const f = Math.floor(t * 12);
  for (const [dx, dy, i] of [[-16, 8, 0], [16, -4, 1]]) {
    shape(ell(x + dx * 1.3, y + dy + 8, 36, 14), { fill: P.light }); shape(ell(x + dx * 1.3, y + dy, 36, 14), { fill: P.white });
    stroke(arc(x + dx * 1.3, y + dy, 21, 7, 0, TAU, 16), T.S.lw * .4, { line: P.mid });
  }
  // "ting!" isinlari ve dort koseli yildizlar (renk yok: parlaklik beyazla anlatilir)
  for (let i = 0; i < 7; i++) { const a = -Math.PI * .95 + i * Math.PI * .16, r0 = 44, r1 = 70 + (i % 2) * 16 + (f % 2) * 4; stroke([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], T.S.lw * .8); }
  for (const [sx, sy, r] of [[x - 74, y - 70, 18], [x + 60, y - 86, 13]]) {
    const s = r * (1 + .25 * Math.sin(f * 1.7 + sx)); const pts = []; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 - Math.PI / 2, q = k % 2 ? s * .22 : s; pts.push([sx + Math.cos(a) * q, sy + Math.sin(a) * q]); }
    shape(pts, { fill: P.white, lw: T.S.lw * .7 });
  }
}

// ---------- film gecisi: 3:4 kapi, kapi salinimi, titreme, cizik, toz, vinyet ----------
function film(t) {
  const f = Math.floor(t * 24 + 1e-6);
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const wx = (vnoise(t * 1.3) - .5) * 2.4, wy = (vnoise(t * 1.1 + 40) - .5) * 2.6;
  const { x, y, w, h, r } = GATE;
  g.save(); g.beginPath(); g.roundRect(x + .5, y - 4, w - 1, h + 8, r); g.clip();
  g.filter = 'blur(0.55px) contrast(1.14)'; g.drawImage(scene, wx, wy); g.filter = 'none';
  const fl = (hash(f * 1.618) - .5) * .08 + (vnoise(t * 3) - .5) * .04;
  g.fillStyle = fl > 0 ? `rgba(255,252,240,${fl})` : `rgba(0,0,0,${-fl})`; g.fillRect(x, y, w, h);
  const sgm = Math.floor(t * 2.3);
  for (let i = 0; i < 3; i++) { if (hash(sgm * 13.7 + i * 3.1) < .45) continue; const sx = x + hash(sgm * 5.3 + i) * w, light = hash(sgm + i * 9) > .4; g.strokeStyle = light ? 'rgba(245,242,230,.5)' : 'rgba(10,10,8,.45)'; g.lineWidth = .8 + hash(sgm * 2 + i) * 1.4; g.beginPath(); const y0 = y + hash(sgm * 3 + i) * h * .5; g.moveTo(sx, y0); g.lineTo(sx + (hash(f + i) - .5) * 3, y0 + h * (.4 + hash(sgm + i * 5) * .6)); g.stroke(); }
  const nd = 3 + Math.floor(hash(f * 2.7) * 6);
  for (let i = 0; i < nd; i++) { const dx = x + hash(f * 11.1 + i * 1.7) * w, dy = y + hash(f * 17.3 + i * 2.9) * h, rr2 = .8 + hash(f + i * 4.4) * 2.8; g.fillStyle = hash(f * 1.3 + i) > .35 ? 'rgba(12,11,10,.75)' : 'rgba(250,248,240,.7)'; g.beginPath(); g.ellipse(dx, dy, rr2 * (1 + hash(i + f) * 1.5), rr2, hash(i * 3 + f) * 3, 0, 7); g.fill(); }
  const vg = g.createRadialGradient(540, 900, 420, 540, 900, 980); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(.7, 'rgba(0,0,0,.18)'); vg.addColorStop(1, 'rgba(0,0,0,.62)');
  g.fillStyle = vg; g.fillRect(x, y, w, h);
  g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 14; g.filter = 'blur(6px)'; g.beginPath(); g.roundRect(x, y - 4, w, h + 8, r); g.stroke(); g.filter = 'none';
  g.restore();
}

await document.fonts.ready;
for (const f of ['46px Limelight', '38px "IM Fell English SC"', '40px Shrikhand']) await document.fonts.load(f);
const BG = boyaDolmus();
window.renderFrame = fr => {
  const t = fr / 30, tw = Math.floor(t * 12 + 1e-6) / 12;    // karakterler ikide bir (12 fps)
  T.init(scene); T.frame(tw, { amp: 1.2 }); T.S.lw = 6;
  sg.setTransform(1, 0, 0, 1, 0, 0); sg.fillStyle = '#000'; sg.fillRect(0, 0, W, H);
  sg.drawImage(BG.cv, BG.ox, BG.oy, BG.w, BG.h);
  const br = .03 * Math.cos(TAU * tw * 1.5);                 // her sey vurusta nefes alir
  ogul(tw, br); anne(tw, -br);
  const avuc = uzananKol(tw); paralar(tw, avuc);
  if (t > .2) subPlate(sg, 'Annem yine iki kişilik uzattı.', 540, 1470, { size: 40 });
  film(t);
  fatTitle(g, 'Sonradan Anladık', 540, 112, 96);
  g.save(); g.fillStyle = P.paper; g.font = '30px Limelight'; g.textAlign = 'center'; g.letterSpacing = '6px'; g.fillText('BÖLÜM 1  ·  İKİNCİ YOLCU', 540, 1660); g.restore();
  g.save(); g.fillStyle = P.light; g.font = '24px Limelight'; g.textAlign = 'center'; g.letterSpacing = '4px'; g.fillText('BİR  LASTİK  KOL  ÇİZGİ  FİLMİ', 540, 1712); g.restore();
  return true;
};
window.renderFrame(0); window.ready = true;
