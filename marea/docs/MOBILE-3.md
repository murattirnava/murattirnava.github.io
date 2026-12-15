# MAREA • 3.0 mobil beta

## 3.0.0-beta.2 · 14 Aralık 2026

[Oyuna gir](https://murattirnava.github.io/marea/mobile/?v=3002) · [Doğrudan lobi](https://murattirnava.github.io/marea/mobile/?v=3002#anaotel) · [Ekranlar](../README.md) · [Testler](https://github.com/murattirnava/murattirnava.github.io/actions/runs/49209824044)

**Ana tesis açıldı.** Otele gir düğmesi artık 36 odalı ana otelin lobisine gidiyor. Kıyı taslaklarına Tümü → Kıyı oteli yoluyla girilir. Önceki ana görünüme X veya Tümü → Tesis yönetimi ile geçilir. Ana otelde lobinin iki yanında satış ve genel müdür odaları bulunuyor. B1 katındaki muhasebe, toplantı salonu ve İK odaları ilgili yönetim işlevlerini açıyor. Katlar düğmesi bir asansör menüsüdür. Merdiven ile katlar arası kesintisiz yürüyüş henüz yok.

**Oda dağılımı.** Altı misafir katında iki koridor bulunur. Yeni kariyerde 22 Bahçe Deluxe, 10 Deniz Deluxe ve 4 Panorama Süit açılır. Sahil kanadı yatırımı her seviyede 10 oda ekler ve toplam kapasite 66'ya ulaşır. Sadece seçili koridor ve odaları çizilir. Birimler o günün tahmini satış ve garanti toplamından atanır. Misafir defterindeki girişler önceliklidir. Fiyat değiştiğinde günün kesinleşmemiş dağılımı değişebilir. Aynı oda geliri iki kez işlenmez. Bu dağılım diğer 40 yatırım tesisinin odalarını kapsamıyor.

**Özel istek.** Katlar menüsünden dolu bir odaya giderek misafire hizmet sun. Günlük bir teklif hakkın var. Bütçe, oda sınıfı ve mevcut puana bağlı. Misafirle eşleşen ve bütçeyi aşmayan ücretli teklif, hizmet maliyeti düşüldükten sonra kasaya geçer ve itibarı 0,01 artırır. İkram maliyeti sana aittir ve 0,05 puan getirir. Reddedilen teklifte ödeme yoktur. Gün, oda, seçim ve sonuç aynı kariyere yazılır. Yeni kariyerde 503'te 3.100 ₺ satıştan 1.150 ₺ gider düştükten sonra 1.950 ₺ kazanılır.

**Denetim.** 84/84 Node testi. Dört kapasite düzeyinde 365 gün boyunca oda numaralarının benzersizliği, kategori, garanti ve doluluk toplamları karşılaştırıldı. Masa girişinin odaya yansıması, hatalı kayıt, ikram, satış ve ret denendi. Dokunmatik tarayıcı testi 503'e gidişi, satışın kasaya tek yazılmasını, 501 süiti, B1 toplantı odası, personel ekranı ve yeniden yüklemeyi kapsıyor. Bu, 66 odaya tek tek fiziksel telefonda girildiği anlamına gelmez.

## 3.0.0-beta.1 · 13 Aralık 2026

[Canlı beta](https://murattirnava.github.io/marea/mobile/) · [Önceki oyun](https://murattirnava.github.io/marea/sofra29.html) · [17 alanın puanları ve öncelikleri](BASELINE.md) · [Oyun içi görüntüler](../README.md)

36 odalık tesiste yeni kariyer aç. Telefonun Bugün sekmesinden bir acente seç. Teklifin 28 gece boyunca getireceği faaliyet kârını, alacağın avansı ve bireysel satış kaybını birlikte gör. Sonra Tümü → Kıyı oteli bölümünde asansöre bin, 712'nin bulunduğu katı seç ve odaya gir. Bodrum GT'de Serbest sürüş ile başla. Kamera düğmesiyle kokpite geç. Geri manevra için önce frenle dur, D'ye dokun ve gaz ver. Geri vites bulunduğun yol kesimiyle sınırlı.

### Beş yeni karar

1. **Garantinin fırsat maliyeti.** Her teklifte aynı 28 geceyi anlaşmalı ve anlaşmasız hesapla. Bireysel satıştan kaç oda-gece vazgeçtiğini düşün. Yeni oyunun ilk paylaşımlı teklifinde 10 oda, %50 avans ve %10 EB ile 518.560 ₺ peşin alırsın. Model 209 bireysel oda-gece kaybı ve 176.116 ₺ ek faaliyet kârı öngörür. Rakamlar kariyerle değişir.
2. **280 oda-gece eşiği.** 6, 10 veya 16 odalık garantide eşiği aşmak ya da yakalamak %3 kickback doğurur. Paylaşımlı komisyon %13, tek yetki %16. Avans oranı, kontenjan, güven ve yetki acentenin istediği en düşük erken rezervasyon indirimini belirler. Tek yetki diğer toptan kontratları ve ihaleleri durdurur. Bireysel satış sürer. Avans imzada kasaya geçer ve gecelik mahsupla kapanır.
3. **Fiyat provası.** 7, 30 veya 90 günlük ana otel tahmininde bir gün seç. ADR, RevPAR, TRevPAR ve GOPPAR'ı incele. Altı fiyat senaryosu mevcut takvimle karşılaştırılır. Uyguladığında ilk 7 veya 14 gecenin baz fiyat değişimi güncellenir. MAREA AI yerel bir hesaplama motorudur. Doluluk tahmini mevcut ekibi ve tesisi sabit tutar. Sonradan imzalanan işler ve beklenmeyen masraflar hariçtir. Worker açılamazsa aynı hesap cihazın ana iş parçacığında çalışır.
4. **Odaya uğrayıp akşamı kurtarma.** Kendi kıyı otelinde karşılama vardiyasını tamamla. Akşam ekibini kurmadan önce düşük puan veren misafirin odasına git. 1.200 ₺ ikram o vardiyada bir kez uygulanır. Akşam memnuniyetine iki yıldız ekler, giriş primini yeniden ödemez.
5. **Kasayı koruyan devir.** 1, 3, 7 veya 30 günlük yetki ver. Bir gerçek saat bir oyun günüdür. Fiyat tabanı, ekip izni, strateji, harcama bütçesi ve kasa rezervi seçilir. Bütçe yönetici ücreti ve karar giderlerini sınırlar. İşletme maliyetleri ayrıca kasaya yansır. Limitleri aşan gün işlenmeden önce durulur. Dönüşte harcanan tutar, net nakit, kâr ve durma nedeni görünür. Dönüş hesabı yetkiyi tüketir. Kısa ayrılışta tam saat dolmadıysa devir de kapanır. Geri giden saat veya 31 günü aşan süre iptal edilir. İnternetsiz ortamda makul görünen saat ileri almalarını bütünüyle saptamak mümkün değildir.

### Mobil temel ve kayıtlar

- Oyun Three.js 0.180.0 ile devam ediyor. Dört profil piksel bütçesini, gölgeleri ve uygun sahnelerde kalabalığı ayarlıyor. Çekirdek ve bildirilen bellek otomatik başlangıç tahmini sağlıyor. Ayarlardan değiştirilebilir. Kare süreleri uzadığında çözünürlük ölçeği 0,64'e kadar düşüyor. Düşük ve orta için 30, yüksek ve ultra için 60 kare/sn tavandır. Yönetim ekranında arka sahne 8 kare/sn ile sınırlı. Gizlenince kayıt alınır, oyun döngüsü hesaplamayı atlar.
- Web sürümünde üç yerel kariyer vardır. İlk yuva eski tarayıcı kaydını aynı kökende bir kere kopyalar. 2.9 anahtarına yazılmaz. Veri bozulursa önceki geçerli nesil denenir. Eski sekme daha yeni kaydın üzerine yazamaz. İki bozuk nesil varsa otomatik yazma durur. Tarayıcı verisi silinirse aynı cihazdaki yedek de silinir. Dosyaya dışa aktar. Dosyalar ve yuvalar arasında otomatik bulut eşitlemesi yoktur.
- iOS mevcut tek kariyer ve satın alma kimliklerini korur. Tüketilebilir işlem numarası ve bakiye birlikte kaydedilir. Sahte köprü testinde aynı işlem numarasının yeniden yükleme sonrası ikinci defa para eklemediği, geçersiz numaranın reddedildiği ve geri yükleme isteğinin gönderildiği görüldü. Gerçek para, mağaza iadesi veya cihaz değişimi denenmedi.
- Web için bir kez çevrimiçi açıp kaynakların önbelleğe alınmasını bekle. iOS projesinde yerel WKWebView ve StoreKit kullanımı sürüyor. Capacitor ile fiziksel karşılaştırma yapılmadı. Platform tercihi bu beta için geçici.

### Doğrulama

- Beta 1 aşamasında 73 eski ve 8 yeni birim testi geçti. Beta 2 ile 3 test daha eklendi. Dokunma senaryoları 667×375, 740×360, 844×390, 915×412, 390×844, 360×800 Chromium görünümünde beş telefon sekmesini yatay taşma açısından kontrol etti. Teklif reddi ve imza, 14 gecelik fiyat yazma, üç günlük yetki, yeniden yükleme, dört kalite düzeyi, yuva değiştirme ve internet kesildikten sonra tahmin ekranı sınandı.
- Üç boyutlu senaryo lobiden asansöre, 712'ye ve tekrar asansöre gider. Araç hızlanırken vites kilidini, frenle durmayı ve geri vitese geçişi denetler. [Ekranlar](../preview/mobile) Chromium içinden alınmıştır.
- Tek deterministik kariyer 1 Haziran 2027 başlangıcından 30 yıl ilerletildi. Her 28 günde anlaşma deneniyor, ihtiyaç halinde bakım ve moral takviyesi yapılıyor. Günlük kapasite ve nakit, periyodik kayıt geçerliliği ve rapor boyutları kontrol edildi. Yıllık enflasyon, tam portföy stresi ve milyonlarca farklı işlem bu senaryoya dahil değildir.

| Yıl | Gece | Kasa (₺) | Kayıt (bayt) |
|---:|---:|---:|---:|
| 1 | 366 | 33.332.441 | 75.061 |
| 5 | 1.827 | 156.058.341 | 76.285 |
| 10 | 3.653 | 309.846.666 | 76.483 |
| 30 | 10.958 | 927.562.455 | 76.923 |

Bu stratejiyle kasa fazla hızlı büyüyor. Sonraki denge testinde farklı fiyat tercihlerini ve borç yüklerini karşılaştır. Eski kariyerin parasını değiştirme.

### Grafik ölçümü

Chromium, SwiftShader yazılım çizimi, 844×390, DPR 2, hareketsiz lobi. Her profilde tek kısa örnek. WebGL komutlarının gönderildiği farklı kare zamanları sayıldı. Bellek sütunu yaklaşık JavaScript yığınıdır. GPU ve uygulama toplam belleği ölçülmedi.

| Profil | Kare | Ölçüm (sn) | Kare/sn | JS (MB) |
|---|---:|---:|---:|---:|
| Düşük | 133 | 9,88 | 13,36 | 11,2 |
| Orta | 65 | 9,23 | 6,93 | 10,0 |
| Yüksek | 35 | 7,40 | 4,59 | 10,0 |
| Ultra | 41 | 8,03 | 4,98 | 11,9 |

Bu ölçümden telefon performansı çıkarılamaz. Fiziksel iPhone modellerinde 30/60 FPS, pil, termal kısıtlama, saatlik oturum, kesinti ve sistem bellek baskısı doğrulanmadı.

## iPhone geliştirme notları · 15 Aralık 2026

**Kapsam.** İstemci önceliği yalnızca iPhone. iOS uygulamasında içerik sürümü 3.0.0-beta.2, ilk mağaza sürümü için proje sürümü 1.0.0 olarak tutuldu. Web önizlemesi ve yerel iPhone uygulaması farklı veri alanları kullanır. Tarayıcıdaki kayıt otomatik olarak uygulamaya aktarılmaz.

**iPhone 16 Pro simülatörü · iOS 18.5.** İki açılış denemesi başarılı oldu. XCUITest ile `GuestJourney.testGuestAndRestart` 30,371 saniyede geçti. Yeni kariyerde Otele gir → Katlar → Oda 503 → Talebi dinle → İskelede tadım menüsü yoluyla 1.950 ₺ net kazanıldı. Ana ekrana çıkış, uygulamaya dönüş, uygulamayı sonlandırma ve yeniden açma sonrasında grup kasası 1.250.000 ₺ başlangıca karşı 1.251.950 ₺ kaldı. Test süresi açılış hızı ölçümü değildir. Özel iOS deposundaki 49516859745 numaralı çalıştırmada uygulama paketi ve ekran görüntüleri bulunuyor. Simülatör arşivinin SHA-256 değeri `918a3a72f7df907b6a291f618a51c4ea42666c8cd7307ddedc1199d63e7e7eae`. Fiziksel cihaz, imzalı dağıtım ve TestFlight henüz doğrulanmadı.

**Kaynak ve geri dönüş.** Mobil oyun dalı `feature/marea-mobile-3`. [Oyun motoru](https://github.com/murattirnava/murattirnava.github.io/commit/6c668131876e8e82ad2926214df78d44ebd4a6a5) sabitlenmiş sürümdür. [Canlı dağıtım](https://github.com/murattirnava/murattirnava.github.io/commit/df79ea197f59657c0eb83acf6505c22756eb057b) yalnızca beta klasörünü değiştirdi. HTML SHA-256 değeri `5eeffe3e0427eaa5e8e8a7363cc16d5943e5f14d82db5e98fef894eb83ed89c8`. Gerekirse Pages üzerinde bu dağıtım commit'ini geri alıp yalnızca /marea/mobile/ dizinini beta 1 sürümüne taşı. Kullanıcı verilerini temizleme.

**Tekrarlanabilir testler.** Web kaynak dizininde Node 22 ile aşağıdaki komutları çalıştır. Son üç betik yerel sunucuya ve Chromium'a ihtiyaç duyar. iOS iş akışı aynı motoru uygulamaya paketler.

```bash
npm ci
npm run build
npm test
node scripts/soak.mjs
python3 -m pip install playwright==1.56.0
python3 -m playwright install chromium
python3 -m http.server 8080 &
server=$!
trap 'kill "$server"' EXIT
python3 scripts/mobile-smoke.py
python3 scripts/world-smoke.py
python3 scripts/hotel-smoke.py
```

**iPhone.** Yerel istemci özel depodaki `feature/marea-mobile-3-ios` dalında. Oyun dosyaları cihaza gömülü gelir. SwiftUI içindeki WKWebView yerel giriş dosyasını açar. Arka plana geçerken SwiftUI durum değişimi kaydı, sesin durmasını ve simülasyonun askıya alınmasını tetikler. Başarılı oyun işlemleri için hafif dokunsal geri bildirim eklendi. Bu hissin fiziksel cihazda kontrolü gerekiyor. Her iki yatay yön destekleniyor. Simülatördeki WebKit yükleme sorunu için yalnızca test derlemesine 18.4 alt sınırı verildi. [Apple geliştirici forumundaki açıklama](https://developer.apple.com/forums/thread/785964). Cihaz hedefi iOS 16 olarak kalıyor.

**Dağıtım öncesi.** Üretim imzası, App Store Connect kaydı, benzersiz derleme numarası ve profil eşleşmesi doğrulanmalı. TestFlight yüklemesinden önce fiziksel cihazda kayıt içe aktarma, WebGL bellek baskısı, iOS kesintileri, StoreKit sanal ürünleri, iade ve geri yükleme denenmeli. Gerçek reklam isteği etkinleştirilmedi. Apple gizlilik beyanı ve [inceleme kuralları](https://developer.apple.com/app-store/review/guidelines/) yayın günü yeniden değerlendirilmeli. Mac üzerinde simülatör için hazırlanan uygulama iPhone'a yüklenemez.

**Varlıklar.** [Lisans bildirimleri](../NOTICES.txt) Three.js, Lucide, Manrope ve Cormorant Garamond için korunmuştur. Önceki proje notlarında otel görselleri ve malzeme atlası oyun için üretilmiş, sesler Web Audio ile sentezlenmiş olarak kayıtlıdır. Tüm görsellerin kullanım hakkı tek tek bağımsız doğrulanmadı. Beta galerisinde yalnızca gerçek oyun görüntüleri var.

**Sonraki aşama.** Önce düşük bellekli, orta ve güçlü üç iPhone'da 30 dakikalık sürüş ve otel gezisini profil bazında ölç. Ardından rezervasyonları birden çok geceye yay, geç çıkış ve oda temizliğinin sonraki misafiri etkilemesini sağla. Sonra tur operatörü release, stop sale ve vadeli tahsilat kurallarını satış takvimine bağla. Kredi maliyeti ve sezon dışı giderleri uzun vadede yeniden dengele. On Bodrum bölgesi, her şubeye özgü tüm iç mekânlar, 800 odalı mimari, bağımsız rakip bilançoları, holding, kişisel yaşam ve Steam bu betada tamamlanmadı.
