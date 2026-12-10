"""Bölüm 07 ses montajı (tek parça anlatım): patronun ElevenLabs anlatımı (ses/anlatim.mp3, Orçun Togan) 0,4 sn gecikmeyle yerleşir;
"ölüm" sesi sansürlü (Öl…), oda tonu, altın şıngırtısı ve sandık kapağı kodla, Gölgedeki Dua neşidesi kısık (konuşmada sidechain), iki geçişli -14 LUFS.
Sahne zamanları video/sahneler.js'te (anlatımın cümle başlarına göre; altyazı araclar/ses_hizala.py ile).
Çalıştırma (proje kökünden): python3 bolumler/07-uc-dost/ses/montaj.py"""
import json, re, subprocess, wave, numpy as np
from pathlib import Path
from scipy.signal import butter, lfilter
B = Path(__file__).resolve().parent.parent; S = B / 'ses'; SR = 48000; GECIKME = .4
js = (B / 'video' / 'sahneler.js').read_text(encoding='utf-8')
SURE = float(re.search(r'const SURE = ([\d.]+)', js).group(1))
S07 = float(re.search(r'a: ([\d.]+), b: [\d.]+, f: s07', js).group(1))
ALTIN, KAPAK = S07 + 2.8, S07 + 5.3          # sahneler.js s07: dus ss(2.8,..), kapan ss(4.7,5.5)
def oku(p):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', str(p), '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'])
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
def yaz(p, x):
    x = np.vstack([x, x])
    with wave.open(str(p), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T.clip(-1, 1) * 32767).astype(np.int16).tobytes())
def ekle(dst, t0, x):
    k = int(t0 * SR); dst[k:k + len(x)] += x[:len(dst) - k]
N = int(SURE * SR); tt = np.arange(N) / SR; rng = np.random.default_rng(7)
# Ses sansürü (patron kararı, altyazıdaki ÖL*M gibi): "ölüm" kelimelerinde yalnız "Ö" kalır, sonu 15 ms yumuşak geçişle susturulur.
# Zamanlar anlatim.mp3'ün kendi saniyesi (gecikmesiz); spektrogramdan bulundu, tam miksi faster-whisper ilkini hiç duymuyor, ikincisini "ölüktü" duyuyor (Öl bırakınca "Ölü" diye tamamlıyordu), "ölüm" değil.
SANSUR = [(0.11, 0.42), (23.06, 23.40)]
def sustur(x, araliklar, f=int(.015 * SR)):
    g = np.ones(len(x))
    for a0, b0 in araliklar:
        i, k = int(a0 * SR), int(b0 * SR); g[i:k] = 0
        n = min(f, i); g[i - n:i] = np.minimum(g[i - n:i], np.linspace(1, 0, f)[f - n:]); g[k:k + f] = np.minimum(g[k:k + f], np.linspace(0, 1, f))
    return x * g
ses = np.zeros(N); a = sustur(oku(S / 'anlatim.mp3'), SANSUR); j = int(GECIKME * SR); a = a[:N - j]; ses[j:j + len(a)] = a
yaz(S / 'diyalog.wav', ses)
amb = np.zeros(N); b_, a_ = butter(2, 300 / (SR / 2))
amb += lfilter(b_, a_, rng.standard_normal(N)) * .010 * (1 + .4 * np.sin(tt * .5))
for i in range(5):                            # elden düşen altınlar: kısa metal çınlamaları
    n = int(SR * .5); x = np.arange(n) / SR; f = 2600 + 700 * rng.random()
    ton = sum(np.sin(2 * np.pi * f * m * x) / m for m in (1, 2.76, 5.4)) * np.exp(-x * 11)
    ekle(amb, ALTIN + .55 + i * .12 + .03 * rng.random(), ton * .05)
n = int(SR * .5); x = np.arange(n) / SR      # sandık kapağı: boğuk tahta vuruşu
ekle(amb, KAPAK, (np.sin(2 * np.pi * (90 + 70 * np.exp(-x * 25)) * x) * np.exp(-x * 12) + lfilter(b_, a_, rng.standard_normal(n)) * np.exp(-x * 25) * 2) * .3)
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
(S / 'ham_miks.wav').unlink(); print('tamam', SURE, 'sn; altın', round(ALTIN, 2), 'kapak', round(KAPAK, 2))
