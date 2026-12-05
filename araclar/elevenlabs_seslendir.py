"""ElevenLabs ile replik seslendirme. API anahtarı ortamın ağ geçidinde (api.elevenlabs.io, xi-api-key); kodda anahtar yok.
Kullanım (proje kökünden):
  python3 araclar/elevenlabs_seslendir.py bolumler/NN-ad/ses/replikler.json
replikler.json: {"model": "eleven_multilingual_v2", "sesler": {"Anlatıcı": {"id": "...", "ayar": {...}}, ...},
                 "replikler": [{"dosya": "r01", "kim": "Anlatıcı", "metin": "..."}, ...]}
Çıktı: aynı klasörde replikler/rNN.mp3. Var olan dosya atlanır (yeniden üretmek için dosyayı sil).
Bilinen sesler: Eyüp Tulûhan Etker 5HEFEBb9WCCpCdgZE77B · Orçun Togan c9eIhSvMHBxtYhLX4oBt
"""
import json, sys, urllib.request
from pathlib import Path

cfg_yol = Path(sys.argv[1]); cfg = json.loads(cfg_yol.read_text(encoding='utf-8'))
out = cfg_yol.parent / 'replikler'; out.mkdir(exist_ok=True)
R = cfg['replikler']
for i, r in enumerate(R):
    hedef = out / f"{r['dosya']}.mp3"
    if hedef.exists(): print('var:', hedef.name); continue
    ses = cfg['sesler'][r['kim']]
    govde = {'text': r['metin'], 'model_id': cfg.get('model', 'eleven_multilingual_v2'), 'language_code': 'tr',
             'voice_settings': {'stability': .5, 'similarity_boost': .8, 'style': .15, 'use_speaker_boost': True, **ses.get('ayar', {})}}
    if i > 0: govde['previous_text'] = R[i - 1]['metin']
    if i + 1 < len(R): govde['next_text'] = R[i + 1]['metin']
    istek = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{ses['id']}?output_format=mp3_44100_128",
                                   data=json.dumps(govde).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    with urllib.request.urlopen(istek, timeout=120) as y: hedef.write_bytes(y.read())
    print('üretildi:', hedef.name, r['kim'], '|', r['metin'][:50])
