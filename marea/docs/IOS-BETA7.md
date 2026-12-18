# MAREA 3.0.0-beta.7 · Üç gece, bir anahtar

18 Aralık 2026 · [Resepsiyon provası](https://murattirnava.github.io/marea/mobile/beta7.html?v=3007#resepsiyon) · [Kariyer](https://murattirnava.github.io/marea/mobile/beta7.html?v=3007) · [Oyun kodu](https://github.com/murattirnava/murattirnava.github.io/commit/b48432fcffbcbf8cdf7f36f10c0e46c7fcb34982) · [Web testleri](https://github.com/murattirnava/murattirnava.github.io/actions/runs/50353652696) · [Beta 6](IOS-BETA6.md)

## İlk vardiya

Keşfet → Resepsiyon provası, 32 odalı Panorama resort açıldığında başlar. Misafirin geliş amacını ve bütçesini oku, oda şeridini yana kaydır ve uygun odayı seç. Anahtarı ver düğmesi fiyatı sabitler. İçeride sekmesinden odaya yürüyebilir, Satış ofisi ekranından henüz kesinleşmemiş talepler için tarife değiştirebilirsin. Geceyi kapat düğmesi provada bir gün ilerletir. Üçüncü gecenin sonunda rapor çıkar. Prova ana kariyere yazılmaz. Çıkınca veya sayfayı yenileyince sıfırlanır.

| Güneş Kaya’nın 7–10 Haziran konaklaması | Gecelik fiyat | Üç gecelik fark | Kesintiden sonra ek kâr |
|---|---:|---:|---:|
| Avlu | 5.673 ₺ | 0 ₺ | 0 ₺ |
| Deniz Deluxe | 6.123 ₺ | 1.350 ₺ | 1.107 ₺ |
| 312 Panorama Süit | 6.573 ₺ | 2.700 ₺ | 2.214 ₺ |

Diğer kararlara dokunmadan ve yalnızca ilk misafiri elle yerleştirerek üç geceyi tamamladığında toplam faaliyet kârı avlu odasıyla 124.658 ₺, Deniz Deluxe ile 125.765 ₺ ve süitle 126.872 ₺ olur. Tarife değişikliği bu toplamı etkiler.

Tablo aynı dolulukta ve diğer kararlar sabitken bu tek misafirin katkısını gösterir. Fark misafir bütçesini aşıyorsa ücretsiz yükseltme olarak gösterilir. Odayı başka birine veremezsin. Kalan oda tipleri bir sonraki misafire ne önerebileceğini belirler. Giriş yapmayan talepler tahminidir. Gece personeli kalan girişleri o günün taban fiyatından tamamlar.

## Kalıcı kariyer

- Keşfet → Holding → Bodrum arsaları üzerinden ihale kazanıp bir şehir oteli aç. Daha önce açılmış üç ihale tesisi de desteklenir. Holding üzerinden veya tesise araçla giderek lobiye gir. Resepsiyon ve Katlar üzerinden odaya ulaşabilirsin.
- Bekleyen talepler günün pazarına ve oda fiyatına göre değişir. Anahtar tesliminden sonra oda, misafir ve fiyat konaklama bitene kadar saklanır. Satış ofisi kesinleşen odaları yeni fiyattan saymaz. Günün kararı otel puanını ve bekleyen talebi değiştirebilir.
- Her tesisin oda cirosundan %18 kesilir. Satılmış oda başına 920 ₺ ve tesisin günlük sabit gideri düşülür. Bu faaliyet kârı mevcut şehir hesabı üzerinden yalnızca gün sonunda yazılır. Önceki gece kârı, çıkış ve ücretli oda farkı resepsiyonda görünür.
- Bekleyen talepler lobide, giriş yapanlar odalarında temsil edilir. Bir grubun tek temsilcisi vardır. Üç proje farklı lobi tabelası ve renk kullanır. Koridor ve mobilya geometrileri ortaktır. Ana otel, kıyı tasarımı ve zincir pazarındaki tesisler kendi sistemlerinde kalır.
- Anahtarlar yerel kayıtta saklanır. Eski kayıtta anahtar alanı yoksa açılış günündeki tahmini doluluk korunur. Önceki sürümlerde yeni alanların işlenmesi güvence altında değildir. İlerleyen bir kariyeri eski bir beta üzerinden kaydetme.

## Doğrulama

- 107 Node testi geçti. Yeni beş test kabul, fiyat kilidi, üç gece tahsilat, kapasite, hatalı kayıtlar ve üç otelde 365 günlük işletmeyi kapsıyor.
- Sekiz Beta 6 örnek kaydı 42’şer gün ilerledi ve örnek satın alma kaydı korundu. Şehir inşaat ve açılış günlerinden 12 ek Beta 6 kaydı ilk günkü nakit akışı ve faaliyet kârı aynı kalacak şekilde aktarıldı. Her birinde sonraki 14 gün boyunca kayıt doğrulandı.
- Genel test ve 5.200.000 ₺ başlangıç kasalı üç şehir tesisi senaryosu ayrı ayrı 1, 5, 10 ve 30 yıl kontrol noktalarından geçti. Her koşu 10.958 gece sürdü. Şehir koşusunda her gün müsait olan her otelde bir anahtar elle verildi. Şehir hesabındaki değişim kapanış tutarına eşitti. Şehir testinde 31.637 anahtar teslimi yapıldı. Her 28 gecede bir kaydedilip tekrar açılan kariyerin bu noktalardaki en büyük JSON boyutu 79.527 bayttı. Bu deney ekonomik dengeyi veya cihaz performansını kanıtlamaz.
- Chromium dokunma denemesinde 667×375 ve 844×390 yatay ekranlarda süit ataması yapıldı. Büyük ekranda fiyat değişimi, 3B oda, üç kapanış ve çıkış raporu denendi. Ayrıca test tapusu olan ayrı bir kariyerde 312 numaralı oda ve bakiye yeniden yükleme sonrasında doğrulandı.
- [iPhone 16 Pro simülatörü](https://github.com/murattirnava/hotel-empire/actions/runs/50353866347) iOS 18.5 üzerinde GuestJourney testini 106,345 saniyede tamamladı. Özel depoya erişim gerekir. Önceki otel, kontrat, yaşam ve mimari adımlarından sonra uygulamayı yeniden açıp 312 numaralı süiti seçti. Anahtar verildiğinde 6.573 ₺ fiyat ve 312 numarası kontrol edildi. Üç gecenin ardından iPhone ekranında 126.872 ₺ toplam faaliyet kârı ve 2.214 ₺ net ek katkı görüldü. Chromium testi ayrıca satış fiyatını değiştirdiğinden o raporda toplam farklıdır.
- [Yayın dosyası](https://github.com/murattirnava/murattirnava.github.io/commit/cd370b7b6063a435a124a13df99c0082acf528d7) canlı adresten indirilip karşılaştırıldı. Beta 7 HTML dosyasının SHA-256 değeri 6ce711bd97479c4d748bf1744ee843ef1068260076ae749d0f352fa268c31fe6. Beta 6 adresi korundu.
- Canlı beta7.html üzerinde ayrı bir Chromium profilinde üç gecelik prova, fiyat kilidi, çıkış ve kariyerden yalıtım tekrar geçti. Test tapusu olan ayrı kayıt üzerinden anahtar teslimi, yeniden yükleme ve 312 numaralı süit kontrolü de geçti.
- Oyun 3.0.0-beta.7. Simülatör paketi 1.0.0 (7), minimum iOS 18.4. Bu paket fiziksel iPhone’a yüklenemez. Pil, FPS, termal durum, bellek tüketimi, gerçek mağaza satın alımı ve TestFlight henüz fiziksel cihazda doğrulanmadı. TestFlight’a gönderim yapılmadı.

## Geliştirmeye devam

feature/marea-mobile-3 dalındaki marea dizininde çalış. npm ci ve npm run build sonrasında npm test, node scripts/soak.mjs ve node scripts/city-soak.mjs komutlarını çalıştır. Python Playwright kurulu ortamda 8080 portunda python -m http.server başlat ve CHROME ortam değişkenine Chromium dosya yolunu ver. python scripts/arrival-smoke.py prova ile kalıcı kariyeri sırayla dener. SHOTS klasörü verilirse oyun ekranlarını kaydeder.

Kayıt şeması src/city-keys.js içinde denetlenir. Oda numarası sabit tesis düzeninden türetilir. Oda ücretleri kayıttaki tarife kademesi ve mevcut tesis fiyat tablosundan hesaplanır. İleride fiyat tablosu değişecekse önceden verilmiş anahtarların eski fiyatını koruyacak bir sürüm alanı ve geçiş testi ekle. Mevcut sürümde satış ofisindeki kademe değişiklikleri konaklayanları etkilemez.

Bir sonraki adımda çıkış yapan odaları temizlik kuyruğuna al. Kat görevlisinin yetişebildiği odalara göre erken giriş ve geç çıkış kararları verdir. Kapasiteyi hem src/district.js içindeki satış tahmininde hem de src/arrivals.js içindeki atama listesinde aynı kaynaktan hesapla. Bir konaklamadan diğerine misafir sadakati ve şikâyet takibi henüz bağlı değil.
