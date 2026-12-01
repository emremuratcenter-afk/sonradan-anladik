"""Bölüm 05 ses montajı: patronun replikleri (ses/replikler/r1..r7.mp3) yeni zaman çizelgesine yerleşir; konuşmacı başına ağız zarfı
(video/agiz.js), zil ve madeni para efektleri (kodla), Gölgedeki Dua'daki neşide arka planda kısık (konuşmada sidechain), -14 LUFS.
Çalıştırma (proje kökünden): python3 bolumler/05-din-de-sabun-gibidir/ses/montaj.py
Çıktılar: ses/diyalog.wav (yalnız replikler, hizalama için), ses/final_miks.wav, video/agiz.js"""
import json, subprocess, wave, numpy as np
from pathlib import Path
B = Path(__file__).resolve().parent.parent; S = B / 'ses'
SR, FPS = 48000, 30
# replik: (dosya, konuşan, videodaki başlangıç sn)
REPLIK = [('r1', 'S', .6), ('r2', 'H', 6.9), ('r3', 'S', 10.2), ('r4', 'H', 12.5), ('r5', 'S', 17.1), ('r6', 'H', 22.8), ('r7', 'S', 37.8)]
SURE = 42.2
ZIL = 30.75                                        # s07 ara çekimi (27.4 + 3.2) + küçük pay
PARA_KOY = [33.4 + i * .08 for i in range(5)]      # s08: müşteri paraları bırakır (32.4 + 1.0)
PARA_SAY = [35.05 + i * .29 for i in range(5)]     # s08 ara çekim (32.4 + 2.6): parmak tek tek çeker
PARILTI = 36.5
N = int(SURE * SR); t = np.arange(N) / SR; rng = np.random.default_rng(5)

def oku(p):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', str(p), '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'])
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
def yaz(p, x):
    x = np.atleast_2d(x); x = x if x.shape[0] == 2 else np.vstack([x, x])
    with wave.open(str(p), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T.clip(-1, 1) * 32767).astype(np.int16).tobytes())

diyalog = np.zeros(N); zarf = {'S': np.zeros(int(SURE * FPS)), 'H': np.zeros(int(SURE * FPS))}
for ad, kim, bas in REPLIK:
    a = oku(S / 'replikler' / f'{ad}.mp3'); i = int(bas * SR); a = a[:N - i]
    diyalog[i:i + len(a)] += a
    for f in range(len(zarf[kim])):
        s0 = int((f / FPS - bas) * SR); w = SR // FPS
        if 0 <= s0 < len(a): zarf[kim][f] = max(zarf[kim][f], float(np.sqrt(np.mean(a[s0:s0 + w] ** 2))))
for k in zarf: zarf[k] = zarf[k] / (zarf[k].max() + 1e-9)
(B / 'video' / 'agiz.js').write_text('// Ağız zarfı (karede 0..1), ses/montaj.py üretir. S: sabuncu, H: hoca.\nconst AGIZ = ' +
    json.dumps({k: [round(float(v), 2) for v in zarf[k]] for k in zarf}, separators=(',', ':')) + ';\n', encoding='utf-8')
yaz(S / 'diyalog.wav', diyalog)

# efektler: zil (inharmonik çan), madeni para şıngırtısı, parıltı ışıltısı
efekt = np.zeros(N)
def ekle(sig, bas, g):
    i = int(bas * SR); s = sig[:N - i]; efekt[i:i + len(s)] += s * g
def zil():
    n = int(SR * 2.2); tt = np.arange(n) / SR
    s = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * d) for f, a, d in [(1850, 1, 2.2), (2410, .6, 3), (3720, .4, 4.5), (5150, .25, 6)])
    for k, gec in enumerate([0, .16, .31]): pass
    return s * np.clip(tt / .002, 0, 1)
def para_ses():
    n = int(SR * .25); tt = np.arange(n) / SR; f0 = 3200 + rng.random() * 1200
    return sum(np.sin(2 * np.pi * f0 * m * tt) * np.exp(-tt * (28 + m * 10)) / m for m in (1, 1.52, 2.33)) * np.clip(tt / .001, 0, 1)
z = zil()
for k, gec in enumerate([0, .17, .33]): ekle(z, ZIL + gec, .16 * (.8 ** k))
for b in PARA_KOY: ekle(para_ses(), b, .1)
for b in PARA_SAY: ekle(para_ses(), b, .07)
nn = int(SR * 1.2); tt = np.arange(nn) / SR
ekle(sum(np.sin(2 * np.pi * f * tt) for f in (2637, 3136, 3951)) * np.exp(-tt * 3) * np.clip(tt / .05, 0, 1) / 3, PARILTI, .05)
yaz(S / 'efekt.wav', efekt)

# miks: diyalog + efekt + neşide (Gölgedeki Dua'daki; konuşmada kısılır)
muzik = B.parent / '04-golgedeki-dua' / 'ses' / 'muzik.mp3'
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', str(S / 'diyalog.wav'), '-i', str(S / 'efekt.wav'), '-i', str(muzik), '-filter_complex',
    f"[0:a]asplit=2[ses][yan];[2:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:{SURE},asetpts=N/SR/TB,volume=0.09,afade=t=in:d=1.2,afade=t=out:st={SURE - 2.4}:d=2.4[m];"
    f"[m][yan]sidechaincompress=threshold=0.02:ratio=4:attack=80:release=600[md];[ses][1:a][md]amix=inputs=3:duration=first:normalize=0[out]",
    '-map', '[out]', '-ar', str(SR), '-t', str(SURE), str(S / 'ham_miks.wav')], check=True)
# iki geçişli loudnorm: -14 LUFS, tepe -1,5 dBTP
olc = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(S / 'ham_miks.wav'), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
d = json.loads(olc[olc.rindex('{'):olc.rindex('}') + 1])
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', str(S / 'ham_miks.wav'), '-af',
    f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}:linear=true",
    '-ar', str(SR), str(S / 'final_miks.wav')], check=True)
(S / 'ham_miks.wav').unlink()
print('tamam', SURE, 'sn')
