// Sonradan Anladık · Bölüm 06 "Gecenin Bu Saatinde" · cel, sessiz. Standart: .claude/skills/sonradan-anladik/stil-rehberi.md
// Hz. Ömer ve Abdurrahman bin Avf yüzsüz (arkadanYolcu, arkadan sarık); evin içindekiler görünmez. Kaynak: Hucurat 12.
const SURE = ZAMAN.sure;  // video/zaman.js: ses/montaj.py repliklere göre üretir
let MEDINE;
const OMER = { renk: [['#3A2E28', '#1C1612', '#8A7060', '#FFC48A'], ['#30261F', '#18120E', '#7A6250', '#FFC48A']], sarik: ['#E8E0CC', '#A89E88', '#FFF6E0', '#FFD8A0'], ortu: ['#C8BCA4', '#7E7462', '#EDE4D0', '#FFD8A0'], asa: true };
const ABDURRAHMAN = { renk: [['#7A6448', '#463824', '#B89A70', '#FFD8A0'], ['#6E5A40', '#3E3220', '#A88C64', '#FFD8A0']], sarik: ['#EDE6D6', '#A89E8C', '#FFFFFF', '#FFD8A0'], ortu: ['#5A6A58', '#323C30', '#8A9C86', '#FFD8A0'], asa: false };
const PENCERE = [830, 1060];

