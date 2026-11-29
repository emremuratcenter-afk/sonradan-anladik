"""Paper Plane v2 · sound effects only (no music, per the brief: music is added from Instagram's trending audio).

Usage (from project root):
    python konsept-2/01-kagit-ucak-v2/efekt_uret.py third   -> ses_third.wav
    python konsept-2/01-kagit-ucak-v2/efekt_uret.py loop    -> ses_loop.wav

Cue sheet (matches index.html, 13.5 s):
  0.00  paper whoosh (A's throw already in flight)      0.6-2.0  a long falling tone that stretches, tiny thump at 2.0
  2.0-3.0 SILENCE (close-up on A)                       3.4  weak whoosh (B's timid throw), short fall
  4.3-5.3 SILENCE (very wide, the deepest quiet)        5.3  ONE soft note (B decides)
  6.85  double whoosh, pan L/R                          7.8  tiny paper tap (noses touch)
  8.0-9.6 paper unfolding: rustle + three rising notes  9.85-11.85 footsteps: A runs (left), B steps carefully (right)
  11.82 high-five clap                                  12.0-12.85 camera pan whoosh (third) / 13.3 throw whoosh (loop)
"""
import pathlib, sys, wave
import numpy as np

FINAL = sys.argv[1] if len(sys.argv) > 1 else "third"
SR, DUR = 44100, 13.5
N = int(SR * DUR)
rng = np.random.default_rng(5)
dry = np.zeros((2, N)); send = np.zeros(N)


def tt(d): return np.arange(int(d * SR)) / SR
def mtof(m): return 440.0 * 2 ** ((m - 69) / 12)


def put(sig, t0, pan=0.0, g=1.0, rv=0.12):
    i = int(round(t0 * SR))
    if i >= N or i < 0: return
    s = sig[: N - i]; th = (pan + 1) * np.pi / 4
    dry[0, i:i + len(s)] += s * g * np.cos(th); dry[1, i:i + len(s)] += s * g * np.sin(th)
    send[i:i + len(s)] += s * g * rv


def bandnoise(d, lo, hi):
    n = rng.standard_normal(int(d * SR)); F = np.fft.rfft(n); fr = np.fft.rfftfreq(len(n), 1 / SR)
    x = np.fft.irfft(F * ((fr > lo) & (fr < hi)), len(n)); return x / (np.abs(x).max() + 1e-9)


def whoosh(d=0.5, lo=900, hi=4200, amp=0.3, peak=0.5):
    t = tt(d); n = bandnoise(d, lo, hi)
    env = np.exp(-((t / d - peak) ** 2) / 0.05)
    fr = 1800 - 1000 * t / d
    return (n * env * 0.85 + np.sin(2 * np.pi * np.cumsum(fr) / SR) * 0.08 * env) * amp


def fall(d, f0, f1, amp=0.1):
    t = tt(d); f = f0 * (f1 / f0) ** (t / d)
    env = np.minimum(1, t / 0.05) * (1 - t / d) ** 1.4
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.25 * np.sin(2 * np.pi * np.cumsum(f * 2.01) / SR)) * env * amp


def thump(d=0.2, amp=0.4, f0=110, f1=48):
    t = tt(d); f = f1 + (f0 - f1) * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 18) * amp + bandnoise(d, 200, 900) * np.exp(-t * 60) * amp * 0.15


def tick(f, d=0.05, amp=0.1):
    t = tt(d); return np.sin(2 * np.pi * f * t) * np.exp(-t * 70) * amp


def pluck(m, d=2.0, amp=0.25):
    f = mtof(m); t = tt(d); out = np.zeros_like(t)
    for h, (a, dec) in enumerate([(1, 1.6), (0.4, 2.8), (0.2, 4.2), (0.1, 6.0)], start=1):
        out += a * np.sin(2 * np.pi * f * h * t) * np.exp(-dec * t)
    return (out * np.minimum(1, t / 0.004) + np.exp(-t * 400) * rng.standard_normal(len(t)) * 0.04) * amp


def bell(m, d=2.6, amp=0.2):
    f = mtof(m); t = tt(d); idx = 3.0 * np.exp(-3.0 * t)
    return (np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * 3.5 * t)) * np.exp(-1.7 * t)) * np.minimum(1, t / 0.003) * amp


def rustle(d, amp=0.2):
    """crackly paper: random clicks shaped by a rise-and-fall envelope"""
    t = tt(d); env = np.sin(np.pi * t / d) ** 1.2
    clicks = (rng.random(len(t)) < (0.0045 + 0.012 * env)).astype(float)
    k = np.exp(-np.arange(int(0.006 * SR)) / (0.0012 * SR))
    snaps = np.convolve(clicks * rng.standard_normal(len(t)), k, "same")
    body = bandnoise(d, 2500, 8000) * env * 0.25
    return (snaps * 0.9 + body) * env * amp


