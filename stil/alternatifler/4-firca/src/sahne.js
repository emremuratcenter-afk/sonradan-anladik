// Alternatif 4 · Firca / resimli kitap (ClaudeAnimationBase + p5.brush)
// Kagit ustunde suluboya dolgu, firca konturu, 12 fps "kaynayan" cizgi. Sicak sabah isigi; tek parlayan nesne: iki para.
const SKIN = '#F0C7A4', SKIN_D = '#D9A27E', NAVY = '#44607F', COAT = '#6E4A63', SCARF = '#D9918A';

function arkaPlan(t) {
  boilSeed('duvar'); paint(rectPts(-40, -40, W + 80, H + 80), { wash: '#E8D3B0', ink: null });
  boilSeed('tavan'); paint(rectPts(-40, -40, W + 80, 520), { fill: '#C9A47E', fillOp: 110, bleed: .25, tex: .6, border: .3, ink: null });
  // pencere: sabah goku, alcak sicak isik, gunes
  boilSeed('pencere'); paint(rrPts(70, 560, 940, 500, 40, 2), { wash: '#F7EBCF', ink: PAL.ink, sw: 1.1 });
  boilSeed('gok'); paint(rrPts(84, 574, 912, 280, 34, 3), { fill: '#BFD7E3', fillOp: 130, bleed: .25, tex: .5, ink: null });
  boilSeed('ufuk'); paint(rectPts(84, 800, 912, 250, 4), { fill: '#F4C98A', fillOp: 120, bleed: .3, tex: .5, ink: null });
  boilSeed('gunes'); paint(ellPts(800, 770, 46, 46, 24, 1), { wash: '#FFF3D0', ink: null });
  glow(800, 770, 230, '#FFD48A', 1);
  // sehir: kayan binalar, minare
  const dx = -t * 30;
  for (let i = 0; i < 9; i++) {
    const x = 60 + i * 118 + dx, w = 80 + hash(i) * 40, h = 90 + hash(i + 9) * 120;
    if (x < 90 || x + w > 990) continue;
    boilSeed('bina' + i);
    paint(rectPts(x, 1050 - h, w, h, 2), { wash: i % 2 ? '#C6A386' : '#B89A86', washOp: 220, ink: '#6B5040', sw: .7 });
    for (let k = 0; k < 2; k++) paint(rectPts(x + 14, 1050 - h + 18 + k * 34, 14, 16, 1), { wash: '#F6DFA8', ink: null });
  }
  boilSeed('minare'); paint([[322 + dx, 1050], [322 + dx, 830], [314 + dx, 822], [330 + dx, 760], [346 + dx, 822], [338 + dx, 830], [338 + dx, 1050]], { wash: '#D3B79C', ink: '#6B5040', sw: .7 });
  // perde: dalgali, puskullu
  boilSeed('perde');
  const P = [[64, 556], [1016, 556]];
  for (let i = 10; i >= 0; i--) { const x = 64 + 95.2 * i; P.push([x, 640]); if (i) P.push([x - 47.6, 668]); }
  P.splice(1, 0); paint(P.slice(0, 1).concat([[1016, 556]], P.slice(2)), { wash: '#B4473A', fill: '#8A2E28', fillOp: 70, bleed: .1, tex: .6, ink: PAL.ink, sw: .9 });
  for (let i = 0; i <= 10; i++) { boilSeed('puskul' + i); paint(ellPts(64 + 95.2 * i, 652 + 12, 7, 11, 12, .5), { wash: '#E3A93A', ink: PAL.ink, sw: .5 }); }
  // tutunma kulplari
  [250, 540, 830].forEach((x, i) => { boilSeed('kulp' + i); inkLine([[x, 300], [x + 1, 380], [x, 440]], 1.1); paint(ellPts(x, 468, 26, 28, 20, .5), { ink: PAL.ink, sw: 1.2 }); });
  // koltuk sirti ve taban
  boilSeed('koltuk'); paint(rrPts(60, 1080, 960, 500, 60, 3), { wash: '#A0603F', fill: '#7A3F2A', fillOp: 80, bleed: .2, tex: .6, ink: PAL.ink, sw: 1.2 });
  boilSeed('taban'); paint(rectPts(-40, 1560, W + 80, 60, 3), { wash: '#6F5141', ink: null });
  boilSeed('kagitBant'); paint(rectPts(-40, 1612, W + 80, 360, 2), { wash: '#EFE2C8', ink: null });
}

