"""Konsept 2 · Bölüm 01 "Kağıt Uçak" · müzik + ses efektleri (tamamen sentez, telifsiz).

Kullanım (proje kökünden):
    python konsept-2/01-kagit-ucak/muzik_uret.py        -> konsept-2/01-kagit-ucak/ses.wav

Zamanlar index.html ile birebir aynıdır (13,4 sn):
  1,30 sol atış · 2,75 sağ atış · ~3,45 / ~4,90 uçaklar düşer · 6,0-6,3 yeni uçaklar belirir
  7,20 ikisi aynı anda atar · 8,15 uçaklar buluşur · 8,15-9,15 ışık damlası düşer, köprü birleşir
  9,45-11,50 6 adım · 11,55 el sıkışma · 13,05+ kapanış
Müzik: La minör (hüzün) -> Do majör (çözülme). Buluşma anı akor değişimiyle çakışır.
"""
import pathlib, wave
import numpy as np

SR = 44100
DUR = 13.4
N = int(SR * DUR)
rng = np.random.default_rng(11)
dry = np.zeros((2, N))
send = np.zeros(N)  # reverb gönderimi


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def tt(d):
    return np.arange(int(d * SR)) / SR


def put(sig, t0, pan=0.0, g=1.0, rv=0.3):
    i = int(round(t0 * SR))
    if i >= N or i < 0:
        return
    s = sig[: N - i]
    th = (pan + 1) * np.pi / 4
    dry[0, i:i + len(s)] += s * g * np.cos(th)
    dry[1, i:i + len(s)] += s * g * np.sin(th)
    send[i:i + len(s)] += s * g * rv


def bandnoise(d, lo, hi):
    n = rng.standard_normal(int(d * SR))
    F = np.fft.rfft(n)
    fr = np.fft.rfftfreq(len(n), 1 / SR)
    m = ((fr > lo) & (fr < hi)).astype(float)
    x = np.fft.irfft(F * m, len(n))
    return x / (np.abs(x).max() + 1e-9)


# ---------------- enstrümanlar ----------------
def pad(midis, d, amp):
    t = tt(d)
    out = np.zeros_like(t)
    for m in midis:
        f = mtof(m)
        for det in (-0.004, 0.0, 0.004):
            ff = f * (1 + det)
            out += np.sin(2 * np.pi * ff * t) + 0.3 * np.sin(2 * np.pi * 2 * ff * t) + 0.12 * np.sin(2 * np.pi * 3 * ff * t)
    a = np.minimum(1, t / 1.0) ** 2
    r = np.clip(np.minimum(1, (d - t) / 1.2), 0, 1) ** 2
    trem = 1 + 0.04 * np.sin(2 * np.pi * 0.23 * t)
    return out * a * r * trem * amp / (len(midis) * 3)


def pluck(m, d=1.8, amp=0.2):
    f = mtof(m)
    t = tt(d)
    out = np.zeros_like(t)
    for h, (a, dec) in enumerate([(1, 2.0), (0.45, 3.2), (0.22, 4.8), (0.1, 7.0)], start=1):
        out += a * np.sin(2 * np.pi * f * h * t) * np.exp(-dec * t)
    click = np.exp(-t * 400) * rng.standard_normal(len(t)) * 0.05
    return (out * np.minimum(1, t / 0.004) + click) * amp


def bell(m, d=3.0, amp=0.2):
    f = mtof(m)
    t = tt(d)
    idx = 3.5 * np.exp(-3.0 * t)
    out = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * 3.5 * t)) * np.exp(-1.5 * t)
    out += 0.4 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-2.5 * t)
    return out * np.minimum(1, t / 0.003) * amp


def whoosh(d=0.5, lo=900, hi=4200, amp=0.25, up=False):
    t = tt(d)
    n = bandnoise(d, lo, hi)
    env = np.sin(np.pi * t / d) ** 2
    fr = 900 + 1500 * (t / d if up else 1 - t / d)
    sweep = np.sin(2 * np.pi * np.cumsum(fr) / SR) * 0.15 * env
    return (n * env * 0.8 + sweep) * amp


def glide(d, f0, f1, amp=0.03):
    t = tt(d)
    f = f0 + (f1 - f0) * t / d
    vib = 1 + 0.01 * np.sin(2 * np.pi * 6 * t)
    env = np.sin(np.pi * t / d) ** 1.5
    return np.sin(2 * np.pi * np.cumsum(f * vib) / SR) * env * amp


