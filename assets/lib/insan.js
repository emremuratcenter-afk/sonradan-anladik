// Sonradan Anladık · cel insan karakterleri (cel.js üzerine). Önden yüz; kafa merkezi (0,0), gövde altta (y 128..600).
// Seçenekler bas(): kadin, ten, sac, uzunSac, topuz, basortusu, sarik, sakal, biyik, fes, kipa, kask (konik), migfer (yuvarlak), gozluk,
//   gx/gy (bakış), lid, kas (+endişe / -öfke), agiz (>=0 açık, -1 kapalı, -2 asık, -3 gülümseme), ir.
// insan(): x, y, k, L, kumas, yaka, tamBoy (bacak/etek + ayakkabı; ayak tabanı y≈1150), pantolon, etek, corap, adim, ('ceket'|'elbise'|'palto'), kravat, kollar [{ust,alt,el,isaret,arka}], egim, basEgim, basY, sadeceKol.
const TENLER = { acik: ['#E2AA86', '#A86C54', '#FFE2C4'], orta: ['#C98E68', '#8A5440', '#FFD2AA'], esmer: ['#B8784F', '#7A4632', '#FFC892'] };
const YUZ_E = sym(-118, [[52, -120, 92, -96, 96, -36], [100, 4, 96, 40, 82, 72], [64, 104, 34, 124, 0, 128]]);
const YUZ_K = sym(-116, [[50, -118, 86, -96, 90, -38], [93, 2, 86, 44, 68, 76], [48, 104, 24, 118, 0, 120]]);
const KULAKLAR = both('M 90 -24 C 112 -36 122 -6 112 16 C 106 30 96 30 90 22 Z');
const SAC_KISA = P('M -102 -24 C -112 -112 -50 -152 0 -152 C 60 -152 114 -110 102 -24 C 94 -58 70 -82 40 -86 C 20 -76 -20 -78 -42 -90 C -72 -80 -92 -58 -102 -24 Z');
const SAC_KADIN = P('M -100 -20 C -110 -112 -50 -152 0 -152 C 60 -152 110 -112 100 -20 C 90 -72 60 -98 22 -104 C 2 -82 -30 -68 -62 -62 C -82 -52 -94 -38 -100 -20 Z');
const SAC_UZUN_ARKA = P('M -112 -40 C -128 -150 -60 -172 0 -172 C 60 -172 128 -150 112 -40 C 126 50 132 130 150 214 C 100 234 -100 234 -150 214 C -132 130 -126 50 -112 -40 Z');
const BO_ARKA = P('M -124 -30 C -134 -152 -60 -192 0 -192 C 60 -192 134 -152 124 -30 C 130 70 130 150 156 236 L -156 236 C -130 150 -130 70 -124 -30 Z');
const BO_ON = P('M -104 -28 C -106 -122 -54 -158 0 -158 C 54 -158 106 -122 104 -28 C 96 -78 60 -110 0 -112 C -60 -110 -96 -78 -104 -28 Z');
const SARIK_BAS = P('M -114 -26 C -128 -122 -60 -172 0 -172 C 60 -172 128 -122 114 -26 C 104 -56 80 -80 50 -86 C 20 -72 -20 -72 -50 -86 C -80 -80 -104 -56 -114 -26 Z');
const SARIK_YAN2 = both('M -114 -36 C -134 30 -130 110 -112 190 L -66 190 C -84 110 -94 40 -96 -10 Z');
const SAKAL2 = P('M -98 -12 C -102 72 -62 164 0 178 C 62 164 102 72 98 -12 C 90 26 72 46 48 52 C 28 46 -28 46 -48 52 C -72 46 -90 26 -98 -12 Z');
const GOZ2 = P('M 22 -8 C 30 -28 66 -30 78 -10 C 66 2 38 4 22 -8 Z');
const ELK = (x, y, r, c) => cel(circ(x, y, r), [{ c }], { L: [0, -1], s: r * .4, h: 3, line: '#4A2418', lw: 2.5 });

