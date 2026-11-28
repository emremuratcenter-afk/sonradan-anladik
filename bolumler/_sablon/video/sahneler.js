// Sonradan Anladık · Bölüm NN "BÖLÜM ADI" · cel, sessiz. Standart: .claude/skills/sonradan-anladik/stil-rehberi.md
// Ortak iskelet assets/lib/bolum.js (kam, isik, plaka, son, satir, imza, bolumKur); çizim: cel.js + insan.js.
const SURE = 10;
let ARKA;

function boyaArka() {
  const [c, b] = plaka();
  const g = b.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2A3050'); g.addColorStop(1, '#6A4A3A'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  ARKA = c;
}

function s01(t) {
  kam(lerp(1, 1.06, ease(cl(t / 10))), 540, 1000);
  ctx.drawImage(ARKA, 0, 0);
  insan({ kadin: 1, tamBoy: 1, x: 540, y: 900, k: .6, L: isik(540, 900, 900, 400), kumas: ['#5E4E5A', '#32283A', '#A894A8'], yaka: 'palto', agiz: -1,
    kollar: [{ ust: [-150, 200, -170, 380, 40, 32], alt: [-170, 380, -150, 540, 32, 26], el: [-150, 550] }, { ust: [150, 200, 170, 380, 40, 32], alt: [170, 380, 150, 540, 32, 26], el: [150, 550] }] });
}

const SAHNELER = [{ a: 0, b: 10, f: s01, y: 600 }];
const SATIRLAR = [[.3, 6, 'Örnek cümle buraya gelir.', ['CÜMLE']]];
bolumKur({ sure: SURE, sahneler: SAHNELER, satirlar: SATIRLAR, boya: () => { boyaArka(); } });