def thump(d=0.22, amp=0.4):
    t = tt(d)
    f = 48 + 70 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 18) * amp + bandnoise(d, 200, 900) * np.exp(-t * 60) * amp * 0.15


def tick(f, d=0.06, amp=0.08):
    t = tt(d)
    return np.sin(2 * np.pi * f * t) * np.exp(-t * 70) * amp


def riser(d, amp=0.18):
    t = tt(d)
    env = (t / d) ** 2.2
    noise = bandnoise(d, 2500, 9000) * env * 0.6
    f = 400 * (2200 / 400) ** (t / d)
    return (noise + np.sin(2 * np.pi * np.cumsum(f) / SR) * env * 0.35) * amp


def boom(d=1.3, amp=0.5):
    t = tt(d)
    f = 50 + 60 * np.exp(-t * 9)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3.2) * amp


def glass_fall(d, amp=0.1):
    t = tt(d)
    f = 2600 * (500 / 2600) ** (t / d)
    env = np.sin(np.pi * np.clip(t / d, 0, 1) * 0.5 + 0.0) ** 1.0 * (1 - 0.3 * t / d)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(2 * np.pi * np.cumsum(f * 2.01) / SR)) * env * amp


# ---------------- reverb ----------------
def make_ir(rt=2.1, d=2.6):
    n = int(d * SR)
    t = np.arange(n) / SR
    chans = []
    for _ in range(2):
        x = rng.standard_normal(n) * np.exp(-6.9 * t / rt)
        x = np.convolve(x, np.ones(7) / 7, "same")
        x = np.concatenate([np.zeros(int(0.015 * SR)), x])[:n]
        chans.append(x / np.sqrt(np.sum(x ** 2)))
    return chans


def fftconv(x, h):
    n = len(x) + len(h) - 1
    nfft = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, nfft) * np.fft.rfft(h, nfft), nfft)[: len(x)]


# ================= PARTİSYON =================
Am = [45, 52, 57, 60]; F = [41, 48, 53, 57, 60]; Dm = [38, 45, 50, 53, 57]
G = [43, 50, 55, 59, 62]; C = [36, 43, 48, 52, 55, 64]; Fm7 = [41, 48, 53, 57, 64]; C2 = [36, 43, 48, 52, 55, 67]

# --- pedler: hüzünlü bölüm kısık, çözülmeden sonra daha dolgun ---
put(pad(Am, 3.9, 0.26), 0.0, rv=0.5)
put(pad(F, 3.5, 0.26), 3.2, rv=0.5)
put(pad(Dm, 1.9, 0.34), 5.9, rv=0.5)
put(pad(G, 1.3, 0.38), 7.0, rv=0.5)
put(pad(C, 2.4, 0.55), 8.15, rv=0.55)
put(pad(Fm7, 1.9, 0.50), 9.9, rv=0.55)
put(pad(C2, 2.3, 0.55), 11.4, rv=0.6)

# --- melodi (müzik kutusu): seyrek, hüzünlü ---
for t0, m in [(0.9, 76), (2.1, 72), (3.2, 76), (3.45, 72), (3.7, 69),        # sol uçak düşerken azalan nota
              (4.75, 72), (5.0, 69), (5.25, 65), (5.45, 57)]:                  # sağ uçak düşerken
    put(pluck(m, amp=0.20), t0, pan=-0.2 if t0 < 4.0 else 0.2, rv=0.4)
# --- yeni uçaklar belirir: iki umut sesi (camgöbeği, pembe) ---
put(bell(76, 2.0, 0.22), 6.25, pan=-0.5, rv=0.5)
put(bell(79, 2.0, 0.22), 6.40, pan=0.5, rv=0.5)
# --- buluşma: çan akoru ---
for dt, m, p in [(0.0, 84, 0.0), (0.03, 79, -0.3), (0.06, 88, 0.3)]:
    put(bell(m, 3.2, 0.30), 8.15 + dt, pan=p, rv=0.6)
# --- köprü birleşir ---
put(bell(79, 3.0, 0.26), 9.15, pan=-0.2, rv=0.6)
put(bell(88, 3.0, 0.22), 9.17, pan=0.2, rv=0.6)

