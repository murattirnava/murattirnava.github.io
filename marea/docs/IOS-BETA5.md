# MAREA 3.0.0-beta.5 · Kıyı programı

18 Aralık 2026 · [Oyna](https://murattirnava.github.io/marea/mobile/beta5.html?v=3005) · [Oyun kodu](https://github.com/murattirnava/murattirnava.github.io/commit/986775612f86d16ac5679708e8df542055a1d517) · [Web testleri](https://github.com/murattirnava/murattirnava.github.io/actions/runs/50302805733) · [Acente masası](IOS-BETA4.md)

## 504 numaralı odada üç gün

Yeni bir kariyerde **Konaklama → Deniz Deluxe 504 → Kıyı programı** yolunu izle. Ada ve Ege'ye ücretli Ege tadımı sun. **Misafiri yerinde gör** düğmesi restoranı açar. Odaya döndüğünde misafirin nerede olduğunu gösteren etiketi kontrol et. Günü tamamladığında Kıyı programı başlığı altında satış, gider ve net katkıyı incele.

| Gün | Özel servis | Başlangıç fiyatı | Gider | Net katkı |
|---|---|---:|---:|---:|
| 1 | Ege tadımı | 1.480 TL | 610 TL | 870 TL |
| 2 | Zeytinyağı masajı | 2.350 TL | 1.020 TL | 1.330 TL |
| 3 | Havuz başı cabana | 1.960 TL | 740 TL | 1.220 TL |

Üç ücretli serviste 3.420 TL net katkı elde edebilirsin. İkram seçersen o seansın gideri otelde kalır. Konaklama başına en çok bir ilave yıldız kazanılır. Her alan bir özel seans kabul eder. Misafir günde tek rezervasyon yapar. İlgili ekipte en az iki kişi ve kasada servis maliyetini karşılayacak para olmalı. Havuz kapalıysa havuz talebi restorana yönlendirilir. Rezervasyondan sonra yatırım yapılırsa yeni seviye ertesi rezervasyonda fiyatı etkiler.

## Simülasyon ve 3D

- rituals.js özel servis koşullarını, fiyatı ve gün sonu mutabakatını hesaplar. Mevcut akşam servisi ayrı çalışır. Profil ve konaklama günü, hangi deneyimin teklif edileceğini belirler.
- Rezervasyon sürerken misafir modeli odadan kaldırılır ve ilgili mekânda görünür. Katlar arasında yürüyüş kesintisiz simüle edilmiyor. Çift restoranda iki kişiyle, spa ve havuzda tek temsilciyle gösterilir. Suya girme ve masaj animasyonları henüz yok.
- Restoranda oturan misafirler, tepsili servis, mutfak ekibi, spa ve havuz görevlileri bulunur. Mesafe ve kalite ayarı görünür karakter sayısını sınırlar. Kıyı yatırımları salona detay, havuza gölgelik ekler.
- Sahil yayaları ve tekerlek kolları ortak geometriyle çizilir. Geri vites lambaları şanzımana bağlıdır. Fiziksel cihaz FPS, pil ve sıcaklık ölçümü yapılmadı.

## Doğrulama ve devir

marea dizininde npm ci, npm run build, npm test ve node scripts/soak.mjs çalıştır. Üretilen mobile dizinini 8080 portundan sun. scripts/living-smoke.py ile ücretli tadım, kayıt yükleme, dört alan ziyareti ve gün sonunu test et. Touch senaryolarının tamamı .github/workflows/marea-mobile.yml içinde.

98 otomatik test geçti. Sekiz sentetik Beta 4 kariyeri içe aktarıldı ve örnek makbuzları korunarak 42 gün ilerletildi. 30 yıllık senaryo 10.958 gece sonunda 77.099 baytlık kayıt oluşturdu. 667×375 Chromium denemesinde üç günlük ikram sonrası çıkış yorumu 4 yıldızdı. 844×390 denemesinde 504 için ücretli tadım ve gün sonu, 712 oda rotası, araç, fren ve geri vites kontrol edildi.

Sonraki iş, resepsiyon ile kıyı katı arasındaki geçişi gün saatine bağlamak ve misafirin seans dışındaki odaya dönüşünü göstermek. TestFlight, gerçek satın alma ve fiziksel iPhone testleri bekliyor.

## Yayın doğrulaması

iPhone 16 Pro simülatöründe iOS 18.5 ve uygulama 1.0.0 (5) kullanıldı. İlk testte arka plandaki Havuz düğmesi seçildi. Test hedefi Kıyı programındaki ziyaret satırıyla sınırlandırıldı. İkinci GuestJourney denemesi 87,527 saniyede sıfır hatayla geçti. Gelir, yeniden açılış, oda 504, araç satın alma, acente imzası, tadım satışı, restoran ve havuz ziyareti test edildi.

Canlı Safari adresi Chromium dokunmatik modunda denendi. Oda girişi, rezervasyon, yeniden açılış, dört mekân ve kapanış geçti. Canlı HTML ile yerel derlemenin SHA-256 değeri aynı.

`d0d37c41d3244db047d6e43a436eeaedad9cf1473dd41b4f1358f98d74b4aee1`
