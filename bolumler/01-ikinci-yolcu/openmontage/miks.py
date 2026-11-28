# OpenMontage audio_mixer (full_mix): replikler + piyano (konusmada kisilir) + ambiyans, -14 LUFS.
# Calistirma: cd kaynaklar/OpenMontage && .venv/bin/python ../../bolumler/01-ikinci-yolcu/openmontage/miks.py
import sys, json; sys.path.insert(0, '.')
from pathlib import Path
from tools.tool_registry import registry
registry.discover()
P = Path('projects/ikinci-yolcu-cift-pozlama/assets')
rep = json.load(open(P / 'audio/replikler.json', encoding='utf-8'))
tracks = [{'path': r['yol'], 'role': 'speech', 'start_seconds': r['bas'], 'volume': 1.0} for r in rep]
tracks += [{'path': str(P / 'music/piyano.wav'), 'role': 'music', 'volume': 0.55, 'fade_out_seconds': 0.8},
           {'path': str(P / 'audio/ambiyans.wav'), 'role': 'sfx', 'volume': 0.42}]
res = registry._tools['audio_mixer'].execute({'operation': 'full_mix', 'tracks': tracks, 'target_duration': 48.6,
    'ducking': {'enabled': True, 'music_volume_during_speech': 0.4, 'attack_ms': 250, 'release_ms': 700},
    'normalize': True, 'loudnorm_target': -14, 'output_path': str(P / 'audio/final_miks.wav')})
print(res.success, res.error or res.data)
