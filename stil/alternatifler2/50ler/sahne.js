// Sonradan Anladik · Bolum 01 anahtar karesi, 50'ler cizgi film (Lemo-Opuscar midcentury-toon motoru).
// Kurallar motordan: renk cel'i cizgiden kayik ve 12 fps titrer, duz renk + kuru firca dokusu, kesik basinçli murekkep,
// arka plan oda degil renk duzlemi. Karakterler bizim: anne (basortulu) ve ogul, uc ceyrek, saga (sofore) donuk.
import { PAL, shape, ink, ellipse, spline, xform, move, rrect, rect, TAU, ss, seg, back, twos, setClock, reg, rays, sparkle, star, text, measure, paperFinish, textures, path } from './engine/toon.js';
import { drawHand } from './engine/chars.js';

const W = 1080, H = 1920;
const cv = document.getElementById('c'), g = cv.getContext('2d');
const C = {
  zemin: '#B9CCE0', zeminD: '#93AECB', taban: '#7F9CC0', tabanD: '#5B789E',
  navy: '#3B4766', navyD: '#2A3350', haki: '#A2713F', hakiD: '#7E5530',
  palto: '#6E4A6B', paltoD: '#55364F', ortu: '#E4613F', ortuD: '#B8452B', bordo: '#8E2F36',
  para: '#E8B43A', paraD: '#C08A1E', paraL: '#F3D37F', koltuk: '#C9955D', koltukD: '#A2713F', sofor: '#7E8538'
};

// ---------- kollar: motorun kol teknigi (kalin murekkep + kayik renk seridi) ----------
function kol(J, seed, col, colD, manset = null) {
  const P = spline([J.sh, [(J.sh[0] + J.el[0]) / 2, (J.sh[1] + J.el[1]) / 2], J.el, [(J.el[0] + J.ha[0]) / 2, (J.el[1] + J.ha[1]) / 2], J.ha], false, 6);
  ink(g, P, 30, { seed, taper: false, wob: 0.08 });
  const o = reg(seed, 1);
  ink(g, move(P, o[0] * 0.6, o[1] * 0.6), 21, { seed: seed + 1, taper: false, wob: 0.05, color: col });
  if (manset) {   // bordo orgu manset: kalin bant + ince orgu cizgileri
    const a = J.a2, cx = J.ha[0] - Math.cos(a) * 14, cy = J.ha[1] - Math.sin(a) * 14, nx = Math.cos(a + 1.57), ny = Math.sin(a + 1.57);
    const band = [[cx + nx * 17 - Math.cos(a) * 10, cy + ny * 17 - Math.sin(a) * 10], [cx + nx * 17 + Math.cos(a) * 10, cy + ny * 17 + Math.sin(a) * 10], [cx - nx * 17 + Math.cos(a) * 10, cy - ny * 17 + Math.sin(a) * 10], [cx - nx * 17 - Math.cos(a) * 10, cy - ny * 17 - Math.sin(a) * 10]];
    shape(g, band, { fill: manset, line: 3.2, seed: seed + 3, grain: 0.3, breaks: 0.1 });
    for (let k = -1; k <= 1; k++) ink(g, [[cx + nx * 14 + Math.cos(a) * k * 6, cy + ny * 14 + Math.sin(a) * k * 6], [cx - nx * 14 + Math.cos(a) * k * 6, cy - ny * 14 + Math.sin(a) * k * 6]], 1.8, { seed: seed + 4 + k, taper: false, color: '#5A1820' });
  } else ink(g, [[J.ha[0] - Math.cos(J.a2) * 8 + Math.cos(J.a2 + 1.57) * 13, J.ha[1] - Math.sin(J.a2) * 8 + Math.sin(J.a2 + 1.57) * 13], [J.ha[0] - Math.cos(J.a2) * 8 - Math.cos(J.a2 + 1.57) * 13, J.ha[1] - Math.sin(J.a2) * 8 - Math.sin(J.a2 + 1.57) * 13]], 3, { seed: seed + 2, taper: false, color: colD });
}
const J = (sh, a1, L1, a2, L2) => { const el = [sh[0] + Math.cos(a1) * L1, sh[1] + Math.sin(a1) * L1]; return { sh, el, ha: [el[0] + Math.cos(a2) * L2, el[1] + Math.sin(a2) * L2], a2 }; };

