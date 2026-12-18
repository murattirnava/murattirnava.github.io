# MAREA 3.0.0-beta.6 · Kıyı Mimarı ve şehir otelleri

18 Aralık 2026 · [Kıyıya git](https://murattirnava.github.io/marea/mobile/beta6.html?v=3006#koy) · [Holding](https://murattirnava.github.io/marea/mobile/beta6.html?v=3006#holding) · [Oyun kodu](https://github.com/murattirnava/murattirnava.github.io/commit/76173aad9ffb8092f22ff7f359d8bcda4e1969e9) · [Web testleri](https://github.com/murattirnava/murattirnava.github.io/actions/runs/50306460125) · [Önceki sürüm](IOS-BETA5.md)

## İki farklı oyun rotası

1. **İlk yatırımı yap.** Yeni kariyerde Sedef Koyu’nda Yazlık planı açık gelir. Planlar → Kat tasarımı → Blok 07 → 3 kat seç. Taslağa dön ve Projeyi incele. Arsa dahil 1.167.000 ₺ karşılığında 17 odalı tesis kurulur. Başlangıç kasasında 83.000 ₺ kalır. İnşaat bitene kadar kıyı tesisinden gelir gelmez.
2. **Daha büyük bir oteli gez.** Planlar → Panorama 36 seç. Üç otel bloğu, restoran, havuz, spa, bahçeler ve iskele var. Sedef Koyu’nda arsa dahil 1.732.000 ₺ gerekir. Ön izleme ücretsizdir. Planlar → Kat tasarımı → Blok 01 → 5 kat ile 39 odaya çık. Kartların altına kaydırıp En üst kata çık ile 143’e yürü. Zemin ilk kat sayıldığı için asansörde 4. kat görünür.

Plan değiştirmek mevcut taslağı değiştirir. Geri al ve yinele geçmişi bu tasarım oturumuyla sınırlıdır. Açık tesiste değişiklik yapmak için ayrıca yenileme onayı gerekir. Yeni katların bulunduğu bir kaydı eski sürümde açıp üzerine yazmaktan kaçın.

## Fiyatı sen belirle

Keşfet → Holding → Bodrum arsaları yoluyla Yel değirmeni ihalesine git. Kazandığın parselde Taş konak (10 oda, 2 gün), Teras oteli (20 oda, 4 gün) veya Panorama resort (32 oda, 6 gün) inşa et. Tesis açılınca Holding menüsünde Lobiye gir satırı görünür. Aynı giriş otoparkta da bulunur. Katlar menüsünde satış ofisine gir. Fiyat seçimin yalnızca o tesiste geçerli olur. Tekrar otoparka çıkmak, ziyaret ve transfer kazancı oluşturmaz.

İlk gün Yel değirmeni için hazırlanmış 32 odalı test kaydında satış ofisinin gösterdiği üç senaryo aşağıda. Fiyat ve doluluk oyun gününe göre değişir.

| Tarife | Gecelik | Dolu oda | Günlük faaliyet kârı |
|---|---:|---:|---:|
| Düşük | 4.652 ₺ | 29 | 33.445 ₺ |
| Standart | 5.673 ₺ | 23 | 35.333 ₺ |
| Yüksek | 6.694 ₺ | 18 | 31.743 ₺ |

## Kayıt ve muhasebe

- Eski kıyı planlarında ek kat alanı yoktur. Bu durumda otel blokları iki katlı kalır ve eski oda numaraları korunur. Ek kat başına 3 oda, 74.000 ₺ inşaat ve 2.320 ₺ günlük sabit gider eklenir. Söküm kat başına 8.500 ₺ tutar. Yeni temel üzerinde ek katları tekrar inşa etmek gerekir.
- Kat kartları seçilen blok için farklı açılış günlerinden başlayan 30 gecelik işletme sonucunu karşılaştırır. İlk yatırım gideri toplam bütçe ve kalan kasa satırlarında ayrı hesaplanır.
- Şehirdeki oda rehberi satılan oda sayısını mevcut günlük hesap üzerinden alır. Odalar gün ve arsa kimliğine göre dağıtılır. Bunlar ana oteldeki çok günlük kişisel rezervasyonlar gibi kalıcı misafir geçmişleri içermez. Kıyı ve şehir gelirleri ayrı hesaplanır.
- Bu sürümdeki gezilebilir şehir otelleri üç ihale arsasıyla sınırlı. Zincir pazarındaki her tesisin iç mekânı, 800 odalı serbest kat çizimi ve tüm şehir otellerine özel lobi modelleri henüz yok.

## Test kayıtları

- 102 otomatik test geçti. Bunların dördü kat doğrulaması, taslak karşılaştırması, yatırım gideri ve üç şehir projesinin satışlarıyla ilgilidir. Şehir senaryosu gerçek oyun fonksiyonlarıyla ihale, inşa, açılış ve tarife değişimi yürütür.
- Genel kariyer dayanıklılık koşusu 1, 5, 10 ve 30 yıllık kontrol noktalarından geçti. Toplam 10.958 oyun gecesi oynatıldı. Sekiz örnek Beta 5 kaydı 42’şer gün ilerledi ve test satın alma kaydı korundu. Bunlar gerçek mağaza işlemi veya cihazda 30 yıllık grafik testi değildir.
- Chromium dokunmatik denemelerinde 667×375 ve 932×430 boyutlarında ek katlı Yazlık satın alındı ve yeniden yüklemede bakiye doğrulandı. 844×390 boyutunda Panorama taslağı, geri al ve yinele, süit 143, örnek tapuyla şehir satış ofisi, 312 numaralı süit, araç ve lobi kontrol edildi.
- [iPhone test koşusu](https://github.com/murattirnava/hotel-empire/actions/runs/50306482402) iPhone 16 Pro simülatöründe iOS 18.5 ile geçti. Özel depoya erişim gerekir. GuestJourney 89,178 saniyede tamamlandı ve 15 ekran görüntüsü aldı. Son adımda uygulama tekrar açıldı, Keşfet → Kıyı Mimarı → Planlar → Kat tasarımı menüsünde 5 kat seçildi.
- Oyun sürümü 3.0.0-beta.6. iOS simülatörü paketi 1.0.0 (6), minimum iOS 18.4. Fiziksel iPhone, FPS, termal durum, pil ve gerçek StoreKit satın alma testi yapılmadı. TestFlight yüklemesi yapılmadı.
- [GitHub Pages yayını](https://github.com/murattirnava/murattirnava.github.io/commit/445836f80ef6f46ff385679545065cb105b61016) sonrasında indirilen beta6.html ile test edilen mobile/index.html için SHA-256 aynı çıktı. Önceki beta5.html adresi korundu.
- Yayın sonrası Chromium ile canlı beta6.html üzerinde 844×390 dokunmatik senaryo tekrar geçti. Kıyı taslağı, 143, örnek şehir tapusuyla satış ofisi, 312, otopark ve lobi için yedi ekran görüntüsü alındı.

## Geliştirmeye devam

1. feature/marea-mobile-3 dalında marea dizininden npm ci, npm run build, npm test ve node scripts/soak.mjs çalıştır. Dokunma testi için 8080 portunda python -m http.server aç ve Playwright yüklü ortamda CHROME değişkenini Chromium yürütülebilir dosyasına ayarlayıp python scripts/architect-smoke.py çalıştır.
2. Öncelik şehir yatırımlarına kalıcı misafir yolculukları eklemek. src/city-hotel.js içindeki günlük dağıtımı gece devri olan oda atamalarına dönüştür. src/district.js içindeki lotQuote ve kapanış defterini birlikte güncelle. Fiyat değiştiğinde konaklayan misafir yerinden olmamalı, kapanışta aynı gece iki kez yazılmamalı.
3. Kıyıda kat yenilemesi sırasında satılmış odaların taşınma maliyetini ekle. İlk cihaz turunda küçük ekranlı iPhone ile çentikli bir modelde kat kartlarını, belleği, ısınmayı, askıya almayı ve geri dönüşü ölç. İmzalı sürüm öncesi uygulama kimliği, sürüm serisi ve App Store Connect imzalama ayarlarını doğrula.
