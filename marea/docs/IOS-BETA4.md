# MAREA 3.0.0-beta.4 · Acente masası

18 Aralık 2026 · [Safari'de aç](https://murattirnava.github.io/marea/mobile/beta4.html?v=3004) · [Beta 3](IOS-BETA3.md) · [Oyun kodu](https://github.com/murattirnava/murattirnava.github.io/commit/7bb1fa39a35f17171b20db8028db70f906295a27) · [Web testleri](https://github.com/murattirnava/murattirnava.github.io/actions/runs/50300577091)

## İlk gün için pazarlık deneyi

Yeni bir kariyerde Pazarlık sekmesinde 10 oda, paylaşımlı yetki, %80 avans, %10 erken rezervasyon indirimi ve 14 gün vade seç. Komisyonun en düşük değerine (%9) dokun. Acente daha yüksek indirim istiyor. İki yanıtı da inceleyebilirsin. İnceleme sırasında kasa değişmez.

| Avans | EB | İmzayla gelen nakit | Gecelik net oda | 280 oda-gece garanti |
|---|---|---|---|---|
| %80 | %20 | 772.800 TL | 3.450 TL | 966.000 TL |
| %50 | %15 | 513.100 TL | 3.665 TL | 1.026.200 TL |

İkinci teklifle 259.700 TL daha az avans alıp garantili toplam geliri 60.200 TL artırırsın. Avans gelirden ayrıca kazanılmaz. İmzadan sonra oyunu kapatıp aç. Günü bitir ekranında bir karar verip kapanışı yap. Acente mutabakatında 36.650 TL gece geliri, 18.325 TL mahsup ve 18.325 TL vadeli alacak görünmeli. O gün bu satıştan ek nakit girişi sıfır. İlk tahsilat 15 Haziran. Kariyer ödülleri ayrıca işlenir.

## Kurallar ve sınırlar

Vade ve yetki taban komisyonu belirler. Oyuncu komisyonu iki puan artırıp azaltabilir. Komisyon düştükçe operatör daha yüksek EB ister. Ret halinde aynı avans veya daha düşük avans karşılığında uygulanabilir en fazla iki farklı indirim önerilir. Yetersiz oda ve çakışan yetki için pazarlık yapılmaz. İmza anında koşullar yeniden kontrol edilir. Mevcut imzalı kontratlar kendi net fiyatlarını korur. Gece raporu acente hareketlerini toplu gösterir. Henüz acente bazında ayrı ekstre ve tahsilat gecikme riski yok.

## Test ve devir

- npm ci, npm run build, npm test ve node scripts/soak.mjs komutlarını marea altında çalıştır. 94 test geçti. 10.958 gecelik standart simülasyonda kayıt 77.099 bayt. Bu senaryo ekonomi dengesini tek başına ölçmez.
- Sekiz sentetik Beta 3 kaydı 42 gün ilerletildi. Örnek satın alma makbuzlarının korunduğu kontrol edildi.
- scripts/partner-smoke.py için 8080 portunda yerel sunucu ve Playwright gerekir. Chromium'da 667×375, 844×390 ve 932×430 boyutlarında karşı teklif, imza, tekrar açılış, rapor ve ilk alacak kontrol edildi.
- iOS paketi 1.0.0 (4). Fiziksel iPhone, pil, FPS, ısınma, StoreKit ve TestFlight doğrulaması bekliyor. Safari ve yerel uygulama ayrı kayıt alanları kullanır.
- Bir sonraki çalışma için acente bazlı ekstreyi, satış hedeflerine bağlı dönem sonu primini ve resepsiyondaki misafirlerin restorana gidişini önceliklendir.

## Sonuç

GitHub web testleri geçti. iPhone 16 Pro simülatöründe iOS 18.5 ile GuestJourney, 62,715 saniyede hatasız tamamlandı. 503 satışı, 504 ikramı, yeniden açılış, araç ve acente karşı teklifinin imzalanması sınandı. Simülatör senaryosu varsayılan peşin vadeyi kullanır. Yukarıdaki 14 gün vadeli akış Chromium testidir. Canlı beta4.html ve yerel derlemenin SHA-256 değeri aynı.

`a0c00236a56ab4d0dd4aaf596c6fd685c878f44a523d6339c3ef3a965d60457f`