// ---------- oturan bacaklar (saga donuk): uyluk yatay, baldir asagi, ayakkabi ----------
function bacaklar(seed, col, colD, ten = null) {
  [[-6, 0], [10, 1]].forEach(([dx, i]) => {
    shape(g, [[-48 + dx, -36], [118 + dx, -40], [124 + dx, 22], [-44 + dx, 26]], { fill: i ? col : colD, line: 3.8, seed: seed + i, grain: 0.3, breaks: 0.14 });
    shape(g, [[88 + dx, -6], [126 + dx, -6], [122 + dx, 190], [94 + dx, 190]], { fill: ten && i ? ten : (i ? col : colD), line: 3.6, seed: seed + 3 + i, grain: 0.3, breaks: 0.14 });
    shape(g, spline([[86 + dx, 182], [118 + dx, 178], [152 + dx, 190], [150 + dx, 204], [84 + dx, 204]], true, 4), { fill: PAL.ink, line: 0, off: [0, 0], grain: 0 });
  });
}

// ---------- goz, kas, agiz (motorun yuz grameri, iki yeni duygu: merak ve huzun) ----------
function goz(x, y, duygu, i, sx = 1, bak = [0, 0]) {
  if (duygu === 'huzun') {
    // yari kapali goz: bebegin ust yarisi kapagin altinda, asagi bakar; kaslar ic uclarindan kalkik ve kavisli
    shape(g, ellipse(x + bak[0], y + 2 + bak[1], 6.5 * sx, 7, 14, 0, Math.PI), { fill: PAL.ink, line: 0, grain: 0, off: [0, 0] });
    ink(g, [[x - 10 * sx, y + 1], [x + 10 * sx, y + 1]], 3.6, { seed: 200 + i, taper: false });
    const by = y - 15, up = i ? [[x - 9 * sx, by - 7], [x, by - 3], [x + 9 * sx, by + 1]] : [[x - 9 * sx, by + 1], [x, by - 3], [x + 9 * sx, by - 7]];
    ink(g, spline(up, false, 4), 3.4, { seed: 210 + i });
    ink(g, [[x - 6 * sx, y + 12], [x + 5 * sx, y + 13]], 1.8, { seed: 215 + i, color: PAL.skinD });   // goz alti
  } else {
    shape(g, ellipse(x + bak[0], y + bak[1], 6.8 * 0.8 * sx, 6.8 * 1.3, 14), { fill: PAL.ink, line: 0, grain: 0, off: [0, 0] });
    shape(g, ellipse(x + bak[0] + 1.5, y + bak[1] - 3.5, 2.2, 2.6, 8), { fill: PAL.white, line: 0, grain: 0, off: [0, 0] });
    const by = duygu === 'merak' && i === 1 ? y - 30 : y - 20;
    ink(g, [[x - 9 * sx, by + (duygu === 'merak' && i === 1 ? 2 : 0)], [x + 9 * sx, by - 3]], 3.6, { seed: 220 + i });
  }
}
const yanak = pts => pts.forEach(([x, y], i) => shape(g, ellipse(x, y, 11, 7.5, 14), { fill: PAL.pink, line: 0, grain: 0, seed: 230 + i, alpha: 0.8 }));

// uc ceyrek kafa (saga donuk): alin, buruna cikan uc ve cene TEK konturda (motorun kafa zinciri)
const KAFA = [[52, -488], [50, -512], [34, -538], [-6, -552], [-44, -536], [-60, -496], [-56, -454], [-38, -424], [-8, -410], [22, -412], [38, -424], [44, -442], [52, -458]];
function kafaYolu(dy) { return [...spline(KAFA.map(([x, y]) => [x, y + dy]), false, 6), [88, -470 + dy]]; }

