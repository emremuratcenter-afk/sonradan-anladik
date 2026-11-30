"""Episode 02 "1%" · effects only (music comes from Instagram's trending audio). -> ses.wav (15 s)"""
import pathlib, wave
import numpy as np
SR, DUR = 44100, 15.0; N = int(SR * DUR); rng = np.random.default_rng(3)
dry = np.zeros((2, N)); send = np.zeros(N)
tt = lambda d: np.arange(int(d * SR)) / SR
def put(sig, t0, pan=0.0, g=1.0, rv=0.15):
    i = int(t0 * SR); s = sig[: max(0, N - i)]; th = (pan + 1) * np.pi / 4
    dry[0, i:i + len(s)] += s * g * np.cos(th); dry[1, i:i + len(s)] += s * g * np.sin(th); send[i:i + len(s)] += s * g * rv
def bn(d, lo, hi):
    n = rng.standard_normal(int(d * SR)); F = np.fft.rfft(n); fr = np.fft.rfftfreq(len(n), 1 / SR)
    x = np.fft.irfft(F * ((fr > lo) & (fr < hi)), len(n)); return x / (np.abs(x).max() + 1e-9)
def tone(f0, f1, d, amp, dec=8):
    t = tt(d); f = f0 * (f1 / f0) ** (t / d); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * dec) * np.minimum(1, t / 0.003) * amp
def pluck(f, d=2.2, amp=0.25):
    t = tt(d); return sum(a * np.sin(2 * np.pi * f * h * t) * np.exp(-k * t) for h, a, k in [(1, 1, 1.6), (2, .4, 2.8), (3, .2, 4.2)]) * np.minimum(1, t / .004) * amp
def thump(d=.2, amp=.3):
    t = tt(d); f = 50 + 60 * np.exp(-t * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 18) * amp
def swish(d, amp, lo=1500, hi=6000):
    t = tt(d); return bn(d, lo, hi) * np.sin(np.pi * t / d) ** 2 * amp

for t0 in [0.15, 0.45, 0.8, 1.1]: put(thump(.15, .22), t0, pan=-.3)                      # B taps A's shoulder
for t0 in [0.35, 1.0, 2.4, 4.4, 6.2, 8.2, 9.6]: put(tone(1500, 2100, .12, .18, 30), t0, pan=.5)   # like pops
for t0 in [0.7, 1.9, 3.2, 5.8, 7.0, 8.8]: put(swish(.14, .10, 2500, 8000), t0, pan=.3)  # scrolling
t = tt(1.0); put((np.sin(2 * np.pi * np.cumsum(2400 - 1200 * t) / SR) * .06 + bn(1.0, 5000, 11000) * .05) * np.sin(np.pi * t) ** 2, 2.2, pan=.4, rv=.5)  # shooting star
put(swish(.35, .25, 1500, 6000), 4.15, pan=-.1); put(swish(.25, .3, 900, 4000), 4.95, pan=.2)  # plane offered, pushed away
put(bn(4.0, 150, 700) * np.sin(np.pi * tt(4.0) / 4.0) * .05, 6.5, rv=.3)                  # empty wind through the time lapse
put(tone(2600, 2400, .05, .1, 60), 9.45)                                                  # plane set down
for t0 in [10.0, 10.18, 10.36, 10.54]: put(thump(.18, .2), t0, pan=-.5)                   # B walks away
put(tone(880, 880, .12, .16, 20), 10.5); put(tone(880, 880, .12, .16, 20), 10.68)        # low battery
put(tone(900, 180, .35, .2, 6), 10.9)                                                     # power off, then silence
put(swish(.4, .28, 2500, 9000), 12.62, pan=0)                                             # paper unfolds
put(pluck(659.3, 2.4, .3), 12.95, rv=.4)                                                  # one note: the drawing
put(swish(.45, .4, 900, 4800), 14.1, pan=-.3)                                             # throw
def ir():
    n = int(1.4 * SR); t = np.arange(n) / SR; o = []
    for _ in range(2):
        x = rng.standard_normal(n) * np.exp(-6.9 * t / 1.1); o.append(x / np.sqrt(np.sum(x ** 2)))
    return o
def conv(x, h):
    n = len(x) + len(h) - 1; nf = 1 << (n - 1).bit_length(); return np.fft.irfft(np.fft.rfft(x, nf) * np.fft.rfft(h, nf), nf)[: len(x)]
h = ir(); mix = dry + .45 * np.stack([conv(send, h[0]), conv(send, h[1])])
mix = np.tanh(mix * 1.1); mix *= .89 / np.abs(mix).max()
with wave.open(str(pathlib.Path(__file__).with_name("ses.wav")), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix.T * 32767).astype("<i2").tobytes())
print("ses.wav", DUR)
