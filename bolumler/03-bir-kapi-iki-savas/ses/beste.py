"""Bölüm 03 "Bir Kapı, İki Savaş" · özgün beste, tamamen kodla (telifsiz). Sevdalinka/Sefarad havası: D Hicaz (G armonik minör) motifi,
piyano + yaylılar + ud (Karplus-Strong) + alçak dem + yumuşak def; sonda Sol majöre açılış. 48 kHz stereo WAV.
Dönüm noktaları DONUM sözlüğünde (saniye); seslendirme gelince yalnız bunlar kaydırılır:
  python3 bolumler/03-bir-kapi-iki-savas/ses/beste.py [donum.json]   -> bolumler/03-bir-kapi-iki-savas/ses/muzik.wav
"""
import sys, json, wave, numpy as np
from pathlib import Path
from scipy.signal import lfilter, butter, fftconvolve

DONUM = {'belge': 5.2, 'saray': 9.0, 'kapi': 14.0, 'hayatta': 18.2, 'cozum': 20.4, 'mektup': 20.6, 'onur': 25.0, 'ofis': 29.8,
         'hava': 37.0, 'ogul': 41.2, 'imza': 48.3, 'son': 50.0}
if len(sys.argv) > 1: DONUM.update(json.load(open(sys.argv[1])))
SR = 48000; N = int(SR * DONUM['son']); rng = np.random.default_rng(3)
L = np.zeros(N); R = np.zeros(N)
mf = lambda m: 440 * 2 ** ((m - 69) / 12)
def lp(x, fc, o=2): b, a = butter(o, fc / (SR / 2)); return lfilter(b, a, x)
def koy(sig, t0, pan=0.0, g=1.0):
    i = int(t0 * SR)
    if i >= N: return
    s = sig[:N - i] * g
    L[i:i + len(s)] += s * np.sqrt((1 - pan) / 2); R[i:i + len(s)] += s * np.sqrt((1 + pan) / 2)

# ---------- çalgılar ----------
def piyano(m, dur, vel=.5):
    f = mf(m); n = int(SR * (dur + 2.2)); t = np.arange(n) / SR; s = np.zeros(n)
    for k in range(1, 9):
        fk = k * f * np.sqrt(1 + .0004 * k * k)
        if fk > 9000: break
        dec = (.9 + .55 * k) * (f / 440) ** .35
        for det in (-.0007, .0007): s += (1 / k ** 1.25) * np.sin(2 * np.pi * fk * (1 + det) * t + k) * np.exp(-t * dec) * .5
    s *= np.clip(t / .004, 0, 1) * np.clip(1 - (t - dur) / .4, 0, 1)
    s += lp(rng.standard_normal(n), 2500) * np.exp(-t * 60) * .04
    return s * vel
def yayli(m, dur, vel=.25, atak=1.0, birak=1.4):
    f = mf(m); n = int(SR * (dur + birak)); t = np.arange(n) / SR; s = np.zeros(n)
    vib = 1 + .003 * np.sin(2 * np.pi * 5.2 * t + m)
    for det in (-.004, 0, .004):
        ph = 2 * np.pi * f * (1 + det) * np.cumsum(vib) / SR
        for k in range(1, 9): s += np.sin(k * ph) / k * (.7 if k > 1 else 1)
    s = lp(s, min(3200, f * 6)) / 6
    e = np.clip(t / atak, 0, 1) * np.clip(1 - (t - dur) / birak, 0, 1)
    return s * e * vel
def ud(m, dur=1.6, vel=.5):
    f = mf(m); p = int(SR / f); n = int(SR * dur)
    buf = lp(rng.standard_normal(p), 3000); out = np.zeros(n); b = buf.copy(); j = 0
    for i in range(n):
        out[i] = b[j]; nj = (j + 1) % p; b[j] = .996 * .5 * (b[j] + b[nj]); j = nj
    out = lp(out, 2600) * np.clip(1 - (np.arange(n) / SR - dur + .3) / .3, 0, 1)
    return out / (np.abs(out).max() + 1e-9) * vel
