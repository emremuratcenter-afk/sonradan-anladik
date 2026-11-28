// Sonradan Anladik · Bolum 01 anahtar karesi, suluboya firca (Lemo-Opuscar watercolor motoru: mk/drawS darbeleri, 3 gecisli yikama).
// Kurallar: kagit beyazdir (beyaz boya yok), her sey tek tek firca darbesi + kuru firca kil izleri, vektor kontur yok,
// 3-5 renk + murekkep, tek vurgu (iki para, altin), el yazisi notlar ve kalem isaret cizgileri, sahne kenarda kagida dagilir.
const ctx = document.getElementById('c').getContext('2d');
let KAGIT = null;
const C = {
  duvar: '#e6d3b6', gok: '#9fb4c4', gokL: '#c3d0d6', sehir: '#c9b79a', sehirD: '#8fa3b3', toprak: '#a8532f', toprakL: '#c58a68',
  mor: '#6f6a8c', morD: '#4f4a6a', ortu: '#c97a6a', ortuD: '#a4574a', ten: '#e3ae8c', tenD: '#c98d6c', manset: '#7d2a30',
  mavi: '#5f7486', maviD: '#44586a', sac: '#3d3129', para: '#d9a12e', paraD: '#a8761a'
};
function yika(pts, fill, a, passes = 3, jit = 5) {   // demonun washPoly'si: 3 gecis, kenarda birikme
  for (let p = 0; p < passes; p++) {
    ctx.beginPath(); pts.forEach(([x, y], i) => { const yy = y + (i % 3 === 0 ? rnd(-jit, jit) : 0), xx = x + (i % 3 === 1 ? rnd(-jit, jit) : 0); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); });
    ctx.closePath(); ctx.globalAlpha = a / passes * 1.6; ctx.fillStyle = fill; ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function sis(y0, y1, a) { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, rgba(PAPER, 0)); g.addColorStop(.5, rgba(PAPER, a)); g.addColorStop(1, rgba(PAPER, 0)); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0); }
const D = (L, p = 1) => drawList(ctx, L, p);

// ---------- arka plan ----------
function arkaPlan(t, p) {
  withSeed(11, () => {
    // pencere: gok yikamasi, kagit bosluklu gunes, sehir darbeleri
    yika([[110, 520], [970, 512], [976, 860], [104, 866]], C.gokL, .5, 3, 8);
    yika([[110, 520], [970, 512], [972, 700], [108, 706]], C.gok, .32, 3, 8);
    const S = [];
    const dx = -t * 14;
    for (let i = 0; i < 11; i++) { const x = 140 + i * 78 + dx, h = rnd(70, 190); S.push(mk(qcurve(x, 860, x + rnd(-3, 3), 860 - h, rnd(-4, 4), 6), rnd(46, 66), i % 3 ? C.sehir : C.sehirD, { prof: 'even', nb: 5, a: .62 })); }
    S.push(mk(qcurve(420 + dx, 860, 421 + dx, 600, 2, 10), 14, '#b5a68c', { prof: 'even', nb: 0, a: .85 }));
    S.push(mk(qcurve(421 + dx, 604, 421 + dx, 560, 0, 4), 12, '#a39274', { prof: 'tip', nb: 0 }));
    S.push(mk(qcurve(840 + dx, 820, 950 + dx, 820, -46, 10), 50, '#a99c86', { prof: 'leaf', nb: 4, a: .7 }));
    D(S, p);
    // pencere cercevesi: kahve kenar darbeleri (tek "cizgi" bu)
    const F = [mk(qcurve(100, 512, 980, 506, -4, 12), 16, '#7a5a48', { prof: 'even', nb: 4 }), mk(qcurve(98, 870, 980, 864, 3, 12), 18, '#7a5a48', { prof: 'even', nb: 4 }),
      mk(qcurve(104, 508, 100, 872, 3, 8), 14, '#7a5a48', { prof: 'even', nb: 3 }), mk(qcurve(976, 506, 980, 868, -3, 8), 14, '#7a5a48', { prof: 'even', nb: 3 }),
      mk(qcurve(540, 510, 542, 866, 2, 8), 12, '#7a5a48', { prof: 'even', nb: 3 })];
    D(F, p);
    // perde: sarkan kisa terakota darbeler + puskul lekeleri
    const P2 = [];
    for (let i = 0; i < 16; i++) { const x = 116 + i * 56; P2.push(mk(qcurve(x, 518, x + 4, 566 + (i % 2) * 10, 3, 5), 40, C.toprakL, { prof: 'tip', nb: 3, a: .8 })); P2.push(mk(qcurve(x + 2, 572 + (i % 2) * 10, x + 3, 590 + (i % 2) * 10, 0, 3), 10, C.toprak, { prof: 'leaf', nb: 0 })); }
    D(P2, p);
    // koltuk: arkasi yikama, oturak tek uzun darbe + koyu alt kenar
    yika(Array.from({ length: 36 }, (_, i) => { const a = i / 36 * Math.PI * 2; return [540 + Math.cos(a) * (470 + rnd(-30, 30)), 1440 + Math.sin(a) * (70 + rnd(-12, 12))]; }), C.mor, .12, 3, 10);   // bank golgesi
    const K = mk(qcurve(96, 1342, 986, 1336, -6, 16), 62, C.toprak, { prof: 'even', nb: 8, a: .85 });
    D([K, edgeOf(K, 1, 8, '#6e3020', .7)], p);
    const ay = [mk(qcurve(160, 1370, 158, 1500, 2, 6), 14, '#6e3020', { prof: 'even', nb: 0 }), mk(qcurve(920, 1368, 924, 1500, -2, 6), 14, '#6e3020', { prof: 'even', nb: 0 })];
    D(ay, p);
  });
}

