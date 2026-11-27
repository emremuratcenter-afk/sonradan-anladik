---
name: sonradan-anladik
description: "Sonradan Anladık" Instagram Reels serisi için bölüm üretir, sahne çizer veya düzeltir. Stil seçimi, senaryodan kurguya, kare render ve kontrol, ses ve altyazı ile MP4 teslimi. Patron "/sonradan-anladik" dediğinde ya da bir bölüm, sahne veya stil üzerinde çalışırken kullan.
---

# Sonradan Anladık · üretim skill'i

Format: dikey 1080×1920, 30 fps, Türkçe altyazı. Her şey kodla (HTML/SVG/Canvas/WebGL → kare kare → ffmpeg). AI görsel/video üretimi yok (patron açıkça isterse ve önce onay alınarak hariç).

## Araç kutusu (hepsi bu repoda)
| İş | Araç |
|---|---|
| Stil seçmek, stilin tekniğini öğrenmek | `/lemo-opuscar` (kaynaklar/lemo-opuscar, 100 stil) ve `/animation-styles` (39 stil) |
| Fırçalı, karakterli sahne | `/claude-animation-base` (p5.js + p5.brush) |
| Kurgu, geçiş, altyazı, ses yerleşimi | `/hyperframes` ve `/hyperframes-cli` (HTML + GSAP → video) |
| Kamera hareketi, ritim, "taşıma" (beat'ler birbirinden doğar) | `/onetake` tekniği — lisansı yalnız ticari olmayan kullanım: kodunu kopyalama, fikirlerini uygula |
| Uçtan uca hat, yerel seslendirme (Piper) | kaynaklar/OpenMontage |
| Kütüphaneler | `assets/lib/` : gsap.min.js (+CustomEase, DrawSVG, MorphSVG, MotionPath), three.module.js |

## Akış
1. `bolumler/NN-ad/senaryo.md`'yi oku. Stil rehberi: bu klasördeki `stil-rehberi.md` (onaylı stil seçildiğinde yazılır).
2. Önce tek kare (anahtar an) çiz, `python araclar/render.py kare <html> <kare>` ile render et, görüntüye kendin bak, patrona göster. Onaysız tam bölüme geçme.
3. Onaydan sonra sahne sahne kur; her sahnede kontrol kareleri al ve bak.
4. Video: `python araclar/render.py video <html> --ses <wav>`; çıktı `cikti/`.

Bu bulut makinesinde: `CHROME_PATH=/opt/pw-browsers/chromium`; Remotion tabanlı araçlar `~/.local/bin/chrome-proxy.sh` sarmalayıcısını kullanır.
