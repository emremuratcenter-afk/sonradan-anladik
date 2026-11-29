---
name: sonradan-anladik
description: Sonradan Anladık Instagram Reels serisi için bölüm üretir, sahne çizer veya düzeltir. Stil seçimi, senaryodan kurguya, kare render ve kontrol, ses ve altyazı ile MP4 teslimi. Patron "/sonradan-anladik" dediğinde ya da bir bölüm, sahne veya stil üzerinde çalışırken kullan.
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
| Seri iskeleti | `assets/lib/bolum.js` (kamera, son işlem, altyazı, imza, kurulum), `cel.js` (cel boyama), `insan.js` (karakterler) |
| Kütüphaneler | `assets/lib/` : gsap.min.js (+CustomEase, DrawSVG, MorphSVG, MotionPath), three.module.js |

## Seri standardı (patron kararı: her videoda yazılar ve her şey aynı)
`stil-rehberi.md` bağlayıcıdır: cel çizim, Montserrat Black Italic kelime kelime altyazı (kilit kelime sarı), aynı son işlem, sonda "Sonradan Anladık" imzası, video sessiz. Ortak kod `assets/lib/bolum.js` (+ `cel.js`, `insan.js`); bu değerleri bölüm içinde değiştirme. Referans: `bolumler/03-bir-kapi-iki-savas/`.

## Akış (patron yeni konu/senaryo gönderdiğinde)
1. `bolumler/_sablon/` klasörünü `bolumler/NN-ad/` olarak kopyala; `senaryo.md`'ye senaryoyu değiştirmeden yaz, altına sahne tablosu (2,5–8 sn'lik sahneler, kadraj, metin, sarı kelime).
2. Plakaları (`boya*`) ve sahneleri (`sNN(t)`) `video/sahneler.js`'e yaz; `SATIRLAR` cümle zamanlarını okuma hızına göre (~2,4 kelime/sn) ver.
3. Her sahneden bir kare render et (`python araclar/render.py kare <html> <kare>...`), kendin bak, düzelt.
4. Tam video: `python araclar/render.py video bolumler/NN-ad/video/index.html` (ses yok) → `cikti/NN-ad.mp4`; ~1,5 sn aralıklı kare şeridiyle kontrol et.
5. `zamanlama.srt`'yi `SATIRLAR`'dan üret, commit + push, videoyu patrona gönder.
6. **Patron seslendirme gönderirse:** kaydı `bolumler/NN-ad/ses/seslendirme.wav` olarak koy; faster-whisper (medium, `condition_on_previous_text=False`, kelime zamanlı) ile kelimeleri çıkar; `python3 araclar/ses_hizala.py <sahneler.js> <kelimeler.json> --gecikme 0.3` altyazıyı kelime kelime sese oturtur ve `zamanlama.srt`'yi yazar; sahne sınırlarını cümle başlarının 0,25 sn öncesine kaydır, son sahne = son kelime + 1,95 sn (imza). Sahne içi zamanlamaları yeni sürelere uydur.
7. **Müzik:** varsayılan özgün kod bestesi (örnek `bolumler/03-bir-kapi-iki-savas/ses/beste.py`, dönüm noktaları `donum.json`); patronun verdiği hazır müzik de olabilir (telif uyarısı yap; dosya git'e girmez). Miks `ses/miks.sh`: ses 0,3 sn gecikmeli, müzik konuşmanın ~13 dB altında ve konuşmada sidechain ile kısılır, -14 LUFS.

Bu bulut makinesinde: `CHROME_PATH=/opt/pw-browsers/chromium`; Remotion tabanlı araçlar `~/.local/bin/chrome-proxy.sh` sarmalayıcısını kullanır.
