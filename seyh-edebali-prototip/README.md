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
- `#kronoloji` bütün açık mekânların birleşik zaman çizgisi
- `#sertifika` ad ve soyad girilir, sertifika `assets/sertifika/sablon.jpg` üstüne yazılıp PNG olarak tarayıcıda oluşur (şablon değişirse `assets/sertifika/yerel/sablon.js` kopyası da yenilenmeli). Üyelik yok; ilerleme sadece o tarayıcıda saklanır.

## Oyunlaştırma (hafif)
Her mekânda 3 soru var. Puan ya da süre yok. Yanlış cevapta doğru bilgi gösterilir ve yerine `yedekSorular` listesinden başka bir soru gelir. Üç soru da doğru bilinince o türbenin "mührü" alınır. Sertifika, açık türbelerin hepsinin mührü toplanınca verilir. Sorular türbenin kendi sayfasındaki metne dayanır; metin değişirse sorular da gözden geçirilmeli. Sevgi Hoca'nın hassasiyetine göre sorular kaldırılıp yalnızca "okudum" düğmesine çevrilebilir.

## 360° fotoğraf eklemek (kod değişmeden)
1. Fotoğrafı `assets/360/` klasörüne koyun (eşdikdörtgen JPG, genişlik = 2 × yükseklik, ör. 6000×3000; 5 MB altı iyi olur).
2. `js/data.js` içinde ilgili mekânın `sahneler` listesine bir sahne ekleyin veya var olanın `dosya` alanına yolunu yazın.
3. Bilgi noktası (`noktalar`) ve başka sahneye geçiş oku (`gecisler`) eklemek için açıyı bulun: sitede `#gezi` sayfasında fotoğrafı açıp bakılan yönü not edin (0 = fotoğrafın ortası, sağa doğru artar).
4. Fotoğrafın nasıl göründüğüne `#gezi` sayfasında mekânı seçerek bakın.

## Yeni mekân eklemek
1. `js/data.js` içinde `SITES` dizisine Şeyh Edebali nesnesini kopyalayın, `id`'yi değiştirin (ör. `"kursunlu-camii"`).
2. `durum: "acik"` yapın; metinleri, soruları, kronolojiyi doldurun.
3. Panorama varsa `panorama: "assets/360/kursunlu.jpg"`, `ses: null` bırakın: ses, `anlati` metninden otomatik üretilir.
4. Kaynakla kontrol edilen mekânda `dogrulandi: true` yapın; "taslak" etiketi kalkar.

## Sıradaki işler
- Gerçek metin, tarih ve koordinatlar (şu an hepsi taslak)
- 360° çekim (telefon + Google Street View uygulaması veya 360° kamera)

## Fon müziği

`assets/ses/fon-muzigi.mp3` bu site için bilgisayarda üretildi (rast renkli; kanun, ud ve yaylı benzeri sesler); hazır kayıt içermez, telif gerektirmez. Değiştirmek için aynı adla başka bir MP3 koyun ve `js/app.js` içindeki `?v=2` sayısını artırın (tarayıcı eskisini çalmasın). Sağ alttaki düğme açıp kapatır.

## Türbe renkleri ve dayandığı bilgiler

Renkler `css/style.css` sonundaki `[data-mekan=...]` satırlarındadır. Renk seçimi bir yorumdur; bilgiler kaynaklardan gelir.

| Türbe | Renk | Neden |
|---|---|---|
| Şeyh Edebali | Bordo | Osmanlı'nın kuruluş çevresi: Osman Bey'in kayınpederi, Vefâiyye tarikatından, ilk Osmanlı kadısı ve müftüsü sayılır, 1326'da vefat etmiştir (TDV "Edebâli"). Kırmızı, Osmanlı sancaklarında yaygındır; türbenin kapısı da kırmızı tuğladır. |
| Arap Baba | Lacivert | Tabelası onu Edebali çevresinden bir alperen olarak anlatır; bu, Selçuklu'nun son dönemidir. Lacivert, Anadolu Selçuklu çinilerinin ana renklerindendir. Başka kaynak bulunamadı. |
| Tezveren Dede | Yeşil | Rivayete göre Peygamber soyundan ve Mevlevidir. Osmanlı'da yeşil sarık seyyidlerin işaretiydi (TDV "Nakîbüleşraf"). |
| Hasan Baba | Toprak kahvesi | Bu türbeye ait güvenilir bilgi bulunamadı; tarafsız renk seçildi. |

Doğrulanacaklar:
- Edebali'nin iki makamı vardır; ağır basan görüş Bilecik'tir, Eskişehir'deki (Bademlik Mezarlığı) kesin değildir (Adem Koç, Kemik ve Dal, s. 161–163). Eskişehir'de onun adına bir zaviye kaydı vardır ve Odunpazarı mezarlığındadır (Aydın ve Aydın, 2021); buradaki türbe makam olarak da anılır.
- Şeyh Nasreddin zaviyesi Eskişehir'in en eski zaviyeleri arasında geçer (aynı makale). Halk anlatısı ise Tezveren Dede'yi iki yüzyıl öncesine koyar.
- Fotoğraftaki Hasan Baba Türbesi, haber fotoğraflarına göre büyük ihtimalle Beylikova'nın İmikler Mahallesi'ndeki türbedir; Yusuf'un doğrulaması bekleniyor.
- Arap Baba tabelasında 12. yüzyıl yazar, oysa Şeyh Edebali 13.–14. yüzyılda yaşamıştır.

Kaynaklar: islamansiklopedisi.org.tr/edebali, islamansiklopedisi.org.tr/nakibulesraf, odunpazari.bel.tr/odunpazari/gezi-rehberi, dergipark.org.tr/tr/download/article-file/1782689, turkiyenintarihieserleri.com/?oku=3775, Arap Baba tabelası (assets/360/arap-baba-tabela.jpg)

## Logo

`assets/logo/eosb.png`: EOSB logosu, Yusuf'un verdiği görselden kırpıldı. Site yayımlanmadan önce EOSB'den kullanım izni alınmalı.