# --- sahne sesleri ---
for t0, pan in [(1.22, -0.55), (2.67, 0.55)]:                                  # ilk atışlar
    put(whoosh(0.5, 900, 4200, 0.32), t0, pan=pan, rv=0.25)
put(tick(3200, 0.05, 0.1), 1.30, pan=-0.5); put(tick(3800, 0.05, 0.1), 2.75, pan=0.5)
put(glide(2.1, 1500, 700, 0.05), 1.35, pan=-0.25, rv=0.4)                       # uçaklar süzülür
put(glide(2.1, 1700, 800, 0.05), 2.80, pan=0.25, rv=0.4)
put(whoosh(0.55, 900, 4800, 0.6), 7.13, pan=-0.65, rv=0.3)                      # aynı anda atış (güçlü)
put(whoosh(0.55, 900, 4800, 0.6), 7.13, pan=0.65, rv=0.3)
put(tick(3200, 0.05, 0.12), 7.20, pan=-0.5); put(tick(3800, 0.05, 0.12), 7.20, pan=0.5)
put(riser(0.95, 1.1), 7.2, rv=0.45)                                             # buluşmaya doğru gerilim
put(boom(1.3, 0.8), 8.15, rv=0.3)                                               # buluşma darbesi
put(bandnoise(0.5, 300, 7000) * np.exp(-tt(0.5) * 9) * 0.35, 8.15, rv=0.5)
put(glass_fall(1.0, 0.16), 8.15, rv=0.6)                                        # ışık damlası düşer
put(boom(0.9, 0.38), 9.15, rv=0.3)                                              # köprü birleşir

# --- yürüyüş: 6 adım (index.html'deki ease ile aynı zaman çizelgesi) ---
def ease(u): return u * u * (3 - 2 * u)
def inv_ease(y):
    lo, hi = 0.0, 1.0
    for _ in range(40):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if ease(mid) < y else (lo, mid)
    return (lo + hi) / 2
melody = [72, 76, 79, 84, 88, 91]  # her adımda yükselen arpej (Do majör)
for k in range(1, 7):
    u = inv_ease((k - 0.5) / 6)
    t0 = 9.45 + 2.05 * u
    sp = min(1.0, 6 * u * (1 - u) / 2.05 / 0.9)
    g = 0.35 + 0.65 * sp
    put(thump(0.22, 0.55 * g), t0, pan=-0.5, rv=0.15)   # sol karakter
    put(thump(0.22, 0.55 * g), t0, pan=0.5, rv=0.15)    # sağ karakter
    put(tick(2300, 0.06, 0.12 * g), t0, pan=-0.5); put(tick(3000, 0.06, 0.12 * g), t0, pan=0.5)
    put(pluck(melody[k - 1], 1.4, 0.26), t0 + 0.02, pan=(-0.3 if k % 2 else 0.3), rv=0.5)

# --- el sıkışma ---
put(bandnoise(0.12, 700, 3000) * np.exp(-tt(0.12) * 35) * 0.5, 11.55, rv=0.25)
put(bell(88, 3.2, 0.34), 11.56, pan=-0.1, rv=0.65)
put(bell(96, 2.8, 0.20), 11.60, pan=0.15, rv=0.65)
for t0, m in [(12.0, 79), (12.45, 76), (12.9, 72)]:
    put(pluck(m, 1.6, 0.26), t0, rv=0.6)

# ================= MİKS =================
h = make_ir()
wet = np.stack([fftconv(send, h[0]), fftconv(send, h[1])])
mix = dry + 0.55 * wet
# kapanış: 12,9 -> 13,4 sn yumuşak azalma (görüntüdeki karartmayla birlikte)
t = np.arange(N) / SR
mix *= np.clip((DUR - t) / 0.5, 0, 1) ** 1.5
mix[:, :int(0.005 * SR)] *= np.linspace(0, 1, int(0.005 * SR))
mix = np.tanh(mix * 1.1)
mix *= 0.89 / np.abs(mix).max()

out = pathlib.Path(__file__).with_name("ses.wav")
pcm = (mix.T * 32767).astype("<i2")
with wave.open(str(out), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
rms = 20 * np.log10(np.sqrt(np.mean(mix ** 2)) + 1e-9)
print(f"{out}  {DUR:.1f} sn  tepe -1 dBFS  RMS {rms:.1f} dBFS")