// ---------- OGUL (solda, saga bakar) ----------
function ogul(t, p) {
  withSeed(21, () => {
    const look = ss(seg(t, .9, 1.3));
    const govde = mk(qcurve(300, 1030, 292, 1316, -10, 12), 92, C.mavi, { prof: 'even', nb: 7, a: .82 });
    const gogus = mk(qcurve(352, 1042, 384, 1300, 6, 12), 84, C.mavi, { prof: 'even', nb: 6, a: .78 });
    const L = [
      mk(qcurve(330, 1350, 338, 1500, 4, 8), 34, '#3f4a58', { prof: 'even', nb: 3 }), mk(qcurve(334, 1505, 380, 1508, 0, 4), 22, INK, { prof: 'tip', nb: 0 }),
      govde, gogus, edgeOf(govde, -1, 9, C.maviD, .75),
      mk(qcurve(296, 1306, 444, 1320, -8, 10), 74, C.mavi, { prof: 'even', nb: 5, a: .8 }),
      mk(qcurve(342, 986, 344, 1036, 2, 5), 34, C.tenD, { prof: 'even', nb: 0 }),                                         // boyun
      mk(qcurve(374, 892, 386, 984, 8, 8), 74, C.ten, { prof: 'leaf', nb: 3, a: .88 }),                                     // yuz
      mk(qctrl(402, 900, 380, 850, 330, 870, 10), 46, C.sac, { prof: 'even', nb: 6 }), mk(qcurve(334, 870, 324, 940, -4, 6), 30, C.sac, { prof: 'tip', nb: 4 }),   // sac
      mk(qcurve(404, 896, 388, 880, 0, 3), 16, C.sac, { prof: 'tip', nb: 0 }),
      mk(qcurve(410, 912, 424, 946, 4, 6), 7, C.tenD, { prof: 'tip', nb: 0 }),                                             // profil (burun) kenari
      mk(qctrl(348, 1088, 378, 1206, 446, 1282, 12), 42, C.mavi, { prof: 'even', nb: 4 }),                                  // kol
      mk(qcurve(446, 1276, 470, 1296, 2, 4), 26, C.ten, { prof: 'leaf', nb: 0 }),
    ];
    D(L, p);
    ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(402 + 3 * look, 922, 4.2, 5, 0, 0, 7); ctx.fill();               // goz
    drawS(ctx, mk(qcurve(392, 904, 412, 900 - 4 * look, -2, 4), 4, INK2, { prof: 'tip', nb: 0 }));                     // kalkik kas
  });
}

