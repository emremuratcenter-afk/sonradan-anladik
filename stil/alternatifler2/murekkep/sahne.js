// Sonradan Anladik · Bolum 01 anahtar karesi, Cin murekkebi (Lemo-Opuscar ink-wash motoru: firca darbesi + pirinc kagidi birlestirici).
// Kurallar: siyah murekkep bes tonda, cogu kare bos kagit (liubai), formlar yuklu firca darbesiyle (koyu kenari kendi konturu),
// tek renk vermilyon: muhur ve hikayenin tek nesnesi (iki para). Figurler xieyi: soluk govde kutlesi + birkac yuklu darbe.
import { mk, draw, mass, blot, reseed, TONE } from './ink.js';
import { makeComp, layerSet } from './comp.js';
import { seal } from './seal.js';
import { subtitle } from './subs.js';
import { VERM } from './vermilyon.js';
import { clamp, lerp } from './lib.js';

const W = 1080, H = 1920;
const comp = makeComp(document.getElementById('c'));
const A = layerSet(W, H);
const LOAD = (w, tone, dark, o = {}) => ({ w, tone, darkDir: dark, side: o.side ?? .85, brWet: true, body: o.body ?? .18, dry: o.dry ?? .38, wet: .9, prof: o.prof || 'robe', nb: o.nb, rough: .12 });
const S = (pts, o) => draw(A.ink, mk(pts, o));
const M = (poly, a, jit = 6, g = null) => mass(A.cw, poly, a, jit, poly.length * 7, g);

// ---------- uzak sehir: sis icinde tepe, kubbe, minare (qing / dan) ----------
function uzak(t) {
  const dx = -t * 10;
  M([[-20, 760], [120, 700], [260, 720], [420, 660], [600, 690], [780, 640], [960, 680], [1100, 650], [1100, 800], [-20, 800]], .09, 14, [0, 640, 0, 800, .9, 0]);
  M([[560 + dx, 800], [560 + dx, 720], [600 + dx, 668], [660 + dx, 650], [720 + dx, 668], [760 + dx, 720], [760 + dx, 800]], .13, 5, [0, 650, 0, 800, 1, .1]);
  S([[660 + dx, 652], [660 + dx, 630]], { w: 4, tone: TONE.dan, dry: .4, prof: 'tip' });
  S([[430 + dx, 800], [430 + dx, 640]], { w: 10, tone: TONE.qing, dry: .3, prof: 'even', wet: .9 });      // minare govdesi
  S([[430 + dx, 640], [430 + dx, 600]], { w: 9, tone: TONE.qing * 1.5, dry: .2, prof: 'cone', wet: .9 });               // kulah
  for (let i = 0; i < 6; i++) { const x = 80 + i * 170 + dx * 1.6, h = 40 + (i * 37 % 50); M([[x, 800], [x, 800 - h], [x + 40, 800 - h - 20], [x + 90, 800 - h], [x + 90, 800]], .1, 4, [0, 700, 0, 800, 1, 0]); }
}

// ---------- dolmus: birkac kuru darbe (pencere cercevesi, perde puskulleri, koltuk) ----------
function dolmus() {
  S([[70, 470], [540, 476], [1010, 468]], { w: 9, tone: TONE.zhong, dry: .7, prof: 'even' });              // pencere ust kenari
  for (let i = 0; i <= 12; i++) { const x = 90 + i * 76; S([[x, 482], [x + 2, 508]], { w: 3, tone: TONE.nong, dry: .5, prof: 'tip' }); blot(A.cd, x + 2, 516, 6, .75, 0, 1.4, i); }   // puskuller
  S([[78, 470], [74, 640], [80, 840]], { w: 10, tone: TONE.zhong, dry: .78, prof: 'even' });
  S([[1004, 472], [1008, 700], [1002, 840]], { w: 10, tone: TONE.zhong, dry: .78, prof: 'even' });
  S([[60, 846], [540, 840], [1020, 848]], { w: 7, tone: TONE.dan, dry: .7, prof: 'even' });                // pencere alti
  // koltuk: arkasi soluk bant, oturagi tek yuklu yatay darbe, ayaklar
  M([[110, 1010], [980, 1000], [985, 1330], [105, 1335]], .07, 10, [0, 1000, 0, 1335, .4, 1]);
  S([[100, 1352], [540, 1342], [990, 1350]], LOAD(46, .72, [0, 1], { dry: .45, prof: 'press' }));
  S([[170, 1380], [168, 1490]], { w: 8, tone: TONE.nong, dry: .5, prof: 'even' }); S([[920, 1376], [922, 1490]], { w: 8, tone: TONE.nong, dry: .5, prof: 'even' });
}

