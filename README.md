# Eskişehir Kutsal Mekân Rotası — prototip

İlk mekân: Şeyh Edebali Türbesi. Derleme adımı yok; düz HTML, CSS ve JavaScript.

## Çalıştırma
- Yerelde: `baslat.bat` dosyasına çift tıklayın ya da klasörde `npx serve .` (veya VS Code Live Server) çalıştırıp tarayıcıda açın.
- Vercel: klasörü bir GitHub deposuna koyun, Vercel'de "Import Project" deyin. Framework: "Other", build komutu boş. Başka ayar gerekmez.

## Dosyalar
| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Sayfa iskeleti ve üst menü |
| `css/style.css` | Renkler (çini turkuazı + İznik kırmızısı), yazı tipleri, düzen |
| `js/data.js` | **Tüm içerik burada.** Mekânlar, anlatı, sorular, kronoloji, 360° noktaları |
| `js/app.js` | Sayfaları çizer: anasayfa, mekân, harita, kronoloji, sertifika |
| `assets/360/` | 360° panorama fotoğrafları (eşdikdörtgen JPG, ör. 4096×2048) |
| `assets/ses/` | Sesli anlatım MP3'leri; ses otomasyonu `data.js`'teki `anlati` metninden üretir |

## Sayfalar
- `#ana` anasayfa: 360° önizleme ve mekân kartları
- `#seyh-edebali` mekân sayfası: 360° görüntü + bilgi noktaları, anlatı, sesli dinleme, ziyaret adabı, zaman çizgisi, 3 kısa soru
- `#gezi` sanal gezi: mekân seçilir, sahneler arasında oklarla gezilir; altta seçilen mekânın hikâyesi, mekân sayfasındaki tasarımla görünür; en altta "Sorulara git" düğmesi vardır (`#<mekan-id>/sorular`)
- `#harita` gerçek harita: Leaflet + OpenStreetMap (işaretler `data.js`'teki koordinatlardan, internet gerekir). `index.html` çift tıklanarak açılınca OpenStreetMap karoları engellendiği için zemin OpenFreeMap'ten çizilir; `js/harita-stil.js` onu OpenStreetMap görünümüne yaklaştırır
- `#kronoloji` bütün türbelerin birleşik zaman çizgisi: ortada çizgi, kayıtlar tarih sırasıyla bir sağda bir solda (telefonda hepsi çizginin sağında); üstteki düğmelerle tek türbe seçilir
- `#sertifika` ad ve soyad girilir, sertifika `assets/sertifika/sablon.jpg` üstüne yazılıp PNG olarak tarayıcıda oluşur (şablon değişirse `assets/sertifika/yerel/sablon.js` kopyası da yenilenmeli). Üyelik yok; ilerleme sadece o tarayıcıda saklanır.

## Oyunlaştırma (hafif)
Her mekânda 3 soru var. Puan ya da süre yok. Yanlış cevapta doğru bilgi gösterilir ve yerine `yedekSorular` listesinden başka bir soru gelir. Üç soru da doğru bilinince o türbenin "mührü" alınır. Sertifika, `js/data.js` başındaki `ROTA.sertifika` listesindeki türbelerin (ilk dört türbe) mührü toplanınca verilir; başka mühürler zorunlu değildir, alınmışsa adları sertifikaya yazılır. Sorular türbenin kendi sayfasındaki metne dayanır; metin değişirse sorular da gözden geçirilmeli. Sevgi Hoca'nın hassasiyetine göre sorular kaldırılıp yalnızca "okudum" düğmesine çevrilebilir.

## 360° fotoğraf eklemek (kod değişmeden)
1. Fotoğrafı `assets/360/` klasörüne koyun (eşdikdörtgen JPG, genişlik = 2 × yükseklik, ör. 6000×3000; 5 MB altı iyi olur).
2. `js/data.js` içinde ilgili mekânın `sahneler` listesine bir sahne ekleyin veya var olanın `dosya` alanına yolunu yazın.
3. Bilgi noktası (`noktalar`) ve başka sahneye geçiş oku (`gecisler`) eklemek için açıyı bulun: sitede `#gezi` sayfasında fotoğrafı açıp bakılan yönü not edin (0 = fotoğrafın ortası, sağa doğru artar).
4. Fotoğrafın nasıl göründüğüne `#gezi` sayfasında mekânı seçerek bakın.

## Seyitgazi türbeleri
Yedi türbenin hikâyesi, kaynakları ve soruları (3 soru + 6 yedek) `js/data.js` içindedir. Mühürleri alınabilir, ama sertifika için zorunlu değildir. Zorunlu yapmak için `id`'sini `ROTA.sertifika` listesine ekleyin.
Fotoğraflar `IMG_6237`–`IMG_6301` arasından seçildi. Aynı yeri gösterenlerden bir tanesi kullanıldı; yakından seçilen yüzler bulanıklaştırıldı.

| Türbe | Nasıl doğrulandı |
|---|---|
| Şeyh Şücaeddin Veli | Kapıdaki tabela, fotoğrafların GPS'i, OpenStreetMap'teki türbe adı |
| Mürvet Ali Paşa | Kapıdaki tabela (tam okunmuyor), TDV'deki tarif: sekizgen tuğla yapı, boyalı sütunlar |
| Seyyid Battal Gazi | İç salondaki "Battal Gazi Türbesi" tabelası ve kapı üstü yazısı |
| Mihaloğulları | TDV'deki tarif: Battal Gazi Türbesi'ne pencereyle bağlı, iki sandukalı oda |
| Çoban Baba (Kutluca) | Kapıdaki tabela |
| Kadıncık (Ayni) Ana | Kapıdaki tabela (küçük), TDV'deki tarif: avluya açılan tonozlu tek oda |
| Ümmühan Hatun | Önündeki tabela |

## Haritadaki konumlar
Geniş ekranda harita, yandaki türbe listesinin sonuna kadar uzar. `css` ve `js` dosyaları değişince `index.html` içindeki `?v=` sayısını artırın, yoksa tarayıcı eski hâli gösterebilir. Fare haritanın üzerindeyken tekerlek haritayı büyütüp küçültür, sayfayı kaydırmaz (`scrollWheelZoom`).

Konumlar 22.12.2026'da belirlendi. `konum` alanları: `yer` (toplu işaretin adı), `etiket: "left"` (yazı işaretin soluna), `yakin` (listeden seçilince yakınlaşma düzeyi). Birbirine yakın türbeler uzaktan tek işarette toplanır, yaklaştıkça ayrılır.

| Türbe | Konum | Dayanak | Hata payı |
|---|---|---|---|
| Şeyh Edebali | 39.759812, 30.527050 | Odunpazarı Mezarlığı'ndaki yapının OSM/Overture bina izi, Google Haritalar kaydı, uydu görüntüsü | birkaç metre |
| Arap Baba | 39.762150, 30.529482 | Google Haritalar kaydı (Esin Sk. 16, tabela fotoğrafı), uydu görüntüsündeki bahçe | 10 m kadar |
| Tezveren Dede | 39.762215, 30.525430 | Google ve Yandex kayıtları (Şeyh Nusreddin Sk.); karşıdaki sarı ev sitedeki fotoğrafta da var | 10 m kadar |
| Hasan Baba | 39.666401, 31.306505 | Google Haritalar kaydı; yeşil bina ve çamlık sitedeki fotoğrafla aynı. Türbe alanı kesin, alandaki iki yapıdan hangisi olduğu fotoğraftan çıkarıldı | 20 m kadar |
| Şücaeddin Veli | 39.450902, 30.613959 | OpenStreetMap'te adıyla kayıtlı bina, fotoğrafların GPS'i | birkaç metre |
| Mürvet Ali Paşa | 39.451007, 30.613972 | TDV: Şücaeddin Türbesi'nin kuzeyindeki yapı; OSM bina izi | birkaç metre |
| Battal Gazi, Mihaloğulları, Çoban Baba, Kadıncık Ana, Ümmühan Hatun | `js/data.js` | TDV'deki yerleşim tarifi, uydu görüntüsü ve sitedeki fotoğrafların yönleri. Çoban Baba üst kattaki dergâhın altındadır | 5–15 m |

Google'daki Çoban Baba işareti medresenin üstündedir; TDV tarifine ve fotoğrafa uymadığı için kullanılmadı.

## Yeni mekân eklemek
1. `js/data.js` içinde `SITES` dizisine Şeyh Edebali nesnesini kopyalayın, `id`'yi değiştirin (ör. `"kursunlu-camii"`).
2. `durum: "acik"` yapın; metinleri, soruları, kronolojiyi doldurun.
3. Panorama varsa `panorama: "assets/360/kursunlu.jpg"`, `ses: null` bırakın: ses, `anlati` metninden otomatik üretilir.
4. Kaynakla kontrol edilen mekânda `dogrulandi: true` yapın; "taslak" etiketi kalkar.

## Sıradaki işler
- Gerçek metin ve tarihler (şu an taslak)
- 360° çekim (telefon + Google Street View uygulaması veya 360° kamera)

## Fon müziği

`assets/ses/fon-muzigi.mp3`: Erik Satie, Gymnopédie No. 1 (1888; besteci 1925'te öldü, telifi bitmiş). Piyano ve keman için bu sitede kullanılmak üzere bilgisayarda çalındı; hazır konser kaydı değildir. Nota: Mutopia (CC0). Keman sesleri: VSCO 2 Community Edition (CC0). Piyano sesleri: Salamander Grand Piano, Alexander Holm (CC BY 3.0), bu yüzden sayfa altındaki kaynak satırı kalmalı. Değiştirmek için aynı adla başka bir MP3 koyun ve `js/app.js` içindeki `?v=3` sayısını artırın (tarayıcı eskisini çalmasın). Sağ alttaki düğme açıp kapatır.

## Türbe renkleri ve dayandığı bilgiler

Renkler `css/style.css` sonundaki `[data-mekan=...]` satırlarındadır. Renk seçimi bir yorumdur; bilgiler kaynaklardan gelir.

| Türbe | Renk | Neden |
|---|---|---|
| seyh-edebali | Kum sarısı `#96600f` | Türbeyi öbürlerinden ayıran kum havuzu (Koç, s. 161–163). |
| arap-baba | Lacivert `#1f3566` | Tabeladaki dönem Selçuklu dönemidir; koyu mavi, Selçuklu saray çinilerinin renklerindendir (TDV). |
| tezveren-dede | Yeşil `#146b43` | Rivayete göre Peygamber soyundandır; yeşil sarık bu soyun işaretiydi (TDV). |
| hasan-baba | Toprak rengi `#57402f` | Dönemi bilinmiyor; çevresinde Roma, Bizans ve Osmanlı taşları bir arada (Afyon Postası). |
| sucaeddin-veli | Çini mavisi `#1273ab` | İçindeki Kütahya çinileri ve mavi kalem işleri (TDV). |
| murvet-ali-pasa | Tuğla rengi `#bd4f17` | Yanındaki taş türbeden tuğla duvarlarıyla ayrılır (TDV). |
| seyyid-battal-gazi | Gümüş grisi `#4c5a66` | 1509 tarihli kapısı gümüş levhalarla süslüydü, bugün Ankara Etnografya Müzesi'nde (TDV). |
| mihalogullari | Sancak kırmızısı `#a5142e` | Sancak beyliği yapmış bir aile; 16. yüzyılda sancak beyleri kırmızı bayrak taşırdı (TDV). |
| coban-baba | Otlak yeşili `#65711a` | Adı mesleğini söyler: çobanın otlağı. |
| kadincik-ana | Gül rengi `#b03a78` | Bektaşîlikte gül önemli bir semboldür ve kadın adlarında geçer (TDV, Gül). |
| ummuhan-hatun | Patlıcan moru `#6f3594` | Selçuklu sultanının eşi; patlıcan moru Selçuklu saray çinilerinde kullanıldı (TDV). |

Doğrulanacaklar:
- Edebali'nin iki makamı vardır; ağır basan görüş Bilecik'tir, Eskişehir'deki (Bademlik Mezarlığı) kesin değildir (Adem Koç, Kemik ve Dal, s. 161–163). Eskişehir'de onun adına bir zaviye kaydı vardır ve Odunpazarı mezarlığındadır (Aydın ve Aydın, 2021); buradaki türbe makam olarak da anılır.
- Şeyh Nasreddin zaviyesi Eskişehir'in en eski zaviyeleri arasında geçer (aynı makale). Halk anlatısı ise Tezveren Dede'yi iki yüzyıl öncesine koyar.
- Hasan Baba Türbesi'nin Beylikova'nın İmikler Mahallesi'nde olduğu, Google Haritalar'daki fotoğraflarla karşılaştırılarak görüldü (aynı yeşil bina ve kapı).
- Arap Baba tabelasında 12. yüzyıl yazar, oysa Şeyh Edebali 13.–14. yüzyılda yaşamıştır.
- Kadıncık Ana'nın kim olduğu, Çoban Baba'nın yaşadığı dönem ve Mihaloğulları Türbesi'nde kimlerin yattığı kesin değildir; sayfalarda böyle yazıldı.
- Battal Gazi'nin mezarının yeri tartışmalıdır (Topraklı, 2014).

Kaynaklar: islamansiklopedisi.org.tr/edebali, islamansiklopedisi.org.tr/nakibulesraf, odunpazari.bel.tr/odunpazari/gezi-rehberi, dergipark.org.tr/tr/download/article-file/1782689, turkiyenintarihieserleri.com/?oku=3775, Arap Baba tabelası (assets/360/arap-baba-tabela.jpg)

## Logo

`assets/logo/eosb.png`: EOSB logosu, Yusuf'un verdiği görselden kırpıldı. Site yayımlanmadan önce EOSB'den kullanım izni alınmalı.
