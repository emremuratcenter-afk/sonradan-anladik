"""Bolum 01 · kodla sentezlenmis piyano (muzik) ve dolmus ambiyansi (efekt). 48 kHz stereo WAV.
Cikti: OpenMontage projesinin assets/music/piyano.wav ve assets/audio/ambiyans.wav dosyalari.
Calistirma: python3 bolumler/01-ikinci-yolcu/openmontage/muzik_ambiyans.py <OpenMontage proje klasoru>"""
import sys, wave, numpy as np
from pathlib import Path
from scipy.signal import lfilter, butter

SR, DUR = 48000, 48.6
N = int(SR * DUR); T = np.arange(N) / SR
rng = np.random.default_rng(7)
PROJ = Path(sys.argv[1])

def yaz(path, st):
    path.parent.mkdir(parents=True, exist_ok=True)
    pcm = (np.clip(st, -1, 1) * 32767).astype(np.int16)
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
def lp(x, fc, o=2): b, a = butter(o, fc / (SR / 2)); return lfilter(b, a, x)
def hp(x, fc, o=2): b, a = butter(o, fc / (SR / 2), 'high'); return lfilter(b, a, x)
def env(t0, t1, f=.4): return np.clip((T - t0) / f, 0, 1) * np.clip((t1 - T) / f, 0, 1)
mf = lambda m: 440 * 2 ** ((m - 69) / 12)

# ---------------- PIYANO: inharmonik kismi tonlar, cekic gurultusu, iki tel detune, sustain bitince birakma ----------------
def nota(m, dur, vel, kutu=False):
    f = mf(m); L = int(SR * (dur + 2.5)); t = np.arange(L) / SR
    B = .0004 if not kutu else .00005; s = np.zeros(L)
    for k in range(1, 9 if not kutu else 5):
        fk = k * f * np.sqrt(1 + B * k * k)
        if fk > 9000: break
        dec = (0.9 + 0.55 * k) * (f / 440) ** .35 * (2.2 if kutu else 1)
        amp = (1 / k ** (1.25 if not kutu else 2.2))
        for det in (-.0007, .0007):
            s += amp * np.sin(2 * np.pi * fk * (1 + det) * t + k) * np.exp(-t * dec) * .5
    s *= np.clip(t / .004, 0, 1)
    rel = np.clip(1 - (t - dur) / .35, 0, 1); s *= rel                           # pedal birakma
    ham = lp(rng.standard_normal(L), 2500) * np.exp(-t * 60) * .05; s += ham
    return s * vel
def reverb(x, mix=.28):
    y = np.zeros_like(x)
    for d, g in [(1557, .84), (1617, .83), (1491, .82), (1422, .81)]:
        a = np.zeros(d + 1); a[0] = 1; a[-1] = -g; y += lfilter([1], a, x)
    for d, g in [(225, .7), (556, .7)]:
        b = np.zeros(d + 1); b[0] = -g; b[-1] = 1; a = np.zeros(d + 1); a[0] = 1; a[-1] = -g; y = lfilter(b, a, y)
    return x * (1 - mix) + lp(y, 5000) * mix * .25
P = np.zeros(N)
def cal(at, m, dur, vel, kutu=False):
    s = nota(m, dur, vel, kutu); i = int(at * SR); j = min(N, i + len(s)); P[i:j] += s[: j - i]
# A motifi (acilis): la fa mi re
for at, m, d, v in [(1.0, 69, 1.4, .5), (1.8, 65, 1.4, .44), (2.6, 64, 1.4, .42), (3.4, 62, 3.0, .5)]: cal(at, m, d, v)
cal(3.4, 50, 3.6, .28); cal(3.4, 57, 3.4, .18)
# "iki kisilik uzatti": motif daha kisik, do'ya cozulmeden
for at, m, d, v in [(8.0, 69, 1.1, .38), (8.6, 65, 1.1, .33), (9.2, 64, 1.1, .32), (9.8, 60, 2.6, .38)]: cal(at, m, d, v)
cal(9.8, 48, 3.0, .22)
# durak ve cocuk: seyrek, alcak, gergin
for at, m, d, v in [(14.6, 57, 2.6, .26), (17.4, 53, 2.6, .24), (20.2, 55, 2.0, .26)]: cal(at, m, d, v)
# "Otur oglum. Seninki odendi.": sicak akor (fa majör)
for i, m in enumerate([53, 60, 65, 69]): cal(22.5 + i * .05, m, 3.0, .28 if m > 55 else .24)
cal(25.9, 57, 2.6, .22)
# ani (sepya): muzik kutusu tinisi, yuksek motif
for i, (m, d) in enumerate([(74, .5), (77, .5), (81, .5), (79, .5), (77, .8), (76, .5), (74, .5), (73, .7), (74, 1.8)]):
    cal(29.4 + [0, .6, 1.2, 1.8, 2.4, 3.3, 3.9, 4.6, 5.4][i], m, d, .26, kutu=True)
