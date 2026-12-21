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
    konum: { lat: 39.7667, lng: 30.5256, adres: "Eskişehir, adres doğrulanacak" },
    donem: "13.–14. yüzyıl",
    ozet:
      "Osmanlı Beyliği'nin kuruluş yıllarında yaşamış bir gönül insanı ve bilge. " +
      "Anlatılarda Osman Bey'e verdiği öğütlerle hatırlanır.",
    // Paragraflar sırayla gösterilir. Sesli anlatım bu metinden üretilebilir (ElevenLabs).
    anlati: [
      "Şeyh Edebali, Anadolu'da ahilik ve tasavvuf geleneğiyle anılan, halk arasında bilgeliği ve adaletiyle tanınan bir şahsiyettir.",
      "Rivayete göre Osman Bey'e verdiği öğütler, yeni kurulan beyliğin değerlerine yön vermiştir. En çok bilinen söz, insanı merkeze alan bir yönetim anlayışını anlatır.",
      "Türbe, yüzyıllardır ziyaretçilerin dua ettiği, sessizce durup düşündüğü bir yerdir. Ziyaret ederken mekânın manevi havasına saygı gösterilmesi beklenir."
    ],
    alinti: {
      metin: "İnsanı yaşat ki devlet yaşasın.",
      not: "Şeyh Edebali'ye atfedilen söz"
    },
    ziyaretAdabi: [
      "Sessiz ve sakin olun; ziyaret edenlerin ibadetine saygı gösterin.",
      "Fotoğraf çekmeden önce izin ve işaretlere dikkat edin.",
      "Kıyafetinizi mekâna uygun seçin."
    ],
    // Sesli anlatım (yapay zekâ ile hazırlanmış temsilî canlandırma).
    // Kolay yükleme için dosya js/ klasöründe; istenirse assets/ses/ altına taşınıp yol güncellenebilir.
    ses: "js/seyh-edebali.mp3",
    sesNot: "Ses temsilîdir, yapay zekâ kullanılarak oluşturulmuştur.",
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
    // Yanlış cevapta puan kırılmaz; doğru bilgi gösterilir.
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
        soru: "Bir türbeyi ziyaret ederken hangisi beklenir?",
        secenekler: ["Yüksek sesle müzik dinlemek", "Sessiz ve saygılı olmak", "Mezar taşlarına tırmanmak"],
        dogru: 1,
        aciklama: "Kutsal mekânlarda ziyaretçilerin huzuruna saygı gösterilir."
      }
    ]
  },

  // Sanal gezisi hazır, içeriği bekleyen mekânlar. İçerik gelince durum: "acik" yapılır.
  // Koordinatlar yaklaşık yer tutucudur.
  {
    id: "arap-baba", ad: "Arap Baba Türbesi", kisaAd: "Arap Baba", durum: "yakinda", dogrulandi: false,
    konum: { lat: 39.763, lng: 30.531, adres: "" }, donem: "",
    ozet: "360° gezisi hazır. Anlatı ve sorular eklenecek.",
    anlati: [], alinti: null, ziyaretAdabi: [], ses: null, kronoloji: [], sorular: [],
    sahneler: [
      { id: "bahce", ad: "Bahçe", dosya: "assets/360/arap-baba-bahce.jpg", noktalar: [],
        gecisler: [] },
      { id: "tabela", ad: "Tabela ve eski duvar", dosya: "assets/360/arap-baba-tabela.jpg", yaw: -25,
        noktalar: [{ yaw: -25, pitch: 0, baslik: "Tabela", metin: "Tabelaya göre Arap Baba, Şeyh Edebali'nin yakın çevresinden bir Horasan ereni. Metin kaynaktan doğrulanacak." }],
        gecisler: [] }
    ]
  },
  {
    id: "tezveren-dede", ad: "Tezveren Dede Türbesi", kisaAd: "Tezveren Dede", durum: "yakinda", dogrulandi: false,
    konum: { lat: 39.771, lng: 30.512, adres: "" }, donem: "",
    ozet: "Kutup Şeyh Nusreddin Hazretleri. 360° gezisi hazır, anlatı eklenecek.",
    anlati: [], alinti: null, ziyaretAdabi: [], ses: null, kronoloji: [], sorular: [],
    sahneler: [
      { id: "dis", ad: "Türbe önü", dosya: "assets/360/tezveren-dede-dis.jpg", yaw: 5,
        noktalar: [{ yaw: 8, pitch: 12, baslik: "Levha", metin: "\"Tezveren Dede, Kutup Şeyh Nusreddin Hazretleri\"" }],
        gecisler: [{ yaw: -18, pitch: -6, hedef: "ic", metin: "Türbeye gir" }] },
      { id: "ic", ad: "Türbe içi", dosya: "assets/360/tezveren-dede-ic.jpg", noktalar: [],
        gecisler: [{ yaw: 160, pitch: -4, hedef: "dis", metin: "Dışarı çık" }] }
    ]
  },
  {
    id: "hasan-baba", ad: "Hasan Baba Türbesi", kisaAd: "Hasan Baba", durum: "yakinda", dogrulandi: false,
    konum: { lat: 39.79, lng: 30.55, adres: "Konum doğrulanacak" }, donem: "",
    ozet: "360° gezisi hazır, anlatı eklenecek.",
    anlati: [], alinti: null, ziyaretAdabi: [], ses: null, kronoloji: [], sorular: [],
    sahneler: [
      { id: "dis", ad: "Türbe önü", dosya: "assets/360/hasan-baba-dis.jpg", yaw: 130,
        noktalar: [{ yaw: 140, pitch: 8, baslik: "Hasan Baba", metin: "Türbe girişi. Bilgi eklenecek." }],
        gecisler: [] }
    ]
  }
];
