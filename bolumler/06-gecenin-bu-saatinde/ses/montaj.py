"""Bölüm 06 ses montajı: ElevenLabs replikleri (ses/replikler/r01..r14.mp3) sırayla yerleşir; sahne sınırları cümlelere göre hesaplanır
(video/zaman.js), gece ambiyansı (cırcır böceği, rüzgâr) ve değnek vuruşu kodla, Gölgedeki Dua neşidesi kısık (konuşmada sidechain),
iki geçişli -14 LUFS. Çalıştırma (proje kökünden): python3 bolumler/06-gecenin-bu-saatinde/ses/montaj.py
Çıktılar: ses/diyalog.wav, ses/final_miks.wav, video/zaman.js, ses/replik_zaman.json"""
import json, subprocess, wave, numpy as np
from pathlib import Path
B = Path(__file__).resolve().parent.parent; S = B / 'ses'; SR = 48000
def sure(p): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)]))
def oku(p):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', str(p), '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'])
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
def yaz(p, x):
    x = np.vstack([x, x]) if x.ndim == 1 else x
    with wave.open(str(p), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T.clip(-1, 1) * 32767).astype(np.int16).tobytes())

# sahne -> o sahnede okunan replikler (1'den), en kısa sahne süresi
SAHNE = [([1], 0), ([2], 2.4), ([3, 4], 0), ([5, 6], 0), ([7], 0), ([8], 1.0), ([9], 3.1), ([10], 3.0), ([11], 4.6), ([12], 4.0), ([13, 14], 0)]
ONCE, ARA, SONRA, IMZA = .35, .35, .33, 1.95
dur = {i: sure(S / 'replikler' / f'r{i:02d}.mp3') for i in range(1, 15)}
bas, rep_bas, t = [], {}, 0.0
for n, (rl, enaz) in enumerate(SAHNE):
    a = t; bas.append(round(a, 2)); t = a + (ONCE if n else .4)
    for k, i in enumerate(rl):
        if k: t += ARA
        rep_bas[i] = round(t, 2); t += dur[i]
    t = max(t + SONRA, a + enaz)
SURE = round(t - SONRA + IMZA, 2)
vur = round(rep_bas[6] - bas[3], 2)                   # s04: değnek "Gecenin bu saatinde!" ile yere vurur
tut = round(rep_bas[11] + dur[11] * .5 - bas[8], 2)    # s09: el "elini tuttu" civarında kavranır
(B / 'video' / 'zaman.js').write_text('// Sahne başlangıçları ve iç zamanlar, ses/montaj.py üretir (repliklere göre).\n' +
    f'const ZAMAN = {json.dumps({"bas": bas, "sure": SURE, "vur": vur, "tut": tut})};\n', encoding='utf-8')
json.dump({'replik': [[f'r{i:02d}', rep_bas[i], round(dur[i], 2)] for i in range(1, 15)]}, open(S / 'replik_zaman.json', 'w'), indent=1)

N = int(SURE * SR); tt = np.arange(N) / SR; rng = np.random.default_rng(8)
diyalog = np.zeros(N)
for i in range(1, 15):
    a = oku(S / 'replikler' / f'r{i:02d}.mp3'); j = int(rep_bas[i] * SR); a = a[:N - j]; diyalog[j:j + len(a)] += a
yaz(S / 'diyalog.wav', diyalog)
# gece ambiyansı: cırcır böceği cıvıltıları + alçak rüzgâr; değnek vuruşu
amb = np.zeros(N)
from scipy.signal import butter, lfilter
b_, a_ = butter(2, 400 / (SR / 2)); amb += lfilter(b_, a_, rng.standard_normal(N)) * .012 * (1 + .5 * np.sin(tt * .7))
for _ in range(int(SURE * 2.2)):
    t0 = rng.random() * SURE; f = 4200 + rng.random() * 900; n = int(SR * .18); x = np.arange(n) / SR
    env = (np.sin(2 * np.pi * 28 * x) > .2) * np.exp(-x * 9); j = int(t0 * SR)
    amb[j:j + n] += (np.sin(2 * np.pi * f * x) * env * .02)[:N - j]
n = int(SR * .35); x = np.arange(n) / SR; j = int((bas[3] + vur) * SR)
amb[j:j + n] += ((np.sin(2 * np.pi * (70 + 60 * np.exp(-x * 30)) * x) * np.exp(-x * 14) + lfilter(b_, a_, rng.standard_normal(n)) * np.exp(-x * 30) * 2) * .35)[:N - j]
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
(S / 'ham_miks.wav').unlink()
print('sahne başları', bas, 'süre', SURE, 'vur', vur, 'tut', tut)
