"""Bölüm 06 ses montajı (tek parça anlatım): patronun ElevenLabs anlatımı (ses/anlatim.mp3, Orçun Togan) 0,4 sn gecikmeyle yerleşir;
gece ambiyansı (cırcır böceği, rüzgâr) ve değnek vuruşu kodla, Gölgedeki Dua neşidesi kısık (konuşmada sidechain), iki geçişli -14 LUFS.
Sahne zamanları video/zaman.js'te (anlatımın cümle başlarına göre; altyazı araclar/ses_hizala.py ile).
Çalıştırma (proje kökünden): python3 bolumler/06-gecenin-bu-saatinde/ses/montaj.py"""
import json, subprocess, wave, numpy as np
from pathlib import Path
from scipy.signal import butter, lfilter
B = Path(__file__).resolve().parent.parent; S = B / 'ses'; SR = 48000; GECIKME = .4
z = (B / 'video' / 'zaman.js').read_text(encoding='utf-8'); Z = json.loads(z[z.index('{'):z.rindex('}') + 1])
SURE, VUR = Z['sure'], Z['bas'][3] + Z['vur']
def oku(p):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', str(p), '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'])
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
def yaz(p, x):
    x = np.vstack([x, x])
    with wave.open(str(p), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T.clip(-1, 1) * 32767).astype(np.int16).tobytes())
N = int(SURE * SR); tt = np.arange(N) / SR; rng = np.random.default_rng(8)
ses = np.zeros(N); a = oku(S / 'anlatim.mp3'); j = int(GECIKME * SR); a = a[:N - j]; ses[j:j + len(a)] = a
yaz(S / 'diyalog.wav', ses)
amb = np.zeros(N); b_, a_ = butter(2, 400 / (SR / 2))
amb += lfilter(b_, a_, rng.standard_normal(N)) * .012 * (1 + .5 * np.sin(tt * .7))
for _ in range(int(SURE * 2.2)):
    t0 = rng.random() * SURE; f = 4200 + rng.random() * 900; n = int(SR * .18); x = np.arange(n) / SR
    env = (np.sin(2 * np.pi * 28 * x) > .2) * np.exp(-x * 9); k = int(t0 * SR); amb[k:k + n] += (np.sin(2 * np.pi * f * x) * env * .02)[:N - k]
n = int(SR * .35); x = np.arange(n) / SR; k = int(VUR * SR)
amb[k:k + n] += ((np.sin(2 * np.pi * (70 + 60 * np.exp(-x * 30)) * x) * np.exp(-x * 14) + lfilter(b_, a_, rng.standard_normal(n)) * np.exp(-x * 30) * 2) * .35)[:N - k]
yaz(S / 'efekt.wav', amb)
muzik = B.parent / '04-golgedeki-dua' / 'ses' / 'muzik.mp3'
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', str(S / 'diyalog.wav'), '-i', str(S / 'efekt.wav'), '-i', str(muzik), '-filter_complex',
    f"[0:a]asplit=2[ses][yan];[2:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:{SURE},asetpts=N/SR/TB,volume=0.08,afade=t=in:d=1.5,afade=t=out:st={SURE - 2.6}:d=2.6[m];"
    f"[m][yan]sidechaincompress=threshold=0.02:ratio=4:attack=80:release=600[md];[ses][1:a][md]amix=inputs=3:duration=first:normalize=0[out]",
    '-map', '[out]', '-ar', str(SR), '-t', str(SURE), str(S / 'ham_miks.wav')], check=True)
olc = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(S / 'ham_miks.wav'), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
d = json.loads(olc[olc.rindex('{'):olc.rindex('}') + 1])
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', str(S / 'ham_miks.wav'), '-af',
    f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}:linear=true",
    '-ar', str(SR), str(S / 'final_miks.wav')], check=True)
(S / 'ham_miks.wav').unlink(); print('tamam', SURE, 'sn; değnek', round(VUR, 2))