// ---------- OGUL ----------
function ogul(t) {
  const merak = ss(seg(t, 1.0, 1.4));
  g.save(); g.translate(270, 1290); g.scale(1.32, 1.32);
  bacaklar(300, C.haki, C.hakiD);
  // kapusonlu govde + kapuson
  shape(g, rrect(-58, -276, 70, 46, 20), { fill: C.navyD, line: 3.4, seed: 310, grain: 0.3, breaks: 0.2 });
  shape(g, spline([[-54, -232], [-40, -250], [40, -250], [56, -230], [50, -70], [54, 0], [-50, 0], [-56, -70]], true, 6),
    { fill: C.navy, line: 4.2, seed: 311, grain: 0.35, breaks: 0.2, shade: [{ pts: [[22, -260], [80, -260], [80, 10], [26, 10]], color: C.navyD, alpha: 0.6 }] });
  shape(g, rrect(-34, -112, 72, 46, 10), { fill: C.navyD, line: 3, seed: 312, grain: 0.3, breaks: 0.3 });   // kanguru cep
  ink(g, [[8, -244], [4, -186]], 2.6, { seed: 313 }); ink(g, [[26, -244], [30, -190]], 2.6, { seed: 314 });
  shape(g, rect(-14, -270, 30, 26), { fill: PAL.skinD, line: 0, seed: 315, grain: 0 });                       // boyun
  // kafa ve sac
  const dy = 150;
  shape(g, spline([[-10, -566 + dy], [-58, -548 + dy], [-76, -500 + dy], [-70, -452 + dy], [-52, -444 + dy], [-40, -490 + dy], [-6, -520 + dy], [36, -518 + dy], [58, -530 + dy], [40, -560 + dy]], true, 6), { fill: PAL.hair, line: 0, seed: 316, grain: 0.3 });
  shape(g, kafaYolu(dy), { fill: PAL.skin, line: 4, seed: 317, grain: 0.15, breaks: 0.12 });
  shape(g, spline([[-48, -520 + dy], [-24, -566 + dy], [30, -572 + dy], [60, -536 + dy], [46, -514 + dy], [30, -526 + dy], [16, -508 + dy], [-2, -524 + dy], [-18, -506 + dy]], true, 6), { fill: PAL.hair, line: 0, seed: 318, grain: 0.3 });   // sivri percem
  shape(g, ellipse(-46, -474 + dy, 12, 18, 14), { fill: PAL.skinD, line: 3.2, seed: 319, grain: 0, breaks: 0.2 });   // kulak
  [[6, -490], [38, -493]].forEach(([x, y], i) => goz(x, y + dy, 'merak', i, i ? 0.78 : 1, [3 * merak, 0]));
  shape(g, ellipse(22, -440 + dy, 6, 8.5, 14), { fill: PAL.coralD, line: 3, seed: 320, grain: 0, breaks: 0 });   // "o" agiz
  yanak([[-14, -458 + dy]]);
  // on kol dizin ustunde, el yumruk
  const j = J([34, -220], 1.25, 96, 0.95, 80);
  kol(j, 330, C.navy, C.navyD);
  drawHand(g, j.ha[0], j.ha[1], j.a2, 'grip', -1, 1);
  g.restore();
}