# ---------------------------------------------------------------- cues
put(whoosh(0.55, 900, 4200, 0.45, 0.25), 0.0, pan=-0.35, rv=0.15)                 # A's throw, already flying
put(fall(1.5, 1900, 260, 0.14), 0.55, pan=0.0, rv=0.3)                            # the long fall
put(thump(0.22, 0.14, 90, 42), 1.96, pan=0.0, rv=0.12)                              # tiny sound far below
# 2.0 - 3.0: silence
put(whoosh(0.4, 700, 2600, 0.20, 0.3), 3.38, pan=0.4, rv=0.12)                    # B's timid throw
put(fall(0.6, 1000, 420, 0.07), 3.7, pan=0.3, rv=0.2)
# 4.3 - 5.3: silence
put(pluck(76, 2.2, 0.30), 5.30, pan=0.0, rv=0.35)                                 # one note: B decides
put(whoosh(0.5, 900, 4800, 0.55, 0.45), 6.62, pan=-0.6, rv=0.15)                  # both throw
put(whoosh(0.5, 900, 4800, 0.55, 0.45), 6.62, pan=0.6, rv=0.15)
put(tick(3200, 0.05, 0.12), 6.95, pan=-0.5); put(tick(3800, 0.05, 0.12), 6.95, pan=0.5)
put(tick(2600, 0.06, 0.12), 7.80, pan=0.0)                                        # noses touch
put(rustle(1.6, 0.30), 8.0, pan=-0.2, rv=0.1)                                     # paper unfolds
put(rustle(1.6, 0.30), 8.0, pan=0.2, rv=0.1)
for t0, m in [(8.25, 72), (8.75, 76), (9.25, 79)]:                                # three rising notes
    put(pluck(m, 1.6, 0.22), t0, pan=0.0, rv=0.3)
put(bell(84, 2.4, 0.16), 9.58, pan=0.0, rv=0.4)                                   # the bridge is done


def ease(u): return u * u * (3 - 2 * u)
def inv_ease(y):
    lo, hi = 0.0, 1.0
    for _ in range(40):
        mid = (lo + hi) / 2; lo, hi = (mid, hi) if ease(mid) < y else (lo, mid)
    return (lo + hi) / 2


for who, t0, dur, steps, pan, amp in [("A", 9.85, 1.65, 6, -0.5, 0.60), ("B", 10.05, 1.8, 6, 0.5, 0.32)]:   # A runs, B steps carefully
    for k in range(1, steps + 1):
        u = inv_ease((k - 0.5) / steps); t = t0 + dur * u
        sp = min(1.0, 6 * u * (1 - u) / dur / 0.9); g = 0.35 + 0.65 * sp
        put(thump(0.2, amp * g, 105 if who == "A" else 85, 50), t, pan=pan, rv=0.1)
        put(bandnoise(0.05, 1500, 5000) * np.exp(-tt(0.05) * 90) * 0.12 * g, t, pan=pan, rv=0.05)   # paper crinkle under the foot
# high five
put(bandnoise(0.09, 900, 5500) * np.exp(-tt(0.09) * 38) * 0.75, 11.82, pan=0.0, rv=0.2)
put(thump(0.25, 0.35, 140, 70), 11.82, pan=0.0, rv=0.2)
if FINAL == "third":
    put(whoosh(0.9, 500, 2400, 0.22, 0.5), 12.0, pan=0.3, rv=0.25)                # camera pan reveals the stranger
else:
    put(whoosh(0.5, 900, 4200, 0.45, 0.4), 13.05, pan=-0.2, rv=0.15)              # A's new throw: match-cuts to frame 0

# ---------------------------------------------------------------- mix
def make_ir(rt=1.2, d=1.6):
    n = int(d * SR); t = np.arange(n) / SR; out = []
    for _ in range(2):
        x = rng.standard_normal(n) * np.exp(-6.9 * t / rt); x = np.convolve(x, np.ones(7) / 7, "same")
        out.append(x / np.sqrt(np.sum(x ** 2)))
    return out
def fftconv(x, h):
    n = len(x) + len(h) - 1; nf = 1 << (n - 1).bit_length(); return np.fft.irfft(np.fft.rfft(x, nf) * np.fft.rfft(h, nf), nf)[: len(x)]
h = make_ir(); wet = np.stack([fftconv(send, h[0]), fftconv(send, h[1])])
mix = dry + 0.5 * wet
mix[:, :int(0.003 * SR)] *= np.linspace(0, 1, int(0.003 * SR))
mix[:, -int(0.02 * SR):] *= np.linspace(1, 0, int(0.02 * SR))
mix = np.tanh(mix * 1.1); mix *= 0.89 / np.abs(mix).max()
out = pathlib.Path(__file__).with_name(f"ses_{FINAL}.wav")
with wave.open(str(out), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix.T * 32767).astype("<i2").tobytes())
rms = lambda a, b: 20 * np.log10(np.sqrt(np.mean(mix[:, int(a * SR):int(b * SR)] ** 2)) + 1e-9)
print(out.name, f"{DUR}s", " | ".join(f"{n} {rms(a, b):.0f}dB" for n, a, b in [("0-2", 0, 2), ("2-3 silence", 2.05, 2.95), ("4.3-5.3 silence", 4.35, 5.25), ("8-9.6 unfold", 8, 9.6), ("steps", 9.9, 11.8)]))
