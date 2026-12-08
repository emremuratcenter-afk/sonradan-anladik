// Sonradan Anladık · STANDART BÖLÜM İSKELETİ. Bölüm 03'ten itibaren bütün bölümler bunu kullanır; değerleri değiştirmek
// patron onayı ister (tüm seri aynı görünmeli). Sıra: cel.js -> insan.js -> bolum.js -> bölümün sahneler.js'i.
// Sağladıkları: tuval ve ctx, kam(), isik(), plaka(), son() (bloom + vinyet + sıcak ton + gren), satir() (kelime kelime altyazı
// grupları), imza() (kapanış "Sonradan Anladık"), bolumKur({ sure, sahneler, satirlar, boya }).
const W = 1080, H = 1920, FPS = 30;
const cv = document.getElementById('c'), ANA = cv.getContext('2d');
let ctx = ANA;
let GREN, BLOOM;

// Kamera: s yakınlaştırma (>=1), (cx, cy) bakılan nokta; kadraj dışına taşmayacak şekilde sınırlanır.
function kam(s, cx, cy, sars = [0, 0]) { cx = cl(cx, 540 / s, 1080 - 540 / s); cy = cl(cy, 960 / s, 1920 - 960 / s); ctx.setTransform(s, 0, 0, s, 540 - cx * s + sars[0], 960 - cy * s + sars[1]); }
const isik = (x, y, lx, ly) => { const l = Math.hypot(lx - x, ly - y); return [(lx - x) / l, (ly - y) / l]; };
function plaka() { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; }

// Son işlem (her karede, sahneden sonra): parlak bölgelerden bloom, isteğe bağlı sepya, vinyet, yumuşak ışık tonu, film greni.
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

// Altyazı grupları: 3 harf ve altı kelimeler sonrakine bağlanır (grup <= 15 harf); süre harf sayısıyla orantılı; sarı = kilit kelime.
// kelimeler (isteğe bağlı): her kelimenin seslendirmedeki başlangıç saniyesi; verilirse grup o kelimenin söylendiği an çıkar.
// Altyazı sansürü (patron kararı): algoritmanın takıldığı hassas kelimelerde bir harf yıldızla gizlenir (ÖLÜM → ÖL*M).
// Yalnız ekrandaki yazıyı değiştirir; kelime sayısı ve zamanlama aynı kalır. Yeni kelime gerekirse bu listeye eklenir.
const SANSUR = [[/ÖLÜ/g, 'ÖL*'], [/ÖLDÜ/g, 'ÖLD*'], [/İNTİHAR/g, 'İNT*HAR'], [/CİNAYET/g, 'CİN*YET'], [/KATİL/g, 'KAT*L'],
  [/SİLAH/g, 'S*LAH'], [/BOMBA/g, 'B*MBA'], [/SAVAŞ/g, 'SAV*Ş'], [/CESET/g, 'CES*T'], [/KATLİAM/g, 'KATL*AM']];
const sansur = w => SANSUR.reduce((x, [r, y]) => x.replace(new RegExp('(?<![A-ZÇĞIİÖŞÜ])' + r.source, 'g'), y), w);
function satir(metin, a, b, sarilar = [], kelimeler = null) {
  const ks = metin.replace(/Hz\./g, 'Hz§').replace(/[,.]/g, '').replace(/Hz§/g, 'Hz.').split(/\s+/).filter(Boolean), gr = [], ilk = [];
  for (let i = 0; i < ks.length; i++) { ilk.push(i); let w = ks[i]; while (w.split(' ').pop().length <= 3 && i + 1 < ks.length && (w + ' ' + ks[i + 1]).length <= 15) w += ' ' + ks[++i]; gr.push(sansur(w.toLocaleUpperCase('tr-TR'))); }
  sarilar = sarilar.map(sansur);
  const sari = w => sarilar.some(s => w.includes(s)) ? 1 : 0;
  if (kelimeler && kelimeler.length === ks.length) return gr.map((w, i) => [w, kelimeler[ilk[i]], i + 1 < gr.length ? kelimeler[ilk[i + 1]] : b, sari(w)]);
  const ag = gr.map(w => w.length + 4), top = ag.reduce((x, y) => x + y, 0);
  let t = a; return gr.map((w, i) => { const d = (b - a) * ag[i] / top, g = [w, t, t + d, sari(w)]; t += d; return g; });
}