function bas(o) {
  const L = o.L, ten = o.ten || TENLER.orta, sacR = o.sac || ['#2A1A14', '#140C08', '#6A4A38'];
  const cz = '#4A2418';
  if (o.basortusu) cel(BO_ARKA, [{ c: o.basortusu }], { L, s: 22, h: 6, line: '#2A1A1A', lw: 3 });
  else if (o.uzunSac) cel(SAC_UZUN_ARKA, [{ c: sacR }], { L, s: 18, h: 6, line: '#0E0806', lw: 3 });
  else if (o.sarik) cel(SARIK_YAN2, [{ c: o.sarik }], { L, s: 16, h: 5, line: '#3A1A14', lw: 3 });
  if (o.topuz) cel(circ(0, -150, 54), [{ c: sacR }], { L, s: 12, h: 5, line: '#3A3030', lw: 3 });
  if (!o.basortusu && !o.sarik && !o.migfer) cel(KULAKLAR, [{ c: ten }], { L, s: 8, h: 4, line: cz, lw: 2.5 });
  cel(o.kadin ? YUZ_K : YUZ_E, [{ c: ten }], { L, s: 26, h: 6, line: cz, lw: 3 });
  if (o.sakal) cel(SAKAL2, [{ c: o.sakal }], { L, s: 16, h: 5, line: '#2A1C16', lw: 2.5 });
  if (o.kadin) for (const sx of [1, -1]) fill(ell(sx * 58, 40, 20, 10), 'rgba(220,110,100,.22)');
  for (const sx of [1, -1]) eye(sx, GOZ2, 50, -14, { scl: '#F6EAD6', sclS: '#C9AE94', ir: o.ir || (o.kadin ? 11 : 10), iris: o.iris || ['#4A2A16', '#24140A'], gx: o.gx || 0, gy: o.gy || 0, lid: o.lid || 0, eh: 24, lidC: ten[0],
    lash: o.kadin ? 'M 16 -4 C 30 -32 66 -36 84 -12 L 92 -18' : 'M 18 -6 C 30 -30 66 -34 82 -10', lashC: '#1E0E08', lashW: o.kadin ? 5.5 : 4.5, lower: 'M 26 -4 C 40 2 62 2 74 -8', lineC: '#6A3A28', lowerW: 2 });
  const kas = o.kas || 0, kr = o.kasRenk || (o.topuz ? '#7A7270' : '#2A160E');
  for (const sx of [1, -1]) { ctx.save(); ctx.scale(sx, 1); stroke(`M 18 ${-44 - kas * 14} C 38 ${-56 - kas * 10} 62 -58 84 ${-46 + kas * 2}`, kr, o.kadin ? 6 : 9); ctx.restore(); }
  if (o.kadin) { stroke('M 6 20 C 10 36 12 44 12 50', ten[1], 3); stroke('M -10 54 C -4 58 4 58 10 54', '#7A4434', 2.5); }
  else { stroke('M 6 -2 C 12 22 16 40 18 52', ten[1], 3); stroke('M -14 54 C -6 62 6 62 16 54', '#5A2E20', 3); fill(P('M 6 -2 C 12 22 16 40 18 52 C 10 56 4 54 2 50 C 4 30 4 14 6 -2 Z'), 'rgba(110,60,40,.4)'); }
  if (o.yasli) { for (const sx of [1, -1]) { ctx.save(); ctx.scale(sx, 1); stroke('M 60 58 C 70 70 72 86 66 98', 'rgba(90,50,40,.5)', 2.5); stroke('M 82 -10 C 90 -4 92 4 90 12', 'rgba(90,50,40,.45)', 2); ctx.restore(); } }
  const ag = o.agiz ?? -1;
  if (ag === -3) stroke('M -26 80 C -12 96 12 96 26 80', '#5A2420', 4);
  else if (ag < 0) {
    if (o.kadin) { fill('M -22 84 C -10 77 -4 79 0 81 C 4 79 10 77 22 84 C 10 87 -10 87 -22 84 Z', '#A8524E'); fill('M -20 85 C -8 97 8 97 20 85 C 8 89 -8 89 -20 85 Z', '#C46A62'); if (ag <= -2) stroke('M -22 88 C -10 82 10 82 22 88', '#6A2A28', 2.5); }
    else stroke(ag <= -2 ? 'M -22 92 C -8 80 8 80 22 92' : 'M -20 86 C -6 82 6 82 20 86', '#3A1A14', 4);
  } else {
    const m = P(`M -22 84 C -12 ${80 - ag * 2} 12 ${80 - ag * 2} 22 84 C 18 ${96 + ag * 16} -18 ${96 + ag * 16} -22 84 Z`);
    fill(m, '#3A1210'); ctx.save(); ctx.clip(m); fill(ell(0, 96 + ag * 14, 14, 8), '#B0504E'); fill('M -20 80 L 20 80 L 18 88 L -18 88 Z', '#E8DCC8'); ctx.restore();
    ctx.strokeStyle = '#3A1A14'; ctx.lineWidth = 2.5; ctx.stroke(m);
  }
  if (o.biyik) cel(P('M -50 72 C -28 54 28 54 50 72 C 36 82 18 74 0 70 C -18 74 -36 82 -50 72 Z'), [{ c: o.biyik }], { L, s: 5, h: 2, line: '#1A0E0A', lw: 2 });
  if (o.sakal) cel(P('M -46 72 C -24 58 24 58 46 72 C 30 80 -30 80 -46 72 Z'), [{ c: o.sakal }], { L, s: 6, h: 3, line: '#2A1C16', lw: 2 });
  // baş örtüleri ve saç önü
  if (o.basortusu) { cel(BO_ON, [{ c: o.basortusu }], { L, s: 12, h: 5, line: '#2A1A1A', lw: 3 }); stroke('M -70 -120 C -30 -140 30 -140 70 -120', 'rgba(40,20,20,.35)', 3); }
  else if (o.sarik) cel(SARIK_BAS, [{ c: o.sarik }], { L, s: 20, h: 6, line: '#3A1A14', lw: 3 });
  else if (o.migfer) {
    cel(P('M -132 -20 C -136 -150 -66 -204 0 -204 C 66 -204 136 -150 132 -20 C 140 -12 148 -2 152 8 L -152 8 C -148 -2 -140 -12 -132 -20 Z'), [{ c: o.migfer }], { L, s: 26, h: 8, line: '#141810', lw: 3.5 });
  } else if (o.kask) {
    cel(P('M -112 -36 C -106 -120 -52 -190 0 -204 C 52 -190 106 -120 112 -36 C 70 -58 -70 -58 -112 -36 Z'), [{ c: ['#8E949C', '#464A52', '#F0F2F4'] }], { L, s: 22, h: 7, line: '#1E2024', lw: 3 });
  } else {
    cel(o.kadin ? SAC_KADIN : SAC_KISA, [{ c: sacR }], { L, s: 14, h: 6, line: '#0E0806', lw: 3 });
    if (o.fes) { cel(P('M -74 -94 L -64 -204 C -22 -216 22 -216 64 -204 L 74 -94 C 30 -106 -30 -106 -74 -94 Z'), [{ c: ['#A8262A', '#5E1014', '#F0706A'] }], { L, s: 16, h: 6, line: '#2A0A0A', lw: 3 }); stroke('M 0 -210 C 30 -200 56 -170 66 -130', '#1A1010', 4); }
    if (o.kipa) cel(P('M -56 -136 C -46 -166 46 -166 56 -136 C 22 -146 -22 -146 -56 -136 Z'), [{ c: ['#2A3050', '#14182A', '#6A78A8'] }], { L, s: 5, h: 3, line: '#0A0C18', lw: 2.5 });
  }
  if (o.gozluk) { for (const sx of [1, -1]) { stroke(circ(sx * 50, -14, 31), o.gozluk, 4); ctx.save(); ctx.globalAlpha = .35; stroke(`M ${sx * 50 - 14} ${-30} l 16 -6`, '#FFFFFF', 3); ctx.restore(); stroke(`M ${sx * 81} -18 L ${sx * 98} -24`, o.gozluk, 3.5); } stroke('M -19 -16 C -8 -24 8 -24 19 -16', o.gozluk, 4); }
}

