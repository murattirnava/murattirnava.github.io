# Marea • Hotel Empire | İmza 1.1

[İmza sürümünü oyna](https://murattirnava.github.io/marea/imza.html)

36 odalı Marea Bodrum’un yönetimine 1 Haziran 2027 sabahı 1.250.000 ₺ nakitle başlarsın. Takvim yıllar boyunca devam eder. Tesisler, işletme rakamları ve teklifler kurgusaldır.

## İlk vardiya

1. Lobiye dokun ve ilk misafir talebini yanıtla. Bayrak, sıradaki hedefi ve ödülü gösterir.
2. Fiyatlar ekranında üç oda sınıfını rakiplerle karşılaştır. Dilersen her sabah piyasa fiyatlarını izleyen otomatik tarifeyi aç.
3. Kontrat masasında net fiyat için pazarlık yap. Garantili satışta avans anında kasaya girer. Gecelik hakedişten eşit paylarla düşülür. Teklifi çok zorlarsan acente çekilebilir.
4. Vardiya, menü, hizmet standardı ve bakımı planla. Günü bitirip raporunu incele. Harcamalar, kontrat avansları ve kredi anaparası nedeniyle nakit hareketi faaliyet sonucundan farklı olabilir.
5. Dördüncü günden itibaren Personel ekranından genel müdüre 7 veya 30 gün devredebilirsin. Kararlarını nakit, memnuniyet ya da ikisi arasında denge gözeterek verir. Her gün 6.500 ₺ ücret alır. Kasa 100.000 ₺ altına düşerse yeni gün başlatmaz.
6. Sahil kanadıyla kapasiteyi 66 odaya çıkar. Diğer 40 tesisin pazarı, devir bedelleri ve rakip sıralaması Zincir ekranında. Her şubenin fiyat, hizmet ve yatırım kararlarını ayrı verebilirsin. Gün sonunda −500.000 ₺ altındaki bakiye kariyeri bitirir.

## Zincir ve devir

**Zincir → Pazar** sekmesinde 10 kıyı bölgesine yayılmış 40 tesisi incele. Maison, Marina, Palace ve Grand sınıfları arasında geçiş yap. Bütçen yetmese de **3B ön izleme** ile tesisi gezebilirsin. Ön izleme süresince oyun saati durur ve görev ödülü verilmez.

Devirden sonra yeni otelin yönetim ekranı açılır. **Otellerim** ile geçiş yap. Fiyat, hizmet, yerel deneyim, tasarım odalar, cabana ve güneş enerjisi kararları o tesise aittir. Şube sonuçları gün sonunda ortak kasaya eklenir. Ana otelin personel ve kontratlarını yönetmek için Bodrum’a dön.

Her şubenin kendine özgü fotogerçekçi bir yönetim görseli var. Gerçek zamanlı Three.js sahnesi ortak bir yerleşim kullanır. Mimari, kat sayısı, cephe, renkler, tabelalar ve süit ayrıntıları tesisin sınıfına ve bölgesine göre değişir. Tüm konaklama odaları tek tek modellenmedi.

## Otelin içinde gezinti

**3B Gezinti** düğmesiyle havuz terasından başla. Lobinin batı kapısı deniz süitine, doğu galerisi masaj odasına, mermer spaya ve okuma salonuna açılır. **Kat planı → Asansör** ile birinci kata çık. Özel salondan İmza süitine yürü veya balkondan kıyıyı izle. Kat planında **Yürü** otomatik bir rota çizer. **Geç** anında ilgili bölümü açar.

| İşlem | Bilgisayar | Telefon |
| --- | --- | --- |
| Yürü | Zemine tıkla, W A S D veya oklar | Zemine dokun veya soldaki çubuğu sürükle |
| Etrafa bak | Fareyle sürükle | Görüntüyü kaydır |
| Etkileşim | E veya ekrandaki düğme | Alttaki etkileşim düğmesi |
| Kat planını aç | M veya küçük harita | Sağ alttaki küçük harita |
| Yürüyüşü durdur | Yön tuşu veya rota çarpısı | Çubuğu hareket ettir veya rota çarpısına dokun |
| Arayüzü gizle | H | Göz simgesi |
| Geri dön | Esc | Otele dön |

Giriş katında görev kartına dokunarak altın anahtara yürüyebilir, ardından günlük teslimatı yapabilirsin. Görev zincir genelinde günde bir kez ödül verir. Her otelde spa, okuma salonu ve İmza süiti için günlük birer karar verebilirsin. Oyun saatini yönetim ekranından ayarla. Serbest gezinti WebGL 2 gerektirir.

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
- `src/collection.js` şube galerisi ve saha yönetimini, `src/navigation.js` engeller arasındaki yürüyüş rotalarını oluşturur.
- `src/map.js` yönetim haritasını ve dokunmatik kamerayı çalıştırır.
- `src/world.js`, `src/resort.js` ve `src/water.js` geometri, hareket, ışık, su ve yansımaları oluşturur.
- `offline.js` yalnızca bu oyun dizinini önbelleğe alır. Yeni sürüm yayımlarken önbellek sürümünü artır ve gerekirse dosya listesini güncelle.

Three.js, Lucide, Manrope ve Cormorant Garamond lisansları [NOTICES.txt](NOTICES.txt) içinde. Otel görselleri ve malzeme atlası bu oyun için yapay zekâyla oluşturuldu. Sesler Web Audio ile üretilir.