function ogul(t) {
  const look = ease(seg(t, 1.2, 1.7));
  boilSeed('ogulGovde'); paint([[196, 1580], [204, 1180], [236, 1086], [300, 1044], [362, 1044], [426, 1086], [458, 1180], [466, 1580]], { wash: NAVY, fill: '#2E4462', fillOp: 70, bleed: .12, tex: .5, ink: PAL.ink, sw: 1.2, curv: .3 });
  boilSeed('ogulKol1'); paint(ribbon([[240, 1112], [226, 1260], [266, 1376], [322, 1398]], 60, 50), { wash: NAVY, ink: PAL.ink, sw: 1 });
  boilSeed('ogulKol2'); paint(ribbon([[422, 1112], [436, 1260], [398, 1376], [344, 1398]], 60, 50), { wash: NAVY, ink: PAL.ink, sw: 1 });
  boilSeed('ogulEl'); paint(ellPts(332, 1398, 40, 24, 20, 1), { wash: SKIN, ink: PAL.ink, sw: .9 });
  boilSeed('ogulYaka'); paint([[290, 1046], [332, 1092], [374, 1046], [356, 1036], [332, 1060], [308, 1036]], { wash: '#C9B79A', ink: PAL.ink, sw: .9 });
  boilSeed('ogulBoyun'); paint(rectPts(310, 1012, 44, 40, 1), { wash: SKIN_D, ink: null });
  boilSeed('ogulKulak'); paint(ellPts(258, 932, 14, 22, 14, .5), { wash: SKIN_D, ink: PAL.ink, sw: .8 }); paint(ellPts(406, 932, 14, 22, 14, .5), { wash: SKIN_D, ink: PAL.ink, sw: .8 });
  boilSeed('ogulBas'); paint(ellPts(332, 922, 74, 92, 30, 1), { wash: SKIN, ink: PAL.ink, sw: 1.2 });
  boilSeed('ogulSac'); paint([[258, 924], [252, 862], [270, 824], [310, 804], [356, 804], [398, 822], [414, 862], [410, 914], [398, 880], [376, 870], [352, 884], [332, 868], [306, 884], [286, 876], [270, 904]], { wash: '#3B2A20', ink: PAL.ink, sw: 1, curv: .4 });
  // yuz: meraklı, gozler anneye/paraya kayar
  boilSeed('ogulYuz');
  const ex = 6 * look;
  paint(ellPts(306 + ex, 934, 6, 8, 10), { wash: PAL.ink, ink: null }); paint(ellPts(358 + ex, 932, 6, 8, 10), { wash: PAL.ink, ink: null });
  inkLine([[288, 900], [304, 893 - 3 * look], [320, 897]], .9); inkLine([[344, 896], [360, 884 - 6 * look], [376, 892]], .9);
  inkLine([[336, 944], [330, 968], [342, 972]], .8);
  inkLine([[322, 1006], [334, 1010], [346, 1006]], .8);
  paint(ellPts(294, 982, 16, 10, 12), { wash: '#E8907A', washOp: 110, ink: null }); paint(ellPts(372, 982, 16, 10, 12), { wash: '#E8907A', washOp: 110, ink: null });
}