const GOV_E = P('M -62 128 C -132 144 -172 172 -182 232 L -194 600 L 194 600 L 182 232 C 172 172 132 144 62 128 Z');
const GOV_K = P('M -54 124 C -118 140 -150 168 -160 228 L -176 600 L 176 600 L 160 228 C 150 168 118 140 54 124 Z');
function insan(o) {
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(o.k, o.k); ctx.rotate(o.egim || 0);
  const L = o.L || [0, -1], kum = o.kumas, ten = o.ten || TENLER.orta, cz = '#2A1C14';
  const kollar = o.kollar || [];
  const kolCiz = arka => { for (const k of kollar.filter(k => !!k.arka === arka)) {
    cel(limb(...k.ust), [{ c: k.kumas || kum }], { L, s: 14, h: 5, line: cz, lw: 2.5 });
    cel(limb(...k.alt), [{ c: k.kumas || kum }], { L, s: 12, h: 5, line: cz, lw: 2.5 });
    const [hx, hy] = k.el;
    if (k.isaret) cel(limb(hx, hy, hx + k.isaret[0], hy + k.isaret[1], 9, 7), [{ c: ten }], { L, s: 4, h: 2, line: '#4A2418', lw: 2.5 });
    if (!k.elYok) ELK(hx, hy, 28, ten);
  } };
  if (o.sadeceKol) { kolCiz(false); ctx.restore(); return; }
  cel(P('M -40 86 L -44 160 L 44 160 L 40 86 Z'), [{ c: ten }], { L, s: 10 });
  const GOV = o.kadin ? GOV_K : GOV_E;
  if (o.tamBoy) {
    const ayak = ['#1E1612', '#0E0A08', '#5A4A40'], adim = o.adim == null ? 0 : Math.sin(o.adim) * 18;
    if (o.kadin) {
      for (const sx of [1, -1]) cel(limb(sx * 56, 940, sx * 62 + sx * adim * .5, 1118, 30, 24), [{ c: o.corap || ['#4A3C3A', '#2A201E', '#8A7A74'] }], { L, s: 8, h: 3, line: cz, lw: 2.5 });
      for (const sx of [1, -1]) cel(ell(sx * 70 + sx * adim * .5, 1132, 44, 18), [{ c: ayak }], { L, s: 6, h: 3, line: '#000', lw: 2.5 });
      cel(P('M -176 560 L 176 560 L 206 990 C 80 1004 -80 1004 -206 990 Z'), [{ c: o.etek || kum }], { L, s: 26, h: 6, line: cz, lw: 3 });
      stroke('M -40 640 L -60 980', 'rgba(20,12,10,.35)', 3); stroke('M 60 640 L 80 980', 'rgba(20,12,10,.35)', 3);
    } else {
      for (const sx of [1, -1]) cel(limb(sx * 76, 560, sx * 84 + sx * adim * .5, 1110, 62, 50), [{ c: o.pantolon || ['#2E2C32', '#16141A', '#6A6874'] }], { L, s: 12, h: 4, line: cz, lw: 2.5 });
      for (const sx of [1, -1]) cel(ell(sx * 92 + sx * adim * .5, 1134, 62, 22), [{ c: ayak }], { L, s: 6, h: 3, line: '#000', lw: 2.5 });
    }
  }
  kolCiz(true);
  cel(GOV, [{ c: kum }], { L, s: 30, h: 7, line: cz, lw: 3 });
  if (o.yaka === 'ceket' || o.yaka === 'palto') {
    cel(P('M -46 130 L 0 300 L 46 130 Z'), [{ c: o.gomlek || ['#E8E2D4', '#A8A090', '#FFFFFF'] }], { L, s: 8, h: 3, line: cz, lw: 2.5 });
    if (o.kravat) cel(P('M -12 150 L 12 150 L 18 280 L 0 300 L -18 280 Z'), [{ c: o.kravat }], { L, s: 5, h: 3, line: cz, lw: 2 });
    for (const sx of [1, -1]) { ctx.save(); ctx.scale(sx, 1); cel(P('M 46 130 L 4 304 L 60 220 L 92 150 Z'), [{ c: kum }], { L: [L[0] * sx, L[1]], s: 8, h: 4, line: cz, lw: 2.5 }); ctx.restore(); }
    for (const y of [360, 450]) fill(circ(0, y, 8), 'rgba(20,14,10,.8)');
  } else if (o.yaka === 'elbise') { stroke('M -50 130 C -20 166 20 166 50 130', cz, 3); if (o.bros) fill(circ(0, 176, 9), o.bros); }
  else stroke('M -42 132 L 0 210 L 42 132', cz, 3);
  castShadow(GOV, o.kadin ? YUZ_K : YUZ_E, 0, 40, 'rgba(30,15,20,.35)');
  ctx.save(); ctx.translate(0, o.basY || 0); ctx.rotate(o.basEgim || 0); bas({ ...o, L }); ctx.restore();
  kolCiz(false);
  ctx.restore();
}
// Yerel el konumunu dünya koordinatına çevirir (egim yok sayılır).
const elDunya = (o, i) => [o.x + o.kollar[i].el[0] * o.k, o.y + o.kollar[i].el[1] * o.k];
// Arkadan kafa (omuz üstü çekim için): saç + kulak + yaka.
function arkaBas(o) {
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(o.k, o.k);
  const L = o.L || [0, -1];
  cel(GOV_E, [{ c: o.kumas }], { L, s: 30, h: 6, line: '#1A1410', lw: 3 });
  cel(KULAKLAR, [{ c: o.ten || TENLER.orta }], { L, s: 8, h: 4, line: '#4A2418', lw: 2.5 });
  cel(P('M -100 20 C -112 -110 -50 -152 0 -152 C 60 -152 112 -110 100 20 C 90 80 60 110 0 112 C -60 110 -90 80 -100 20 Z'), [{ c: o.sac }], { L, s: 18, h: 6, line: '#0E0806', lw: 3 });
  if (o.kipa) cel(P('M -56 -136 C -46 -166 46 -166 56 -136 C 22 -146 -22 -146 -56 -136 Z'), [{ c: ['#2A3050', '#14182A', '#6A78A8'] }], { L, s: 5, h: 3, line: '#0A0C18', lw: 2.5 });
  ctx.restore();
}