function boyaMedine() {
  const [c, b] = plaka(), r = rng(31);
  let g = b.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#080C22'); g.addColorStop(1, '#22305A'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  for (let i = 0; i < 160; i++) { b.fillStyle = `rgba(255,250,235,${.25 + r() * .7})`; b.beginPath(); b.arc(r() * W, r() * 820, .6 + r() * 1.7, 0, Math.PI * 2); b.fill(); }
  g = b.createRadialGradient(760, 250, 10, 760, 250, 280); g.addColorStop(0, 'rgba(220,230,255,.45)'); g.addColorStop(1, 'rgba(200,210,255,0)'); b.fillStyle = g; b.fillRect(400, 0, 680, 600);
  const ay = document.createElement('canvas'); ay.width = ay.height = 120; const ax = ay.getContext('2d'); ax.fillStyle = '#F4F0DC'; ax.beginPath(); ax.arc(60, 60, 44, 0, Math.PI * 2); ax.fill();
  ax.globalCompositeOperation = 'destination-out'; ax.beginPath(); ax.arc(82, 46, 40, 0, Math.PI * 2); ax.fill(); b.drawImage(ay, 700, 190);
  // uzak: alçak evler ve hurmalar
  b.fillStyle = '#121A36';
  for (let x = -20; x < W; x += 70 + r() * 60) { const h = 60 + r() * 90; b.fillRect(x, 940 - h, 60 + r() * 40, h + 60); }
  for (const [x, k] of [[120, .9], [470, 1.1], [590, .8], [980, 1]]) { b.save(); b.translate(x, 960); b.scale(k, k); b.strokeStyle = '#0E1430'; b.lineWidth = 10; b.beginPath(); b.moveTo(0, 0); b.quadraticCurveTo(12, -120, 4, -240); b.stroke();
    b.fillStyle = '#0E1430'; for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .55; b.save(); b.translate(4, -240); b.rotate(a); b.beginPath(); b.moveTo(0, 0); b.bezierCurveTo(40, -14, 100, -8, 130, 26); b.bezierCurveTo(90, 8, 46, 8, 0, 6); b.fill(); b.restore(); } b.restore(); }
  // zemin (ay ışığı) ve sol duvar
  g = b.createLinearGradient(0, 960, 0, H); g.addColorStop(0, '#2A3050'); g.addColorStop(1, '#141828'); b.fillStyle = g; b.fillRect(0, 960, W, H - 960);
  for (let i = 0; i < 900; i++) { b.fillStyle = `rgba(${r() < .5 ? '0,0,10' : '160,170,210'},${.08 + r() * .12})`; b.fillRect(r() * W, 960 + Math.pow(r(), .8) * 960, 2, 2); }
  b.fillStyle = '#2C2A40'; b.beginPath(); b.moveTo(0, 520); b.lineTo(300, 600); b.lineTo(300, 1250); b.lineTo(0, 1500); b.closePath(); b.fill();
  b.fillStyle = 'rgba(150,160,210,.18)'; b.beginPath(); b.moveTo(0, 520); b.lineTo(300, 600); b.lineTo(300, 612); b.lineTo(0, 534); b.fill();
  for (let i = 0; i < 9; i++) { b.strokeStyle = 'rgba(0,0,0,.18)'; b.lineWidth = 2; b.beginPath(); b.moveTo(0, 600 + i * 90); b.lineTo(300, 660 + i * 66); b.stroke(); }
  // sağ ev: kerpiç cephe, kapı, kafesli pencere
  b.fillStyle = '#3A3448'; b.fillRect(640, 640, 440, 900);
  b.fillStyle = 'rgba(170,180,230,.2)'; b.fillRect(640, 640, 440, 8); b.fillStyle = '#2A2638'; b.fillRect(630, 620, 460, 26);
  for (let i = 0; i < 40; i++) { b.fillStyle = 'rgba(0,0,0,.12)'; b.fillRect(650 + r() * 420, 660 + r() * 860, 30 + r() * 30, 4); }
  b.fillStyle = '#1E1610'; b.fillRect(660, 1080, 120, 300); b.strokeStyle = '#120C08'; b.lineWidth = 4; b.strokeRect(670, 1090, 100, 280);
  b.fillStyle = '#FFE2A0'; b.fillRect(670, 1370, 100, 6);
  MEDINE = c;
}
function pencere(t) {
  const [x, y] = PENCERE, fl = 1 + Math.sin(t * 13) * .05 + Math.sin(t * 5.1) * .04;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const gz = ctx.createRadialGradient(x - 60, 1560, 10, x - 60, 1560, 520); gz.addColorStop(0, `rgba(255,180,90,${.3 * fl})`); gz.addColorStop(1, 'rgba(255,160,80,0)');
  ctx.save(); ctx.scale(1, .45); ctx.fillStyle = gz; ctx.restore(); ctx.fillStyle = gz; ctx.fill(ell(x - 60, 1560, 520, 150)); ctx.restore();
  fill(`M ${x - 80} ${y - 90} h 160 v 180 h -160 Z`, '#FFC46A');
  ctx.save(); ctx.globalAlpha = .5; fill(`M ${x - 80} ${y - 90} h 160 v 180 h -160 Z`, `rgba(255,${200 + Math.sin(t * 9) * 30},120,1)`); ctx.restore();
  // içeride kımıldayan gölgeler (kimse görünmez)
  ctx.save(); ctx.beginPath(); ctx.rect(x - 80, y - 90, 160, 180); ctx.clip();
  for (const [dx, f] of [[-30, 0], [34, 1.7]]) { const sx = x + dx + Math.sin(t * 2.2 + f) * 18; fill(ell(sx, y + 40, 26, 70), 'rgba(90,40,10,.45)'); fill(circ(sx, y - 34, 18), 'rgba(90,40,10,.45)'); }
  ctx.restore();
  ctx.strokeStyle = '#3A2414'; ctx.lineWidth = 5;
  for (let i = -60; i <= 60; i += 30) { stroke(`M ${x + i} ${y - 90} L ${x + i} ${y + 90}`, '#3A2414', 5); }
  for (let j = -60; j <= 60; j += 30) stroke(`M ${x - 80} ${y + j} L ${x + 80} ${y + j}`, '#3A2414', 5);
  stroke(`M ${x - 86} ${y - 96} h 172 v 192 h -172 Z`, '#2A1A10', 10);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x, y, 10, x, y, 420); g.addColorStop(0, `rgba(255,180,90,${.45 * fl})`); g.addColorStop(1, 'rgba(255,150,70,0)'); ctx.fillStyle = g; ctx.fillRect(x - 450, y - 450, 900, 900); ctx.restore();
}
function sesDalgasi(t, x, y, guc = 1) {
  for (let i = 0; i < 3; i++) { const k = (t * .9 + i / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - k) * .75 * guc;
    stroke(`M ${x - 100 - k * 120} ${y - 40 - k * 60} q ${-30 - k * 20} ${40 + k * 40} 0 ${80 + k * 120}`, '#FFE2B0', 5); ctx.restore(); }
}
// ---------- sahneler ----------
const Lp = (x, y) => isik(x, y, PENCERE[0], PENCERE[1]);
function ikili(t, o = {}) {
  arkadanYolcu({ ...ABDURRAHMAN, x: 560, y: 1150, k: .44, L: Lp(560, 1150), egim: .04, ...o.a });
  arkadanYolcu({ ...OMER, x: 340, y: 1110, k: .5, L: Lp(340, 1110), egim: .05, ...o.o });
}
function s01(t) {
  // sokakta arkadan yürüyüş; kamera onları izler
  const f = ease(cl(t / 5));
  kam(lerp(1.0, 1.08, f), 520, 1080);
  ctx.drawImage(MEDINE, 0, 0); pencere(t);
  arkadanYolcu({ ...ABDURRAHMAN, x: lerp(640, 560, f), y: lerp(1330, 1150, f), k: lerp(.62, .44, f), yuru: t * 6 + 1.4, L: Lp(560, 1150) });
  arkadanYolcu({ ...OMER, x: lerp(380, 340, f), y: lerp(1300, 1110, f), k: lerp(.7, .5, f), yuru: t * 6, L: Lp(340, 1110) });
}
function s02(t) {
  kam(lerp(2.2, 2.35, ease(cl(t / 2.4))), PENCERE[0] - 40, PENCERE[1] + 20);
  ctx.drawImage(MEDINE, 0, 0); pencere(t); sesDalgasi(t, PENCERE[0], PENCERE[1], 1.2);
}
function s03(t) {
  const don = ss(2.0, 2.4, t);
  kam(lerp(1.04, 1.1, ease(cl(t / 4.2))), 560, 1100);
  ctx.drawImage(MEDINE, 0, 0); pencere(t); sesDalgasi(t, PENCERE[0], PENCERE[1], .7);
  ikili(t, { o: { egim: lerp(.05, .12, ss(.1, .4, t)) }, a: { egim: lerp(.04, -.08, don) } });
}
function s04(t) {
  // Ömer yakın, arkadan: "Gecenin bu saatinde!" — değnek yere vurulur
  const vur = ZAMAN.vur, sars = t > vur ? Math.exp(-(t - vur) * 10) * Math.sin((t - vur) * 60) * 6 : 0;
  kam(lerp(1.5, 1.6, ease(cl(t / 5.6))), 470, 1160);
  ctx.translate(0, sars);
  ctx.drawImage(MEDINE, 0, 0); pencere(t); sesDalgasi(t, PENCERE[0], PENCERE[1], .6);
  const kalk = t < vur ? ss(vur - .5, vur - .1, t) * 26 : 0;
  arkadanYolcu({ ...ABDURRAHMAN, x: 600, y: 1150, k: .44, L: Lp(600, 1150), egim: -.04 });
  arkadanYolcu({ ...OMER, x: 380, y: 1110 - kalk, k: .5, L: Lp(380, 1110), egim: .1 });
  if (t > vur) { const d = t - vur, x = 380 - 246 * .5, y = 1110 + 840 * .5; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i - 4.5) * .3;
    ctx.save(); ctx.globalAlpha = Math.max(0, .7 - d); fill(circ(x + Math.cos(a) * d * 120, y + Math.sin(a) * d * 50 + d * d * 80, 4 + i % 3 * 2), '#8A8AA8'); ctx.restore(); } }
}
function s05(t) {
  // Abdurrahman yakın, arkadan; Ömer'e döner
  const don = ss(.3, .8, t);
  kam(lerp(1.55, 1.62, ease(cl(t / 3.8))), 600, 1170);
  ctx.drawImage(MEDINE, 0, 0); pencere(t);
  arkadanYolcu({ ...OMER, x: 340, y: 1110, k: .5, L: Lp(340, 1110), egim: .08 });
  arkadanYolcu({ ...ABDURRAHMAN, x: 590, y: 1150, k: .44, L: Lp(590, 1150), egim: lerp(.04, -.12, don) });
}
function s06(t) {
  // "Neden?" — Ömer keskin döner
  kam(1.55, 470, 1160);
  ctx.drawImage(MEDINE, 0, 0); pencere(t);
  arkadanYolcu({ ...ABDURRAHMAN, x: 600, y: 1150, k: .44, L: Lp(600, 1150), egim: -.1 });
  arkadanYolcu({ ...OMER, x: 380, y: 1110, k: .5, L: Lp(380, 1110), egim: lerp(.1, -.1, ease(ss(0, .35, t))) });
}
function s07(t) {
  // ayet: kamera hilale ve yıldızlara kalkar
  const f = ease(cl(t / 3.1));
  kam(lerp(1.3, 1.6, f), lerp(620, 740, f), lerp(700, 300, f));
  ctx.drawImage(MEDINE, 0, 0);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 18; i++) { const r = rng(i + 3), x = r() * 1080, y = r() * 700, p = Math.sin(t * 3 + i) * .5 + .5; fill(circ(x, y, 1.5 + p * 2.5), `rgba(255,250,230,${.3 + p * .6})`); } ctx.restore();
}
function s08(t) {
  // "ayıbını arıyoruz": iki gölge ışıklı duvara, pencerenin üstüne düşer
  const f = ease(cl(t / 3.8));
  kam(lerp(1.7, 1.85, f), 820, 1120);
  ctx.drawImage(MEDINE, 0, 0); pencere(t);
  // gölgeler: ayrı tuvalde çizilip düz renge çevrilir (kontursuz), yumuşak kenarla duvara basılır
  const gc = document.createElement('canvas'); gc.width = W; gc.height = H; const gx = gc.getContext('2d'), ana = ctx;
  ctx = gx; ctx.setTransform(ana.getTransform());
  for (const [dx, k, o] of [[0, .62, OMER], [130, .55, ABDURRAHMAN]]) {
    ctx.save(); ctx.translate(lerp(640, 700, f) + dx, 900); ctx.transform(1, 0, -.25, 1, 0, 0); ctx.scale(1, lerp(.9, 1.15, f));
    arkadanYolcu({ ...o, x: 0, y: 0, k }); ctx.restore();
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-in'; ctx.fillStyle = '#14122A'; ctx.fillRect(0, 0, W, H);
  ctx = ana; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .62; ctx.filter = 'blur(5px)'; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(gc, 0, 0); ctx.restore();
}
function s09(t) {
  // eller: Ömer arkadaşının elini tutar
  const tut = ease(ss(ZAMAN.tut - .5, ZAMAN.tut + .5, t));
  kam(1.0, 540, 960);
  ctx.save(); ctx.filter = 'blur(10px) brightness(.55)'; ctx.drawImage(MEDINE, -300, -600, 1620, 2880); ctx.restore();
  yakinEl(lerp(800, 650, tut), 1010, 1.7, ABDURRAHMAN.renk[0], Math.PI + .1);
  yakinEl(lerp(360, 600, tut), lerp(1030, 975, tut), 1.7, OMER.renk[0], lerp(-.06, .12, tut));
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(560, 990, 10, 560, 990, 420); g.addColorStop(0, `rgba(255,190,110,${.25 * tut})`); g.addColorStop(1, 'rgba(255,170,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 400, W, 1200); ctx.restore();
}
function yuruyusUzak(t, sure, k0, k1) {
  const f = ease(cl(t / sure));
  arkadanYolcu({ ...ABDURRAHMAN, x: lerp(520, 470, f), y: lerp(1170, 1010, f), k: lerp(k0 * .9, k1 * .9, f), yuru: t * 7.5 + 1.2, L: [0, -1] });
  arkadanYolcu({ ...OMER, x: lerp(380, 400, f), y: lerp(1140, 990, f), k: lerp(k0, k1, f), yuru: t * 7.5, L: [0, -1] });
}
function s10(t) {
  kam(lerp(1.1, 1.0, ease(cl(t / 4.6))), 520, 1080);
  ctx.drawImage(MEDINE, 0, 0); pencere(t);
  yuruyusUzak(t, 4.6, .5, .34);
}
function s11(t) {
  kam(lerp(1.0, 1.06, ease(cl(t / 7.7))), 540, 1000);
  ctx.drawImage(MEDINE, 0, 0); pencere(t);
  yuruyusUzak(t + 4.6, 12.3, .5, .2);
}

const SAHNELER = [
  { a: ZAMAN.bas[0], b: ZAMAN.bas[1], f: s01, y: 560, ton: 'rgba(120,140,220,.12)' },
  { a: ZAMAN.bas[1], b: ZAMAN.bas[2], f: s02, y: 560, ton: 'rgba(120,140,220,.12)' },
  { a: ZAMAN.bas[2], b: ZAMAN.bas[3], f: s03, y: 560, ton: 'rgba(120,140,220,.12)' },
  { a: ZAMAN.bas[3], b: ZAMAN.bas[4], f: s04, y: 560, ton: 'rgba(120,140,220,.12)' },
  { a: ZAMAN.bas[4], b: ZAMAN.bas[5], f: s05, y: 560, ton: 'rgba(120,140,220,.12)' },
  { a: ZAMAN.bas[5], b: ZAMAN.bas[6], f: s06, y: 560, ton: 'rgba(120,140,220,.12)' },
  { a: ZAMAN.bas[6], b: ZAMAN.bas[7], f: s07, y: 1560, ton: 'rgba(120,140,220,.12)' },
  { a: ZAMAN.bas[7], b: ZAMAN.bas[8], f: s08, y: 1560, ton: 'rgba(120,140,220,.12)' },
  { a: ZAMAN.bas[8], b: ZAMAN.bas[9], f: s09, y: 1560 },
  { a: ZAMAN.bas[9], b: ZAMAN.bas[10], f: s10, y: 560, ton: 'rgba(120,140,220,.12)' },
  { a: ZAMAN.bas[10], b: ZAMAN.sure, f: s11, y: 560, ton: 'rgba(120,140,220,.12)' }];
const SATIRLAR = [
  [0.4, 6.75, 'Bir gece Halife Hazreti Ömer ile Abdurrahman bin Avf, Medine sokaklarında dolaşıyordu.', ['MEDİNE'], [0.4, 0.72, 1.14, 1.6, 1.98, 2.3, 2.76, 3.48, 3.7, 4.7, 5.04, 5.72]],
  [7.9, 10.29, 'Bir evden yükselen sesler duydular.', ['SESLER'], [7.9, 8.18, 8.62, 9.12, 9.56]],
  [11.22, 12.87, 'Bu ev kimin, biliyor musun?', [], [11.22, 11.44, 11.7, 12.1, 12.38]],
  [13.19, 13.94, 'Bilmiyorum.', [], [13.19]],
  [14.73, 19.06, 'Rebia bin Ümeyye’nin evi. İçeride içmişler, bağırıp çağırıyorlar.', [], [14.73, 15.11, 15.25, 15.73, 16.71, 16.99, 17.95, 18.23]],
  [19.57, 22.44, 'Gecenin bu saatinde! Ne ceza verelim?', ['CEZA'], [19.57, 20.15, 20.35, 21.11, 21.43, 21.83]],
  [23.73, 26.72, 'Bana kalırsa cezayı hak eden onlar değil, biziz.', ['BİZİZ'], [23.73, 24.01, 24.45, 24.87, 25.07, 25.25, 25.55, 26.17]],
  [27.46, 28.03, 'Neden?', [], [27.46]],
  [28.87, 32.54, 'Allah “İnsanların gizli ayıplarını araştırmayın” buyuruyor.', ['ARAŞTIRMAYIN'], [28.87, 29.35, 30.03, 30.41, 30.95, 31.69]],
  [33.58, 37.25, 'Biz ise gecenin bu saatinde onların ayıbını arıyoruz.', ['ARIYORUZ'], [33.58, 33.92, 34.44, 35.04, 35.2, 35.9, 36.38, 36.8]],
  [38.62, 43.21, 'Hazreti Ömer bir an durdu. Sonra arkadaşının elini tuttu.', ['ELİNİ'], [38.62, 39.2, 39.66, 39.92, 40.08, 41.08, 41.38, 42.12, 42.54]],
  [44.13, 48.0, 'Tut elimden, hemen gidelim. Yoksa cezayı onlar bizden ister.', ['BİZDEN'], [44.13, 44.41, 44.97, 45.19, 46.07, 46.41, 46.89, 47.17, 47.53]],
  [49.12, 51.07, 'Uzaklaşırken şöyle diyordu:', [], [49.12, 50.04, 50.38]],
  [51.69, 55.52, 'Allah kimseyi, yanlışını düzelten dosttan mahrum etmesin.', ['DOSTTAN'], [51.69, 52.11, 52.85, 53.41, 53.95, 54.43, 54.83]]];
bolumKur({ sure: SURE, sahneler: SAHNELER, satirlar: SATIRLAR, kaynak: 'Hucurat Suresi, 12. ayet', boya: () => { boyaMedine(); } });
