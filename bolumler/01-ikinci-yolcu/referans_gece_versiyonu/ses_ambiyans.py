"""Ambiyans: motor ugultusu, bozuk para, kayar kapi. 48 kHz stereo WAV."""
import numpy as np, wave
SR, DUR = 48000, 48.6
n = int(SR * DUR); t = np.arange(n) / SR
rng = np.random.default_rng(7)

def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); acc = 0.0
    for i in range(len(x)): acc = (1 - a) * x[i] + a * acc; y[i] = acc
    return y
def env(t0, t1, fade=0.4):
    e = np.clip((t - t0) / fade, 0, 1) * np.clip((t1 - t) / fade, 0, 1); return e

# motor: kahverengi gurultu + dusuk sinus, yolda hareketli, durakta rolanti
brown = np.cumsum(rng.standard_normal(n)); brown -= lowpass(brown, 0.5); brown /= np.abs(brown).max()
hum = lowpass(brown, 180) * 2.2 + 0.25 * np.sin(2 * np.pi * 52 * t + 0.6 * np.sin(2 * np.pi * 0.7 * t))
moving = np.ones(n)
for a, b in [(14.5, 19.1), (25.7, 29.0)]: moving -= env(a, b, 0.6) * 0.55
road = lowpass(rng.standard_normal(n), 900) * 0.35 * moving
mem = env(29.0, 36.8, 0.5)
bed = (hum * (0.6 + 0.4 * moving) + road) * (1 - 0.65 * mem)
# ani sahnesi: cizirti
crackle = (rng.random(n) > 0.9993) * rng.standard_normal(n) * 0.5
bed += lowpass(crackle, 3000) * mem * 2
out = bed * 0.22

def add(sig, at, gain=1.0):
    i = int(at * SR); j = min(n, i + len(sig)); out[i:j] += sig[: j - i] * gain
def clink(f1=2350, f2=3720, d=0.45):
    tt = np.arange(int(SR * d)) / SR
    return (np.sin(2 * np.pi * f1 * tt) + 0.6 * np.sin(2 * np.pi * f2 * tt) + 0.3 * np.sin(2 * np.pi * 5100 * tt)) * np.exp(-tt * 11)
def slide(d=0.9, close=False):
    m = int(SR * d); tt = np.arange(m) / SR
    s = lowpass(rng.standard_normal(m), 1400) * (np.sin(np.pi * tt / d) ** 0.6) * 1.6
    thunk = np.zeros(m); k = int(SR * 0.12)
    tt2 = np.arange(k) / SR; th = np.sin(2 * np.pi * 90 * tt2) * np.exp(-tt2 * 30) * 1.2
    if close: thunk[-k:] = th
    else: thunk[-k:] = th * 0.6
    return s + thunk

for at, g in [(1.45, 0.35), (1.62, 0.28), (5.75, 0.3), (8.35, 0.32), (8.5, 0.26), (32.1, 0.22), (40.55, 0.33), (40.7, 0.27)]:
    add(clink(2350 + 200 * np.sin(at), 3720), at, g)
add(slide(1.0), 14.7, 0.9); add(slide(0.9, True), 27.8, 0.9); add(slide(1.2), 45.8, 1.0)
# son: kapi acilinca disaridan sabah sesi (hafif kus + uzak trafik)
outdoor = env(45.9, 48.6, 0.5)
birds = sum(np.sin(2 * np.pi * (3200 + 600 * np.sin(2 * np.pi * 7 * t)) * t) * ((np.sin(2 * np.pi * r * t) > 0.97)) for r in (1.3, 1.9))
out += (lowpass(rng.standard_normal(n), 600) * 0.18 + birds * 0.04) * outdoor
# genel giris/cikis
out *= np.clip(t / 0.4, 0, 1) * np.clip((DUR - t) / 0.7, 0, 1)
out /= max(1e-6, np.abs(out).max()) / 0.6
st = np.stack([out, out * 0.96 + np.roll(out, 240) * 0.04], 1)
pcm = (np.clip(st, -1, 1) * 32767).astype(np.int16)
with wave.open('ambiyans.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ambiyans.wav', DUR)