// ---------- ANNE ----------
function anne(t) {
  g.save(); g.translate(600, 1290); g.scale(1.32, 1.32);
  bacaklar(400, C.palto, C.paltoD, '#8A6A60');
  // palto govdesi, dugmeler
  shape(g, spline([[-66, -232], [-46, -252], [46, -252], [66, -230], [70, -70], [78, 0], [-62, 0], [-70, -70]], true, 6),
    { fill: C.palto, line: 4.2, seed: 410, grain: 0.35, breaks: 0.2, shade: [{ pts: [[28, -262], [90, -262], [90, 10], [32, 10]], color: C.paltoD, alpha: 0.6 }] });
  [-190, -130, -70].forEach((y, i) => shape(g, ellipse(18, y, 8, 8, 12), { fill: C.para, line: 2.6, seed: 411 + i, grain: 0 }));
  // arka kol kucakta
  const jb = J([-30, -222], 1.4, 92, 0.2, 80);
  kol(jb, 420, C.paltoD, C.paltoD);
  drawHand(g, jb.ha[0], jb.ha[1], jb.a2, 'flat', 1, 1);
  // basortusu: arkada genis kumas kutlesi (bas + omuz + sivri arka uc), onde yuzu cerceveleyen kenar
  const dy = 150;
  const ortu = spline([[16, -578 + dy], [-40, -566 + dy], [-78, -520 + dy], [-86, -460 + dy], [-104, -388 + dy], [-96, -348 + dy], [-40, -368 + dy], [20, -384 + dy], [54, -402 + dy], [70, -440 + dy], [72, -500 + dy], [62, -548 + dy]], true, 6);
  shape(g, ortu, { fill: C.ortu, line: 4.4, seed: 430, grain: 0.35, breaks: 0.16, shade: [{ pts: [[-110, -470 + dy], [-30, -470 + dy], [-30, -330 + dy], [-110, -330 + dy]], color: C.ortuD, alpha: 0.55 }] });
  // puantiye (ortunun icinde, beyaz noktalar ayni kayik cel uzerinde)
  const o = reg(431, 1);
  g.save(); path(g, move(ortu, o[0], o[1])); g.clip();
  for (let i = 0; i < 40; i++) { const x = -110 + (i % 8) * 26 + ((i >> 3) % 2) * 13, y = -580 + dy + (i >> 3) * 44; g.fillStyle = PAL.white; g.beginPath(); g.ellipse(x + o[0], y + o[1], 5, 5, 0, 0, TAU); g.fill(); }
  g.restore();
  // yuz: ortunun icinden cikan on yarim (alin, burun ucu, cene tek kontur)
  const yuz = [[36, -506 + dy], [12, -514 + dy], [-14, -500 + dy], [-24, -466 + dy], [-20, -432 + dy], [-2, -412 + dy], [24, -410 + dy], [40, -422 + dy], [46, -440 + dy], [52, -456 + dy], [82, -466 + dy], [52, -478 + dy], [50, -494 + dy]];
  shape(g, spline(yuz, true, 6), { fill: PAL.skin, line: 4, seed: 440, grain: 0.15, breaks: 0.1 });
  ink(g, spline([[40, -512 + dy], [0, -522 + dy], [-30, -500 + dy], [-36, -456 + dy], [-24, -414 + dy]], false, 6), 9, { color: C.ortuD, seed: 441, taper: false });  // katlanmis on kenar
  shape(g, spline([[-8, -404 + dy], [16, -398 + dy], [10, -376 + dy], [-14, -384 + dy]], true, 4), { fill: C.ortu, line: 3.4, seed: 442, grain: 0.2 });              // cene alti dugum
  ink(g, [[-6, -386 + dy], [-22, -340 + dy]], 7, { seed: 443, color: C.ortuD }); ink(g, [[8, -382 + dy], [20, -344 + dy]], 7, { seed: 444, color: C.ortuD });
  [[12, -472], [38, -474]].forEach(([x, y], i) => goz(x, y + dy, 'huzun', i, i ? 0.78 : 1, [-2, 2]));
  ink(g, spline([[22, -424 + dy], [32, -428 + dy], [42, -424 + dy]], false, 4), 3.2, { seed: 445 });   // agiz: hafif asagi kivrik
  ink(g, [[-4, -446 + dy], [-2, -432 + dy]], 2, { seed: 446, color: PAL.skinD }); ink(g, [[48, -446 + dy], [46, -432 + dy]], 2, { seed: 447, color: PAL.skinD });   // kirisiklik
  yanak([[2, -446 + dy]]);
  g.restore();
}
// anne kolu ve paralar en onde (gloria isinlari bunun arkasinda)
function uzananKol(t) {
  const k = back(seg(t, 0.25, 0.75), 1.4);
  g.save(); g.translate(600, 1290); g.scale(1.32, 1.32);
  const j = J([44, -222], -0.05 - 0.1 * (1 - k), 112, -0.32, 96 + 8 * k);
  kol(j, 450, C.palto, C.paltoD, C.bordo);
  drawHand(g, j.ha[0], j.ha[1], -0.1, 'open', 1, 1.08);
  g.restore();
  return [600 + (j.ha[0] + 26) * 1.32, 1290 + (j.ha[1] - 26) * 1.32];
}
function paralar(t, [cx, cy]) {
  const two = twos(t);
  [[cx - 20, cy + 8, -0.15, 0], [cx + 18, cy - 4, 0.12, 1]].forEach(([x, y, r, i]) => {
    shape(g, ellipse(x, y + 7, 30, 12, 28, 0, TAU, r), { fill: C.paraD, line: 3.6, seed: 500 + i, grain: 0.15, breaks: 0 });
    shape(g, ellipse(x, y, 30, 12, 28, 0, TAU, r), { fill: C.para, line: 3.6, seed: 502 + i, grain: 0.2, breaks: 0 });
    ink(g, ellipse(x, y, 18, 7, 24, 0, TAU, r), 2.2, { closed: true, seed: 504 + i, color: C.paraD, breaks: 0.3 });
  });
  [[cx - 70, cy - 74, 26, 0], [cx + 76, cy - 40, 18, 1.2], [cx + 20, cy - 116, 14, 2.1]].forEach(([x, y, r, ph], i) => {
    sparkle(g, x, y, r * (0.8 + 0.3 * Math.sin(two * 6 + ph)), { rot: two * 0.6 + i, fill: PAL.white });
  });
}

