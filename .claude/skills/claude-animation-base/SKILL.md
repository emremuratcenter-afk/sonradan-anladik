---
name: claude-animation-base
description: p5.js + p5.brush ile fırça darbeli, kaynayan çizgili el yapımı karakter animasyonu (ClaudeAnimationBase). Sonradan Anladık'ta karakterli, duygusal sahneleri resimli/fırçalı görünümde canlandırmak, duygu ve bakış yönü olan karakter sayfası kurmak için kullan.
---

# ClaudeAnimationBase (proje içi)

Başlangıç kiti alt modül: `kaynaklar/ClaudeAnimationBase` (MIT). Boşsa: `git submodule update --init --depth 1 kaynaklar/ClaudeAnimationBase`.

1. Önce `kaynaklar/ClaudeAnimationBase/ANIMATION_GUIDE.md`'yi baştan sona oku: kurallar (fırça, düz 2B, kaynayan çizgi; sahnede her an bir şey olur; geçişler), iş akışı (storyboard → çekim çekim kur → kontak sayfası/şerit/kırpma ile kendi işine bak → render) ve API.
2. Kurulum: `cd kaynaklar/ClaudeAnimationBase && npm install`. Render: `node render.mjs --clip --out=out/video.mp4` (bu makinede `--chrome=/opt/pw-browsers/chromium --soft-gl`; GPU yok, suluboya dolgular yavaş, gerekirse onlardan kaçın).
3. **Clawd karakterini kullanma**: Anthropic'e ait, kanalda kullanılamaz. `src/clawd.js` yapısını örnek alıp kendi karakterlerimizi (anne, oğul vb.) yaz.
4. Çalışmayı `bolumler/NN-ad/` altına koy; kitin `src/` dosyalarını oraya kopyalayıp oradan çalıştır, alt modülün içini değiştirme.
