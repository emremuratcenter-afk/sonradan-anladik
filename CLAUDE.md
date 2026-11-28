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
- `kaynaklar/` : araç repoları (git alt modülleri): lemo-opuscar, ClaudeAnimationBase, hyperframes, OpenMontage, gsap, three.js
- `.claude/skills/` : proje skill'leri: sonradan-anladik, lemo-opuscar, claude-animation-base, hyperframes (+ cli, registry, media-use, style-sampling, reverse-any-video, slideshow, figma, remotion-to-hyperframes), onetake (alt modül; lisansı yalnız ticari olmayan kullanım)
- `assets/lib/` : seri iskeleti (`bolum.js`, `cel.js`, `insan.js`) ile gsap ve three.js derlenmiş dosyaları
- `bolumler/_sablon/` : yeni bölüm şablonu

## Komutlar
    pip install -r requirements.txt
    python -m playwright install chromium
    python araclar/render.py kare stil/kalem_stil_testi.html 0 75
    python araclar/render.py video bolumler/01-ikinci-yolcu/index.html --ses bolumler/01-ikinci-yolcu/ambiyans.wav
    git submodule update --init --depth 1        # three.js hariç (update=none); gerekirse: git submodule update --init --checkout --depth 1 kaynaklar/three.js
ffmpeg PATH'te olmalı. HyperFrames "usage note" (kullanım bildirimi) gönderme: patron onay vermedi.

## Durum (28 Kasım 2026)
- Stil: **çift pozlama** seçildi (Lemo-Opuscar double-exposure grameri, Canvas2D; fotoğraf yerine kodla çizilmiş "ikinci pozlama"; tek sıcak renk lamba ışığı). Kalem stili reddedildi.
- Bölüm 01 "İkinci Yolcu": ilk tam video OpenMontage hattıyla üretildi (`bolumler/01-ikinci-yolcu/openmontage/`, kompozisyon `bolumler/01-ikinci-yolcu/video/`, render HyperFrames). Çıktı `cikti/ikinci-yolcu-cift-pozlama.mp4` (git dışı). Seslendirme Piper `tr_TR-dfki-medium` (`~/.piper/models`), müzik/ambiyans kodla.
- Yeniden üretim: `sh bolumler/01-ikinci-yolcu/video/esitle.sh`, ardından `kaynaklar/OpenMontage` içinde sırayla `ses_uret.py`, `muzik_ambiyans.py`, `miks.py`, `render_final.py` (her betiğin başındaki komutla).
- Patron onayına bağlı: finalde kapı ışığında küçük çantalı siluet (şu an yok).
- Kod stili denemesi (B yolu, referans: kayipzamanlar.tv formatı): `stil/cel-deneme/` cel-anime, iki karakter diyaloğu, kelime kelime altyazı (Montserrat Black Italic, kilit kelime sarı).
- **Ses koyma:** videolar sessiz teslim edilir; seslendirmeyi patron sonra ekler. Ağız ve altyazı zamanlaması patronun ses dosyası gelince ondan çıkarılır (`stil/cel-deneme/ses_kur.py` mantığı).
- Karakterler hayvan olmak zorunda değil; insan da olabilir.
- **Peygamberlerin yüzü asla çizilmez** (patron kararı): arkadan, kapüşonlu, siluet ya da yalnız el/asa. Bölüm 02 "Bindiği Gemiyi Neden Deldi?" (`bolumler/02-delinen-gemi/`) bu kuralla, cel stilinde, sessiz.
- **Seri standardı (patron kararı):** Bölüm 03'ten itibaren bütün videolarda yazılar ve her şey aynı. Kurallar `.claude/skills/sonradan-anladik/stil-rehberi.md`, ortak kod `assets/lib/bolum.js` + `cel.js` + `insan.js`, yeni bölüm `bolumler/_sablon/`'dan başlar. Referans: `bolumler/03-bir-kapi-iki-savas/`.