// ---------- ANNE (sagda, saga bakar; basortulu, huzunlu; kolu one uzanir) ----------
function anne(t, p) {
  withSeed(31, () => {
    const govde = mk(qcurve(626, 1044, 612, 1318, -12, 12), 104, C.mor, { prof: 'even', nb: 8, a: .84 });
    const gogus = mk(qcurve(690, 1056, 730, 1300, 8, 12), 96, C.mor, { prof: 'even', nb: 7, a: .8 });
    const ortuTac = mk(qctrl(766, 902, 708, 812, 632, 896, 14), 66, C.ortu, { prof: 'even', nb: 6, a: .86 });
    const ortuDok = mk(qcurve(634, 892, 612, 1070, -12, 10), 92, C.ortu, { prof: 'leaf', nb: 6, a: .84 });
    const L = [
      mk(qcurve(770, 1350, 778, 1500, 4, 8), 36, '#4a4560', { prof: 'even', nb: 3 }), mk(qcurve(774, 1505, 822, 1508, 0, 4), 22, INK, { prof: 'tip', nb: 0 }),
      govde, gogus, edgeOf(govde, -1, 11, C.morD, .75),
      mk(qcurve(606, 1306, 790, 1320, -8, 10), 84, C.mor, { prof: 'even', nb: 5, a: .82 }),
      mk(qcurve(728, 1008, 732, 1052, 2, 5), 30, C.tenD, { prof: 'even', nb: 0 }),
      mk(qcurve(742, 900, 754, 996, 10, 8), 70, C.ten, { prof: 'leaf', nb: 3, a: .9 }),                                      // yuz
      ortuDok, edgeOf(ortuDok, -1, 9, C.ortuD, .7), ortuTac, edgeOf(ortuTac, -1, 8, C.ortuD, .7),
      mk(qctrl(758, 902, 726, 962, 744, 1030, 10), 18, C.ortuD, { prof: 'even', nb: 0, a: .85 }),                            // yuzu cerceveleyen on kenar
      mk(qcurve(718, 1022, 752, 1036, 6, 5), 28, C.ortu, { prof: 'leaf', nb: 2 }),                                          // cene alti dugum
      mk(qcurve(770, 914, 788, 952, 4, 6), 7, C.tenD, { prof: 'tip', nb: 0 }),                                              // burun kenari
    ];
    for (let i = 0; i < 14; i++) { const x = rnd(620, 700), y = rnd(880, 1060); L.push(mk(qcurve(x, y, x + 5, y + 2, 0, 3), 7, C.ortuD, { prof: 'leaf', nb: 0, a: .7 })); }   // basortusu cicekleri
    D(L, p);
    drawS(ctx, mk(qcurve(764, 944, 778, 950, 2, 3), 5, INK, { prof: 'tip', nb: 0 }));                                     // asagi bakan goz
    drawS(ctx, mk(qcurve(760, 926, 778, 930, -3, 3), 3.5, INK2, { prof: 'tip', nb: 0 }));                                 // ic ucu kalkik kas
    drawS(ctx, mk(qcurve(768, 978, 780, 976, 2, 3), 3.5, C.tenD, { prof: 'tip', nb: 0 }));                                // agiz
  });
}
function kolVeParalar(t, p) {
  let el;
  withSeed(41, () => {
    const k = ss(seg(t, .3, 1.0)), hx = lerp(820, 856, k), hy = lerp(1166, 1146, k);
    const yen = mk(qctrl(686, 1084, 734, 1194, hx - 12, hy + 4, 12), 48, C.mor, { prof: 'even', nb: 5, a: .86 });
    D([yen, edgeOf(yen, 1, 8, C.morD, .7),
      mk(qcurve(hx - 16, hy - 18, hx - 4, hy + 22, 0, 4), 30, C.manset, { prof: 'even', nb: 4, a: .9 }),                 // bordo orgu manset
      mk(qcurve(hx, hy + 4, hx + 58, hy - 12, 6, 6), 30, C.ten, { prof: 'leaf', nb: 0, a: .9 }),                          // avuc
      mk(qcurve(hx + 4, hy - 8, hx + 30, hy - 26, -4, 4), 14, C.ten, { prof: 'tip', nb: 0 })], p);                         // basparmak
    const px = hx + 30, py = hy - 14;
    for (const [dx, dy] of [[-12, 4], [12, -4]]) {
      drawS(ctx, mk(qcurve(px + dx - 18, py + dy, px + dx + 18, py + dy, -3, 6), 22, C.para, { prof: 'leaf', nb: 0, a: .95 }));
      drawS(ctx, mk(qcurve(px + dx - 12, py + dy + 6, px + dx + 12, py + dy + 6, 2, 6), 5, C.paraD, { prof: 'tip', nb: 0 }));
    }
    el = [px, py];
  });
  return el;
}