// ---------- OGUL (arkada, sola; saga bakar, merak) ----------
function ogul(t) {
  const look = clamp((t - .9) / .4);
  // bacaklar: oturak onunden asagi
  S([[420, 1360], [430, 1440], [424, 1520]], { w: 9, tone: TONE.nong, dry: .4, prof: 'even' }); S([[424, 1520], [460, 1526]], { w: 12, tone: TONE.jiao, dry: .2, prof: 'nail' });
  S([[380, 1362], [384, 1446], [378, 1524]], { w: 8, tone: TONE.zhong, dry: .4, prof: 'even' });
  // govde: soluk kutle + sirtta yuklu darbe (koyu kenar sirtta) + onde ince
  M([[300, 1060], [356, 1036], [410, 1060], [440, 1200], [450, 1340], [290, 1342], [276, 1200]], .19, 7, [0, 1036, 0, 1340, 1, .7]);
  S([[318, 1048], [282, 1150], [276, 1260], [290, 1340]], LOAD(40, .72, [-1, 0], { dry: .42 }));
  S([[396, 1056], [430, 1180], [446, 1336]], LOAD(26, .5, [1, 0], { dry: .5 }));
  // kol: dizine dogru tek darbe + el
  S([[380, 1080], [398, 1200], [452, 1286]], LOAD(30, .48, [0, 1], { dry: .45 }));
  S([[452, 1282], [474, 1300]], { w: 9, tone: TONE.nong, dry: .4, prof: 'tip' });
  // bas: yuz qing, sac burnt ink kutle, kulak, goz, kas (kalkik), burun
  S([[370, 922], [398, 960], [384, 1004]], { w: 70, tone: .1, wet: 1, dry: 0, prof: 'lens' });
  M([[316, 930], [326, 880], [362, 858], [404, 870], [416, 900], [396, 902], [372, 892], [346, 904]], .78, 4);
  S([[336, 900], [320, 960], [334, 1000]], LOAD(16, .7, [-1, 0], { dry: .4, prof: 'tip' }));
  S([[402, 906], [412, 936], [422, 952], [410, 958], [412, 972], [400, 990]], { w: 4, tone: TONE.nong, dry: .35, prof: 'tip' });   // profil cizgisi
  blot(A.cd, 394 + 4 * look, 934, 5, .9, 0, 1.2, 3);
  S([[382, 914], [396, 906 - 4 * look], [408, 912]], { w: 4, tone: TONE.nong, dry: .4, prof: 'tip' });
  S([[352, 1004], [360, 1040]], { w: 30, tone: .12, wet: 1, dry: 0, prof: 'lens' });                         // boyun
}

