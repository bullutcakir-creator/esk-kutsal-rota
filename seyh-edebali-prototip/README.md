# Eskişehir Kutsal Mekân Rotası — prototip

İlk mekân: Şeyh Edebali Türbesi. Derleme adımı yok; düz HTML, CSS ve JavaScript.

## Çalıştırma
- Yerelde: klasörde `npx serve .` (veya VS Code Live Server) çalıştırıp tarayıcıda açın.
- Vercel: klasörü bir GitHub deposuna koyun, Vercel'de "Import Project" deyin. Framework: "Other", build komutu boş. Başka ayar gerekmez.

## Dosyalar
| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Sayfa iskeleti ve üst menü |
| `css/style.css` | Renkler (çini turkuazı + İznik kırmızısı), yazı tipleri, düzen |
| `js/data.js` | **Tüm içerik burada.** Mekânlar, anlatı, sorular, kronoloji, 360° noktaları |
| `js/app.js` | Sayfaları çizer: anasayfa, mekân, harita, kronoloji, sertifika |
| `assets/360/` | 360° panorama fotoğrafları (eşdikdörtgen JPG, ör. 4096×2048) |
| `assets/ses/` | Sesli anlatım MP3'leri (ElevenLabs) |

## Sayfalar
- `#ana` anasayfa: 360° önizleme ve mekân kartları
- `#seyh-edebali` mekân sayfası: 360° görüntü + bilgi noktaları, anlatı, sesli dinleme, ziyaret adabı, zaman çizgisi, 3 kısa soru
- `#gezi` sanal gezi: mekân seçilir, sahneler arasında oklarla gezilir; altta "Kendi 360° fotoğrafını dene" alanı var
- `#harita` şematik harita (pinler `data.js`'teki koordinatlardan)
- `#kronoloji` bütün açık mekânların birleşik zaman çizgisi
- `#sertifika` ad-soyad girilir, sertifika PNG olarak tarayıcıda oluşur. Üyelik yok; ilerleme sadece o tarayıcıda saklanır.

## Oyunlaştırma (hafif)
Her mekânda 3 soru var. Puan ya da süre yok; yanlış cevapta doğru bilgi gösterilir. Tüm sorular yanıtlanınca "mühür" alınır ve mekân sertifikaya yazılır. Sevgi Hoca'nın hassasiyetine göre sorular kaldırılıp yalnızca "okudum" düğmesine çevrilebilir.

## 360° fotoğraf eklemek (kod değişmeden)
1. Fotoğrafı `assets/360/` klasörüne koyun (eşdikdörtgen JPG, genişlik = 2 × yükseklik, ör. 6000×3000; 5 MB altı iyi olur).
2. `js/data.js` içinde ilgili mekânın `sahneler` listesine bir sahne ekleyin veya var olanın `dosya` alanına yolunu yazın.
3. Bilgi noktası (`noktalar`) ve başka sahneye geçiş oku (`gecisler`) eklemek için açıyı bulun: sitede `#gezi` sayfasında fotoğrafı açıp bakılan yönü not edin (0 = fotoğrafın ortası, sağa doğru artar).
4. Fotoğrafı eklemeden önce görmek için `#gezi` sayfasındaki "Kendi 360° fotoğrafını dene" alanını kullanın.

## Yeni mekân eklemek
1. `js/data.js` içinde `SITES` dizisine Şeyh Edebali nesnesini kopyalayın, `id`'yi değiştirin (ör. `"kursunlu-camii"`).
2. `durum: "acik"` yapın; metinleri, soruları, kronolojiyi doldurun.
3. Panorama varsa `panorama: "assets/360/kursunlu.jpg"`, ses varsa `ses: "assets/ses/kursunlu.mp3"` yazın.
4. Kaynakla kontrol edilen mekânda `dogrulandi: true` yapın; "taslak" etiketi kalkar.

## Sıradaki işler
- Gerçek metin, tarih ve koordinatlar (şu an hepsi taslak)
- 360° çekim (telefon + Google Street View uygulaması veya 360° kamera)
- ElevenLabs ile sesli anlatım
- İstenirse şematik harita yerine Leaflet + OpenStreetMap
