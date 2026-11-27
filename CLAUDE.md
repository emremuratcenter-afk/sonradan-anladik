# Sonradan Anladık · Proje Talimatları

Bu klasör "Sonradan Anladık" Instagram Reels serisinin üretim projesi. Videolar **tamamen kodla** (SVG + JavaScript, tarayıcıda render, ffmpeg ile MP4) üretilir.

- Kullanıcıyla Türkçe konuş; ona "patron" de.
- Bölüm üretmek, sahne çizmek ya da düzeltmek için `/sonradan-anladik` skill'ini kullan; görsel kurallar `.claude/skills/sonradan-anladik/stil-rehberi.md` içinde.
- AI görsel/video üretimi (Kling, Canva vb.) yok; ancak patron açıkça isterse ve önce onay alınarak.
- Her görsel değişiklikten sonra kare render edip görüntüye kendin bak; görmeden "oldu" deme.

## Klasörler
- `stil/` : onaylanan stil testi (`kalem_stil_testi.html`) ve karesi
- `bolumler/NN-ad/` : her bölümün `senaryo.md`, `index.html`, ses ve altyazı dosyaları
- `araclar/render.py` : kare ve video render
- `assets/fonts/` : Fira Sans, Crimson Text (OFL)
- `kontrol/`, `cikti/` : render çıktıları (git'e eklenmez)

## Komutlar
    pip install -r requirements.txt
    python -m playwright install chromium
    python araclar/render.py kare stil/kalem_stil_testi.html 0 75
    python araclar/render.py video bolumler/01-ikinci-yolcu/index.html --ses bolumler/01-ikinci-yolcu/ambiyans.wav
ffmpeg PATH'te olmalı.

## Durum (27 Kasım 2026)
- Stil: "soluk kalem dünyası + tek canlı nesne" onaylandı (mantık). Düzeltilecek: saçlar ve başörtüsü (rehberde ayrıntılı).
- Bölüm 01 "İkinci Yolcu": senaryo ve kurgu planı hazır (`bolumler/01-ikinci-yolcu/senaryo.md`). Eski gece versiyonu reddedildi; sahne mantığı ve zamanlama için `referans_gece_versiyonu/` klasörüne bak, görselini kopyalama.
