# OpenMontage video_compose (render_runtime=hyperframes, composition_mode=atelier) ile final render + edit/compose kayitlari.
# Once: sh bolumler/01-ikinci-yolcu/video/esitle.sh
# Calistirma: cd kaynaklar/OpenMontage && .venv/bin/python ../../bolumler/01-ikinci-yolcu/openmontage/render_final.py
import sys, json, time; sys.path.insert(0, '.')
from pathlib import Path
from tools.tool_registry import registry
from lib.checkpoint import write_checkpoint, read_checkpoint
registry.discover()
PID = 'ikinci-yolcu-cift-pozlama'; PD = Path('projects'); PR = PD / PID
am = read_checkpoint(PD, PID, 'assets')['artifacts']['asset_manifest']
pp = read_checkpoint(PD, PID, 'proposal')['artifacts']['proposal_packet']
ed = {'version': '1.0', 'render_runtime': 'hyperframes', 'composition_mode': 'atelier', 'renderer_family': 'animation-first',
      'cuts': [{'id': 'tam', 'source': 'hyperframes/index.html', 'in_seconds': 0, 'out_seconds': 48.6}],
      'metadata': {'not': 'Tek atelier kompozisyon; 12 sahne kendi içinde ekran karışımlı geçişlerle bağlanır; ses tek miks (audio_mixer full_mix)'}}
write_checkpoint(PD, PID, 'edit', 'completed', {'edit_decisions': ed}, pipeline_type='animation')
out = PR / 'renders' / 'final.mp4'
t0 = time.time()
res = registry._tools['video_compose'].execute({'operation': 'render', 'edit_decisions': ed, 'asset_manifest': am, 'proposal_packet': pp,
      'workspace_path': str(PR / 'hyperframes'), 'output_path': str(out), 'fps': 30,
      'script_text': ' '.join(s['text'] for s in read_checkpoint(PD, PID, 'script')['artifacts']['script']['sections'])})
print('sure', round(time.time() - t0), 'sn', res.success, res.error)
d = res.data or {}
print(json.dumps({k: d.get(k) for k in ('output_path', 'final_review_status')}, ensure_ascii=False))
fr = d.get('final_review') or {}
print(json.dumps({'status': fr.get('status'), 'issues': fr.get('issues_found'), 'checks': list((fr.get('checks') or {}).keys())}, ensure_ascii=False)[:2000])
if res.success and out.exists():
    rr = {'version': '1.0', 'outputs': [{'path': str(out), 'format': 'mp4', 'resolution': '1080x1920', 'duration_seconds': 48.6}]}
    write_checkpoint(PD, PID, 'compose', 'completed', {'render_report': rr}, pipeline_type='animation')
    print('compose kaydi yazildi')