def def_(vel=.3):
    n = int(SR * .5); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * (52 + 50 * np.exp(-t * 30)) * t) * np.exp(-t * 9) + lp(rng.standard_normal(n), 900) * np.exp(-t * 40) * .3
    return s * vel

# ---------- armoni ve motif (D Hicaz = G armonik minörün 5. derecesi) ----------
AK = {'Gm': [55, 58, 62], 'D': [50, 54, 57], 'Cm': [48, 51, 55], 'Eb': [51, 55, 58], 'Bb': [46, 50, 53], 'D7': [50, 54, 57, 60],
      'G': [55, 59, 62], 'C': [48, 52, 55], 'Em': [52, 55, 59]}
MOTIF = [(69, 1), (70, .5), (69, .5), (67, 1), (66, .5), (67, .5), (69, 2)]          # A Bb A G F# G A
CEVAP = [(72, 1), (70, .5), (69, .5), (67, 1), (66, .5), (63, .5), (62, 2)]           # C Bb A G F# Eb D
MAJOR = [(74, 1), (76, .5), (74, .5), (71, 1), (69, .5), (71, .5), (74, 1.5), (79, 2.5)]  # D E D B A B D G
def melodi(dizi, t0, cal, kaydir=0, hiz=1.0, **k):
    t = t0
    for m, d in dizi:
        cal(m + kaydir, d * hiz, t, **k); t += d * hiz
    return t
P = lambda m, d, t, vel=.42, pan=-.15: koy(piyano(m, d, vel), t, pan)
U = lambda m, d, t, vel=.5, pan=.35: koy(ud(m, max(1.2, d + .6), vel), t, pan)
def ped(ak, t0, t1, vel=.22, kaydir=0, atak=1.0):
    for m in AK[ak]: koy(yayli(m + kaydir, t1 - t0, vel, atak), t0, pan=(m % 3 - 1) * .4)
def akor_piyano(ak, t, vel=.3, kaydir=-12): [koy(piyano(m + kaydir, 1.8, vel), t + i * .04, -.2) for i, m in enumerate(AK[ak])]
def sirala(t0, t1, aklar):
    d = (t1 - t0) / len(aklar); return [(a, t0 + i * d, t0 + (i + 1) * d) for i, a in enumerate(aklar)]
C = DONUM

# A · 1999 ofis + belge: yalnız piyano; belge sepyaya dönerken yaylılar kabarır
for a, t0, t1 in sirala(0, C['belge'], ['Gm', 'D', 'Gm']): koy(piyano(AK[a][0] - 12, t1 - t0, .38), t0 + .05, -.3)
melodi(MOTIF, .6, P, vel=.36)
for a, t0, t1 in sirala(C['belge'], C['saray'], ['Cm', 'D']):
    ped(a, t0, t1 + .6, vel=.16 + .12 * (t0 - C['belge']) / max(.1, C['saray'] - C['belge']), atak=1.6); koy(piyano(AK[a][0] - 12, t1 - t0, .3), t0, -.3)
melodi(CEVAP, C['belge'] + .4, P, vel=.3, hiz=.9)

# B · 1940'lar Saraybosna gecesi: dem (D2+A2), ud motifi alçakta, kalp atışı gibi def, Eb gerilimi
koy(yayli(38, C['kapi'] - C['saray'] + 1, .2, 1.5), C['saray'], 0); koy(yayli(45, C['kapi'] - C['saray'] + 1, .12, 1.5), C['saray'], .2)
melodi(MOTIF, C['saray'] + .3, U, kaydir=-12, hiz=.62, vel=.55)
t = C['saray']
while t < C['kapi'] - .2: koy(def_(.32), t, -.1); koy(def_(.18), t + .32, -.1); t += 1.0
koy(yayli(63, 2.2, .1, 1.2), C['kapi'] - 2.4, .4)

# C · kapı, saklanış; "hayatta kaldı"da müzik susar, sonra sıcak çözülme
for a, t0, t1 in sirala(C['kapi'], C['hayatta'], ['Gm', 'Cm', 'D']): ped(a, t0, t1, vel=.2); koy(piyano(AK[a][0] - 12, t1 - t0, .32), t0, -.3)
melodi(MOTIF, C['kapi'] + .5, P, kaydir=12, vel=.26, hiz=.85)
ped('D', C['hayatta'], C['cozum'], vel=.08, atak=.6)
akor_piyano('G', C['cozum'], .3, kaydir=0); ped('G', C['cozum'], C['mektup'] + 1.2, vel=.16, atak=.4)

