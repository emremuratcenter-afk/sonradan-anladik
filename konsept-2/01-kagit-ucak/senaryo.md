# Konsept 2 · Bölüm 01 · "Kağıt Uçak"

**Süre:** 13,4 sn · **Format:** 1080×1920, 30 fps · **Yazı:** 5 kısa kart (EN ana, TR alternatif) · **Konuşma:** yok · **Döngü:** sonda 0,35 sn karartma, başa sert kesme

## Fikir (tek cümle)
İki çocuk iki çatıdan tek başına uçak atar ve ikisi de kısa düşer; aynı anda atınca uçaklar boşlukta buluşur, ışıktan bir köprüye dönüşür ve ikisi el sıkışır.
Nesnenin anlamı değişir: uçak, "uzaktan gönderilen şey" iken "iki tarafı birleştiren yol" olur.

## Görsel kimlik
Siyah dünya, parlayan beyaz manken, zemin yansıması, **sahibine özel az neon**: sol çocuk ve çatısı camgöbeği (`#19f0ff`), sağ çocuk ve çatısı pembe (`#ff2d95`). Uçaklar sahibinin rengindedir; köprü iki rengin karışımıdır (camgöbeği → beyaz → pembe).

## Kurgu (zaman çizelgesi)
| Süre | Olay | Ne anlatır |
|---|---|---|
| 0,0-0,8 | İki çocuk karşılıklı, ellerinde neon uçak | Kanca: sahne ilk karede kurulu, iki renk, bir boşluk |
| 1,3 | Sol çocuk atar (camgöbeği). Uçak boşlukta süzülür, ~3,4'te düşer | Deneme 1 |
| 2,75 | Sağ çocuk atar (pembe). ~4,9'da düşer | Deneme 2 |
| 3,6-5,6 | İkisi de omuz düşürür, başı öne eğik | Hayal kırıklığı |
| 5,6-6,3 | Doğrulurlar, ellerinde yeni uçaklar belirir | Umut |
| 7,2 | İkisi **aynı anda** atar | Dönüm noktası |
| 8,15 | Uçaklar boşlukta buluşur: halka + ışın patlaması | Birbirini buldular |
| 8,15-9,15 | Buluşma noktasından ışık damlası düşer, çatı çizgileri birbirine uzanır; damla yere değince köprü birleşir | **"Sonradan anladık"**: uçak köprüymüş |
| 9,45-11,5 | 6 adımla köprüde yürürler, kamera yaklaşır | Yakınlaşma |
| 11,55 | El sıkışma, kıvılcım | Çözülme |
| 13,05-13,4 | Karartma | Döngü |

## Yazı katmanı (anlaşılırlık + etkileşim)
Videonun kendisi sözsüz anlaşılır; yazı hikâyeyi pekiştirir ve yorumu tetikler. Kısa kartlar, Fira Sans SemiBold, harf aralıklı büyük harf, güvenli bölgede: y≈394-550 (izin verilen 230-1440) ve **sağ 230 px boş** (en sağ yazı kenarı 816 px; Reels düğme şeridi için). Kanca kartı `ig-reel` hook puanlayıcısıyla seçildi (27,6 → 50,6).
**Renk de anlatır:** başarısızlık kartları sönük beyaz, çözülme kartlarında camgöbeği → pembe degrade vurgu.

| Süre | EN | TR |
|---|---|---|
| 0,2-2,9 | TWO ROOFTOPS. / ONE PAPER PLANE. | İKİ ÇATI. / BİR KAĞIT UÇAK. |
| 3,5-5,65 | ALONE, / IT FALLS SHORT. | TEK BAŞINA / KISA DÜŞER. |
| 6,15-8,0 | NOW. / **TOGETHER.** | ŞİMDİ. / **BİRLİKTE.** |
| 9,3-11,35 | IT WAS A **BRIDGE** / ALL ALONG. | UÇAK DEĞİL, / **KÖPRÜYMÜŞ.** |
| 11,65-13,0 | WHO WOULD YOU / **THROW YOURS TO?** | SEN KİMİN İÇİN / **ATARDIN?** |

Buluşma patlaması (8,0-9,3) bilerek yazısız: görüntü nefes alsın. Son kart yorum sorusudur (CTA).

## Ses (müzik + efekt, tamamen sentez, telifsiz)
- **Müzik:** La minör (hüzün) → 8,15'te akor değişimi ile Do majör (çözülme). Müzik kutusu tınısında seyrek melodi, pedler, çan akoru.
- **Efektler:** atış hışırtısı (sağ/sol panlı), uçak süzülme tınısı, düşerken azalan nota, yeni uçak "umut" ping'leri (camgöbeği/pembe için iki farklı nota), buluşmaya doğru gerilim yükselişi, buluşma darbesi, köprü birleşme sesi, adımlar (her adımda yükselen arpej), el sıkışma çanı.
- **Seviye eğrisi:** giriş −21,6 → hüzün −17 → çözülme −13,6 dBFS (duygu eğrisini destekler). Zamanlar `index.html` ile birebir aynı.
- Not: Sesi ben dinleyemedim; seviye, zamanlama ve spektrogram sayısal olarak doğrulandı. Kulakla ayar gerekirse `muzik_uret.py` içindeki genlikler değiştirilip yeniden üretilir.

## Dosyalar
- `index.html`: sahne (SVG + JS), `window.renderFrame(f)` ile kare kare çizilir.
- `muzik_uret.py`: müzik + efektleri üretir → `ses.wav`.
- `aciklama.md`: Instagram açıklaması, etiketler, kapak notu.

## Yeniden üretim
```
python konsept-2/01-kagit-ucak/muzik_uret.py
python araclar/render.py video konsept-2/01-kagit-ucak/index.html --ses konsept-2/01-kagit-ucak/ses.wav --sorgu dil=en --ad 01-kagit-ucak_en
python araclar/render.py video konsept-2/01-kagit-ucak/index.html --ses konsept-2/01-kagit-ucak/ses.wav --sorgu dil=tr --ad 01-kagit-ucak_tr
```
Çıktılar: `cikti/01-kagit-ucak_en.mp4`, `cikti/01-kagit-ucak_tr.mp4`
