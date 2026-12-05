// Sonradan Anladık · Bölüm 06 "Gecenin Bu Saatinde" · cel, sessiz. Standart: .claude/skills/sonradan-anladik/stil-rehberi.md
// Hz. Ömer ve Abdurrahman bin Avf yüzsüz (arkadanYolcu). Şimdilik anahtar kare: gece Medine sokağı, sesin geldiği ev.
const SURE = 6;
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
function sAnahtar(t) {
  kam(lerp(1.04, 1.1, ease(cl(t / 6))), 560, 1100);
  ctx.drawImage(MEDINE, 0, 0);
  pencere(t);
  sesDalgasi(t, PENCERE[0], PENCERE[1]);
  const Lp = isik(420, 1100, PENCERE[0], PENCERE[1]);
  arkadanYolcu({ ...ABDURRAHMAN, x: 560, y: 1150, k: .44, L: Lp, egim: .04 });
  arkadanYolcu({ ...OMER, x: 340, y: 1110, k: .5, L: Lp, egim: .05 });
}
const SAHNELER = [{ a: 0, b: 6, f: sAnahtar, y: 560, ton: 'rgba(120,140,220,.12)' }];
const SATIRLAR = [[.4, 3.4, 'Bir evden yükselen sesler duydular.', ['SESLER']]];
bolumKur({ sure: SURE, sahneler: SAHNELER, satirlar: SATIRLAR, boya: () => { boyaMedine(); } });