// ---------- ANNE (onde, saga; basortulu, huzunle asagi bakar; kolu one uzanir) ----------
function anne(t) {
  S([[760, 1360], [776, 1440], [770, 1520]], { w: 10, tone: TONE.nong, dry: .4, prof: 'even' }); S([[770, 1520], [810, 1528]], { w: 13, tone: TONE.jiao, dry: .2, prof: 'nail' });
  S([[720, 1362], [728, 1448], [722, 1526]], { w: 9, tone: TONE.zhong, dry: .4, prof: 'even' });
  // palto: soluk kutle, sirtta koyu yuklu darbe, onde ikinci darbe, etek cizgisi
  M([[612, 1050], [680, 1030], [730, 1060], [770, 1200], [800, 1336], [596, 1340], [576, 1200]], .22, 7, [0, 1030, 0, 1340, 1, .65]);
  S([[618, 1040], [580, 1160], [572, 1260], [590, 1338]], LOAD(50, .78, [-1, 0], { dry: .42 }));
  S([[716, 1060], [764, 1190], [796, 1334]], LOAD(30, .55, [1, 0], { dry: .5 }));
  S([[600, 1330], [700, 1342], [800, 1334]], { w: 5, tone: TONE.zhong, dry: .7, prof: 'tip' });
  // basortusu: tepeden sirta inen genis yuklu darbeler (koyu kenar disarida), cenede dugum; desen noktalari qing
  M([[650, 846], [700, 828], [746, 846], [760, 900], [752, 960], [742, 1010], [700, 1046], [640, 1060], [600, 1030], [606, 960], [620, 890]], .2, 6, [0, 828, 0, 1060, 1, .6]);
  S([[740, 852], [700, 830], [652, 846], [622, 896], [606, 980], [602, 1040], [616, 1070]], LOAD(44, .86, [-1, -.3], { dry: .36 }));
  S([[744, 876], [736, 930], [738, 990], [726, 1030]], LOAD(16, .66, [-1, 0], { dry: .4, prof: 'tip' }));
  S([[680, 900], [660, 980], [664, 1040]], { w: 3, tone: TONE.zhong, dry: .7, prof: 'tip' });   // kumas kati
  for (let i = 0; i < 12; i++) blot(A.cw, 628 + (i % 4) * 24 + (i >> 2) * 6, 880 + (i >> 2) * 52 + (i % 2) * 10, 5, .16, 0, 1, i);
  // yuz: qing tek darbe, profil cizgisi (alin, burun, dudak, cene), asagi bakan goz, kirisiklik
  S([[742, 930], [772, 972], [758, 1012]], { w: 54, tone: .1, wet: 1, dry: 0, prof: 'lens' });
  S([[748, 908], [768, 936], [780, 958], [768, 964], [772, 978], [764, 986], [766, 998], [748, 1012]], { w: 4, tone: TONE.nong, dry: .35, prof: 'tip' });
  S([[752, 952], [764, 956]], { w: 5, tone: TONE.jiao, dry: .25, prof: 'tip' });                        // asagi bakan goz (kapali gibi)
  S([[748, 938], [760, 932], [768, 936]], { w: 3, tone: TONE.nong, dry: .5, prof: 'tip' });              // kas: ic ucu kalkik
  S([[742, 972], [748, 990]], { w: 2, tone: TONE.zhong, dry: .6, prof: 'tip' });                         // yanak cizgisi
  S([[712, 1016], [740, 1030], [758, 1012]], { w: 8, tone: TONE.zhong, dry: .4, prof: 'tip' });         // cene alti dugum
  // uzanan kol: genis yen (qing kutle + yuklu darbe), bordo orgu mansetin yerine jiao kalin halka, avuc
  const k = clamp((t - .3) / .7), hx = lerp(820, 862, k), hy = lerp(1170, 1150, k);
  M([[690, 1080], [760, 1110], [hx - 10, hy - 22], [hx - 6, hy + 18], [760, 1170], [700, 1150]], .14, 5);
  S([[684, 1086], [760, 1124], [hx - 14, hy - 4]], LOAD(34, .6, [0, 1], { dry: .45 }));
  S([[hx - 20, hy - 22], [hx - 16, hy + 20]], { w: 14, tone: TONE.jiao, dry: .3, prof: 'even' });       // manset
  S([[hx - 8, hy + 4], [hx + 30, hy - 2], [hx + 58, hy - 14]], { w: 20, tone: .14, wet: .9, dry: .1, prof: 'lens' });   // avuc (qing)
  S([[hx - 6, hy + 14], [hx + 26, hy + 12], [hx + 56, hy - 4], [hx + 64, hy - 18]], { w: 3.5, tone: TONE.nong, dry: .4, prof: 'tip' });
  return [hx + 30, hy - 22];
}
// tek canli renk: iki para, vermilyon (muhurle kafiyeli), ince murekkep halkasi
function paralar(t, [x, y]) {
  const c = A.cc;
  for (const [dx, dy, r] of [[-14, 4, 17], [14, -6, 17]]) {
    c.fillStyle = `rgba(${VERM.join(',')},.95)`; c.beginPath(); c.ellipse(x + dx, y + dy, r, r * .5, -.15, 0, Math.PI * 2); c.fill();
    S([[x + dx - r, y + dy], [x + dx, y + dy - r * .55], [x + dx + r, y + dy], [x + dx, y + dy + r * .5], [x + dx - r * .9, y + dy + 1]], { w: 2, tone: TONE.nong, dry: .5, prof: 'even' });
  }
}

await document.fonts.load('italic 500 40px Cormorant'); await document.fonts.load('600 40px CormorantSC');
window.renderFrame = f => {
  const t = Math.floor((f / 30) * 12) / 12;   // figurler ikide bir
  A.clear(); reseed(11);
  const z = 1.2 + .025 * clamp(t / 5), ox = 560 - 600 * z, oy = 1080 - 1120 * z;
  A.xf(z, ox, oy);
  uzak(f / 30); dolmus(); ogul(t);
  const el = anne(t); paralar(t, el);
  A.xf(1, 0, 0);
  // baslik: bos kagida yazit + muhur
  const cd = A.cd; cd.save(); cd.setTransform(1, 0, 0, 1, 0, 0); cd.globalAlpha = .9; cd.fillStyle = '#000'; cd.font = '600 64px CormorantSC'; cd.letterSpacing = '10px'; cd.fillText('SONRADAN ANLADIK', 96, 210); cd.font = 'italic 500 34px Cormorant'; cd.letterSpacing = '2px'; cd.globalAlpha = .7; cd.fillText('Bölüm 1 · İkinci Yolcu', 100, 262); cd.restore();
  A.cc.setTransform(1, 0, 0, 1, 0, 0); seal(A.cc, 900, 150, 84, .95, 5);
  subtitle(A, 'Annem yine\niki kişilik uzattı.', 110, 1680, clamp((f / 30 - .2) / .35), { size: 64 });
  comp(A, null, { bleed: 6, rim: .8, vig: .22, warm: .5, paper: [0, 0, 1] });
  return true;
};
window.renderFrame(0); window.ready = true;
