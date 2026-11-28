# OpenMontage piper_tts araciyla 16 repligi uretir; her repligi senaryodaki zaman penceresine sigdirir.
# Calistirma: cd kaynaklar/OpenMontage && PATH=$PWD/.venv/bin:$PATH .venv/bin/python ../../bolumler/01-ikinci-yolcu/openmontage/ses_uret.py
import sys, json, subprocess; sys.path.insert(0, '.')
from pathlib import Path
from tools.tool_registry import registry
registry.discover()
TTS = registry._tools['piper_tts']
SAHNE = json.load(open(Path(__file__).with_name('sahneler.json'), encoding='utf-8'))
OUT = Path('projects/ikinci-yolcu-cift-pozlama/assets/audio'); OUT.mkdir(parents=True, exist_ok=True)
HIZ = {'anlatıcı': 1.15, 'anne': 1.28, 'çocuk': 1.0, 'yaşlı şoför': 1.3, 'genç şoför': 1.05}
sure = lambda p: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)]).decode())
sonuc = []
for r in SAHNE['replikler']:
    pencere = r['son'] - r['bas'] + 0.35
    ls = HIZ.get(r['kim'], 1.15)
    for _ in range(6):
        p = OUT / f"{r['id']}.wav"
        res = TTS.execute({'text': r.get('ses', r['metin']).replace('“', '').replace('”', ''), 'model': 'tr_TR-dfki-medium', 'length_scale': ls, 'sentence_silence': 0.25, 'output_path': str(p)})
        assert res.success, res.error
        d = sure(p)
        if d <= pencere or ls <= 0.85: break
        ls = round(ls * pencere / d * 0.98, 3)
    sonuc.append({'id': r['id'], 'kim': r['kim'], 'bas': r['bas'], 'sure': round(d, 2), 'pencere': round(pencere, 2), 'length_scale': ls, 'yol': str(p)})
    print(f"{r['id']} {r['kim']:12s} {d:5.2f}s / {pencere:4.2f}s  ls={ls}")
json.dump(sonuc, open(OUT / 'replikler.json', 'w'), ensure_ascii=False, indent=1)
