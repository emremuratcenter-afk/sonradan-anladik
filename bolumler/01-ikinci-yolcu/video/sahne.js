// Sonradan Anladık · Bölüm 01 "İkinci Yolcu" · çift pozlama (Canvas2D).
// Siluet bir penceredir: elin, annenin, oğlun, çocuğun ve dikiz aynasının içinde başka bir yer vardır.
// Siyah-beyaz; tek sıcak renk lamba ışığıdır (paralar, pencereler). Her kare yalnızca t'nin fonksiyonudur.
(() => {
const W = 1080, H = 1920, DUR = 48.6;
const cv = document.getElementById('c'), g = cv.getContext('2d');
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const ss = t => { t = clamp(t); return t * t * (3 - 2 * t); }, seg = (t, a, b) => clamp((t - a) / (b - a));
const eo = t => 1 - Math.pow(1 - clamp(t), 3);
function mulberry(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
const LAMP = [255, 161, 82], CORE = [255, 219, 158];
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

// ================= birinci pozlama (dışarısı) =================
function disariSafak() {
  const c = mk(W, H), x = c.getContext('2d');
  const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#d9d8d4'); gr.addColorStop(.45, '#eceae5'); gr.addColorStop(.75, '#c9c8c3'); gr.addColorStop(1, '#8f8f8b');
  x.fillStyle = gr; x.fillRect(0, 0, W, H);
  const r = mulberry(5); x.filter = 'blur(30px)';
  for (let i = 0; i < 24; i++) { x.fillStyle = `rgba(255,255,255,${.12 + r() * .18})`; x.beginPath(); x.ellipse(r() * W, 300 + r() * 1100, 200 + r() * 300, 40 + r() * 60, 0, 0, 7); x.fill(); }
  x.filter = 'blur(2px)'; x.fillStyle = 'rgba(120,120,116,.35)';
  x.beginPath(); x.moveTo(0, 1500); for (let X = 0; X <= W; X += 20) x.lineTo(X, 1440 - 40 * Math.sin(X / 170) - 26 * Math.sin(X / 61)); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  for (const mx of [120, 980]) { x.fillRect(mx - 5, 1290, 10, 170); x.beginPath(); x.moveTo(mx - 6, 1292); x.lineTo(mx, 1250); x.lineTo(mx + 6, 1292); x.fill(); }
  x.filter = 'none'; return c;
}
function disariIc() {   // dolmuşun içi: loş gri, pencere bandından süzülen soluk ışık
  const c = mk(W, H), x = c.getContext('2d');
  const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#3b3b3d'); gr.addColorStop(.5, '#5a5a5b'); gr.addColorStop(1, '#2a2a2c'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
  x.filter = 'blur(40px)'; x.fillStyle = 'rgba(220,220,215,.22)'; x.fillRect(-100, 420, W + 200, 260); x.filter = 'none';
  return c;
}

// ================= ikinci pozlama: kodla çizilmiş "fotoğraflar" =================
function sehir(tip, seed = 9) {   // tip: 'gece' | 'sabah' | 'okul'
  const Wf = 1500, Hf = 2300, c = mk(Wf, Hf), x = c.getContext('2d'), r = mulberry(seed), lamps = [];
  const gece = tip === 'gece';
  const gk = x.createLinearGradient(0, 0, 0, Hf);
  if (gece) { gk.addColorStop(0, '#d8d6d2'); gk.addColorStop(.28, '#77767a'); gk.addColorStop(.46, '#2c2c30'); gk.addColorStop(1, '#0e0e10'); }
  else { gk.addColorStop(0, '#f2f1ee'); gk.addColorStop(.3, '#bdbcb8'); gk.addColorStop(.5, '#6d6d6f'); gk.addColorStop(1, '#232325'); }
  x.fillStyle = gk; x.fillRect(0, 0, Wf, Hf);
  x.filter = 'blur(18px)'; for (let i = 0; i < 18; i++) { x.fillStyle = `rgba(235,235,232,${.08 + r() * .1})`; x.beginPath(); x.ellipse(r() * Wf, 200 + r() * 400, 260, 50, 0, 0, 7); x.fill(); } x.filter = 'none';
  if (!gece) { const sg = x.createRadialGradient(1100, 600, 10, 1100, 600, 380); sg.addColorStop(0, 'rgba(255,255,252,.9)'); sg.addColorStop(1, 'rgba(255,255,252,0)'); x.fillStyle = sg; x.fillRect(600, 200, 900, 900); }
  const tepe = (y0, amp, col, s) => { x.fillStyle = col; x.beginPath(); x.moveTo(0, Hf); for (let X = 0; X <= Wf; X += 10) x.lineTo(X, y0 - amp * (.5 + .5 * Math.sin(X / 260 + s)) - 14 * Math.sin(X / 47 + s)); x.lineTo(Wf, Hf); x.fill(); };
  tepe(820, 120, gece ? '#4a4a4e' : '#8a8a8c', 1); tepe(930, 90, gece ? '#323236' : '#6a6a6d', 2);
  const cami = (cx, by, s, col) => {
    x.fillStyle = col; x.fillRect(cx - 120 * s, by - 80 * s, 240 * s, 80 * s);
    x.beginPath(); x.ellipse(cx, by - 80 * s, 95 * s, 90 * s, 0, Math.PI, 0); x.fill();
    for (const d of [-150, 150]) { x.fillRect(cx + d * s - 7 * s, by - 330 * s, 14 * s, 330 * s); x.beginPath(); x.moveTo(cx + d * s - 9 * s, by - 328 * s); x.lineTo(cx + d * s, by - 400 * s); x.lineTo(cx + d * s + 9 * s, by - 328 * s); x.fill(); x.fillRect(cx + d * s - 13 * s, by - 250 * s, 26 * s, 8 * s); }
    for (const d of [-70, 70]) { x.beginPath(); x.ellipse(cx + d * s, by - 80 * s, 40 * s, 36 * s, 0, Math.PI, 0); x.fill(); }
  };
  if (tip !== 'okul') { cami(980, 830, 1.0, gece ? '#3e3e42' : '#7c7c7f'); cami(360, 900, .7, gece ? '#2e2e32' : '#5e5e61'); }
  const lit = gece ? [.16, .22] : [.03, .05];
  const evler = (y0, n, h0, col, L, s) => {
    const q = mulberry(s); let X = -40;
    for (let i = 0; i < n && X < Wf; i++) {
      const w = 70 + q() * 90, h = h0 * (.7 + q() * .6), y = y0 + q() * 30;
      x.fillStyle = col; x.fillRect(X, y - h, w, h + 500); x.beginPath(); x.moveTo(X - 6, y - h); x.lineTo(X + w / 2, y - h - 26 - q() * 20); x.lineTo(X + w + 6, y - h); x.fill();
      for (let ry = y - h + 16; ry < y + 300; ry += 30) for (let rx = X + 10; rx < X + w - 16; rx += 22) {
        if (q() < .55) continue;
        if (q() < L) { lamps.push([rx + 5, ry + 7, .55 + q() * .45]); x.fillStyle = rgba(LAMP, .9); }
        else x.fillStyle = gece ? `rgba(20,20,22,${.5 + q() * .4})` : `rgba(40,40,44,${.35 + q() * .3})`;
        x.fillRect(rx, ry, 10, 14);
      }
      X += w + 2;
    }
  };
  evler(1060, 30, 150, gece ? '#28282b' : '#4c4c50', lit[0], 3 + seed); evler(1200, 26, 170, gece ? '#1d1d20' : '#3a3a3e', lit[1], 4 + seed);
  if (tip === 'okul') {   // okul: geniş bina, düzenli pencereler, bayrak direği, ağaçlar
    x.fillStyle = '#5a5a5e'; x.fillRect(380, 820, 760, 420); x.fillStyle = '#4a4a4e'; x.fillRect(360, 800, 800, 30);
    for (let rr = 0; rr < 4; rr++) for (let cc = 0; cc < 12; cc++) { x.fillStyle = 'rgba(28,28,30,.7)'; x.fillRect(410 + cc * 60, 860 + rr * 90, 34, 50); }
    x.fillStyle = '#2f2f33'; x.fillRect(720, 1110, 80, 130);
    x.fillRect(260, 560, 8, 680); x.fillStyle = '#3a3a3e'; x.beginPath(); x.moveTo(268, 566); x.quadraticCurveTo(320, 580, 360, 572); x.lineTo(360, 630); x.quadraticCurveTo(320, 640, 268, 626); x.fill();
    x.fillStyle = '#2c2c30'; for (const tx of [120, 1260, 1380]) { x.beginPath(); x.arc(tx, 1080, 90, 0, 7); x.fill(); x.fillRect(tx - 8, 1080, 16, 180); }
  }
  // yol ve dolmuş
  x.fillStyle = gece ? '#121214' : '#2a2a2c'; x.fillRect(0, 1380, Wf, 1000);
  const yg = x.createLinearGradient(0, 1500, 0, Hf); yg.addColorStop(0, 'rgba(60,60,64,0)'); yg.addColorStop(1, 'rgba(60,60,64,.35)'); x.fillStyle = yg; x.fillRect(0, 1500, Wf, 900);
  x.fillStyle = '#3a3a3e'; for (let X = 0; X < Wf; X += 90) x.fillRect(X, 1470, 50, 6);
  if (tip !== 'okul') {
    const dx = 620, dy = 1440;
    x.fillStyle = gece ? '#505054' : '#6a6a6e'; x.beginPath(); x.roundRect(dx, dy - 120, 330, 110, 22); x.fill();
    x.fillStyle = '#3a3a3e'; x.fillRect(dx + 10, dy - 40, 310, 14);
    for (let i = 0; i < 4; i++) { if (gece) { lamps.push([dx + 44 + i * 70, dy - 84, 1.2]); x.fillStyle = rgba(LAMP, .95); } else x.fillStyle = '#9a9a9c'; x.beginPath(); x.roundRect(dx + 18 + i * 70, dy - 104, 52, 40, 6); x.fill(); }
    x.fillStyle = '#0b0b0c'; for (const wx of [dx + 70, dx + 260]) { x.beginPath(); x.arc(wx, dy - 6, 24, 0, 7); x.fill(); }
    if (gece) { lamps.push([dx + 336, dy - 46, 1.6]); x.fillStyle = 'rgba(255,219,158,.10)'; x.beginPath(); x.moveTo(dx + 330, dy - 50); x.lineTo(dx + 700, dy - 120); x.lineTo(dx + 700, dy + 40); x.closePath(); x.fill(); }
  }
  return foto(c, lamps, 1.6, 18);
}
function foto(c, lamps, blur, gren) {   // fotoğraf yumuşaklığı + ince gren
  const w = c.width, h = c.height, b = mk(w, h), bx = b.getContext('2d');
  bx.filter = `blur(${blur}px)`; bx.drawImage(c, 0, 0); bx.filter = 'none';
  const id = bx.getImageData(0, 0, w, h), d = id.data, rr = mulberry(77);
  for (let i = 0; i < d.length; i += 4) { const n = (rr() - .5) * gren; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  bx.putImageData(id, 0, 0);
  return { c: b, w, h, lamps };
}
function gozler(tip) {   // dikiz aynasındaki gözler: 'yasli' şefkatli, 'genc' şaşkın
  const w = 1200, h = 560, c = mk(w, h), x = c.getContext('2d'), yasli = tip === 'yasli';
  const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, yasli ? '#8c8986' : '#9b9895'); gr.addColorStop(1, yasli ? '#6f6c69' : '#7d7a77'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
  x.fillStyle = '#2a2a2c'; x.fillRect(0, 0, w, 70);                                           // kasket gölgesi / tavan
  const goz = (cx, cy) => {
    const ry = yasli ? 34 : 50, rx = 92;
    x.fillStyle = 'rgba(40,38,36,.35)'; x.beginPath(); x.ellipse(cx, cy + 6, rx + 30, ry + 34, 0, 0, 7); x.fill();   // göz çukuru gölgesi
    x.fillStyle = '#cfccc6'; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 7); x.fill();
    x.fillStyle = '#3a3836'; x.beginPath(); x.arc(cx + (yasli ? -8 : 0), cy + (yasli ? 6 : 0), yasli ? 30 : 38, 0, 7); x.fill();
    x.fillStyle = '#111'; x.beginPath(); x.arc(cx + (yasli ? -8 : 0), cy + (yasli ? 6 : 0), yasli ? 13 : 16, 0, 7); x.fill();
    x.fillStyle = 'rgba(240,238,232,.9)'; x.beginPath(); x.arc(cx + (yasli ? -18 : -10), cy - 8, 7, 0, 7); x.fill();
    x.strokeStyle = '#2a2826'; x.lineWidth = yasli ? 9 : 7; x.beginPath(); x.ellipse(cx, cy + (yasli ? 10 : 0), rx + 4, ry + (yasli ? 12 : 4), 0, Math.PI * 1.05, Math.PI * 1.95); x.stroke();   // üst kapak
    if (yasli) {   // kaz ayakları ve göz altı
      x.strokeStyle = 'rgba(50,48,45,.55)'; x.lineWidth = 3;
      for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(cx + s * (rx + 18), cy - 6 + k * 14); x.lineTo(cx + s * (rx + 58), cy - 18 + k * 22); x.stroke(); }
      x.beginPath(); x.ellipse(cx, cy + 40, rx * .8, 18, 0, .15, Math.PI - .15); x.stroke();
    }
    const by = cy - ry - (yasli ? 46 : 92), tilt = yasli ? 14 : -6;   // kaşlar: yaşlıda şefkatle hafif inik, gençte yukarıda
    x.fillStyle = yasli ? '#7a7672' : '#2c2a28';
    x.beginPath(); x.moveTo(cx - rx - 20, by + tilt); x.quadraticCurveTo(cx, by - 30, cx + rx + 20, by + (yasli ? -6 : 10)); x.quadraticCurveTo(cx, by - 4, cx - rx - 20, by + tilt + 22); x.fill();
  };
  goz(380, 300); goz(820, 300);
  x.fillStyle = 'rgba(60,58,55,.45)'; x.beginPath(); x.moveTo(585, 250); x.quadraticCurveTo(600, 420, 570, 520); x.lineTo(630, 520); x.quadraticCurveTo(610, 420, 615, 250); x.fill();   // burun kökü
  return foto(c, [], 4, 16);
}
function ani() {   // sepya anı: eski dolmuşun içi, küçük bir çocuk, yabancı bir elin uzattığı iki para
  const w = 1400, h = 2300, c = mk(w, h), x = c.getContext('2d'), lamps = [];
  const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a2622'); gr.addColorStop(.35, '#4a443d'); gr.addColorStop(1, '#1c1a17'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 4; i++) { const wx = 60 + i * 340; const pg = x.createLinearGradient(0, 520, 0, 980); pg.addColorStop(0, '#d9d2c4'); pg.addColorStop(1, '#a89f90'); x.fillStyle = pg; x.beginPath(); x.roundRect(wx, 520, 280, 440, 30); x.fill(); }   // pencereler
  x.filter = 'blur(26px)'; x.fillStyle = 'rgba(240,232,215,.35)'; x.beginPath(); x.moveTo(0, 980); x.lineTo(w, 980); x.lineTo(w, 1500); x.lineTo(0, 1700); x.fill(); x.filter = 'none';   // içeri süzülen ışık
  x.fillStyle = '#2e2a25'; for (let i = 0; i < 3; i++) { x.beginPath(); x.roundRect(80 + i * 460, 1180, 380, 260, 40); x.fill(); }   // koltuk sırtları
  // küçük çocuk (baba): koltukta, sağa bakar
  x.fillStyle = '#16130f';
  x.beginPath(); x.arc(560, 1280, 74, 0, 7); x.fill();                                         // baş
  x.beginPath(); x.moveTo(628, 1268); x.lineTo(650, 1296); x.lineTo(626, 1304); x.fill();      // burun
  x.beginPath(); x.moveTo(470, 1820); x.quadraticCurveTo(450, 1460, 520, 1370); x.lineTo(600, 1360); x.quadraticCurveTo(680, 1450, 690, 1820); x.fill();   // gövde
  x.beginPath(); x.ellipse(560, 1218, 84, 34, -.1, Math.PI, 0); x.fill();                      // şapka
  // yabancının eli: sağ üstten inen kol, avuç yukarı, iki para
  x.fillStyle = '#100e0b';
  x.beginPath(); x.moveTo(1460, 760); x.quadraticCurveTo(1180, 900, 960, 1120); x.lineTo(1010, 1190); x.quadraticCurveTo(1200, 1010, 1460, 900); x.fill();
  x.beginPath(); x.moveTo(960, 1112); x.quadraticCurveTo(880, 1150, 820, 1150); x.quadraticCurveTo(790, 1166, 812, 1184); x.quadraticCurveTo(880, 1210, 1010, 1194); x.fill();
  lamps.push([860, 1150, 1.6], [900, 1142, 1.6]);
  // sepya ton + yumuşaklık
  const f = foto(c, lamps, 2.4, 22), fx = f.c.getContext('2d');
  fx.globalCompositeOperation = 'multiply'; fx.fillStyle = 'rgb(255,226,186)'; fx.fillRect(0, 0, w, h); fx.globalCompositeOperation = 'source-over';
  return f;
}

// ================= siluetler (Path2D, 1080x1920 kanonik koordinatlar) =================
function anneProfil(k = 0) {
  const hx = lerp(860, 930, k), hy = lerp(1230, 1180, k), p = new Path2D();
  p.moveTo(120, H + 20); p.bezierCurveTo(130, 1600, 170, 1330, 260, 1130); p.bezierCurveTo(300, 1020, 250, 900, 270, 760);
  p.bezierCurveTo(290, 560, 430, 440, 600, 440); p.bezierCurveTo(740, 440, 826, 516, 834, 612); p.bezierCurveTo(836, 636, 818, 640, 808, 648);
  p.bezierCurveTo(806, 672, 812, 694, 818, 712); p.bezierCurveTo(830, 742, 856, 770, 872, 800); p.lineTo(878, 818); p.bezierCurveTo(866, 826, 852, 828, 846, 836);
  p.bezierCurveTo(856, 848, 858, 860, 848, 868); p.bezierCurveTo(856, 880, 852, 900, 838, 912); p.bezierCurveTo(822, 928, 806, 940, 800, 952);
  p.bezierCurveTo(818, 966, 812, 992, 788, 990); p.bezierCurveTo(790, 1000, 796, 1010, 800, 1020); p.bezierCurveTo(820, 1040, 850, 1060, 860, 1090);
  if (k > 0.02) {
    p.bezierCurveTo(900, 1110, hx - 40, hy - 30, hx, hy - 40); p.bezierCurveTo(hx + 30, hy - 56, hx + 80, hy - 70, hx + 96, hy - 62);
    p.bezierCurveTo(hx + 104, hy - 54, hx + 84, hy - 40, hx + 70, hy - 34); p.bezierCurveTo(hx + 86, hy - 30, hx + 80, hy - 12, hx + 50, hy - 6);
    p.bezierCurveTo(hx + 10, hy + 4, hx - 30, hy + 30, 880, hy + 60); p.bezierCurveTo(860, 1340, 900, 1600, 960, H + 20);
  } else p.bezierCurveTo(890, 1250, 900, 1600, 960, H + 20);
  p.closePath();
  return { p, avuc: [hx + 46, hy - 46] };
}
function ogulProfil(yas = 0) {   // genç adam: kısa saç, kapüşonlu; yas=1 yetişkin (daha geniş omuz, yakalı mont)
  const p = new Path2D();
  p.moveTo(150, H + 20); p.bezierCurveTo(160, 1560, 200, 1300, 250, 1120);
  if (!yas) p.bezierCurveTo(230, 1040, 250, 960, 300, 930); else p.bezierCurveTo(250, 1030, 290, 960, 330, 930);   // kapüşon / yaka
  p.bezierCurveTo(300, 860, 300, 760, 320, 690); p.bezierCurveTo(330, 560, 420, 470, 540, 466);            // ense, başın arkası
  p.bezierCurveTo(600, 450, 640, 470, 660, 452); p.bezierCurveTo(668, 470, 672, 488, 690, 500);            // saç tutamı
  p.bezierCurveTo(706, 540, 704, 580, 712, 604); p.bezierCurveTo(716, 622, 708, 636, 712, 650);            // alın, kaş
  p.bezierCurveTo(726, 676, 748, 700, 756, 724); p.bezierCurveTo(744, 736, 730, 736, 724, 744);            // burun
  p.bezierCurveTo(734, 754, 734, 766, 726, 774); p.bezierCurveTo(734, 784, 730, 800, 718, 810);            // dudak
  p.bezierCurveTo(712, 836, 704, 856, 690, 866); p.bezierCurveTo(660, 880, 640, 880, 630, 884);            // çene
  p.bezierCurveTo(636, 920, 650, 950, 700, 968); p.bezierCurveTo(780, 1000, 830, 1040, 850, 1110);         // boyun, yaka, omuz
  p.bezierCurveTo(880, 1300, 900, 1600, 930, H + 20); p.closePath();
  return p;
}
function cocukProfil(egik = 0) {   // okul çantalı çocuk (sağa bakar): büyük yuvarlak baş, sırt çantası, kısa gövde; egik: baş öne eğik
  const p = new Path2D(), hx = 500 + 34 * egik, hy = 790 + 56 * egik;
  p.roundRect(370, 950, 270, 760, 120);                                                    // gövde (mont)
  p.roundRect(236, 980, 170, 360, 60);                                                     // sırt çantası
  p.roundRect(300, 940, 60, 120, 26);                                                      // çanta askısı tutamağı
  p.roundRect(400, 1640, 96, 400, 40); p.roundRect(520, 1640, 96, 400, 40);               // bacaklar
  p.roundRect(468, 900, 80, 90, 30);                                                       // boyun
  p.moveTo(hx + 148, hy); p.arc(hx, hy, 148, 0, Math.PI * 2);                              // baş
  p.moveTo(hx + 130, hy - 10 + 18 * egik); p.lineTo(hx + 176, hy + 28 + 22 * egik); p.lineTo(hx + 126, hy + 46 + 18 * egik); p.closePath();   // burun
  p.moveTo(hx - 150, hy - 40); p.bezierCurveTo(hx - 140, hy - 180, hx + 120, hy - 200, hx + 160, hy - 60); p.lineTo(hx + 210, hy - 50 + 30 * egik); p.lineTo(hx + 150, hy - 20); p.bezierCurveTo(hx + 40, hy - 70, hx - 80, hy - 60, hx - 150, hy - 40); p.closePath();   // kasket ve siperlik
  return p;
}
function el(kim) {   // avuç yukarı, sola uzanan el; anne: örgü manşet kabartısı, oğul: düz kesilmiş mont kolu
  const p = new Path2D(), o = kim === 'ogul';
  p.moveTo(1240, 1470);
  p.bezierCurveTo(1100, 1330, 960, 1210, 860, 1150);                                    // ön kolun üstü
  if (!o) p.bezierCurveTo(852, 1090, 792, 1056, 740, 1078);                             // örgü manşet kabartısı
  else { p.lineTo(842, 1096); p.lineTo(752, 1066); }                                    // mont kolu kenarı
  p.bezierCurveTo(714, 1050, 694, 990, 660, 948); p.bezierCurveTo(632, 914, 594, 924, 598, 962);   // başparmak
  p.bezierCurveTo(602, 1004, 626, 1046, 590, 1074); p.bezierCurveTo(560, 1092, 500, 1096, 452, 1094);   // avuç üstü
  p.bezierCurveTo(372, 1092, 300, 1064, 244, 1030); p.bezierCurveTo(212, 1012, 186, 1030, 204, 1058);   // işaret parmağı, kıvrık uç
  p.bezierCurveTo(176, 1080, 196, 1114, 240, 1116); p.bezierCurveTo(196, 1140, 214, 1172, 262, 1170);   // orta, yüzük parmağı
  p.bezierCurveTo(232, 1196, 262, 1220, 312, 1214);                                     // serçe parmak
  p.bezierCurveTo(430, 1262, 600, 1300, 760, 1330);                                     // elin altı
  if (!o) p.bezierCurveTo(796, 1390, 840, 1404, 872, 1392); else { p.lineTo(780, 1400); p.lineTo(880, 1404); }
  p.bezierCurveTo(990, 1500, 1110, 1650, 1240, 1790); p.closePath();
  return { p, paralar: [[400, 1068], [486, 1074]] };
}
function ayna() {   // dikiz aynası: yuvarlak köşeli pencere + askı
  const p = new Path2D(); p.roundRect(70, 760, 940, 440, 70); p.roundRect(510, 560, 60, 210, 20); return p;
}
const xf = (path, a, b, c, d, e, f) => { const q = new Path2D(); q.addPath(path, new DOMMatrix([a, b, c, d, e, f])); return q; };
const zoom = (path, s, ox, oy, flip = false) => xf(path, flip ? -s : s, 0, 0, s, ox - (flip ? -s : s) * ox, oy - s * oy);   // (ox,oy) çevresinde ölçek
const tasi = (path, s, tx, ty, flip = false, cx = 540) => xf(path, flip ? -s : s, 0, 0, s, tx + (flip ? s * cx * 2 : 0), ty);

// ================= pozlama birleştirici =================
const M = mk(W, H), MB = mk(W, H), IN = mk(W, H), RIM = mk(W, H), HAL = mk(W, H);
function pozla(ctx, path, icCiz, o = {}) {
  const mx = M.getContext('2d'); mx.setTransform(1, 0, 0, 1, 0, 0); mx.clearRect(0, 0, W, H); mx.fillStyle = '#fff'; mx.fill(path);
  const bx = MB.getContext('2d'); bx.clearRect(0, 0, W, H); bx.filter = `blur(${o.blur || 44}px)`; bx.drawImage(M, 0, 0); bx.filter = 'none';
  const hx = HAL.getContext('2d'); hx.globalCompositeOperation = 'source-over'; hx.clearRect(0, 0, W, H); hx.drawImage(MB, 0, 0); hx.globalCompositeOperation = 'source-in'; hx.fillStyle = '#5e5e5c'; hx.fillRect(0, 0, W, H); hx.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.globalAlpha = o.hale ?? .26; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(HAL, 0, 0); ctx.restore();
  const ix = IN.getContext('2d'); ix.setTransform(1, 0, 0, 1, 0, 0); ix.globalCompositeOperation = 'source-over'; ix.globalAlpha = 1; ix.fillStyle = '#0e0e10'; ix.fillRect(0, 0, W, H);
  icCiz(ix);
  const rx = RIM.getContext('2d'); rx.globalCompositeOperation = 'source-over'; rx.clearRect(0, 0, W, H); rx.fillStyle = '#000'; rx.fillRect(0, 0, W, H); rx.globalCompositeOperation = 'destination-out'; rx.drawImage(MB, 0, 0); rx.globalCompositeOperation = 'source-over';
  ix.globalAlpha = o.rim ?? .55; ix.drawImage(RIM, 0, 0); ix.globalAlpha = 1;
  ix.globalCompositeOperation = 'destination-in'; ix.drawImage(M, 0, 0); ix.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.globalAlpha = o.alpha ?? 1; ctx.drawImage(IN, 0, 0); ctx.restore();
}
function lamba(ctx, X, Y, R, L, mod = 'source-over') {
  const gr = ctx.createRadialGradient(X, Y, 0, X, Y, R);
  gr.addColorStop(0, rgba(CORE, .6 * L)); gr.addColorStop(.25, rgba(LAMP, .32 * L)); gr.addColorStop(1, rgba(LAMP, 0));
  ctx.save(); ctx.globalCompositeOperation = mod; ctx.fillStyle = gr; ctx.fillRect(X - R, Y - R, 2 * R, 2 * R); ctx.restore();
}
function fotoCiz(ix, F, x, y, s, lampK = 1) {
  ix.drawImage(F.c, x, y, F.w * s, F.h * s);
  for (const [lx, ly, L] of F.lamps) lamba(ix, x + lx * s, y + ly * s, 26 * s * L, L * lampK);
}
function para(ctx, X, Y, k, t) {   // avuçtaki para: sıcak hale + küçük sıcak çekirdek
  if (k <= 0) return;
  const sw = 1 + .06 * Math.sin(t * 3.1 + X), R = 120 * sw * k, gr = ctx.createRadialGradient(X, Y, 0, X, Y, R);
  gr.addColorStop(0, rgba(CORE, .95 * k)); gr.addColorStop(.12, rgba(CORE, .8 * k)); gr.addColorStop(.35, rgba(LAMP, .35 * k)); gr.addColorStop(1, rgba(LAMP, 0));
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = gr; ctx.fillRect(X - R, Y - R, 2 * R, 2 * R);
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = k; ctx.fillStyle = `rgb(${CORE.join(',')})`; ctx.beginPath(); ctx.ellipse(X, Y, 19, 8, -.1, 0, 7); ctx.fill(); ctx.restore();
}
const yak = (t, t0) => ss(seg(t, t0, t0 + .25));   // lambanın yanması (efekt sesine denk)

// ================= sahneler =================
let DIS, IC, GECE, SABAH, OKUL, GOZ_Y, GOZ_G, ANI;
function elSahnesi(ctx, t, lt, kim, paraT, son = 0) {
  ctx.drawImage(DIS, 0, 0);
  const z = 1 + .05 * ss(lt / 4.8), E = el(kim), P = zoom(E.p, z, 540, 1200);
  const F = kim === 'anne' ? GECE : SABAH;
  pozla(ctx, P, ix => fotoCiz(ix, F, -200 - 14 * t * .65, -380, 1.05), { blur: 40, alpha: 1 - .55 * son });
  E.paralar.forEach(([x, y], i) => para(ctx, 540 + (x - 540) * z, 1200 + (y - 1200) * z - 14, yak(t, paraT[i]), t));
}
function s01(ctx, t, lt) { elSahnesi(ctx, t, lt, 'anne', [1.45, 1.6]); }
function s02(ctx, t, lt) {
  ctx.drawImage(DIS, 0, 0);
  const dx = -14 * lt, sO = .6, sA = .62;
  pozla(ctx, tasi(ogulProfil(), sO, 0 + dx, 640), ix => fotoCiz(ix, SABAH, -260 - 6 * lt, 300, .9), { blur: 30 });
  const k = ss(seg(t, 7.4, 8.3)), A = anneProfil(k);
  pozla(ctx, tasi(A.p, sA, 380 + dx, 620), ix => fotoCiz(ix, GECE, 120 - 6 * lt, 260, .9), { blur: 30 });
  para(ctx, 0 + dx + 690 * sO, 640 + 1200 * sO, yak(t, 5.8) * .8, t);                                // oğlun tek parası
  const ax = 380 + dx + A.avuc[0] * sA, ay = 620 + A.avuc[1] * sA;
  para(ctx, ax - 16, ay + 4, yak(t, 8.35) * .9, t); para(ctx, ax + 14, ay - 6, yak(t, 8.5) * .9, t);
}
function s03(ctx, t, lt) {
  ctx.drawImage(DIS, 0, 0);
  const sis = ss(seg(t, 12.6, 14.2));
  pozla(ctx, tasi(ogulProfil(), .55, -40, 760), ix => fotoCiz(ix, SABAH, -300, 380, .85), { blur: 28 });
  pozla(ctx, tasi(anneProfil(0).p, .86, 260 - 6 * lt, 300), ix => {
    fotoCiz(ix, GECE, -60 - 10 * lt, -120, 1.05);
    ix.fillStyle = `rgba(214,214,210,${.75 * sis})`; ix.fillRect(0, 0, W, H);                       // cevap vermedi: iç görüntü sisle örtülür
  }, { blur: 40 });
}
function kapiIsigi(ctx, acik, cx = 540, w = 440, top = 380, bot = 1620) {
  const hw = w / 2 * acik; if (hw < 1) return;
  ctx.save(); ctx.beginPath(); ctx.rect(cx - hw, top, hw * 2, bot - top); ctx.clip(); ctx.drawImage(DIS, 0, 0);
  const gr = ctx.createRadialGradient(cx, (top + bot) / 2, 50, cx, (top + bot) / 2, 700); gr.addColorStop(0, 'rgba(255,255,252,.75)'); gr.addColorStop(1, 'rgba(255,255,252,.1)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  ctx.restore();
  ctx.save(); ctx.filter = 'blur(40px)'; ctx.globalAlpha = .45 * acik; ctx.fillStyle = '#f4f3ef'; ctx.fillRect(cx - hw - 40, top, hw * 2 + 80, bot - top); ctx.restore();
}
function s04(ctx, t, lt) {
  ctx.drawImage(IC, 0, 0);
  kapiIsigi(ctx, eo(seg(t, 14.6, 15.5)));
  const g = ss(seg(t, 15.2, 17.4)), s = lerp(.42, .7, g), yokla = Math.sin(Math.max(0, t - 17.7) * 9) * 8 * seg(t, 17.7, 18.2) * (1 - seg(t, 18.8, 19.1));
  pozla(ctx, tasi(cocukProfil(0), s, 540 - 470 * s + yokla, 1620 - 1920 * s + 40), ix => fotoCiz(ix, OKUL, -80, 200, .8), { blur: 26, alpha: ss(seg(t, 15.0, 15.6)) });
}
function s05(ctx, t, lt) {
  ctx.drawImage(IC, 0, 0); kapiIsigi(ctx, 1, 540, 560, 260, 1800);
  const s = 1.02 + .02 * ss(lt / 3);
  pozla(ctx, tasi(cocukProfil(1), s, 540 - 470 * s, 1920 - 1920 * s + 160), ix => fotoCiz(ix, OKUL, -160, 120, 1.0), { blur: 36 });
}
function aynaSahnesi(ctx, t, lt, F, para1) {
  ctx.drawImage(IC, 0, 0);
  pozla(ctx, ayna(), ix => {
    ix.drawImage(F.c, 70 - 60 * ss(lt / 3), 760 - 60, 1200, 560);
    const yolGr = ix.createLinearGradient(0, 1100, 0, 1200); yolGr.addColorStop(0, 'rgba(20,20,22,0)'); yolGr.addColorStop(1, 'rgba(20,20,22,.6)'); ix.fillStyle = yolGr; ix.fillRect(0, 1100, W, 100);
  }, { blur: 30, rim: .45, hale: .35 });
  if (para1) { const u = ss(seg(t, 23.2, 25.2)); if (u > 0 && u < 1) para(ctx, lerp(120, 960, u), 1420 - 120 * Math.sin(Math.PI * u), Math.sin(Math.PI * u) * .9, t); }   // bir ışık yolcuya geçer
}
function s06(ctx, t, lt) { aynaSahnesi(ctx, t, lt, GOZ_Y, true); }
function s07(ctx, t, lt) {
  ctx.drawImage(IC, 0, 0);
  const cik = ss(seg(t, 25.9, 27.6)), s = lerp(.7, .32, cik);
  kapiIsigi(ctx, 1 - ss(seg(t, 27.9, 28.4)));
  pozla(ctx, tasi(cocukProfil(0), s, 540 - 470 * s + 30 * cik, 1620 - 1920 * s - 60 * cik, true), ix => fotoCiz(ix, OKUL, -80, 200, .8), { blur: 22, alpha: 1 - ss(seg(t, 27.3, 27.9)) });
  const ad = ss(seg(t, 27.6, 28.8));
  if (ad > 0) { const w = mk(W, H), wx = w.getContext('2d'); wx.drawImage(DIS, 0, 0); pozla(wx, tasi(anneProfil(0).p, .9, 60, 260, true), ix => fotoCiz(ix, GECE, -300, -120, 1.05), { blur: 40 });
    ctx.save(); ctx.globalAlpha = ad; ctx.drawImage(w, 0, 0); ctx.restore(); }
}
function s08(ctx, t, lt) {
  ctx.drawImage(DIS, 0, 0);
  const u = eo(seg(t, 29.2, 31.0)), z = lerp(1, 9, u), ox = 430, oy = 880;   // anne sola (oğluna) döner; başının içine girilir
  const P = zoom(tasi(anneProfil(0).p, .9, 60, 260, true), z, ox, oy);
  pozla(ctx, P, ix => {
    const s = lerp(.85, 1.0, ss(lt / 7.8)), x = 540 - 700 * s - 20 * lt, y = 1000 - 1150 * s;
    fotoCiz(ix, ANI, x, y, s, .6 + .6 * ss(seg(t, 32.7, 33.4)));
  }, { blur: lerp(40, 160, u), rim: lerp(.55, .3, u) });
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .35 * u; ctx.fillStyle = 'rgb(255,232,200)'; ctx.fillRect(0, 0, W, H); ctx.restore();   // sepya
}
function s09(ctx, t, lt) {
  ctx.drawImage(DIS, 0, 0);
  pozla(ctx, tasi(ogulProfil(1), .86, 120 - 12 * lt, 300), ix => fotoCiz(ix, SABAH, -100 - 8 * lt, -60, 1.05), { blur: 40 });
}
function s10(ctx, t, lt) { elSahnesi(ctx, t, lt, 'ogul', [40.55, 40.7]); }
function s11(ctx, t, lt) { aynaSahnesi(ctx, t, lt, GOZ_G, false); }
function s12(ctx, t, lt) {
  const isik = ss(seg(t, 45.8, 47.0));
  elSahnesi(ctx, t, lt + 2.5, 'ogul', [0, 0], isik);
  if (isik > 0) {   // kapı açılır: arkadan ışık dolar, iç ve dış görüntü ışıkta buluşur
    const gr = ctx.createRadialGradient(900, 500, 40, 900, 500, 1400 * isik + 100);
    gr.addColorStop(0, `rgba(255,253,248,${.95 * isik})`); gr.addColorStop(.6, `rgba(250,248,242,${.55 * isik})`); gr.addColorStop(1, 'rgba(250,248,242,0)');
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore();
    const E = el('ogul'); E.paralar.forEach(([x, y]) => para(ctx, 540 + (x - 540) * 1.05, 1200 + (y - 1200) * 1.05 - 14, 1, t));
  }
}
const SAHNELER = [[0, s01, 'acik'], [4.8, s02, 'acik'], [10.4, s03, 'acik'], [14.5, s04, 'koyu'], [19.1, s05, 'koyu'], [22.2, s06, 'koyu'],
  [25.7, s07, 'koyu'], [29.0, s08, 'koyu'], [36.8, s09, 'acik'], [39.3, s10, 'acik'], [41.8, s11, 'koyu'], [44.2, s12, 'acik']];
const GECIS = .45;

// ================= yazı: başlık ve altyazı =================
const REPLIK = [[0.3, 4.64, 'Annem, babam öldükten sonra da dolmuşta iki kişilik para verirdi.'], [4.8, 3.35, 'Bir sabah onunla bindim. Kendi paramı verdim.'], [8.0, 2.41, 'Annem yine iki kişilik uzattı.'],
  [10.5, 1.83, '“Babam için mi?” diye sordum.'], [12.7, 1.22, 'Cevap vermedi.'], [14.6, 3.31, 'Sonraki durakta okul çantalı bir çocuk bindi.'], [17.7, 1.54, 'Ceplerini yokladı.'],
  [19.2, 3.02, '“Abi, paramı evde unutmuşum. İneyim ben.”'], [22.4, 2.98, '“Otur oğlum. Seninki ödendi.”'], [25.8, 3.29, 'Çocuk okulun önünde inince annem bana döndü.'],
  [29.2, 3.66, '“Baban da senin yaşındayken bir sabah böyle binmiş.”'], [32.8, 3.78, '“Parasını kimin ödediğini ömrü boyunca öğrenemedi.”'], [37.0, 2.25, 'Yıllar sonra aynı hatta bindim.'],
  [39.3, 2.40, 'Şoföre iki kişilik para uzattım.'], [41.9, 1.97, '“Diğer yolcu nerede?” diye sordu.'], [44.4, 1.14, '“Daha binmedi.”']];
function sar(ctx, s, maxW) { const w = s.split(' '), L = []; let c = ''; for (const k of w) { const n = c ? c + ' ' + k : k; if (ctx.measureText(n).width > maxW && c) { L.push(c); c = k; } else c = n; } if (c) L.push(c); return L; }
function altyazi(ctx, t, koyu) {
  REPLIK.forEach(([b, d, s], i) => {
    const son = Math.min(Math.max(b + d + .6, b + 1.8), i < REPLIK.length - 1 ? REPLIK[i + 1][0] - .05 : DUR);
    const a = Math.min(ss(seg(t, b - .1, b + .2)), 1 - ss(seg(t, son - .25, son))); if (a <= 0) return;
    ctx.save(); ctx.font = 'italic 400 54px Newsreader'; const L = sar(ctx, s, 880), y0 = 330;
    const pool = ctx.createRadialGradient(470, y0 + 20, 10, 470, y0 + 20, 520); pool.addColorStop(0, koyu ? `rgba(6,8,10,${.5 * a})` : `rgba(255,255,252,${.45 * a})`); pool.addColorStop(1, koyu ? 'rgba(6,8,10,0)' : 'rgba(255,255,252,0)');
    ctx.save(); ctx.translate(470, y0 + 20); ctx.scale(1, .34); ctx.translate(-470, -(y0 + 20)); ctx.fillStyle = pool; ctx.fillRect(-100, y0 - 600, 1200, 1300); ctx.restore();
    ctx.fillStyle = koyu ? `rgba(241,234,223,${a})` : `rgba(34,32,30,${a})`;
    L.forEach((l, k) => ctx.fillText(l, 96, y0 + k * 66));
    ctx.restore();
  });
}
function baslik(ctx, t, koyu) {
  const a = Math.min(ss(seg(t, .1, .8)), 1 - ss(seg(t, 3.8, 4.6))) || ss(seg(t, 47.3, 48.2));
  if (a <= 0) return;
  ctx.save(); ctx.filter = `blur(${6 * (1 - a)}px)`; ctx.fillStyle = koyu ? `rgba(241,234,223,${.9 * a})` : `rgba(40,38,36,${.85 * a})`;
  ctx.font = '500 52px Newsreader'; ctx.letterSpacing = '12px'; ctx.fillText('SONRADAN ANLADIK', 96, 180);
  ctx.font = 'italic 400 32px Newsreader'; ctx.letterSpacing = '2px'; ctx.globalAlpha = .75; ctx.fillText('Bölüm 1 · İkinci Yolcu', 100, 232); ctx.restore();
}
function sonIslem(ctx, f) {   // yumuşak S eğrisi, soğuk gölge, vinyet, ince gren (karede sabit tohum)
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(70,80,92,.35)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  const v = ctx.createRadialGradient(W / 2, H * .5, H * .3, W / 2, H * .5, H * .78); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.5)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  const n = GREN[f % GREN.length]; ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .5; ctx.drawImage(n, 0, 0, W, H); ctx.restore();
}
let GREN = [];
function grenler() { for (let k = 0; k < 6; k++) { const c = mk(540, 960), x = c.getContext('2d'), id = x.createImageData(540, 960), r = mulberry(100 + k); for (let i = 0; i < id.data.length; i += 4) { const v = 128 + (r() - .5) * 60; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } x.putImageData(id, 0, 0); GREN.push(c); } }

// ================= kare =================
const A = mk(W, H), B = mk(W, H);
function sahneCiz(ctx, i, t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; SAHNELER[i][1](ctx, t, t - SAHNELER[i][0]); }
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-3);
  let i = 0; while (i + 1 < SAHNELER.length && t >= SAHNELER[i + 1][0]) i++;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  const sonraki = i + 1 < SAHNELER.length ? SAHNELER[i + 1][0] : 1e9, kalan = sonraki - t;
  sahneCiz(g, i, t);
  if (kalan < GECIS) {   // ekran karışımlı çözülme (stil kuralı: düz crossfade değil)
    const k = ss(1 - kalan / GECIS), bx = B.getContext('2d'); sahneCiz(bx, i + 1, t);
    g.save(); g.globalAlpha = 1 - k * .6; g.globalCompositeOperation = 'source-over'; g.restore();
    const ax = A.getContext('2d'); ax.setTransform(1, 0, 0, 1, 0, 0); ax.globalAlpha = 1; ax.globalCompositeOperation = 'source-over'; ax.fillStyle = '#000'; ax.fillRect(0, 0, W, H);
    ax.globalAlpha = 1 - k; ax.drawImage(cv, 0, 0); ax.globalCompositeOperation = 'screen'; ax.globalAlpha = k; ax.drawImage(B, 0, 0);
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.drawImage(A, 0, 0);
  }
  const koyu = SAHNELER[kalan < GECIS / 2 ? Math.min(i + 1, SAHNELER.length - 1) : i][2] === 'koyu';
  baslik(g, t, koyu); altyazi(g, t, koyu);
  sonIslem(g, Math.round(t * 30));
}

// ================= HyperFrames + yerel render kancaları =================
function kur() {
  DIS = disariSafak(); IC = disariIc(); GECE = sehir('gece', 9); SABAH = sehir('sabah', 21); OKUL = sehir('okul', 33);
  GOZ_Y = gozler('yasli'); GOZ_G = gozler('genc'); ANI = ani(); grenler();
}
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
const saat = { t: 0 };
tl.to(saat, { t: DUR, duration: DUR, ease: 'none', onUpdate: () => ciz(saat.t) }, 0);
kur();   // görüntü varlıkları yüklenir yüklenmez kurulur (yazı tipleri yalnızca yazı için beklenir)
let hazir = false, bekleyen = null;
const ciz = t => { if (hazir) renderAt(t); else bekleyen = t; };
window.addEventListener('hf-seek', e => ciz(e.detail.time));
window.renderFrame = f => { renderAt(f / 30); return true; };
Promise.all([document.fonts.load('italic 400 54px Newsreader'), document.fonts.load('500 52px Newsreader')]).then(() => {
  hazir = true; renderAt(bekleyen ?? 0); window.__timelines.main = tl; window.ready = true;
});
})();