function anne(t) {
  boilSeed('anneGovde'); paint([[590, 1580], [596, 1180], [630, 1096], [700, 1062], [760, 1062], [830, 1096], [866, 1180], [872, 1580]], { wash: COAT, fill: '#4F3047', fillOp: 70, bleed: .12, tex: .5, ink: PAL.ink, sw: 1.2, curv: .3 });
  [1220, 1320, 1420].forEach((y, i) => { boilSeed('dugme' + i); paint(ellPts(730, y, 9, 9, 10), { wash: '#C9A04A', ink: PAL.ink, sw: .6 }); });
  boilSeed('anneKol2'); paint(ribbon([[836, 1120], [858, 1262], [822, 1372], [772, 1392]], 60, 50), { wash: COAT, ink: PAL.ink, sw: 1 });
  boilSeed('anneEl2'); paint(ellPts(770, 1394, 32, 22, 16, 1), { wash: SKIN, ink: PAL.ink, sw: .9 });
  // basortusu: tepede hacim, yanaklardan iner, cene altinda baglanir, omuza dokulur; nokta desen
  boilSeed('ortu'); paint([[730, 798], [802, 808], [838, 858], [846, 940], [838, 1020], [814, 1080], [862, 1120], [872, 1172], [800, 1186], [730, 1204], [660, 1186], [588, 1172], [598, 1120], [646, 1080], [622, 1020], [614, 940], [622, 858], [658, 808]], { wash: SCARF, fill: '#B86D69', fillOp: 60, bleed: .12, tex: .5, ink: PAL.ink, sw: 1.2, curv: .5 });
  for (let i = 0; i < 30; i++) {
    const x = 610 + hash(i * 3.1) * 240, y = 810 + hash(i * 7.7) * 380;
    const face = ((x - 730) / 76) ** 2 + ((y - 952) / 96) ** 2 < 1.2, inS = ((x - 730) / 112) ** 2 + ((y - 990) / 196) ** 2 < .9;
    if (!face && inS) { boilSeed('nokta' + i); paint(ellPts(x, y, 5, 5, 8), { wash: '#F6E6CC', ink: null }); }
  }
  boilSeed('anneYuz'); paint(ellPts(730, 954, 62, 82, 30, 1), { wash: SKIN, ink: PAL.ink, sw: 1.1 });
  boilSeed('ortuKat'); inkLine([[664, 930], [690, 880], [730, 866], [770, 880], [796, 930]], .9, '#8A4A48');
  // huzunlu yuz: agir kapaklar, asagi-sola bakan gozler, ic uclari kalkik kaslar, kirisikliklar
  boilSeed('anneGoz');
  paint(ellPts(704, 960, 7, 5, 10), { wash: PAL.ink, ink: null }); paint(ellPts(752, 960, 7, 5, 10), { wash: PAL.ink, ink: null });
  inkLine([[694, 954], [706, 950], [718, 954]], 1); inkLine([[742, 954], [754, 950], [766, 954]], 1);
  inkLine([[694, 932], [706, 928], [718, 922]], .9); inkLine([[742, 922], [754, 928], [766, 932]], .9);
  inkLine([[730, 966], [724, 992], [736, 996]], .8);
  inkLine([[716, 1018], [730, 1015], [744, 1018]], .8);
  inkLine([[700, 990], [696, 1004], [702, 1016]], .5); inkLine([[760, 990], [764, 1004], [758, 1016]], .5);
  paint(ellPts(700, 1000, 14, 9, 12), { wash: '#E8907A', washOp: 90, ink: null }); paint(ellPts(762, 1000, 14, 9, 12), { wash: '#E8907A', washOp: 90, ink: null });
}

function kolVeParalar(t) {
  const k = ease(seg(t, .3, 1.2));
  boilSeed('anneKol'); paint(ribbon([[642, 1112], [616, 1196], [596, 1262 + 6 * k]], 64, 76), { wash: COAT, ink: PAL.ink, sw: 1 });
  boilSeed('manset'); paint(ellPts(594, 1284, 44, 26, 20, 1), { wash: '#7E2A30', hatch: { d: 6, a: Math.PI / 2, b: 'HB', c: '#4E141A', w: .5 }, ink: PAL.ink, sw: 1 });
  glow(574, 1318, 170 + 10 * Math.sin(t * 3), '#FFC24A', .9);
  boilSeed('avuc'); paint([[548, 1300], [604, 1296], [640, 1310], [646, 1338], [622, 1364], [560, 1372], [512, 1362], [494, 1340], [506, 1314]], { wash: '#EDBE98', ink: PAL.ink, sw: 1, curv: .6 });
  boilSeed('parmak'); inkLine([[506, 1336], [520, 1348], [540, 1352]], .6); inkLine([[512, 1352], [530, 1362], [552, 1364]], .6);
  boilSeed('para1'); paint(ellPts(552, 1326, 30, 14, 20), { wash: '#F2B92E', ink: '#7A5200', sw: .8 });
  boilSeed('para2'); paint(ellPts(592, 1316, 30, 14, 20), { wash: '#F5C640', ink: '#7A5200', sw: .8 });
  paint(ellPts(588, 1312, 12, 4, 10), { wash: '#FFF2B8', ink: null });
  glow(572, 1320, 46, '#FFE9A6', .8);
}

function yazi(t) {
  const a = clamp((t - .2) / .5);
  letter('Annem yine', W / 2, 1680, 76, '#2B2233', { font: '500 84px Caveat', screen: true, ink: false, alpha: a });
  letter('iki kişilik uzattı.', W / 2, 1770, 76, '#2B2233', { font: '500 84px Caveat', screen: true, ink: false, alpha: a });
  letter('S O N R A D A N   A N L A D I K', W / 2, 200, 30, '#5A4434', { font: '600 30px "Fira Sans"', screen: true, ink: false, alpha: .8 });
}

shots([[0, (t) => {
  const tt = onTwos(t);
  arkaPlan(tt); ogul(tt); anne(tt); kolVeParalar(tt); yazi(tt);
}]]);
