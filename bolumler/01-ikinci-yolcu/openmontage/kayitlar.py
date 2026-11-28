# OpenMontage "ikinci-yolcu-cift-pozlama" projesinin onay, karar, senaryo ve sahne plani kayitlari.
# Calistirma: cd kaynaklar/OpenMontage && .venv/bin/python ../../bolumler/01-ikinci-yolcu/openmontage/kayitlar.py
import sys, json; sys.path.insert(0, '.')
from pathlib import Path
from lib.checkpoint import write_checkpoint, read_checkpoint
PID = 'ikinci-yolcu-cift-pozlama'; PD = Path('projects')
SAHNE = json.load(open(Path(__file__).with_name('sahneler.json'), encoding='utf-8'))

def opt(i, label, score, reason, rej=None):
    d = {'option_id': i, 'label': label, 'score': score, 'reason': reason}
    if rej: d['rejected_because'] = rej
    return d

kararlar = {'version': '1.0', 'project_id': PID, 'decisions': [
 {'decision_id': 'd-001', 'stage': 'proposal', 'category': 'concept_selection', 'subject': 'Bolum 01 kurgu fikri',
  'options_considered': [opt('c1', 'Eller ve siluetler', .9, 'Yonetmen notu ile stilin pencere metaforu birlesir'), opt('c2', 'Tek siluet, degisen ic', .6, 'Sakin', 'Reels icin yavas'), opt('c3', 'Dolmus silueti', .5, 'Yer guclu', 'Yakinlik zayif')],
  'selected': 'c1', 'reason': 'Patron secti (AskUserQuestion, 28 Kasim 2026)'},
 {'decision_id': 'd-002', 'stage': 'proposal', 'category': 'render_runtime_selection', 'subject': 'Kompozisyon motoru',
  'options_considered': [opt('hyperframes', 'HyperFrames', .9, 'Cift pozlama karesi zaten HTML canvas; dogrudan tasinir'), opt('remotion', 'Remotion', .6, 'Hazir altyazi bilesenleri', 'Canvas sahnesini React e tasimak gerekir'), opt('ffmpeg', 'FFmpeg', .1, 'Yalnizca birlestirme', 'Hareketli kompozisyon yapamaz')],
  'selected': 'hyperframes', 'reason': 'Patron secti; iki motor da sunuldu'},
 {'decision_id': 'd-003', 'stage': 'proposal', 'category': 'composition_mode', 'subject': 'Kompozisyon yazim modu',
  'options_considered': [opt('atelier', 'Atelier (elle yazilmis)', .95, 'Ozgun gorsel dil, hero is'), opt('templated', 'Sablon sahne turleri', .2, 'Hizli', 'Cift pozlama sablonu yok, herkesinkine benzer')],
  'selected': 'atelier', 'reason': 'Seriye ozel gorsel dil'},
 {'decision_id': 'd-004', 'stage': 'proposal', 'category': 'voice_selection', 'subject': 'Seslendirme saglayicisi',
  'options_considered': [opt('piper_tr_dfki', 'Piper tr_TR-dfki-medium', .7, 'Yerel, ucretsiz, tek Turkce ses'), opt('kendi_ses', 'Patronun kendi kaydi', .9, 'En dogal', 'Henuz kayit yok'), opt('bulut_tts', 'Bulut TTS', .6, 'Dogal', 'API anahtari ve ucret')],
  'selected': 'piper_tr_dfki', 'reason': 'Patron secti; ornek dinletildi'},
 {'decision_id': 'd-005', 'stage': 'proposal', 'category': 'music_source', 'subject': 'Muzik kaynagi',
  'options_considered': [opt('kod', 'Kodla ambiyans + piyano', .7, 'Ucretsiz, tutarli'), opt('pixabay', 'Pixabay muzik aramasi', .5, 'Telifsiz', 'Site bot korumasi 403 donuyor'), opt('byo', 'Patronun parcasi', .6, 'Secilmis muzik', 'Parca yok'), opt('yok', 'Yalnizca ambiyans', .4, 'Sessiz', 'Patron muzik istedi')],
  'selected': 'kod', 'reason': 'Patron secti'},
 {'decision_id': 'd-006', 'stage': 'proposal', 'category': 'approval_policy', 'subject': 'Kalan onay kapilari',
  'options_considered': [opt('tam_yetki', 'Sonuna kadar git', .9, 'Senaryo sabit; ajan her asamada kendi kontrolunu yapar'), opt('her_kapi', 'Her kapida dur', .6, 'Daha cok gorunurluk', 'Patron istemedi')],
  'selected': 'tam_yetki', 'reason': 'Patron script, scene_plan ve assets kapilarini onceden onayladi (AskUserQuestion, 28 Kasim 2026)'}]}

