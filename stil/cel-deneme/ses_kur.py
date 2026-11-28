# Cel deneme: replikleri yerlestirir, ambiyans (saat tiktak, oda ugultusu, piyano) sentezler, agiz zarfi + kelime zamanlarini yazar.
# Once replikler (proje kokunden; Piper modeli ~/.piper/models):
#   echo "Babamı ararım. Bir ara." | kaynaklar/OpenMontage/.venv/bin/piper -m ~/.piper/models/tr_TR-dfki-medium.onnx --length_scale 1.05 --sentence_silence 0.2 -f /tmp/r1.wav
#   echo "On yıldır bir ara diyorsun." | kaynaklar/OpenMontage/.venv/bin/piper -m ~/.piper/models/tr_TR-dfki-medium.onnx --length_scale 1.18 -f /tmp/r2.wav
#   ffmpeg -i /tmp/r1.wav -af "asetrate=22050*1.07,aresample=22050,atempo=0.95" stil/cel-deneme/tilki.wav    (genc ses)
#   ffmpeg -i /tmp/r2.wav -af "asetrate=22050*0.86,aresample=22050,atempo=1.08" stil/cel-deneme/porsuk.wav   (yasli ses)
# Calistirma: python3 stil/cel-deneme/ses_kur.py
# Video: CHROME_PATH=/opt/pw-browsers/chromium python araclar/render.py video stil/cel-deneme/index.html --ses stil/cel-deneme/miks.wav
import json, numpy as np, pathlib
from scipy.io import wavfile
from scipy.signal import resample_poly, butter, lfilter
D = pathlib.Path(__file__).parent; SR = 44100; T = 5.0; N = int(SR * T)
REP = [('tilki', 0.30), ('porsuk', 2.62)]
def oku(p):
    sr, a = wavfile.read(p); a = a.astype(np.float32) / 32768
    return resample_poly(a, SR, sr).astype(np.float32)
ses = np.zeros(N, np.float32); zarf = {}
FPS = 30
for kim, bas in REP:
    a = oku(D / f'{kim}.wav'); i = int(bas * SR); a = a[:N - i]; ses[i:i + len(a)] += a * 0.9
    e = np.zeros(int(T * FPS))
    for f in range(len(e)):
        s = int((f / FPS - bas) * SR); w = SR // FPS
        if 0 <= s < len(a): e[f] = float(np.sqrt(np.mean(a[s:s + w] ** 2)))
    zarf[kim] = [round(x / (e.max() + 1e-9), 3) for x in e]
rng = np.random.default_rng(7); t = np.arange(N) / SR
b, a_ = butter(2, 300 / (SR / 2)); ugul = lfilter(b, a_, rng.standard_normal(N)).astype(np.float32) * 0.05
tik = np.zeros(N, np.float32)
for k in np.arange(0.12, T, 0.5):
    i = int(k * SR); L = 900; env = np.exp(-np.arange(L) / 120)
    tik[i:i + L] += (np.sin(2 * np.pi * (2600 if int(k * 2) % 2 else 2100) * np.arange(L) / SR) * env * 0.05)[:N - i]
pi = np.zeros(N, np.float32)
for f0, st in [(196.0, 0.0), (246.9, 0.05), (293.7, 0.1), (370.0, 2.4), (293.7, 2.45), (220.0, 2.5)]:
    i = int(st * SR); L = N - i; tt = np.arange(L) / SR
    tone = sum(np.sin(2 * np.pi * f0 * h * tt) / h ** 1.6 for h in (1, 2, 3, 4)) * np.exp(-tt * 0.9) * (1 - np.exp(-tt * 200))
    pi[i:] += tone.astype(np.float32) * 0.035
mix = ses + ugul + tik + pi
mix[-int(0.4 * SR):] *= np.linspace(1, 0, int(0.4 * SR))
mix = mix / np.abs(mix).max() * 0.89
wavfile.write(D / 'miks.wav', SR, (mix * 32767).astype(np.int16))
json.dump({'zarf': zarf, 'rep': REP}, open(D / 'agiz.json', 'w'))
print('ok', {k: len(v) for k, v in zarf.items()})