// ---------- arka plan: renk duzlemi, pencere bandi, koltuk ----------
function arka(t) {
  g.fillStyle = C.zemin; g.fillRect(0, 0, W, H);
  shape(g, rect(0, 1470, W, H - 1470), { fill: C.taban, line: 0, grain: 0.25, off: [0, 0] });
  ink(g, [[0, 1470], [330, 1470]], 4, { seed: 600, taper: false }); ink(g, [[372, 1470], [770, 1470]], 4, { seed: 601, taper: false }); ink(g, [[812, 1470], [W, 1470]], 4, { seed: 602, taper: false });
  // pencere: yuvarlak koseli tek renk bant; disarida soyut sehir akar
  const pen = rrect(70, 440, 940, 360, 46);
  shape(g, pen, { fill: PAL.paper, line: 5, seed: 610, grain: 0.2, breaks: 0.1 });
  g.save(); path(g, rrect(78, 448, 924, 344, 40)); g.clip();
  shape(g, ellipse(800, 560, 64, 64, 30), { fill: PAL.coralL, line: 3.4, seed: 611, grain: 0.2 });
  const dx = -((t * 60) % 200);
  for (let i = 0; i < 8; i++) {
    const x = 40 + i * 150 + dx, w = 110, h = 120 + (i * 53 % 100), col = [PAL.teal, PAL.mustardL, PAL.coralL, PAL.avocadoL][i % 4];
    shape(g, rect(x, 800 - h, w, h + 10), { fill: col, line: 3.6, seed: 620 + i, grain: 0.3, breaks: 0.2 });
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) shape(g, rect(x + 20 + c * 44, 800 - h + 22 + r * 40, 22, 22), { fill: PAL.ink, line: 0, grain: 0, off: [0, 0], alpha: (i + r + c) % 3 ? 0.85 : 0 });
  }
  const mx = 330 + dx * 0.5;   // minare: ince kule, serefe, kulah
  shape(g, rect(mx - 10, 560, 20, 240), { fill: PAL.white, line: 3.2, seed: 640, grain: 0.15 });
  shape(g, rect(mx - 18, 610, 36, 12), { fill: PAL.white, line: 3, seed: 641, grain: 0.1 });
  shape(g, [[mx - 12, 562], [mx, 500], [mx + 12, 562]], { fill: PAL.teal, line: 3, seed: 642, grain: 0.1 });
  g.restore();
  // perde: kivrimli bant + puskuller
  const P = [[66, 436], [1014, 436], [1014, 488]]; for (let i = 10; i > 0; i--) P.push([66 + 94.8 * i - 47.4, 528], [66 + 94.8 * (i - 1), 488]);
  shape(g, P, { fill: PAL.coral, line: 4, seed: 650, grain: 0.35, breaks: 0.12 });
  for (let i = 0; i <= 10; i++) shape(g, ellipse(66 + 94.8 * i, 506, 9, 11, 12), { fill: PAL.mustard, line: 3, seed: 651 + i, grain: 0 });
  // tutunma kulplari
  [250, 540, 830].forEach((x, i) => { shape(g, rect(x - 5, 330, 10, 70), { fill: PAL.chrome, line: 3, seed: 670 + i, grain: 0.1 }); ink(g, ellipse(x, 420, 26, 26, 30), 6, { closed: true, seed: 680 + i, breaks: 0.1 }); });
  // koltuk
  shape(g, rrect(80, 1010, 920, 330, 54), { fill: C.koltuk, line: 4.6, seed: 690, grain: 0.35, breaks: 0.15, shade: [{ pts: rect(80, 1250, 920, 100), color: C.koltukD, alpha: 0.75 }] });
  for (let i = 0; i < 6; i++) ink(g, [[150 + i * 150, 1040], [150 + i * 150, 1240]], 2.4, { seed: 700 + i, color: C.koltukD, taper: false });
  [[180, 1340], [880, 1340]].forEach(([x, y], i) => shape(g, rect(x - 8, y, 16, 130), { fill: PAL.chromeD, line: 3, seed: 710 + i, grain: 0.1 }));
}

