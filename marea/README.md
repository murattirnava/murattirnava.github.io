# Marea • Hotel Empire

[Bodrum’daki otelini aç](https://murattirnava.github.io/marea/)

36 odalı Marea Bodrum’un yönetimine 1 Haziran 2027 sabahı 1.250.000 ₺ nakitle başlarsın. Takvim yıllar boyunca devam eder. Tesisler, işletme rakamları ve teklifler kurgusaldır.

## İlk vardiya

1. Lobiye dokun ve ilk misafir talebini yanıtla. Bayrak, sıradaki hedefi ve ödülü gösterir.
2. Fiyatlar ekranında üç oda sınıfını rakiplerle karşılaştır. Dilersen her sabah piyasa fiyatlarını izleyen otomatik tarifeyi aç.
3. Kontrat masasında net fiyat için pazarlık yap. Garantili satışta avans anında kasaya girer. Gecelik hakedişten eşit paylarla düşülür. Teklifi çok zorlarsan acente çekilebilir.
4. Vardiya, menü, hizmet standardı ve bakımı planla. Günü bitirip raporunu incele. Harcamalar, kontrat avansları ve kredi anaparası nedeniyle nakit hareketi faaliyet sonucundan farklı olabilir.
5. Dördüncü günden itibaren Personel ekranından genel müdüre 7 veya 30 gün devredebilirsin. Kararlarını nakit, memnuniyet ya da ikisi arasında denge gözeterek verir. Her gün 6.500 ₺ ücret alır. Kasa 100.000 ₺ altına düşerse yeni gün başlatmaz.
6. Sahil kanadıyla kapasiteyi 66 odaya çıkar. Diğer 40 tesisin pazarı, devir bedelleri ve rakip sıralaması Zincir ekranında. Şubeleri yerel müdürler yönetir. Gün sonunda −500.000 ₺ altındaki bakiye kariyeri bitirir.

## Harita ve 3B gezinti

Gündüz ve gece için hazırlanan fotoğraf dokulu yönetim haritasında yakınlaşabilir, görüntüyü sürükleyebilir ve etiketlere dokunabilirsin. Serbest gezinti, WebGL 2 ve Three.js ile gerçek zamanlı çizilen ayrı bir 3B sahnedir. Ana oteldeki örnek süit, lobi, restoran, teras ve iskeleyi gezebilirsin. Konum simgesinden hızlı geçiş ve havadan bakış açılır.

| İşlem | Bilgisayar | Dokunmatik |
| --- | --- | --- |
| Yürü | W A S D veya oklar | Soldaki çubuğu sürükle |
| Etrafa bak | Fareyle sürükle | Görüntüyü kaydır |
| Etkileşim | E veya ekrandaki düğme | Etkileşim düğmesi |
| Arayüzü gizle | H | Göz simgesi |
| Geri dön | Esc | Otele dön |
| Zamanı yönet | Sol alttaki hızlar | Sol alttaki hızlar |

Altın anahtarı bul ve teslim al. Ok, sıradaki görev noktasına kuş uçuşu yön gösterir. Siparişi ilk noktadan alıp diğerine teslim et. Görevler her sabah yenilenir. Oyunda saat başlangıçta durur. Hız seçebilir veya doğrudan günü kapatabilirsin.

## Kayıt ve çevrimdışı kullanım

Kariyer, kullandığın tarayıcıda otomatik kaydedilir. Ayarlardan JSON dosyası indirip başka bir tarayıcıda geri yükleyebilirsin. Site verilerini temizlemeden veya cihaz değiştirmeden önce yedek al. Oyunu aynı anda tek sekmede kullan.

İlk çevrimiçi açılışta oyun dosyaları önbelleğe alınır. Destekleyen tarayıcılarda kurulum tamamlandıktan sonra çevrimdışı açılabilir. iPhone’da Safari paylaşım menüsünden ana ekrana eklenebilir. Kod çevrimdışıyken yalnızca o an çalışan oyunu ilerletir. Hesap veya sunucu bağlantısı gerektirmez.

## Geliştirme

Yayımlanan dosyalar doğrudan bu klasörden sunulur. Yerel deneme için bu dizinde Python 3 ile HTTP sunucusunu başlatıp [yerel adresi](http://localhost:8080/) aç.

```sh
python3 -m http.server 8080
```

Kaynak değişikliğinden sonra Node.js 22 veya daha yeni bir sürümle test ve derleme yap.

```sh
npm ci
npm test
npm run build
```

- `src/engine.js` ekonomi, pazar, ödüller, anlaşmalar, kayıt denetimi ve gün kapanışını hesaplar.
- `src/main.js` arayüzü, saat akışını, kayıtları ve sesleri yönetir.
- `src/map.js` yönetim haritasını ve dokunmatik kamerayı çalıştırır.
- `src/world.js`, `src/resort.js` ve `src/water.js` geometri, hareket, ışık, su ve yansımaları oluşturur.
- `offline.js` yalnızca bu oyun dizinini önbelleğe alır. Yeni sürüm yayımlarken önbellek sürümünü artır ve gerekirse dosya listesini güncelle.

Three.js, Lucide, Manrope ve Cormorant Garamond lisansları [NOTICES.txt](NOTICES.txt) içinde. Otel görselleri ve malzeme atlası bu oyun için yapay zekâyla oluşturuldu. Sesler Web Audio ile üretilir.