// Kapanış imzası: son sahnede bas saniyesinden itibaren koyulaşan perde + "Sonradan Anladık" + sarı çizgi (+ varsa kaynak satırı).
function imza(tl, bas, kaynak) {
  const im = ss(bas, bas + .6, tl);
  if (im <= 0) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(14,8,10,${im * .8})`; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = im; ctx.font = 'italic 400 92px Newsreader'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFE2B0'; ctx.fillText('Sonradan Anladık', 540, 940);
  ctx.globalAlpha = im * .7; ctx.fillStyle = '#FFC53A'; ctx.fillRect(440, 1010, 200, 3);
  if (kaynak) { ctx.globalAlpha = im * .85; ctx.font = 'italic 400 44px Newsreader'; ctx.fillStyle = '#E8D2B0'; ctx.fillText(kaynak, 540, 1078); }
  ctx.restore();
}

// sahneler: [{ a, b, f(tl), y (altyazı yüksekliği), ton, sepyaF(tl), beyazGiris (sn), beyazCikis (sn) }]
// satirlar: [[başlangıç, bitiş, 'cümle', ['SARI', ...], (kelime başlangıçları)], ...]   boya(): plakaları bir kez boyar.   kaynak: imza altındaki kaynak (ör. ayet).
// ?altyazisiz: kapak/afiş için temiz kare (altyazı ve imza çizilmez).
const ALTYAZISIZ = location.search.includes('altyazisiz');
function bolumKur({ sure, sahneler, satirlar, boya, kaynak }) {
  const ALTYAZI = satirlar.flatMap(([a, b, m, s, k]) => satir(m, a, b, s || [], k));
  const ciz = t => {
    const S = sahneler.find(s => t >= s.a && t < s.b) || sahneler[sahneler.length - 1];
    const tl = t - S.a, d = S.b - S.a;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    S.f(tl);
    son(t, { ton: S.ton, sepya: S.sepyaF ? S.sepyaF(tl) : 0 });
    const beyaz = Math.max(S.beyazGiris ? 1 - ss(0, S.beyazGiris, tl) : 0, S.beyazCikis ? ss(d - S.beyazCikis, d, tl) : 0);
    if (beyaz > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,240,215,${beyaz})`; ctx.fillRect(0, 0, W, H); }
    if (ALTYAZISIZ) return;
    altyazi(t, ALTYAZI.filter(g => g[1] >= S.a - .01 && g[1] < S.b), S.y);
    if (S === sahneler[sahneler.length - 1]) imza(tl, d - 1.7, kaynak);
  };
  window.DURATION = sure;
  window.ALTYAZI_SATIRLARI = satirlar;
  const fontlar = [new FontFace('Montserrat', 'url(../../../assets/fonts/Montserrat-BlackItalic.ttf)', { style: 'italic', weight: '900' }),
    new FontFace('Newsreader', 'url(../../../assets/fonts/Newsreader-Italic.ttf)', { style: 'italic', weight: '400' }),
    new FontFace('FiraSans', 'url(../../../assets/fonts/FiraSans-Bold.ttf)', { weight: '700' })];
  Promise.all(fontlar.map(f => f.load().then(x => document.fonts.add(x)))).then(() => {
    GREN = grenKatmani(99); BLOOM = document.createElement('canvas'); BLOOM.width = 270; BLOOM.height = 480;
    boya();
    window.renderFrame = f => ciz(f / FPS);
    ciz(0); window.ready = true;
  });
}