cal(29.4, 50, 3.8, .2); cal(33.3, 46, 3.6, .2)
# yillar sonra: A motifi geri doner
for at, m, d, v in [(37.0, 69, 1.4, .46), (37.8, 65, 1.4, .42), (38.6, 64, 1.4, .4), (39.4, 62, 2.2, .44)]: cal(at, m, d, v)
cal(39.4, 50, 2.4, .24)
cal(41.95, 57, 1.9, .22)                                                       # soru
# final: kapi acilinca re majör acilir ve tutulur
for i, m in enumerate([38, 50, 57, 62, 66, 69, 74]): cal(45.9 + i * .07, m, 2.7, .34 if m > 45 else .26)
P = reverb(P); P = lp(P, 7000)
P *= np.clip(T / .3, 0, 1) * np.clip((DUR - T) / .9, 0, 1)
P /= np.abs(P).max() / .7
yaz(PROJ / 'assets/music/piyano.wav', np.stack([P, np.roll(P, 120) * .97], 1))

# ---------------- AMBIYANS: motor, yol, para, kapi, ani cizirtisi, finalde disarisi ----------------
brown = np.cumsum(rng.standard_normal(N)); brown = hp(brown, .5, 1); brown /= np.abs(brown).max()
hum = lp(brown, 180) * 2.2 + .22 * np.sin(2 * np.pi * 52 * T + .6 * np.sin(2 * np.pi * .7 * T))
gidis = np.ones(N)
for a, b in [(14.4, 19.3), (25.8, 29.0)]: gidis -= env(a, b, .6) * .55       # duraklarda rolanti
yol = lp(rng.standard_normal(N), 900) * .35 * gidis
ani = env(29.0, 36.8, .5)
A = (hum * (.6 + .4 * gidis) + yol) * (1 - .7 * ani)
cizirti = (rng.random(N) > .9993) * rng.standard_normal(N) * .5
A += lp(cizirti, 3000) * ani * 2
A *= .22
def ekle(s, at, g=1.):
    i = int(at * SR); j = min(N, i + len(s)); A[i:j] += s[: j - i] * g
def para(f1=2350, f2=3720, d=.45):
    t = np.arange(int(SR * d)) / SR
    return (np.sin(2 * np.pi * f1 * t) + .6 * np.sin(2 * np.pi * f2 * t) + .3 * np.sin(2 * np.pi * 5100 * t)) * np.exp(-t * 11)
def kapi(d=.9, kapan=False):
    m = int(SR * d); t = np.arange(m) / SR
    s = lp(rng.standard_normal(m), 1400) * np.sin(np.pi * t / d) ** .6 * 1.6
    k = int(SR * .12); t2 = np.arange(k) / SR; th = np.sin(2 * np.pi * 90 * t2) * np.exp(-t2 * 30) * 1.2
    s[-k:] += th * (1 if kapan else .6)
    return s
for at, g in [(1.45, .32), (1.6, .26), (5.8, .28), (8.35, .3), (8.5, .25), (40.55, .3), (40.7, .25)]: ekle(para(2350 + 200 * np.sin(at)), at, g)
ekle(kapi(1.0), 14.6, .9); ekle(kapi(.9), 26.0, .8); ekle(kapi(.9, True), 28.2, .8); ekle(kapi(1.2), 45.8, 1.0)
disari = env(45.9, 48.6, .5)
kus = sum(np.sin(2 * np.pi * (3200 + 600 * np.sin(2 * np.pi * 7 * T)) * T) * (np.sin(2 * np.pi * r * T) > .97) for r in (1.3, 1.9))
A += (lp(rng.standard_normal(N), 600) * .18 + kus * .04) * disari
A *= np.clip(T / .4, 0, 1) * np.clip((DUR - T) / .7, 0, 1)
A /= np.abs(A).max() / .6
yaz(PROJ / 'assets/audio/ambiyans.wav', np.stack([A, A * .96 + np.roll(A, 240) * .04], 1))
print('piyano.wav + ambiyans.wav', DUR)