// ---------- dikiz aynasi cagrisi: yuvarlak detay balonu, soforun gozleri ----------
function ayna(t) {
  const k = back(seg(t, 0.9, 1.3), 1.6), cx = 856, cy = 330, r = 138 * k;
  if (r < 2) return;
  shape(g, ellipse(cx, cy, r, r, 48), { fill: PAL.paper, line: 5, seed: 721, grain: 0.2, breaks: 0.08 });
  g.save(); path(g, ellipse(cx, cy, r - 6, r - 6, 48)); g.clip();
  shape(g, rrect(cx - 120 * k, cy - 54 * k, 240 * k, 108 * k, 24 * k), { fill: PAL.chrome, line: 4, seed: 722, grain: 0.2 });
  shape(g, rrect(cx - 106 * k, cy - 42 * k, 212 * k, 84 * k, 18 * k), { fill: PAL.skin, line: 0, seed: 723, grain: 0.15 });
  shape(g, rect(cx - 106 * k, cy - 42 * k, 212 * k, 24 * k), { fill: C.sofor, line: 0, seed: 724, grain: 0.3 });          // kasket siperligi
  [[-36, 6], [36, 6]].forEach(([x, y], i) => { shape(g, ellipse(cx + x * k, cy + y * k, 9 * k, 11 * k, 14), { fill: PAL.ink, line: 0, grain: 0, off: [0, 0] }); ink(g, [[cx + (x - 20) * k, cy - 10 * k], [cx + (x + 20) * k, cy - 14 * k]], 7 * k, { seed: 725 + i, color: '#8A8A84' }); });
  g.restore();
}

// ---------- yazi: ust kicker + altyazi karti (motorun iki plakali yazisi) ----------
function yazilar(t) {
  text(g, 'Sonradan Anladık', 92, 210, { font: '700 112px Oleo', fill: PAL.ink, plate: PAL.white, off: [6, 6], rot: -0.05 });
  shape(g, rrect(96, 250, measure(g, 'BÖLÜM 1 · İKİNCİ YOLCU', '600 28px Jost', 6) + 40, 50, 25), { fill: PAL.ink, line: 0, grain: 0.1, off: [0, 0] });
  text(g, 'BÖLÜM 1 · İKİNCİ YOLCU', 116, 285, { font: '600 28px Jost', fill: PAL.paper, track: 6 });
  const a = ss(seg(t, 0.15, 0.4)), rise = 14 * (1 - a);
  g.save(); g.globalAlpha = a; g.translate(0, rise);
  shape(g, rrect(110, 1618, 860, 196, 36), { fill: PAL.paper, line: 4, seed: 800, grain: 0.15, breaks: 0.08 });
  sparkle(g, 152, 1716, 22, { rot: t * 0.8, fill: PAL.mustard }); sparkle(g, 928, 1716, 22, { rot: -t * 0.8, fill: PAL.mustard });
  text(g, 'Annem yine', 540, 1700, { font: '500 60px Jost', fill: PAL.ink, align: 'center' });
  const w1 = measure(g, 'iki kişilik ', '500 60px Jost'), w2 = measure(g, 'uzattı.', '700 60px Jost'), x0 = 540 - (w1 + w2) / 2;
  text(g, 'iki kişilik ', x0, 1776, { font: '500 60px Jost', fill: PAL.ink });
  text(g, 'uzattı.', x0 + w1, 1776, { font: '700 60px Jost', fill: PAL.ink, plate: PAL.mustard, seed: 801 });
  g.restore();
}

await Promise.all(['700 80px Oleo', '400 40px Jost', '500 40px Jost', '600 40px Jost', '700 40px Jost'].map(f => document.fonts.load(f)));
textures();
window.renderFrame = f => {
  const t = f / 30; setClock(t);
  g.setTransform(1, 0, 0, 1, 0, 0);
  const z = 1 + 0.03 * ss(t / 5);                          // kamera "sehpa": yavas itme
  g.save(); g.translate(560, 1150); g.scale(z, z); g.translate(-560, -1150);
  arka(t); ogul(t); anne(t);
  const el = [740, 1010];
  // isin pervanesi (gloria) kolun ve paralarin arkasinda
  const hand = (() => { const k = back(seg(t, 0.25, 0.75), 1.4); const j = J([44, -222], -0.05 - 0.1 * (1 - k), 112, -0.32, 96 + 8 * k); return [600 + (j.ha[0] + 26) * 1.32, 1290 + (j.ha[1] - 26) * 1.32]; })();
  rays(g, hand[0], hand[1], 30, 300, PAL.white, { rot: twos(t) * 0.15, alpha: 0.5 * ss(seg(t, 0.5, 0.9)), r0: 40 });
  uzananKol(t); paralar(t, hand);
  g.restore();
  ayna(t);
  yazilar(t);
  paperFinish(g, W, H, 1);
  return true;
};
window.renderFrame(0); window.ready = true;
