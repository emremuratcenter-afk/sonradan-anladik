---
name: lemo-opuscar
description: Sonradan Anladık için Lemo-Opuscar stil kütüphanesini kullanır (100 kodla çizilen film stili: suluboya, mürekkep, kâğıt fener, gravür, kurşun kalem, karakalem, 3D boya kalemi vb.). Yeni bir stil seçerken, bir bölümü kütüphanedeki bir stille çizerken ya da stil kataloğunu gösterirken kullan.
---

# Lemo-Opuscar (proje içi)

Kütüphane bu repoda alt modül: `kaynaklar/lemo-opuscar` (github.com/lemomo-ai/lemo-opuscar).
Kod MIT; rehberler CC BY-NC 4.0 + kendi filmlerimiz için kullanma izni; ürettiğimiz filmler bizimdir (ticari dahil).

1. `export LEMO_OPUSCAR_HOME="$(git rev-parse --show-toplevel)/kaynaklar/lemo-opuscar"` ve `LIB=$LEMO_OPUSCAR_HOME`.
   Alt modül boşsa: `git submodule update --init --depth 1 kaynaklar/lemo-opuscar`.
2. Paketler ilk kez: `cd "$LIB" && npm install` ve gerekiyorsa `python3 -m venv .venv && .venv/bin/pip install -r requirements.txt`.
3. `$LIB/AGENTS.md`'yi oku ve akışını izle: stil seçimi (`$LIB/styles/README.md`, her stilin `STYLE.md`'si), tek tur soru, `TREATMENT.md`, üretim, teslim (`$LIB/DIRECTOR.md`).
4. Proje klasörü `bolumler/NN-ad/`; araçları `$LIB`'den, projenin mutlak yoluyla çalıştır: `cd "$LIB" && node core/render/still.mjs "<proje>" 1.5 3`.

Proje kuralları önce gelir (CLAUDE.md): Türkçe konuş, AI görsel/video üretimi yok. ✦ işaretli stiller görüntü üretici ister, önerme.
Bu bulut makinesinde tarayıcı: `CHROME_PATH=/opt/pw-browsers/chromium`.