# D · mektup ve onur: majör akorlar, piyano arpejleri, yaylı karşı ezgi; onurda kabarma
DD = sirala(C['mektup'], C['ofis'], ['Eb', 'Bb', 'Cm', 'D'])
for i, (a, t0, t1) in enumerate(DD):
    ped(a, t0, t1, vel=.18 + (.08 if t0 >= C['onur'] - .5 else 0)); koy(piyano(AK[a][0] - 12, t1 - t0, .32), t0, -.3)
    tt = t0
    while tt < t1 - .1:
        for j, m in enumerate(AK[a] + [AK[a][1] + 12]):
            if tt + j * .5 < t1: koy(piyano(m + 12, .6, .2), tt + j * .5, -.1 + j * .1)
        tt += 2.0
for (m, d), t0 in zip([(79, 2), (77, 2), (75, 2), (74, 2)], [x[1] for x in DD]): koy(yayli(m, (C['ofis'] - C['mektup']) / 4, .1, 1.2), t0, .3)

# E · 1999 ve yardım: motif uda döner, nabız sekizlikleri, havalimanına doğru crescendo
EE = sirala(C['ofis'], C['ogul'], ['Gm', 'Eb', 'Cm', 'D', 'Gm', 'D7'])
for a, t0, t1 in EE:
    k = (t0 - C['ofis']) / (C['ogul'] - C['ofis'])
    ped(a, t0, t1, vel=.16 + .16 * k); koy(piyano(AK[a][0] - 12, t1 - t0, .34), t0, -.3)
    if t0 >= C['hava'] - 2.5:
        tt = t0
        while tt < t1 - .05: koy(piyano(AK[a][0], .4, .14 + .12 * k), tt, .1); tt += .5
melodi(MOTIF, C['ofis'] + .4, U, vel=.45)
melodi(CEVAP, C['ofis'] + 4.6, U, vel=.42)
melodi(MOTIF, C['hava'] + .2, P, kaydir=12, vel=.34, hiz=.8)

# F · "Mira'nın oğluydu": Sol majöre açılış, motif majör, sönüş
FF = sirala(C['ogul'], C['son'], ['G', 'C', 'Em', 'D', 'G'])
for a, t0, t1 in FF: ped(a, t0, t1 + .8, vel=.26, atak=.8); koy(piyano(AK[a][0] - 12, t1 - t0, .34), t0, -.3)
akor_piyano('G', C['ogul'], .42, kaydir=0)
melodi(MAJOR, C['ogul'] + .6, P, vel=.4, hiz=.95)
koy(yayli(74, C['son'] - C['ogul'], .1, 2.0), C['ogul'], .3); koy(yayli(43, C['son'] - C['ogul'], .16, 1.5), C['ogul'], 0)

# ---------- oda yankısı, sönüş, normalizasyon ----------
def yanki(x, sure=2.6, mix=.3, seed=1):
    n = int(SR * sure); r = np.random.default_rng(seed); ir = r.standard_normal(n) * np.exp(-np.arange(n) / SR * 3.2); ir = lp(ir, 5000)
    return x * (1 - mix) + fftconvolve(x, ir)[:len(x)] / np.sqrt((ir ** 2).sum()) * mix * .5
L = yanki(L, seed=1); R = yanki(R, seed=2)
t = np.arange(N) / SR
son = np.clip(1 - (t - C['imza']) / (C['son'] - C['imza']), 0, 1) ** 1.5; L *= son; R *= son
L *= np.clip(t / .3, 0, 1); R *= np.clip(t / .3, 0, 1)
tepe = max(np.abs(L).max(), np.abs(R).max()); L /= tepe / .7; R /= tepe / .7
cikti = Path(__file__).with_name('muzik.wav')
with wave.open(str(cikti), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.stack([L, R], 1).clip(-1, 1) * 32767).astype(np.int16).tobytes())
print(cikti, round(N / SR, 2), 'sn')
