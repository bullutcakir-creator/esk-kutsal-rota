/*
  Eskişehir Kutsal Mekân Rotası — içerik verisi
  ------------------------------------------------
  Yeni mekân eklemek için SITES dizisine aynı biçimde bir nesne ekleyin.
  Kodu değiştirmeniz gerekmez: anasayfa, harita, kronoloji, görev ve
  sertifika bu listeden kendiliğinden oluşur.

  ÖNEMLİ: Aşağıdaki metinler, tarihler ve koordinatlar YER TUTUCUDUR.
  Sevgi Hoca'nın / kaynak kitabın doğrulanmış metniyle değiştirilmeli.
  "dogrulandi: false" olan alanlar sayfada "taslak" etiketiyle görünür.
*/

window.ROTA = {
  baslik: "Eskişehir Kutsal Mekân Rotası",
  altBaslik: "Somut olmayan kültürel mirasın izinde, mekân mekân bir yolculuk",
  sehirMerkezi: { lat: 39.776, lng: 30.52 }
};

window.SITES = [
  {
    id: "seyh-edebali",
    ad: "Şeyh Edebali Türbesi",
    kisaAd: "Şeyh Edebali",
    durum: "acik", // "acik" | "yakinda"
    dogrulandi: false,
    konum: { lat: 39.7667, lng: 30.5256, adres: "Bademlik Mezarlığı, Eskişehir" },
    donem: "13.–14. yüzyıl",
    ozet:
      "Osmanlı Beyliği'nin kuruluş yıllarında yaşamış bir gönül insanı ve bilge. " +
      "Anlatılarda Osman Bey'e verdiği öğütlerle hatırlanır.",
    // Paragraflar sırayla gösterilir. Metin kaydedilince ses otomasyonu bunu kendiliğinden okutur.
    anlati: [
      "Şeyh Edebali, Anadolu'da ahilik ve tasavvuf geleneğiyle anılan, halk arasında bilgeliği ve adaletiyle tanınan bir şahsiyettir. Osmanlı Devleti'nin kurucusu kabul edilen Osman Bey'in kayınpederi olarak bilinir.",
      "Rivayete göre Osman Bey'e verdiği öğütler, yeni kurulan beyliğin değerlerine yön vermiştir. En çok bilinen söz, insanı merkeze alan bir yönetim anlayışını anlatır.",
      "Şeyh Edebali'nin iki makamı vardır. Biri Eskişehir'de, Bademlik Mezarlığı'ndadır, ancak bu bilgi kesin değildir. Ağır basan görüş, Bilecik'teki makamdan yanadır. Eskişehir'deki türbe bakımlıdır ve ziyarete açıktır.",
      "Türbeye özellikle mübarek günlerde gelinir. Kimi ziyaretçi el açıp dua eder, kimi Kur'an okur. Sınav, evlilik, aile huzuru ve geçim için dua edenler çoktur.",
      "Türbeyi diğer türbelerden ayıran en önemli özellik, içindeki kum havuzudur. Bazı ziyaretçiler dileğini bu kuma yazar ya da çizer. Eskiden şifa umuduyla delikli taş ve geyik boynuzu da kullanılırdı. Hurafe sayıldığı için bu uygulamalar bugün yoktur.",
      "Bu anlatılanlar halk inanışlarıdır. Ziyaret ederken mekânın manevi havasına saygı gösterilmesi beklenir."
    ],
    // Sayfada hikâyenin altında görünür.
    // Sayfanın renginin nedeni; sesli anlatımda okunmaz.
    renkNotu: { ad: "Bordo", neden: "Şeyh Edebali, Osmanlı'nın kuruluş çevresindendir: Osman Bey'in kayınpederidir ve ilk Osmanlı kadısı sayılır. Kırmızı, Osmanlı sancaklarında yaygın bir renkti. Türbenin kapısı da kırmızı tuğladandır.", kaynak: "TDV İslâm Ansiklopedisi, Edebâli maddesi" },
    kaynaklar: ["Adem Koç, Kemik ve Dal: Eskişehir'de Kutsal Ziyaret Mekânları, s. 161–163 (makamlar, kum havuzu ve ziyaret gelenekleri)"],
    alinti: {
      metin: "İnsanı yaşat ki devlet yaşasın.",
      not: "Şeyh Edebali'ye atfedilen söz"
    },
    ziyaretAdabi: [
      "Sessiz ve sakin olun; ziyaret edenlerin ibadetine saygı gösterin.",
      "Fotoğraf çekmeden önce izin ve işaretlere dikkat edin.",
      "Kıyafetinizi mekâna uygun seçin."
    ],
    // null kalırsa sesi otomasyon üretir. Kendi kaydınızı kullanmak için dosya yolunu yazın.
    ses: null,
    // 360° SANAL GEZİ
    // Her sahne bir 360° fotoğraftır (eşdikdörtgen JPG, ör. 4096x2048 veya 6000x3000).
    // Fotoğrafı assets/360/ klasörüne koyup "dosya" alanına yolunu yazın.
    // dosya: null ise sayfa örnek bir yer tutucu görüntü çizer.
    // noktalar: kırmızı bilgi noktaları. gecisler: başka sahneye geçiren oklar.
    // yaw: yatay açı (-180..180, 0 = fotoğrafın ortası), pitch: dikey açı (-90..90).
    sahneler: [
      {
        id: "mezarlik", ad: "Mezarlık girişi", dosya: "assets/360/seyh-edebali-mezarlik.jpg", yaw: -8,
        noktalar: [
          { yaw: -8, pitch: 12, baslik: "Kırmızı tuğla kapı", metin: "Şeyh Edebali'nin kabrinin bulunduğu bölüme açılan kapı." }
        ],
        gecisler: [{ yaw: -8, pitch: -4, hedef: "kapi", metin: "Kapıya yürü" }]
      },
      {
        id: "kapi", ad: "Kapı ve kitabe", dosya: "assets/360/seyh-edebali-kapi.jpg", yaw: 0,
        noktalar: [
          { yaw: 0, pitch: 22, baslik: "Kitabe", metin: "Kapının üstünde: \"1304. Osmanlı İmparatorluğu'nu kuran Osmangazi'nin kayınpederi Şeyh Edebiali'nin mezarıdır.\"" }
        ],
        gecisler: [
          { yaw: 3, pitch: -10, hedef: "hazire", metin: "İçeri gir" },
          { yaw: 180, pitch: -10, hedef: "mezarlik", metin: "Mezarlığa dön" }
        ]
      },
      {
        id: "hazire", ad: "Hazire", dosya: "assets/360/seyh-edebali-hazire.jpg", yaw: -5,
        noktalar: [
          { yaw: 15, pitch: -18, baslik: "Hazire", metin: "Yeşil demir parmaklıklarla çevrili kabirler. Kimlere ait olduğu kaynaktan doğrulanacak." }
        ],
        gecisler: [
          { yaw: -5, pitch: 2, hedef: "turbe-ici", metin: "Türbeye gir" },
          { yaw: 178, pitch: -6, hedef: "kapi", metin: "Kapıya dön" }
        ]
      },
      {
        id: "turbe-ici", ad: "Türbe içi", dosya: "assets/360/seyh-edebali-turbe-ici.jpg", yaw: -100,
        noktalar: [
          { yaw: -115, pitch: -28, baslik: "Sanduka", metin: "Yeşil örtülü sanduka. Kime ait olduğu kaynaktan doğrulanacak." },
          { yaw: 17, pitch: -30, baslik: "Kum havuzu", metin: "Türbeyi diğerlerinden ayıran en önemli özellik. Bazı ziyaretçiler dileğini kuma yazar ya da çizer." },
          { yaw: 70, pitch: 5, baslik: "Levhalar", metin: "Duvardaki levhalar ve yazılar hakkında bilgi buraya gelecek." }
        ],
        gecisler: [{ yaw: -172, pitch: -2, hedef: "hazire", metin: "Dışarı çık" }]
      }
    ],
    kronoloji: [
      { yil: "1206?", olay: "Karaman yöresinde doğduğu rivayet edilir." },
      { yil: "13. yy sonu", olay: "Eskişehir–Bilecik çevresine yerleşir, çevresinde bir topluluk oluşur." },
      { yil: "1280'ler?", olay: "Osman Bey ile tanışması ve öğütleri anlatılarda yer alır." },
      { yil: "1326", olay: "Vefat ettiği kabul edilir." }
    ],
    // Hafif oyunlaştırma: okuduktan sonra yanıtlanan kısa sorular.
    // Yanlış cevapta doğru bilgi gösterilir ve yerine yedekSorular'dan başka bir soru gelir.
    // Buradaki soru sayısı kadar doğru cevap verilince mühür alınır.
    sorular: [
      {
        soru: "Şeyh Edebali hangi beyliğin kuruluş yıllarında yaşamıştır?",
        secenekler: ["Osmanlı Beyliği", "Karamanoğulları", "Germiyanoğulları"],
        dogru: 0,
        aciklama: "Osman Bey'in döneminde yaşamış ve ona öğütler vermiştir."
      },
      {
        soru: "Ona atfedilen en bilinen söz hangisidir?",
        secenekler: ["Ne mutlu Türküm diyene", "İnsanı yaşat ki devlet yaşasın", "Hayatta en hakiki mürşit ilimdir"],
        dogru: 1,
        aciklama: "Bu söz, insanı merkeze alan bir yönetim anlayışını anlatır."
      },
      {
        soru: "Bu türbeyi diğer türbelerden ayıran en önemli özellik nedir?",
        secenekler: ["Yüksek minaresi", "İçindeki kum havuzu", "Altın kubbesi"],
        dogru: 1,
        aciklama: "Türbenin içinde bir kum havuzu vardır; bazı ziyaretçiler dileğini kuma yazar ya da çizer."
      }
    ],
    yedekSorular: [
      {
        soru: "Şeyh Edebali'nin Eskişehir'deki makamı nerededir?",
        secenekler: ["Bademlik Mezarlığı'nda", "Porsuk Çayı kıyısında", "Tren garında"],
        dogru: 0,
        aciklama: "Eskişehir'deki makam Bademlik Mezarlığı'ndadır; bu bilgi kesin değildir."
      },
      {
        soru: "Şeyh Edebali'nin Eskişehir dışındaki makamı hangi şehirdedir?",
        secenekler: ["Konya", "Edirne", "Bilecik"],
        dogru: 2,
        aciklama: "İki makamı vardır; ağır basan görüş Bilecik'teki makamdan yanadır."
      },
      {
        soru: "Şeyh Edebali, Osman Bey'in nesi olarak bilinir?",
        secenekler: ["Kardeşi", "Kayınpederi", "Oğlu"],
        dogru: 1,
        aciklama: "Osman Bey'in kayınpederi olarak bilinir."
      },
      {
        soru: "Rivayete göre Şeyh Edebali öğütlerini kime vermiştir?",
        secenekler: ["Fatih Sultan Mehmet", "Yavuz Sultan Selim", "Osman Bey"],
        dogru: 2,
        aciklama: "Rivayete göre Osman Bey'e verdiği öğütler, yeni kurulan beyliğin değerlerine yön vermiştir."
      },
      {
        soru: "Şeyh Edebali hangi gelenekle anılır?",
        secenekler: ["Denizcilik", "Ahilik ve tasavvuf", "Saray mimarisi"],
        dogru: 1,
        aciklama: "Anadolu'da ahilik ve tasavvuf geleneğiyle anılır."
      },
      {
        soru: "Şeyh Edebali halk arasında hangi özellikleriyle tanınır?",
        secenekler: ["Bilgeliği ve adaleti", "Zenginliği ve gücü", "Savaşçılığı ve öfkesi"],
        dogru: 0,
        aciklama: "Halk arasında bilgeliği ve adaletiyle tanınır."
      },
      {
        soru: "\"İnsanı yaşat ki devlet yaşasın\" sözü neyi merkeze alır?",
        secenekler: ["Ticareti", "Orduyu", "İnsanı"],
        dogru: 2,
        aciklama: "Söz, insanı merkeze alan bir yönetim anlayışını anlatır."
      },
      {
        soru: "Zaman çizgisine göre Şeyh Edebali'nin vefat yılı hangisi kabul edilir?",
        secenekler: ["1453", "1326", "1071"],
        dogru: 1,
        aciklama: "Şeyh Edebali'nin 1326 yılında vefat ettiği kabul edilir."
      },
      {
        soru: "Şeyh Edebali Türbesi'nde eskiden delikli taş ve geyik boynuzu ne umuduyla kullanılırdı?",
        secenekler: ["Yağmur umuduyla", "Zenginlik umuduyla", "Şifa umuduyla"],
        dogru: 2,
        aciklama: "Eskiden şifa umuduyla kullanılırdı. Hurafe sayıldığı için bugün bu uygulamalar yoktur."
      },
      {
        soru: "Şeyh Edebali Türbesi'ne özellikle ne zaman gelinir?",
        secenekler: ["Mübarek günlerde", "Yalnız kış aylarında", "Pazar kurulan günlerde"],
        dogru: 0,
        aciklama: "Türbeye özellikle mübarek günlerde gelinir."
      },
      {
        soru: "Şeyh Edebali'nin hangi yılda vefat ettiği kabul edilir?",
        secenekler: ["1071", "1326", "1453"],
        dogru: 1,
        aciklama: "1326 yılında vefat ettiği kabul edilir."
      }
    ]
  },

  // Koordinatlar yaklaşık yer tutucudur.
  {
    // Sayfanın renginin nedeni; sesli anlatımda okunmaz.
    renkNotu: { ad: "Lacivert", neden: "Türbedeki tabela Arap Baba'yı, Şeyh Edebali'nin çevresinden bir alperen olarak anlatır. Bu, Anadolu Selçuklularının son dönemine denk gelir. Lacivert, Selçuklu çinilerinin ana renklerindendir.", kaynak: "Türbenin tabelası" },
    id: "arap-baba", ad: "Arap Baba Türbesi", kisaAd: "Arap Baba", durum: "acik", dogrulandi: false,
    konum: { lat: 39.763, lng: 30.531, adres: "" }, donem: "Dönemi kesin değil",
    ozet: "Anlatıya göre bu tepede şehit düşen bir alperen.",
    anlati: [
      "Türbenin bahçesindeki tabelaya göre Arap Baba, Ahu Mahmud Dede'nin alperen velilerinden ve üst düzey kumandanlarındandır. Ahu Mahmud Dede ise Şeyh Edebali'nin yakın dostlarından biri olarak anılır.",
      "Alperen, hem savaşçı hem derviş olan kişilere verilen addır. Tabelada, Arap Baba'nın bölgenin İslamlaşması için çalışırken şehit düştüğü ve bu tepeye defnedildiği yazar.",
      "Tabela 12. yüzyılı gösterir. Şeyh Edebali ise 13. ve 14. yüzyıllarda yaşamıştır. Bu yüzden Arap Baba'nın yaşadığı dönem kesin değildir.",
      "Ahi Mahmud adı eski kayıtlarda da geçer. Eskişehir'deki Ahi Mahmud Zaviyesi, şehrin en eski zaviyeleri arasında sayılır. Tabeladaki Ahu Mahmud Dede'nin aynı kişi olup olmadığı bilinmemektedir."
    ],
    kaynaklar: [
      "Türbenin tabelası",
      "Lokman Aydın ve Meltem Aydın, Eskişehir ve Bilecik Zaviye Vakıfları (1835-1863), Türk Dünyası Araştırmaları, sayı 254, 2021 (Ahi Mahmud Zaviyesi)"
    ],
    alinti: null,
    ziyaretAdabi: [
      "Sessiz ve sakin olun; ziyaret edenlerin ibadetine saygı gösterin.",
      "Fotoğraf çekmeden önce izin ve işaretlere dikkat edin.",
      "Kıyafetinizi mekâna uygun seçin."
    ],
    ses: null,
    kronoloji: [],
    sorular: [
      {
        soru: "Tabelaya göre Arap Baba kimin kumandanlarındandır?",
        secenekler: ["Osman Bey'in", "Ahu Mahmud Dede'nin", "Fatih Sultan Mehmet'in"],
        dogru: 1,
        aciklama: "Tabelada, Ahu Mahmud Dede'nin alperen velilerinden ve üst düzey kumandanlarından olduğu yazar."
      },
      {
        soru: "Arap Baba bir alperen olarak anılır. Alperen ne demektir?",
        secenekler: ["Hem savaşçı hem derviş olan kişi", "Saray şairi", "Gezgin tüccar"],
        dogru: 0,
        aciklama: "Alperen, hem savaşçı hem derviş olan kişilere verilen addır."
      },
      {
        soru: "Tabelaya göre Arap Baba nereye defnedilmiştir?",
        secenekler: ["Bir caminin avlusuna", "Porsuk Çayı'nın kıyısına", "Türbenin bulunduğu tepeye"],
        dogru: 2,
        aciklama: "Tabelada, şehit düştükten sonra bu tepeye defnedildiği yazar."
      }
    ],
    yedekSorular: [
      {
        soru: "Arap Baba'nın bağlı olduğu Ahu Mahmud Dede, kimin yakın dostu olarak anılır?",
        secenekler: ["Yunus Emre'nin", "Nasreddin Hoca'nın", "Şeyh Edebali'nin"],
        dogru: 2,
        aciklama: "Ahu Mahmud Dede, Şeyh Edebali'nin yakın dostlarından biri olarak anılır."
      },
      {
        soru: "Tabelaya göre Arap Baba ne için çalışırken şehit düşmüştür?",
        secenekler: ["Bölgenin İslamlaşması için", "Bir köprü yapmak için", "Ticaret yolunu açmak için"],
        dogru: 0,
        aciklama: "Tabelada, bölgenin İslamlaşması için çalışırken şehit düştüğü yazar."
      },
      {
        soru: "Arap Baba'nın hayatını türbede nereden öğreniriz?",
        secenekler: ["Kubbedeki yazıdan", "Bahçedeki tabeladan", "Kapıdaki çiniden"],
        dogru: 1,
        aciklama: "Hikâyesi, türbenin bahçesindeki tabelada yazar."
      },
      {
        soru: "Arap Baba Türbesi'ndeki tabelada hangi yüzyıl yazar?",
        secenekler: ["12. yüzyıl", "16. yüzyıl", "19. yüzyıl"],
        dogru: 0,
        aciklama: "Tabela 12. yüzyılı gösterir, ancak bu tarih kesin değildir."
      },
      {
        soru: "Arap Baba'nın yaşadığı dönem neden kesin değildir?",
        secenekler: ["Tabelada hiç tarih olmadığı için", "Tabeladaki yüzyıl Şeyh Edebali'nin dönemiyle uyuşmadığı için", "Türbe yeni yapıldığı için"],
        dogru: 1,
        aciklama: "Tabela 12. yüzyılı gösterir, Şeyh Edebali ise 13. ve 14. yüzyıllarda yaşamıştır."
      },
      {
        soru: "Eskişehir'deki hangi zaviyenin adı, Arap Baba'nın tabelasındaki Ahu Mahmud Dede'ye benzer?",
        secenekler: ["Yunus Emre Zaviyesi", "Şeyh Şehabeddin Zaviyesi", "Ahi Mahmud Zaviyesi"],
        dogru: 2,
        aciklama: "Ahi Mahmud Zaviyesi şehrin en eski zaviyelerindendir. Aynı kişi olup olmadıkları bilinmez."
      }
    ],
    sahneler: [
      { id: "bahce", ad: "Bahçe", dosya: "assets/360/arap-baba-bahce.jpg", noktalar: [],
        gecisler: [] },
      { id: "tabela", ad: "Tabela ve eski duvar", dosya: "assets/360/arap-baba-tabela.jpg", yaw: -25,
        noktalar: [{ yaw: -25, pitch: 0, baslik: "Tabela", metin: "Tabelaya göre Arap Baba, Şeyh Edebali'nin yol arkadaşı Ahu Mahmud Dede'nin alperen kumandanlarındandır ve bu tepede şehit düşmüştür." }],
        gecisler: [] }
    ]
  },
  {
    // Sayfanın renginin nedeni; sesli anlatımda okunmaz.
    renkNotu: { ad: "Yeşil", neden: "Rivayete göre Tezveren Dede, Peygamber soyundan gelir ve Mevlevidir. Osmanlı'da yeşil sarık, Peygamber soyundan gelenlerin işaretiydi.", kaynak: "turkiyenintarihieserleri.com (rivayet); TDV İslâm Ansiklopedisi, Nakîbüleşraf maddesi (yeşil sarık)" },
    id: "tezveren-dede", ad: "Tezveren Dede Türbesi", kisaAd: "Tezveren Dede", durum: "acik", dogrulandi: false,
    konum: { lat: 39.771, lng: 30.512, adres: "Şeyh Nusreddin Sokağı, Odunpazarı" }, donem: "Dönemi kesin değil",
    ozet: "Kutup Şeyh Nusreddin Hazretleri.",
    anlati: [
      "Tezveren Dede'nin türbedeki levhada yazan adı Kutup Şeyh Nusreddin'dir. Türbe Odunpazarı'nda, Kurşunlu Külliyesi'nin yakınındaki Şeyh Nusreddin Sokağı'ndadır.",
      "Hakkında çok az bilgi vardır. Rivayete göre Peygamber soyundan gelir ve Mevlevidir.",
      "Halk anlatısına göre yaklaşık iki yüzyıl önce Kâbe'de hizmet ediyordu. Bir dostunun ısrarı üzerine Eskişehir'e misafir geldi ve burada vefat etti. Naaşı yerinden kaldırılamayınca onun büyük bir veli olduğuna inanıldı ve misafir kaldığı odaya defnedildi.",
      "Kayıtlar ise daha eski bir geçmişi gösterir. Odunpazarı'ndaki Hâce Nasreddin Zaviyesi, zamanla Şeyh Nasreddin, bugün de Şeyh Nusreddin adıyla anılmıştır. Bu zaviye, şehrin en eski zaviyeleri arasında sayılır.",
      "Dileklerinin tez kabul olduğuna inananlar ona Tezveren Dede demiştir. Bekârların evlenmek, konuşamayanların konuşmak, içki alışkanlığı olanların kurtulmak için buradan medet umduğu anlatılır. Bu uygulamalar bugün pek yapılmaz.",
      "Bir rivayette Eskişehir'i felaketlerden Allah dostlarının koruduğu söylenir. Bu rivayet çoğu kez Şeyh Nusreddin ile ilişkilendirilir. Bu anlatılanlar halk inanışlarıdır."
    ],
    kaynaklar: [
      "Adem Koç, Kemik ve Dal: Eskişehir'de Kutsal Ziyaret Mekânları, s. 161 (ziyaret gelenekleri)",
      "turkiyenintarihieserleri.com ve evliyalar.net (halk anlatısı ve türbenin yeri)",
      "Eskişehir Valiliği, Fetih ve Medeniyet, Nisan 2021, s. 270 (zaviyenin adı)",
      "Lokman Aydın ve Meltem Aydın, Eskişehir ve Bilecik Zaviye Vakıfları (1835-1863), Türk Dünyası Araştırmaları, sayı 254, 2021"
    ],
    alinti: null,
    ziyaretAdabi: [
      "Sessiz ve sakin olun; ziyaret edenlerin ibadetine saygı gösterin.",
      "Fotoğraf çekmeden önce izin ve işaretlere dikkat edin.",
      "Kıyafetinizi mekâna uygun seçin."
    ],
    ses: null,
    kronoloji: [
      { yil: "1852", olay: "Şeyh Nasreddin Zaviyesi'nin gelir ve giderleri vakıf defterine yazılır." },
      { yil: "1888", olay: "Bir resmî yazıda Şeyh Nasreddin Vakfı'nın arazileri de anılır." }
    ],
    sorular: [
      {
        soru: "Tezveren Dede'nin türbedeki levhada yazan adı nedir?",
        secenekler: ["Kutup Şeyh Nusreddin", "Ahu Mahmud Dede", "Haydar Baba"],
        dogru: 0,
        aciklama: "Levhada \"Tezveren Dede, Kutup Şeyh Nusreddin Hazretleri\" yazar."
      },
      {
        soru: "Ona neden Tezveren Dede denmiştir?",
        secenekler: ["Çok hızlı yürüdüğü için", "Posta taşıdığı için", "Dileklerin tez kabul olduğuna inanıldığı için"],
        dogru: 2,
        aciklama: "Dileklerinin tez kabul olduğuna inananlar ona bu adı vermiştir."
      },
      {
        soru: "Halk anlatısına göre Tezveren Dede, Eskişehir'e gelmeden önce nerede hizmet ediyordu?",
        secenekler: ["Topkapı Sarayı'nda", "Kâbe'de", "Ayasofya'da"],
        dogru: 1,
        aciklama: "Halk anlatısına göre Kâbe'de hizmet ediyordu."
      }
    ],
    yedekSorular: [
      {
        soru: "Tezveren Dede Türbesi hangi semttedir?",
        secenekler: ["Odunpazarı", "Sivrihisar", "Beylikova"],
        dogru: 0,
        aciklama: "Türbe Odunpazarı'nda, Kurşunlu Külliyesi'nin yakınındadır."
      },
      {
        soru: "Anlatıya göre Tezveren Dede Eskişehir'e nasıl gelmiştir?",
        secenekler: ["Bir orduyla", "Bir dostunun ısrarıyla, misafir olarak", "Ticaret yapmak için"],
        dogru: 1,
        aciklama: "Bir dostunun ısrarı üzerine Eskişehir'e misafir gelmiş ve burada vefat etmiştir."
      },
      {
        soru: "Anlatıya göre Tezveren Dede nereye defnedilmiştir?",
        secenekler: ["Şehir surlarının dışına", "Bir caminin bahçesine", "Misafir kaldığı odaya"],
        dogru: 2,
        aciklama: "Naaşı yerinden kaldırılamayınca misafir kaldığı odaya defnedildiği anlatılır."
      },
      {
        soru: "Tezveren Dede Türbesi hangi külliyenin yakınındadır?",
        secenekler: ["Kurşunlu Külliyesi", "Süleymaniye Külliyesi", "Seyyid Battal Gazi Külliyesi"],
        dogru: 0,
        aciklama: "Türbe, Kurşunlu Külliyesi'nin yakınındaki Şeyh Nusreddin Sokağı'ndadır."
      },
      {
        soru: "Rivayete göre Tezveren Dede hangi yolun dervişidir?",
        secenekler: ["Bektaşilik", "Mevlevilik", "Bayramilik"],
        dogru: 1,
        aciklama: "Rivayete göre Peygamber soyundan gelir ve Mevlevidir."
      },
      {
        soru: "Odunpazarı'nda bugün Şeyh Nusreddin adıyla anılan zaviyenin eski adı nedir?",
        secenekler: ["Ahi Mahmud Zaviyesi", "Sultan Abdullah Zaviyesi", "Hâce Nasreddin Zaviyesi"],
        dogru: 2,
        aciklama: "Hâce Nasreddin Zaviyesi zamanla Şeyh Nasreddin, bugün de Şeyh Nusreddin adıyla anılmıştır."
      }
    ],
    sahneler: [
      { id: "dis", ad: "Türbe önü", dosya: "assets/360/tezveren-dede-dis.jpg", yaw: 5,
        noktalar: [{ yaw: 8, pitch: 12, baslik: "Levha", metin: "\"Tezveren Dede, Kutup Şeyh Nusreddin Hazretleri\"" }],
        gecisler: [{ yaw: -18, pitch: -6, hedef: "ic", metin: "Türbeye gir" }] },
      { id: "ic", ad: "Türbe içi", dosya: "assets/360/tezveren-dede-ic.jpg", noktalar: [],
        gecisler: [{ yaw: 160, pitch: -4, hedef: "dis", metin: "Dışarı çık" }] }
    ]
  },
  {
    // Sayfanın renginin nedeni; sesli anlatımda okunmaz.
    renkNotu: { ad: "Toprak rengi", neden: "Hasan Baba'nın ne zaman yaşadığı bilinmiyor. Bu yüzden belli bir dönemi anlatmayan, sade bir renk seçildi.", kaynak: "" },
    id: "hasan-baba", ad: "Hasan Baba Türbesi", kisaAd: "Hasan Baba", durum: "acik", dogrulandi: false,
    konum: { lat: 39.6869, lng: 31.2056, adres: "İmikler, Beylikova", uzak: true }, donem: "Dönemi bilinmiyor",
    ozet: "Beylikova'nın İmikler Mahallesi'nde, çamların arasında bir türbe.",
    anlati: [
      "Hasan Baba Türbesi, Beylikova ilçesinin İmikler Mahallesi'ndedir. Eskişehir'e yaklaşık 85 kilometre uzaklıktadır. Çamların arasında iki ayrı türbe binası vardır.",
      "Binaların birinde Hasan Baba ile gelininin, ötekinde ise hocası olarak bilinen Haydar Baba'nın makam kabirleri bulunur.",
      "Hasan Baba'nın ne zaman yaşadığı bilinmemektedir. Rivayete göre hocası Haydar Baba rüyasına girmiş, o da hocasının mezarını bulmak için İmikler'e gelmiş ve burada yaşamaya karar vermiştir.",
      "Bugünkü binaların 1950'li ve 1960'lı yıllardan kaldığı düşünülür. Bilinen son onarım 1994 yılında yapılmıştır. Türbe 2017 yılında kültür varlığı olarak tescillenmiştir.",
      "Türbenin çevresinde Roma ve Bizans dönemlerinden kalma bezemeli taşlar ile Osmanlı mezar taşları da bulunur. Bu tepenin uzun zamandır kutsal sayılmış olabileceği düşünülür.",
      "Hasan Baba hakkında halk arasında pek çok keramet anlatılır. Bunlar tarihî bilgi değil, yöre halkının inanışlarıdır."
    ],
    kaynaklar: [
      "Afyon Postası, Hasan Baba Türbesi'nin bilinmeyen yönleri (resmî kültür envanterinden aktarır)",
      "Eskişehir Ekspres, Hasan Baba türbesine yoğun ziyaret, 2019 (türbenin yeri)"
    ],
    alinti: null,
    ziyaretAdabi: [
      "Sessiz ve sakin olun; ziyaret edenlerin ibadetine saygı gösterin.",
      "Fotoğraf çekmeden önce izin ve işaretlere dikkat edin.",
      "Kıyafetinizi mekâna uygun seçin."
    ],
    ses: null,
    kronoloji: [
      { yil: "1950-1960'lar", olay: "Bugünkü türbe binalarının bu yıllardan kaldığı düşünülür." },
      { yil: "1994", olay: "Bilinen son onarım yapılır." },
      { yil: "2017", olay: "Türbe kültür varlığı olarak tescillenir." }
    ],
    sorular: [
      {
        soru: "Hasan Baba'nın hocası olarak kim bilinir?",
        secenekler: ["Şeyh Edebali", "Haydar Baba", "Arap Baba"],
        dogru: 1,
        aciklama: "Hocası olarak Haydar Baba bilinir. Onun makamı da yandaki binadadır."
      },
      {
        soru: "Hasan Baba Türbesi hangi ilçededir?",
        secenekler: ["Odunpazarı", "Seyitgazi", "Beylikova"],
        dogru: 2,
        aciklama: "Türbe, Beylikova ilçesinin İmikler Mahallesi'ndedir."
      },
      {
        soru: "Rivayete göre Hasan Baba İmikler'e neden gelmiştir?",
        secenekler: ["Hocasının mezarını bulmak için", "Okul açmak için", "Çiftlik kurmak için"],
        dogru: 0,
        aciklama: "Rivayete göre hocası rüyasına girmiş, o da mezarını bulmak için İmikler'e gelmiştir."
      }
    ],
    yedekSorular: [
      {
        soru: "Hasan Baba Türbesi'nde kaç ayrı türbe binası vardır?",
        secenekler: ["İki", "Beş", "Yedi"],
        dogru: 0,
        aciklama: "Çamların arasında iki ayrı türbe binası vardır."
      },
      {
        soru: "Hasan Baba ile aynı binada kimin makam kabri bulunur?",
        secenekler: ["Kardeşinin", "Gelininin", "Komşusunun"],
        dogru: 1,
        aciklama: "Binaların birinde Hasan Baba ile gelininin makam kabirleri bulunur."
      },
      {
        soru: "Hasan Baba ne zaman yaşamıştır?",
        secenekler: ["16. yüzyılda", "19. yüzyılda", "Bilinmemektedir"],
        dogru: 2,
        aciklama: "Hasan Baba'nın ne zaman yaşadığı bilinmemektedir."
      },
      {
        soru: "Hasan Baba Türbesi'nin bilinen son onarımı hangi yılda yapılmıştır?",
        secenekler: ["1923", "1994", "2010"],
        dogru: 1,
        aciklama: "Bilinen son onarım 1994 yılında yapılmıştır."
      },
      {
        soru: "Hasan Baba Türbesi 2017 yılında ne olarak tescillenmiştir?",
        secenekler: ["Kültür varlığı", "Millî park", "Müze"],
        dogru: 0,
        aciklama: "Türbe 2017 yılında kültür varlığı olarak tescillenmiştir."
      },
      {
        soru: "Hasan Baba Türbesi'nin çevresinde hangi dönemlerden kalma bezemeli taşlar bulunur?",
        secenekler: ["Hitit ve Frig", "Selçuklu ve Memlük", "Roma ve Bizans"],
        dogru: 2,
        aciklama: "Roma ve Bizans dönemlerinden kalma bezemeli taşlar ile Osmanlı mezar taşları bulunur."
      }
    ],
    sahneler: [
      { id: "dis", ad: "Türbe önü", dosya: "assets/360/hasan-baba-dis.jpg", yaw: 130,
        noktalar: [{ yaw: 140, pitch: 8, baslik: "Hasan Baba", metin: "Türbenin girişi." }],
        gecisler: [] }
    ]
  }
];
