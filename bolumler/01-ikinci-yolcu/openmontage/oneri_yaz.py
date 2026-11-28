# OpenMontage "ikinci-yolcu-cift-pozlama" projesinin research (tamam) ve proposal (onay bekliyor) kayitlarini yazar.
# Calistirma: cd kaynaklar/OpenMontage && .venv/bin/python ../../bolumler/01-ikinci-yolcu/openmontage/oneri_yaz.py
import sys; sys.path.insert(0, '.')
from pathlib import Path
from lib.checkpoint import write_checkpoint
PID = 'ikinci-yolcu-cift-pozlama'; PD = Path('projects')
REPO = 'https://github.com/emremuratcenter-afk/sonradan-anladik/blob/claude/exciting-edison-gkiv2z/'
LEMO = 'https://github.com/lemomo-ai/lemo-opuscar/blob/main/'
research = {
 'version': '1.0', 'topic': 'Sonradan Anladık · Bölüm 01 · İkinci Yolcu (patronun özgün senaryosu, çift pozlama stili)', 'research_date': '2026-11-28',
 'landscape': {'existing_content': [
   {'title': 'Stil turu 1 (5 kare)', 'source': 'proje içi', 'angle': 'Kendi çizimimizle beş stil', 'what_it_covers': 'Kâğıt fener, kalem+suluboya, 50ler, fırça, 3D minyatür', 'what_it_misses': 'Patron beğenmedi'},
   {'title': 'Stil turu 2 (5 kare)', 'source': 'proje içi', 'angle': 'Lemo motorlarıyla beş stil', 'what_it_covers': 'Mürekkep, suluboya, 50ler, çift pozlama, lastik kol', 'what_it_misses': 'Hareket ve ses'},
   {'title': 'Reddedilen gece versiyonu', 'source': 'proje içi', 'angle': 'Gece dolmuşu', 'what_it_covers': 'Sahne mantığı ve zamanlama', 'what_it_misses': 'Görsel dil reddedildi'}],
  'saturated_angles': ['Yas ve kayıp üzerine düz anlatılan hüzünlü Reels'],
  'underserved_gaps': ['İyiliğin nesiller arası, isimsiz biçimde devri; siluetin içinde taşınan geçmiş']},
 'data_points': [
  {'claim': 'Senaryo sabittir; 12 sahne, ~48,6 sn', 'source_url': REPO + 'bolumler/01-ikinci-yolcu/senaryo.md', 'credibility': 'primary_source'},
  {'claim': 'Seslendirme zamanları 16 replik olarak hazır', 'source_url': REPO + 'bolumler/01-ikinci-yolcu/seslendirme_metni.txt', 'credibility': 'primary_source'},
  {'claim': 'Patron çift pozlama stilini seçti', 'source_url': REPO + 'stil/alternatifler2/cift-pozlama/index.html', 'credibility': 'primary_source'}],
 'audience_insights': {'common_questions': ['Annem neden hâlâ iki kişilik ödüyor?', 'Babası için mi?', 'İkinci yolcu kim?'],
  'misconceptions': [{'myth': 'Anne yas tutuyor, babası için ödüyor', 'reality': 'Babanın çocukken aldığı isimsiz bir iyiliği bir yabancıya ödüyor; oğul bu borcu devralıyor', 'source': 'senaryo.md'}],
  'knowledge_level': 'genel izleyici, Türkçe Instagram Reels'},
 'angles_discovered': [
  {'name': 'Siluet bir penceredir', 'hook': 'Annenin silueti, babanın hiç tanımadığı bir iyiliğin sabahını taşıyor', 'type': 'narrative', 'why_now': 'Stilin özü hikâyenin sonradan anlaşılma yapısıyla örtüşüyor'},
  {'name': 'Aynı açıdan iki el', 'hook': 'İlk karede annenin, son karede oğlun eli', 'type': 'narrative', 'why_now': 'Patronun yönetmen notu'},
  {'name': 'Tek sıcak ışık', 'hook': 'Siyah-beyaz dünyada yalnızca paralar ve pencereler yanar', 'type': 'evergreen', 'why_now': 'Stilin renk kuralı ile tek canlı nesne fikri aynı'}],
 'sources': [
  {'url': REPO + 'bolumler/01-ikinci-yolcu/senaryo.md', 'title': 'Senaryo ve kurgu planı', 'used_for': 'tüm özet'},
  {'url': REPO + 'bolumler/01-ikinci-yolcu/seslendirme_metni.txt', 'title': 'Seslendirme metni', 'used_for': 'zamanlama'},
  {'url': REPO + 'bolumler/01-ikinci-yolcu/ikinci_yolcu.srt', 'title': 'Altyazı', 'used_for': 'zamanlama'},
  {'url': LEMO + 'styles/double-exposure/STYLE.md', 'title': 'Double Exposure STYLE.md', 'used_for': 'görsel gramer'},
  {'url': LEMO + 'DIRECTOR.md', 'title': 'Lemo-Opuscar DIRECTOR.md', 'used_for': 'yönetmenlik'},
  {'url': 'https://huggingface.co/rhasspy/piper-voices', 'title': 'Piper ses modelleri', 'used_for': 'Türkçe seslendirme'}]}
