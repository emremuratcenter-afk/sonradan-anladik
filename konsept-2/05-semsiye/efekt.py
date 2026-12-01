"""Be someone's umbrella · effects only (music added on Instagram) -> ses.wav (24.5 s)"""
import pathlib, wave
import numpy as np
SR, DUR = 44100, 24.5; N = int(SR * DUR); rng = np.random.default_rng(4)
dry = np.zeros((2, N)); tt = lambda d: np.arange(int(d * SR)) / SR
def put(sig, t0, pan=0.0, g=1.0):
    i = int(t0 * SR); s = sig[: max(0, N - i)]; th = (pan + 1) * np.pi / 4
    dry[0, i:i + len(s)] += s * g * np.cos(th); dry[1, i:i + len(s)] += s * g * np.sin(th)
def bn(d, lo, hi):
    n = rng.standard_normal(int(d * SR)); F = np.fft.rfft(n); fr = np.fft.rfftfreq(len(n), 1 / SR)
    x = np.fft.irfft(F * ((fr > lo) & (fr < hi)), len(n)); return x / (np.abs(x).max() + 1e-9)
t = tt(DUR)
# rain bed: act 1 medium, gap at the cut, act 2 heavy, fades as the cloud shrinks
lvl = np.interp(t, [0, 0.3, 8.0, 8.6, 8.9, 9.2, 18.0, 19.6, 24.5], [0, .5, .5, 0, 0, .9, .9, 0, 0])
put((bn(DUR, 2500, 9000) * .6 + bn(DUR, 600, 2500) * .4) * lvl * .22, 0)
drops = (rng.random(N) < .0009).astype(float) * rng.standard_normal(N); k = np.exp(-np.arange(300) / 40)
put(np.convolve(drops, k, "same") * lvl * .5, 0, .2)
def under(t0, t1, g):  # rain drumming on the canopy while they share it
    d = t1 - t0; tk = (rng.random(int(d * SR)) < .004).astype(float); s = np.convolve(tk, np.exp(-np.arange(500) / 90) * np.sin(np.arange(500) * .35), "same")
    put(s * g * np.minimum(1, tt(d) / .3) * np.clip((d - tt(d)) / .3, 0, 1), t0)
under(2.6, 8.0, .18); under(14.4, 19.4, .22)
def whoosh(t0, g=.35):
    d = .35; put(bn(d, 800, 5000) * np.sin(np.pi * tt(d) / d) ** 2 * g, t0)
whoosh(0.85); whoosh(13.2)                                   # umbrellas open
for t0 in [9.5, 11.5]:                                       # thunder
    put(bn(.06, 1500, 9000) * np.exp(-tt(.06) * 50) * .6, t0)
    d = 2.2; put(bn(d, 30, 260) * np.exp(-tt(d) * 1.6) * np.minimum(1, tt(d) / .12) * .9, t0 + .25)
for t0 in np.arange(1.0, 2.6, .28): put(np.sin(2 * np.pi * np.cumsum(90 + 60 * np.exp(-tt(.12) * 30)) / SR) * np.exp(-tt(.12) * 25) * .18 + bn(.12, 1500, 6000)[: int(.12 * SR)] * np.exp(-tt(.12) * 30) * .08, t0, -.4)   # splashy steps
for t0 in np.arange(13.2, 14.5, .25): put(bn(.12, 1500, 6000) * np.exp(-tt(.12) * 30) * .1, t0, .4)
def chime(t0, f, g=.22):
    d = 2.5; put(sum(a * np.sin(2 * np.pi * f * h * tt(d)) * np.exp(-kk * tt(d)) for h, a, kk in [(1, 1, 1.5), (2, .3, 3), (3, .12, 4.5)]) * g, t0)
chime(4.5, 659.3); chime(16.2, 587.3); chime(21.4, 523.3, .25); chime(21.6, 784.0, .18)
put(bn(.3, 600, 3000) * np.sin(np.pi * tt(.3) / .3) * .2, 20.1)   # umbrella closes
mix = np.tanh(dry * 1.1); mix *= .89 / np.abs(mix).max(); mix[:, -int(.4 * SR):] *= np.linspace(1, 0, int(.4 * SR))
with wave.open(str(pathlib.Path(__file__).with_name("ses.wav")), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix.T * 32767).astype("<i2").tobytes())
print("ses.wav", DUR)
