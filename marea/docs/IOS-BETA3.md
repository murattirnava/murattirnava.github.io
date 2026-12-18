# MAREA 3.0.0-beta.3 · 18 Aralık 2026

[Safari testi](https://murattirnava.github.io/marea/mobile/beta3.html?v=3003) · [Oyun kodu](https://github.com/murattirnava/murattirnava.github.io/commit/27bb1f1e2b91386e04e1a22bb1fb401d722776fd) · [Web testleri](https://github.com/murattirnava/murattirnava.github.io/actions/runs/50296194793) · [Beta 2](MOBILE-3.md) · [İlk denetim](BASELINE.md)

## İlk iki gün

1. Ayrı kariyer yuvasında başla. Konaklama ekranında Ada ve Ege'yi 504'e al. İskele kahvaltısı 760 TL. Odayı ziyaret et, kıyı katında restoranı gez.
2. Keşfet → Bodrum turları üzerinden yarının üç seçeneğini karşılaştır. Yıldız misafir ilgisini, tahmin hava ve doluluk etkisini gösterir. Bir turu seçince iadesiz avans düşer. İki günlük kapanış sonunda katılımı ve net sonucu incele. Katılım varsa rota günlüğe işlenir.
3. Kontrat masasında kontenjan, release ve vadeyi değiştir. Stop sale sonrası açık alacakları takip et. Kişisel hesaptan Mercan GT S alıp Bodrum GT'de dene. Şirketin kasası bu alışverişten etkilenmemeli.

## Değişiklikler

- Dokunmatik kontrol bırakma ve kayıt doğrulaması, 43 kısayol, önceki kayıtlar için geçiş testi.
- Yeni kıyı katı, restoran, mutfak ve SPA bağlantıları, yelkenliler, araç ve pencere detayları.
- Altı misafir profili, sabitlenmiş fiyatla 2–4 gece, ikram, yükseltme, yorum ve temizlik. On destinasyonda yerel tur ekonomisi.
- 28 günlük acente düzeninde esnek kontenjan, 2/5/7 gün release, vadeli tahsilat ve satış durdurma.
- Üç fiyatla 30 gecelik fizibilite, ücretli ikinci ekip ve ilerlemeye bağlı şantiye görünümü.
- Dört rakip grup, fiyat ve bilanço hareketleri, yatırım ve iflas. Holding için üç otel, 14 kârlı gün, 8,5 puan ve 1,5 milyon TL nakit hedefi.
- Kişisel birikim, haftalık temettü, Mercan GT S, Gümüşlük evi ve Ada 42. Evin yanlışlıkla otel koridoruna açılması düzeltildi.

## Doğrulama ve devam

marea altında npm ci, npm run build, npm test ve node scripts/soak.mjs çalıştır. Tarayıcı testlerini .github/workflows/marea-mobile.yml sırasıyla çalıştır. Kısayol testi erişimi kontrol eder. Ayrıntılı işlemler ayrı senaryolarda sınanır. Ev testi mülkiyet verisini hazırlar.

92 test geçti. Beta 2'den sekiz sentetik kariyer 42 gün ilerletildi ve deneme makbuzları korundu. 30 yıllık tek senaryoda 10.958 gece sonunda kayıt 77.099 bayt ve nakit 695.465.293 TL. Bu büyüme uzun vadeli ekonomi dengesinin tekrar incelenmesini gerektiriyor.

iOS paket sürümü 1.0.0 (3). Simülatör derlemesi Mac ve Xcode içindir. Fiziksel cihazda FPS, bellek, ısınma, pil, gerçek satın alma geri yükleme ve TestFlight dağıtımı bekliyor. Safari ve uygulama kayıt alanları ayrı. Geri dönüşten önce kariyeri dışa aktar.

Sonraki geliştirmede fiziksel iPhone testi, düşük dolulukta borç ve personel giderlerinin dengelenmesi, rota mekanlarının gezilebilir hale getirilmesi ve kat planı düzenleyicisi öncelikli. On rota tam 3B ilçe modeli değil. 800 odalı serbest inşa ve sektörler arası holding ekonomisi henüz yok.

Her iki GitHub testi geçti. iOS GuestJourney 56,044 saniyede sıfır hata ile tamamlandı. 503 satışı, 504 ikramı, yeniden açılış ve araç denendi. Tarayıcıda ayrıca Bodrum Merkez avansı, 504 restoran kaydı, inşaat ve evde salon doğrulandı. Canlı beta3.html dosyasının SHA-256 özeti yerel derleme ile aynı.

`8d1ab3d93ae8d6fec2b1f42841a637aa5f8b5b49c4b8420b451c36f6e043fe9a`