CONCEPT = lambda **k: {'target_platform': 'instagram', 'target_duration_seconds': 48.6, 'tone': 'sessiz, hüzünlü, sıcak', **k}
proposal = {
 'version': '1.0',
 'concept_options': [
  CONCEPT(id='c1', title='Eller ve siluetler (önerilen)', hook='İlk karede annenin, son karede oğlun eli aynı açıdan; ikisi de içinde ışıkları yanan bir şehir taşıyan siluet',
          narrative_structure='story', core_message='El siluetleri açılış ve kapanış; ortada figür siluetleri; anıda siluetin içine itme; sonda iç ve dış görüntü hizalanır, kapı açılır, ışık dolar',
          visual_approach='Kodla çizilmiş siyah-beyaz ikinci pozlama + tek sıcak lamba ışığı; HTML canvas, atelier', key_points=['yönetmen notu: aynı açıdan iki el', 'anı sahnesinde siluetin içine girilir', 'sonda hizalama ve kapı ışığı'],
          why_this_works='Yönetmen notunu stilin pencere metaforuyla birleştirir; anlam ikinci izlemede açılır'),
  CONCEPT(id='c2', title='Tek siluet, değişen iç', hook='Bütün film annenin profilinin içinde akar', narrative_structure='story', core_message='Sabit siluet, içerideki sahneler değişir; finalde siluet oğula dönüşür (iki tam siluet üst üste)',
          visual_approach='Aynı teknik, az kesme', key_points=['çok sakin', 'tek kadraj'], why_this_works='Okunur ama 48 sn tek kadraj Reels için yavaş kalabilir'),
  CONCEPT(id='c3', title='Dolmuş silueti', hook='Dolmuşun kendisi bir pencere', narrative_structure='story', core_message='Dolmuş silueti şehirde yol alır, her durakta içerideki anı değişir',
          visual_approach='Aynı teknik, araç silueti', key_points=['yer duygusu', 'karakterler küçük'], why_this_works='Yer güçlü; eller ve yüzler az, yakınlık zayıf')],
 'selected_concept': {'concept_id': 'c1', 'rationale': 'Öneri; patron onayı bekleniyor'},
 'production_plan': {'pipeline': 'animation', 'composition_mode': 'atelier', 'renderer_family': 'animation-first',
  'art_direction': 'Siyah-beyaz, yüksek anahtar şafak dışarısı; siluetlerin içinde kodla çizilmiş gece şehri; tek sıcak renk lamba ışığı rgb(255,161,82); Newsreader italik altyazı; push-in ve hizalama (register) imza hareketi',
  'taste_profile': {'design_read': 'Sessiz, şiirsel, afiş gücünde kareler; az yazı, çok boşluk', 'visual_variance': 3, 'motion_intensity': 3, 'information_density': 2},
  'stages': [
   {'stage': 'script', 'tools': [{'tool_name': 'senaryo.md', 'role': 'sabit senaryo', 'available': True}], 'approach': 'Senaryo değiştirilmez'},
   {'stage': 'assets', 'tools': [{'tool_name': 'piper_tts', 'role': 'Türkçe seslendirme', 'provider': 'piper', 'available': True, 'estimated_cost_usd': 0}], 'approach': 'Yerel, ücretsiz'},
   {'stage': 'compose', 'tools': [{'tool_name': 'video_compose', 'role': 'atelier render', 'provider': 'hyperframes veya remotion (patron seçecek)', 'available': True, 'estimated_cost_usd': 0}], 'approach': 'Elle yazılmış HTML sahneler'}],
  'delivery_promise': {'promise_type': 'motion_led', 'motion_required': True, 'source_required': False, 'tone_mode': 'intimate', 'quality_floor': 'broadcast', 'approved_fallback': None},
  'voice_selection': {'provider': 'piper', 'voice_id': 'tr_TR-dfki-medium', 'rationale': 'Bu makinedeki tek Türkçe ses; ücretsiz', 'estimated_cost_usd': 0, 'delivery_style': 'sakin anlatıcı', 'sample_approval_required': True},
  'music_source': {'source_type': 'none', 'mood_direction': 'Karar bekliyor: kodla üretilmiş ambiyans + yumuşak piyano motifi (önerilen) | patronun parçası', 'estimated_cost_usd': 0},
  'alternative_paths': [{'description': 'Patronun kendi ses kaydı', 'total_cost_usd': 0, 'quality_level': 'premium', 'what_changes': 'Seslendirme insan sesi olur'},
                        {'description': 'Bulut TTS (API anahtarı gerekir)', 'total_cost_usd': 1, 'quality_level': 'standard', 'what_changes': 'Daha doğal ses, ücretli'}]},
 'cost_estimate': {'total_estimated_usd': 0, 'line_items': [{'tool': 'piper_tts', 'operation': '16 replik', 'quantity': 16, 'estimated_usd': 0}, {'tool': 'video_compose', 'operation': 'final render', 'quantity': 1, 'estimated_usd': 0}], 'budget_verdict': 'no_budget_set'},
 'approval': {'status': 'pending'}}
write_checkpoint(PD, PID, 'research', 'completed', {'research_brief': research}, pipeline_type='animation')
print(write_checkpoint(PD, PID, 'proposal', 'awaiting_human', {'proposal_packet': proposal}, pipeline_type='animation', human_approval_required=True))