def oneri_onayla():
    cp = read_checkpoint(PD, PID, 'proposal')
    pp = cp['artifacts']['proposal_packet']
    pp['approval'] = {'status': 'approved', 'user_notes': 'Eller ve siluetler; HyperFrames; Piper TR; kodla ambiyans + piyano; kalan kapilar onceden onaylandi'}
    pp['selected_concept'] = {'concept_id': 'c1', 'rationale': 'Patron secti'}
    pl = pp['production_plan']; pl['render_runtime'] = 'hyperframes'
    pl['music_source'] = {'source_type': 'ai_generated', 'provider': 'kod (prosedurel sentez)', 'mood_direction': 'Dolmus motoru ve sokak ugultusu, seyrek yumusak piyano motifi', 'estimated_cost_usd': 0}
    write_checkpoint(PD, PID, 'proposal', 'completed', {'proposal_packet': pp, 'decision_log': kararlar}, pipeline_type='animation', human_approval_required=True, human_approved=True)

def senaryo():
    s = {'version': '1.0', 'title': 'İkinci Yolcu', 'total_duration_seconds': SAHNE['sure'],
         'sections': [{'id': r['id'], 'label': r['kim'], 'text': r['metin'], 'start_seconds': r['bas'], 'end_seconds': r['son'],
                       'speaker_directions': r.get('ton', 'sakin anlatıcı'), 'source_ref': 'bolumler/01-ikinci-yolcu/seslendirme_metni.txt'} for r in SAHNE['replikler']]}
    write_checkpoint(PD, PID, 'script', 'completed', {'script': s}, pipeline_type='animation', human_approval_required=True, human_approved=True)

ROL = {'s01': 'establish_context', 's02': 'introduce_subject', 's03': 'build_tension', 's04': 'introduce_subject', 's05': 'build_tension', 's06': 'emotional_beat', 's07': 'transition',
       's08': 'deliver_payload', 's09': 'transition', 's10': 'emotional_beat', 's11': 'build_tension', 's12': 'resolution'}
def sahne_plani():
    sp = {'version': '1.0', 'scenes': [{'id': c['id'], 'type': 'animation', 'description': c['aciklama'], 'start_seconds': c['bas'], 'end_seconds': c['son'],
          'framing': c.get('kadraj', ''), 'movement': c.get('hareket', ''), 'narrative_role': ROL[c['id']], 'information_role': c.get('rol', ''), 'hero_moment': bool(c.get('hero'))} for c in SAHNE['sahneler']]}
    write_checkpoint(PD, PID, 'scene_plan', 'completed', {'scene_plan': sp}, pipeline_type='animation', human_approval_required=True, human_approved=True)

if __name__ == '__main__':
    adim = sys.argv[1] if len(sys.argv) > 1 else 'hepsi'
    if adim in ('hepsi', 'oneri'): oneri_onayla()
    if adim in ('hepsi', 'senaryo'): senaryo()
    if adim in ('hepsi', 'sahne'): sahne_plani()
    print('tamam:', adim)

def varliklar():
    A = 'projects/' + PID + '/assets/'
    rep = json.load(open(A + 'audio/replikler.json', encoding='utf-8'))
    sahne_of = lambda t: next(c['id'] for c in SAHNE['sahneler'] if c['bas'] <= t < c['son'])
    assets = [{'id': 'n-' + r['id'], 'type': 'narration', 'path': r['yol'], 'source_tool': 'piper_tts', 'provider': 'piper', 'model': 'tr_TR-dfki-medium',
               'scene_id': sahne_of(r['bas']), 'duration_seconds': r['sure'], 'cost_usd': 0, 'format': 'wav',
               'generation_summary': f"{r['kim']}, length_scale={r['length_scale']}"} for r in rep]
    assets += [{'id': 'm-piyano', 'type': 'music', 'path': A + 'music/piyano.wav', 'source_tool': 'muzik_ambiyans.py (prosedurel sentez)', 'scene_id': 's01', 'duration_seconds': 48.6, 'cost_usd': 0, 'license': 'kendi uretimimiz', 'format': 'wav'},
               {'id': 'x-ambiyans', 'type': 'sfx', 'path': A + 'audio/ambiyans.wav', 'source_tool': 'muzik_ambiyans.py (prosedurel sentez)', 'scene_id': 's01', 'duration_seconds': 48.6, 'cost_usd': 0, 'license': 'kendi uretimimiz', 'format': 'wav'},
               {'id': 'x-miks', 'type': 'audio', 'path': A + 'audio/final_miks.wav', 'source_tool': 'audio_mixer (full_mix)', 'scene_id': 's01', 'duration_seconds': 48.6, 'cost_usd': 0, 'format': 'wav'}]
    write_checkpoint(PD, PID, 'assets', 'completed', {'asset_manifest': {'version': '1.0', 'assets': assets}}, pipeline_type='animation', human_approval_required=True, human_approved=True)

if __name__ == '__main__' and len(sys.argv) > 1 and sys.argv[1] == 'varlik':
    varliklar(); print('tamam: varlik')
