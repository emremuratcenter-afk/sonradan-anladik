"""Son Kibrit · ses efektleri (müzik yok: Instagram'da trend ses eklenecek) -> ses.wav (14 sn)"""
import pathlib, wave
import numpy as np
SR, DUR = 44100, 14.0; N = int(SR * DUR); rng = np.random.default_rng(9)
dry = np.zeros((2, N)); send = np.zeros(N); tt = lambda d: np.arange(int(d * SR)) / SR
def put(sig, t0, pan=0.0, g=1.0, rv=0.15):
    i = int(t0 * SR); s = sig[: max(0, N - i)]; th = (pan + 1) * np.pi / 4
    dry[0, i:i + len(s)] += s * g * np.cos(th); dry[1, i:i + len(s)] += s * g * np.sin(th); send[i:i + len(s)] += s * g * rv
def bn(d, lo, hi):
    n = rng.standard_normal(int(d * SR)); F = np.fft.rfft(n); fr = np.fft.rfftfreq(len(n), 1 / SR)
    x = np.fft.irfft(F * ((fr > lo) & (fr < hi)), len(n)); return x / (np.abs(x).max() + 1e-9)
def env(d, a, r): t = tt(d); return np.minimum(1, t / a) * np.clip((d - t) / r, 0, 1)
# wind: a bed that gusts on the failed tries and keeps blowing on the last one
t = tt(DUR); gust = 0.35 + 0.65 * np.clip(np.exp(-((t - 0.6) ** 2) / 0.08) + np.exp(-((t - 2.0) ** 2) / 0.1), 0, 1)
gust *= np.where(t < 3.8, 1, 0.55) * np.where(t > 10.6, 0.5, 1)
w = bn(DUR, 120, 900) * 0.5 + bn(DUR, 900, 2600) * 0.2
put(w * gust * 0.22 * np.clip(t / 0.1, 0, 1), 0, pan=0.5, rv=0.1)
def strike(t0, g=1.0):  # match strike: scratch + ignition whoosh
    put(bn(0.12, 1800, 9000) * env(0.12, 0.005, 0.08) * 0.45 * g, t0, pan=-0.2, rv=0.1)
    put(bn(0.35, 300, 2500) * env(0.35, 0.03, 0.3) * 0.25 * g, t0 + 0.08, pan=-0.2, rv=0.2)
def puff(t0): put(bn(0.25, 200, 1500) * env(0.25, 0.01, 0.22) * 0.25, t0, pan=-0.2)   # flame blown out
puff(0.9); strike(1.45, 0.9); puff(2.33)
put(bn(0.08, 2000, 7000) * env(0.08, 0.004, 0.06) * 0.3, 3.15, pan=-0.1)        # matchbox drawer slides
put(bn(0.25, 1200, 5000) * env(0.25, 0.02, 0.2) * 0.25, 3.2, pan=-0.1)
put(bn(0.7, 500, 4000) * env(0.7, 0.1, 0.4) * 0.30, 4.9, pan=0.4, rv=0.2)       # coat lifted
t2 = tt(4.5); put(bn(4.5, 700, 3500) * (0.5 + 0.5 * np.abs(np.sin(t2 * 13))) * env(4.5, 0.3, 0.6) * 0.07, 5.4, pan=0.5)  # coat flapping
strike(6.55, 1.1)
put(bn(0.4, 200, 1800) * env(0.4, 0.05, 0.3) * 0.25, 8.45, rv=0.3)              # lantern catches
put(np.sin(2 * np.pi * 2400 * tt(0.15)) * np.exp(-tt(0.15) * 40) * 0.12, 8.95, rv=0.25); put(bn(0.05, 3000, 9000) * env(0.05, 0.002, 0.04) * 0.2, 8.95, rv=0.25)  # glass door clicks
f = 523.25; tw = tt(3.0); put(sum(a * np.sin(2 * np.pi * f * h * tw) * np.exp(-k * tw) for h, a, k in [(1, 1, 1.2), (2, .35, 2.4), (3, .15, 3.6)]) * 0.22, 11.85, rv=0.5)  # window lights
for k in range(6):                                                               # footsteps on wooden planks
    put(np.sin(2 * np.pi * np.cumsum(140 * np.exp(-tt(0.18) * 20) + 70) / SR) * np.exp(-tt(0.18) * 22) * 0.3, 12.05 + k * 0.32, pan=0.3)
    put(bn(0.06, 600, 3000) * env(0.06, 0.003, 0.05) * 0.12, 12.05 + k * 0.32 + 0.02, pan=0.3)
def conv(x, h):
    n = len(x) + len(h) - 1; nf = 1 << (n - 1).bit_length(); return np.fft.irfft(np.fft.rfft(x, nf) * np.fft.rfft(h, nf), nf)[: len(x)]
irn = int(1.3 * SR); ti = np.arange(irn) / SR; H = [rng.standard_normal(irn) * np.exp(-6.9 * ti / 1.0) for _ in range(2)]; H = [h / np.sqrt(np.sum(h ** 2)) for h in H]
mix = dry + 0.45 * np.stack([conv(send, H[0]), conv(send, H[1])])
mix[:, -int(0.4 * SR):] *= np.linspace(1, 0, int(0.4 * SR)); mix = np.tanh(mix * 1.1); mix *= 0.89 / np.abs(mix).max()
with wave.open(str(pathlib.Path(__file__).with_name("ses.wav")), "wb") as wv:
    wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes((mix.T * 32767).astype("<i2").tobytes())
print("ses.wav", DUR)
