# Sonradan Anladık · Stil Rehberi (seri standardı)

Patron kararı (28 Kasım 2026): **Bölüm 03'ten itibaren bütün videolarda yazılar ve her şey aynı olacak.** Bu rehberdeki değerler sabittir; değiştirmek patron onayı ister. Referans bölüm: `bolumler/03-bir-kapi-iki-savas/`.

## Format
- Dikey 1080×1920, 30 fps, MP4 (`araclar/render.py video`), **sessiz**: seslendirmeyi patron sonra ekler.
- Süre senaryoya göre ~40–55 sn; sahne başına 2,5–8 sn; sahneler arasında düz kesme (hatıra/geçmişe geçişte beyaza açılma).
- Her bölüm: `bolumler/NN-ad/senaryo.md` (senaryo değiştirilmez + sahne tablosu), `zamanlama.srt` (patronun seslendirmesi için cümle süreleri), `video/index.html` + `video/sahneler.js`. Başlangıç: `bolumler/_sablon/`.

## Çizim: cel
- Yalnız kod: Canvas2D, `assets/lib/cel.js` (düz dolgu → ışığa kaydırılmış siluetle sert gölge hilali → ışık hilali → renkli kontur) ve `assets/lib/insan.js` (önden yüzlü insan karakterler, tam boy, kıyafet ve başlık seçenekleri).
- Her sahnede tek ana ışık yönü (`isik(x, y, ışıkX, ışıkY)`); arka plan bir kez boyanan plaka (`plaka()`), karakterler her karede.
- Karakter hareketi 12 fps adımlı (`Math.floor(t * 12) / 12`), kamera akıcı; her sahnede yavaş itme/çekme (`kam(s, cx, cy)`, s 1,00–1,10).
- **Peygamberlerin yüzü asla çizilmez:** arkadan, kapüşonlu, siluet ya da yalnız el/asa (`arkadanYolcu`, `oturanArka`). Gelenekte peygamber kabul edilen kişiler de (ör. Medyen'deki yaşlı baba, Hz. Şuayb) yalnız siluet (`siluetOturan`).
- Savaş/işgal askerleri: arma, bayrak, nefret sembolü yok; siluet ya da sade üniforma.
- Gerçek kişiler saygılı, sade karakterler; marka/logo çizilmez.

## Altyazı (değişmez)
- Kelime kelime: `satir()` kuralı (3 harf ve altı kelimeler sonrakine bağlanır, grup ≤ 15 harf, süre harf sayısıyla orantılı).
- Font **Montserrat Black Italic**, 112 px; BÜYÜK HARF (`tr-TR`); beyaz dolgu, 20 px siyah kontur (#0B0604), gölge (0, 8) bulanıklık 14; 940 px'ten genişse sığdırılır.
- **Kilit kelime sarı #FFC53A** (cümle başına 1, en fazla 2).
- Giriş: 0,12 sn'de ölçek 1,22 → 1 ve saydamlık 0 → 1.
- Yükseklik sahneye göre: üst bölge y 520–700 ya da alt bölge y 1540–1780; yüzlerin ve Instagram arayüzünün (sağ kenar ikonları, alt ~250 px) üstüne gelmez.
- **Hassas kelime sansürü (patron kararı):** algoritmanın takıldığı kelimelerde bir harf yıldızla gizlenir: ÖL*M, ÖLD*R, SAV*Ş, S*LAH, KAT*L, İNT*HAR, CİN*YET, B*MBA. Altyazıda `satir()` bunu kendisi yapar (`SANSUR` listesi, `assets/lib/bolum.js`); senaryoda düz yazılır. Paylaşım metni, kapak ve hashtag'lerde de aynı yazım kullanılır, bu kelimeler hashtag olmaz.
- **Seste de sansür:** seslendirmede bu kelimeler geçerse montajda ilk ses ("Ö") bırakılıp kelimenin geri kalanı 15 ms yumuşak geçişle susturulur (Bölüm 07 `ses/montaj.py`, `SANSUR`). Aralık spektrogramdan bulunur; bitmiş videonun sesi faster-whisper ile yazıya dökülür ve kelime çıkmayana kadar aralık genişletilir. "Öl" bırakmak yetmez, tanıma "ölü" diye tamamlar.
- Zamanlama: okuma hızı ~2,4 kelime/sn, cümleler arasında 0,2–0,6 sn boşluk. Patronun sesi gelirse kelime zamanları sesten çıkarılır.

## Son işlem (değişmez, `son()`)
Bloom (parlak bölgeler, 12 px ve 44 px bulanık, ekleme), isteğe bağlı sepya (hatıra), vinyet (kenar #0A0406 %60), yumuşak ışık tonu (varsayılan sıcak rgba(255,150,80,.14); sahne `ton` ile soğuk/sıcak kaydırılabilir), film greni (%8 overlay).

## Kapanış (değişmez, `imza()`)
Son sahnenin son 1,7 sn'si: koyu perde (%80), ortada **"Sonradan Anladık"** Newsreader Italic 92 px #FFE2B0, altında 200×3 px sarı çizgi #FFC53A. Senaryoda kaynak varsa (ör. "Kaynak · Kasas Suresi, 22–28. ayetler") çizginin altına Newsreader Italic 44 px #E8D2B0 ile yazılır (`bolumKur({ kaynak })`). Başta başlık kartı yok.

## Kontrol
Her sahneden bir kare render edip bak; sonra tam video, bitmiş videodan ~1,5 sn aralıklı kare şeridi çıkar ve bak. Görmeden "oldu" deme.
