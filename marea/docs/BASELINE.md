# MAREA 2.9.0 • Mobil başlangıç değerlendirmesi

13 Aralık 2026 • a838bf3 • Ürün hedeflerine göre mühendislik değerlendirmesi. Puanlar laboratuvar ölçümü değildir. Canlı sofra29.html ile depo SHA-256 eşleşti (628655a0758832dfde67e222ba66d5eb19123fcde3dfaed697a3e3a9d7909a63). Chromium 844×390 açılış, kaynak incelemesi ve 73/73 Node testi. Her canlı senaryo fiziksel telefonda oynanmadı.

| Alan | /10 | Kanıt veya eksik | Öncelik |
|---|---:|---|---|
| Kayıt | 4 | main.js tek anahtar, bozuk veride otomatik kayıt duruyor | P0 |
| Ekonomi | 7 | engine.js avans mahsubu var, uzun dönem ve karşılaştırma eksik | P0 |
| Mobil performans | 4 | Sekiz ayrı WebGL oluşturucu, çoğu kalite tercihinden bağımsız. Termal veri yok | P0 |
| Arayüz | 5 | Yatayda son hızlı erişim kartı kesiliyor, çözüm kaydırma | P1 |
| Three.js | 7 | Instancing ve sahne temizliği mevcut, ortak bütçe yok | P1 |
| Karakter | 5 | world.js birinci şahıs rota ve joystick, koşma ve görünür avatar eksik | P1 |
| Araç | 6 | gt.js teker, streets.js şerit rotası. Serbest geri manevra yok | P1 |
| Misafir ve personel | 6 | shift ve arrival bağlantılı. Bütün gün davranış ve İK kısıtlı | P1 |
| Restoran | 7 | supper zamanlama, ekip, tabaklar var. Stok ve tedarik eksik | P1 |
| Otel içi | 6 | interior.js lobi ve iki ofis. Destek departmanları eksik | P1 |
| Katlar | 5 | wings iki kat, üç oda. Erişim inşa planına bağlı | P1 |
| Mağaza | 3 | Web ücretsiz. Ayrı iOS paketleyici, uçtan uca işlem doğrulanmadı | Yayın engeli |
| Bodrum | 6 | bodrum.js liman ve trafik, yarımadanın on bölgesi yok | P2 |
| Açık dünya | 5 | Sahne bazlı gezi, kesintisiz yaya ve araç geçişi eksik | P2 |
| İnşaat | 6 | coast.js üç arsa, dokuz parsel, kat ölçeği sınırlı | P2 |
| Satın alma ve kira | 7 | 40 tesis, 28 gecelik kiralama ve devir, ortaklık eksik | P2 |
| Rakipler | 4 | Altı günde bir alım, ihale ve lig. Bilanço ve iflas yok | P2 |

P0 ile başla. P1 sırasında cihaz ve mağaza testlerini ayrı izle. P2'de önce Bodrum ve mimariyi dengeli hale getir. Uluslararası içerik, holding ve Steam daha sonra.