// ---------- notlar (el yazisi + kalem isaret cizgisi, kagit renkli hale uzerinde) ----------
function yazi(str, x, y, font, a = 1, col = INK, w = 1) {
  ctx.save(); ctx.font = font; ctx.globalAlpha = a; ctx.lineJoin = 'round';
  ctx.strokeStyle = rgba(PAPER, .9); ctx.lineWidth = 10; ctx.strokeText(str, x, y);
  ctx.fillStyle = rgba(col, .82); ctx.fillText(str, x, y); ctx.fillText(str, x + .6, y + .3);
  ctx.restore();
}
function not(str, x, y, to, t, t0) {
  const a = ss(seg(t, t0, t0 + .5)); if (a <= 0) return;
  ctx.save(); ctx.beginPath(); ctx.rect(x - 10, y - 50, 600 * a, 80); ctx.clip(); yazi(str, x, y, '500 44px Caveat'); ctx.restore();
  ctx.font = '500 44px Caveat'; const tw = ctx.measureText(str).width;
  withSeed(Math.round(x), () => drawS(ctx, mk(qcurve(to[0] > x + tw ? x + tw + 8 : x + tw * .5, to[0] > x + tw ? y - 14 : y + 10, to[0], to[1], -18, 10), 2.6, INK2, { prof: 'even', nb: 0, a: .8 }), ss(seg(t, t0 + .2, t0 + .8))));
}

window.renderFrame = f => {
  const t = f / 30;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(KAGIT, 0, 0);
  const p = ss(seg(t, 0, 1.6));                         // sahne darbe darbe kendini boyar
  arkaPlan(t, p); ogul(t, ss(seg(t, .4, 1.8))); anne(t, ss(seg(t, .6, 2.0)));
  const el = kolVeParalar(t, ss(seg(t, .8, 2.1)));
  sis(270, 380, .9); sis(1480, 1640, .95);
  // baslik, tarih, olculen deger
  yazi('Sonradan Anladık', 80, 180, 'italic 500 84px Cormorant', 1);
  yazi('27 Kasım · sabah 07.40 · Hat 14', 84, 248, '500 40px Caveat', .9, INK2);
  yazi('ÜCRET · 2 KİŞİLİK', 700, 252, '500 26px "IBM Plex Mono"', .75, INK2);
  // isaretli notlar
  not('iki bozuk para', 640, 1020, [el[0] - 6, el[1] - 18], t, 1.6);
  not('bordo örgü manşet', 700, 1250, [866, 1176], t, 1.9);
  not('ben', 150, 900, [322, 936], t, 2.1);
  // altyazi: kagidin ustunde, ortali italik
  const a = ss(seg(t, .2, .5));
  ctx.save(); ctx.textAlign = 'center'; yazi('Annem yine iki kişilik uzattı.', 540, 1730, 'italic 500 60px Cormorant', a); ctx.restore();
  return true;
};
(async () => {
  KAGIT = new Image(); KAGIT.src = 'kagit.jpg'; await KAGIT.decode();
  await document.fonts.load('500 40px Caveat'); await document.fonts.load('italic 500 40px Cormorant'); await document.fonts.load('500 26px "IBM Plex Mono"');
  window.renderFrame(0); window.ready = true;
})();
