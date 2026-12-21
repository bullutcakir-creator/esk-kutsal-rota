/*
  Eskişehir Kutsal Mekân Rotası — uygulama
  Sayfalar adres çubuğundaki #etikete göre çizilir:
    #ana         anasayfa ve rota
    #<mekan-id>  mekân sayfası (ör. #seyh-edebali)
    #<mekan-id>/sorular  aynı sayfanın soru bölümü
    #harita      harita
    #kronoloji   kronoloji
    #sertifika   sertifika
  İçerik js/data.js dosyasından gelir.
*/
{
  const app = document.getElementById("app");
  const R = window.ROTA, S = window.SITES;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const open = S.filter(s => s.durum === "acik");
  const KEY = "kutsal-rota-v1";
  let viewer = null;

  // İlerleme yalnız bu tarayıcıda tutulur (üyelik yok).
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const save = st => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };
  let st = load();

  /* ---------- Sorular ----------
     Her mekânda "sorular" kadar yer vardır. Yanlış bilinen sorunun yerine havuzdan başka soru gelir.
     Bütün yerler doğru cevaplanmadan mühür, bütün mühürler toplanmadan sertifika verilmez. */
  const havuz = s => [...s.sorular, ...(s.yedekSorular || [])];
  const soruBul = (s, metin) => havuz(s).find(q => q.soru === metin);
  st.yer ||= {}; st.yanlis ||= {};
  function yerler(s) {
    // Önceki sürümde verilmiş cevaplar (st.cevap) korunur.
    const y = st.yer[s.id] ||= s.sorular.map((q, i) => ({ soru: q.soru, cevap: st.cevap?.[s.id + ":" + i] ?? null }));
    // Soru metni sonradan değiştiyse o yer baştan sorulur.
    return st.yer[s.id] = s.sorular.map((q, i) => y[i] && soruBul(s, y[i].soru) ? y[i] : { soru: q.soru, cevap: null });
  }
  const bildi = (s, y) => y.cevap != null && y.cevap === soruBul(s, y.soru).dogru;
  const muhurlu = s => s.sorular.length > 0 && yerler(s).every(y => bildi(s, y));
  function baskaSoru(s, i) {
    const y = yerler(s), acik = y.map(x => x.soru), yanlis = st.yanlis[s.id] || [];
    const bos = havuz(s).filter(q => !acik.includes(q.soru));
    // Önce hiç sorulmamışlar; hepsi bittiyse daha önce yanlış bilinenler yeniden sorulur.
    const yeni = bos.filter(q => !yanlis.includes(q.soru));
    const sec = yeni.length ? yeni : bos;
    y[i] = { soru: sec.length ? sec[Math.floor(Math.random() * sec.length)].soru : y[i].soru, cevap: null };
    save(st);
  }

  const draft = s => s.dogrulandi ? "" : ' <span class="draft">taslak</span>';

  /* ---------- Anasayfa ---------- */
  function home() {
    const first = open[0];
    const done = open.filter(muhurlu).length;
    return `
    <section class="band tile giris"><div class="wrap hero">
      <div>
        <span class="eyebrow">Eskişehir · Manevi miras rotası</span>
        <h1>${esc(R.baslik)}</h1>
        <p>${esc(R.altBaslik)}</p>
        <div class="row">
          <a class="btn main" href="#${first.id}">${esc(first.kisaAd)} ile başla</a>
          <a class="btn" href="#harita">Haritayı gör</a>
        </div>
        <p class="ilerleme">${done} / ${open.length} mekânda mühür aldınız.</p>
      </div>
      <div id="pano" class="pano" aria-label="${esc(first.ad)} 360 derece görüntü"></div>
    </div></section>
    <section class="band"><div class="wrap">
      <div class="center">
        <span class="eyebrow">Durak durak</span>
        <h2>Rotadaki mekânlar</h2>
        <p>Her mekânda anlatıyı okuyun ya da dinleyin, 360° görüntüde gezin, kısa soruları doğru bilip mühür alın. Bütün mühürleri toplayınca sertifikanızı oluşturursunuz.</p>
      </div>
      <div class="cards">${S.map(card).join("")}</div>
    </div></section>`;
  }
  function card(s) {
    const on = s.durum === "acik", pano = !on && s.sahneler.length;
    return `<a data-mekan="${s.id}" class="card ${on || pano ? "" : "off"}" ${on ? `href="#${s.id}"` : pano ? `href="#gezi" data-tour="${s.id}"` : 'aria-disabled="true"'}>
      <small>${esc(s.donem || "Yakında")}</small>
      <h3>${esc(s.ad)}</h3>
      <p>${esc(s.ozet)}</p>
      ${on && muhurlu(s) ? '<span class="stamp">Mühür alındı</span>' : on ? '<span class="tag">Ziyaret et</span>' : pano ? '<span class="tag">360° gezi hazır</span>' : '<span class="tag">Yakında</span>'}
    </a>`;
  }

  /* ---------- Mekân sayfası ---------- */
  // Sayfanın neden bu renkte olduğu (js/data.js, renkNotu)
  const renkNotu = s => s.renkNotu ? `<div class="renk-not"><h3><span class="renk-ornek" aria-hidden="true"></span>Bu sayfa neden ${esc(s.renkNotu.ad.toLocaleLowerCase("tr"))}?</h3>
      <p>${esc(s.renkNotu.neden)}</p>
      <small>${s.renkNotu.kaynak ? `Kaynak: ${esc(s.renkNotu.kaynak)}. ` : ""}Renk seçimi bu sitenin yorumudur.</small></div>` : "";
  // Türbe sayfasında ve sanal gezide aynı görünür.
  function hikaye(s, ses) {
    return `<article>
        <h2>Hikâyesi</h2>
        ${ses}
        ${s.anlati.length ? s.anlati.map(p => `<p>${esc(p)}</p>`).join("") : `<p>${esc(s.ad)} için hikâye henüz eklenmedi.</p>`}
        ${s.alinti ? `<blockquote>“${esc(s.alinti.metin)}”<small>${esc(s.alinti.not)}</small></blockquote>` : ""}
        ${s.kaynaklar?.length ? `<p class="kaynak"><b>Kaynak:</b> ${s.kaynaklar.map(esc).join("; ")}</p>` : ""}
        ${renkNotu(s)}
      </article>
      ${s.ziyaretAdabi.length || s.kronoloji.length ? `<aside>
        ${s.ziyaretAdabi.length ? `<h3>Ziyaret adabı</h3>
        <ul class="adab">${s.ziyaretAdabi.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${s.kronoloji.length ? `<h3 style="margin-top:28px">Zaman çizgisi</h3>
        ${timeline(s.kronoloji)}` : ""}
        <div class="row yer"><a class="btn" href="#harita" data-focus="${s.id}">Haritada gör</a>
        <a class="btn" href="https://www.openstreetmap.org/?mlat=${s.konum.lat}&mlon=${s.konum.lng}#map=17/${s.konum.lat}/${s.konum.lng}">Yol tarifi için haritada aç</a></div>
      </aside>` : ""}`;
  }
  const geziHikaye = s => hikaye(s, sesi(s) ? audio(s) : "");
  function site(s) {
    return `
    <section class="band tile"><div class="wrap">
      <p><a href="#ana" class="eyebrow" style="text-decoration:none">← Rotaya dön</a></p>
      <h1>${esc(s.ad)}</h1>
      <p>${esc(s.donem)} · ${esc(s.konum.adres)}${draft(s)}</p>
      <div id="pano" class="pano" aria-label="${esc(s.ad)} 360 derece görüntü"></div>
      <p style="margin-top:10px;font-size:19px">Sürükleyerek etrafa bakın. Kırmızı noktalar bilgi verir, oklar sizi başka noktaya götürür. <a href="#gezi" data-tour="${s.id}">Tam ekran sanal gezi</a></p>
      ${s.sahneler.length > 1 && s.sahneler.some(x => !x.gecisler.length) ? `<div class="row">${sceneBtns(s)}</div>` : ""}
    </div></section>
    <section class="band"><div class="wrap split">${hikaye(s, audio(s))}</div></section>
    <section class="band pale" id="sorular"><div class="wrap">
      <h2 tabindex="-1">Mekânı tanıyalım</h2>
      <p>Üç kısa soru. Yanlış bildiğiniz sorunun yerine başka bir soru gelir. Üçünü de doğru bilince bu türbenin mührünü alırsınız. Bütün mühürleri toplayınca sertifikanızı oluşturursunuz.</p>
      <div class="quiz" id="quiz">${s.sorular.map((_, i) => question(s, i)).join("")}</div>
      <div id="done" role="status" style="margin-top:20px">${doneBox(s)}</div>
    </div></section>`;
  }
  // Elle yazılmış kayıt yoksa ses otomasyonunun ürettiği dosya (js/sesler.js) kullanılır.
  const sesi = s => s.ses || window.SESLER?.[s.id];
  function audio(s) {
    if (sesi(s)) return `<div class="audio"><b>Sesli anlatım</b><audio controls preload="metadata" src="${esc(sesi(s))}" aria-label="${esc(s.ad)} sesli anlatımı"></audio></div>`;
    return `<div class="audio"><button class="btn" id="speak">Sesli dinle</button>
      <small>Geçici tarayıcı sesi. Asıl ses hazırlanıyor.</small></div>`;
  }
  function question(s, i) {
    const y = yerler(s)[i], q = soruBul(s, y.soru), a = y.cevap;
    return `<div class="q" data-yer="${i}"><b tabindex="-1">${i + 1}. ${esc(q.soru)}</b>
      <div class="opts">${q.secenekler.map((o, j) => {
        const cls = a == null ? "" : j === q.dogru ? "ok" : j === a ? "no" : "";
        return `<button class="opt ${cls}" data-s="${s.id}" data-q="${i}" data-o="${j}" ${a != null ? "disabled" : ""}>${esc(o)}</button>`;
      }).join("")}</div>
      ${a != null ? `<p class="note" tabindex="-1"><strong>${a === q.dogru ? "Doğru." : "Yanlış."}</strong> ${esc(q.aciklama)}</p>` : ""}
      ${a != null && a !== q.dogru ? `<button class="btn main baska" data-s="${s.id}" data-q="${i}">Başka soru getir</button>` : ""}
    </div>`;
  }
  function doneBox(s) {
    if (!muhurlu(s)) return "";
    const kalan = open.filter(x => !muhurlu(x));
    return `<div class="row"><span class="stamp">${esc(s.kisaAd)} mührü alındı</span>
      ${kalan.length ? `<a class="btn main" href="#${kalan[0].id}">Sıradaki: ${esc(kalan[0].kisaAd)}</a><small>Sertifika için ${kalan.length} mühür kaldı.</small>`
        : '<a class="btn main" href="#sertifika">Sertifikamı oluştur</a>'}</div>`;
  }
  function timeline(list) {
    if (!list.length) return "<p>Henüz bilgi yok.</p>";
    return `<ol class="tl">${list.map(k => `<li><b>${esc(k.yil)}</b>${esc(k.olay)}${k.mekan ? `<br><small>${esc(k.mekan)}</small>` : ""}</li>`).join("")}</ol>`;
  }

  /* ---------- Harita (Leaflet + OpenStreetMap) ---------- */
  let lmap = null, focusPick = null;
  const markers = {};
  function map() {
    return `
    <section class="band"><div class="wrap">
      <div class="center">
        <span class="eyebrow">Şehrin manevi haritası</span>
        <h1>Rota haritası</h1>
        <p>Mekânların Eskişehir'deki yeri. Bir işarete ya da listedeki mekâna dokunun; açık mekânların sayfasına buradan geçebilirsiniz. Konumlar taslaktır.</p>
      </div>
      <div class="map-layout">
        <div id="realmap" class="realmap" role="region" aria-label="Eskişehir haritası"></div>
        <div class="placelist">${S.map(s => `<button class="place" data-mekan="${s.id}" data-place="${s.id}">
          <b>${esc(s.ad)}</b><small>${s.durum === "acik" ? "Ziyarete açık" : s.sahneler.length ? "360° gezi hazır" : "Yakında"}${s.dogrulandi ? "" : " · konum taslak"}</small></button>`).join("")}</div>
      </div>
    </div></section>`;
  }
  function popup(s) {
    const on = s.durum === "acik", pano = s.sahneler.length;
    return `<h3>${esc(s.ad)}</h3><p>${esc(s.ozet)}</p><div class="row">
      ${on ? `<a class="btn main" href="#${s.id}">Mekâna git</a>` : pano ? `<a class="btn main" href="#gezi" data-tour="${s.id}">360° gez</a>` : ""}
      <a class="btn" target="_blank" rel="noopener" href="https://www.openstreetmap.org/?mlat=${s.konum.lat}&mlon=${s.konum.lng}#map=17/${s.konum.lat}/${s.konum.lng}">Yol tarifi</a></div>`;
  }
  /* Sayfa çift tıklanıp dosya olarak açılınca tarayıcı siteyi bildirmez, OpenStreetMap karo sunucusu da
     "blocked" resmi gönderir. O durumda harita OpenFreeMap'ten çizilir (anahtarsız, veri yine OpenStreetMap). */
  const ekle = (etiket, ozellik) => new Promise((ok, hata) => document.head.append(Object.assign(document.createElement(etiket), { crossOrigin: "", onload: ok, onerror: hata, ...ozellik })));
  let vektorHazir = null;
  const vektorYukle = () => vektorHazir ||= (async () => {
    await Promise.all([
      ekle("link", { rel: "stylesheet", href: "https://unpkg.com/maplibre-gl@5.24.2/dist/maplibre-gl.css", integrity: "sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK" }),
      ekle("script", { src: "https://unpkg.com/maplibre-gl@5.24.2/dist/maplibre-gl.js", integrity: "sha384-X6kbdejl82fAIaiA17OIV7LfhWyT6rQvwuUjE6h1+vcrMM+DMjVkzy6lgHDrNksF" })
    ]);
    await ekle("script", { src: "https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.4/leaflet-maplibre-gl.js", integrity: "sha384-tXYNKOHx4T02jMP7YYCtBxPIv1B5gaA5mcVPBzqMp6d7VzWzxJgI2aWF/nJLrQdS" });
  })().catch(e => { vektorHazir = null; throw e; });
  async function vektorHarita(harita, el) {
    try {
      const [stil] = await Promise.all([fetch("https://tiles.openfreemap.org/styles/bright").then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }), vektorYukle()]);
      if (harita !== lmap) return; // bu arada başka sayfaya geçildi
      L.maplibreGL({ style: osmGibi(stil), attributionControl: false }).addTo(harita);
      harita.attributionControl.addAttribution('<a href="https://openfreemap.org">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/">OpenMapTiles</a> Veri: <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>');
    } catch {
      if (harita === lmap) el.insertAdjacentHTML("beforebegin", "<p>Harita zemini yüklenemedi. İnternet bağlantınızı kontrol edip sayfayı yenileyin.</p>");
    }
  }
  function mountMap() {
    const el = document.getElementById("realmap");
    if (!el) return;
    if (!window.L) { el.innerHTML = '<p style="padding:20px">Harita yüklenemedi. İnternet bağlantınızı kontrol edin.</p>'; return; }
    // Yakınlaştırma küçük adımlarla ve yavaş ilerler.
    lmap = L.map(el, { scrollWheelZoom: false, zoomSnap: 0.25, zoomDelta: 0.5 });
    // Sepya görünüm CSS filtresinden gelir.
    if (location.protocol === "file:") vektorHarita(lmap, el);
    // OpenStreetMap karoları (anahtar gerektirmez)
    else L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> katkıda bulunanlar'
    }).addTo(lmap);
    const pts = [];
    S.forEach(s => {
      const on = s.durum === "acik";
      const icon = L.divIcon({ className: "", html: `<div class="mpin ${on ? "" : "off"}"><span>✦</span></div>`,
        iconSize: on ? [34, 34] : [28, 28], iconAnchor: on ? [17, 34] : [14, 28], popupAnchor: [0, -30] });
      markers[s.id] = L.marker([s.konum.lat, s.konum.lng], { icon, title: s.ad, alt: s.ad }).addTo(lmap)
        .bindPopup(popup(s), { maxWidth: Math.min(340, el.clientWidth - 60) })
        .bindTooltip(s.kisaAd, { permanent: true, direction: "right", offset: [14, -16], className: "mlabel" })
        .on("popupopen", () => secili(s.id));
      if (!s.konum.uzak) pts.push([s.konum.lat, s.konum.lng]);
    });
    lmap.fitBounds(pts, { padding: [60, 60], maxZoom: 14 });
    if (focusPick && markers[focusPick]) { flyTo(focusPick); focusPick = null; }
  }
  const secili = id => document.querySelectorAll(".place").forEach(b => b.classList.toggle("on", b.dataset.place === id));
  function flyTo(id) {
    const s = S.find(x => x.id === id), m = markers[id];
    if (!s || !m || !lmap) return;
    lmap.flyTo([s.konum.lat, s.konum.lng], 16, { duration: 1.8, easeLinearity: 0.15, animate: !still() });
    m.openPopup();
  }
  /* ---------- Kronoloji ---------- */
  function chrono() {
    const all = S.flatMap(s => s.kronoloji.map(k => ({ ...k, mekan: s.ad })));
    return `<section class="band"><div class="wrap split">
      <div><h1>Kronoloji</h1>
      <p>Rotadaki mekânların ve kişilerin zaman içindeki yeri. Yeni mekânlar eklendikçe bu çizgi uzar.</p>
      <p><span class="draft">Tarihler taslak, doğrulanacak</span></p></div>
      <div>${timeline(all)}</div>
    </div></section>`;
  }

  /* ---------- Sertifika ---------- */
  function cert() {
    // Sertifika, rotadaki bütün mühürler toplanınca verilir.
    const kalan = open.filter(s => !muhurlu(s));
    // Önceki sürümde ad ve soyad tek kutudaydı; son kelime soyad sayılır.
    const eski = (st.ad || "").trim().split(/\s+/), soyad = st.soyad ?? (eski.length > 1 ? eski.pop() : ""), ad = eski.join(" ");
    return `<section class="band"><div class="wrap">
      <h1>Ziyaret sertifikası</h1>
      ${!kalan.length ? `
        <p>Adınızı yazın; sertifika bu cihazda oluşturulur, hiçbir yere gönderilmez.</p>
        <form class="form" id="cform">
          <label for="ad">Ad</label>
          <input type="text" id="ad" maxlength="40" autocomplete="given-name" required value="${esc(ad)}">
          <label for="soyad">Soyad</label>
          <input type="text" id="soyad" maxlength="40" autocomplete="family-name" required value="${esc(soyad)}">
          <button class="btn main" type="submit">Sertifikayı oluştur</button>
        </form>
        <div id="cout"></div>`
      : `<p>Sertifika için rotadaki ${open.length} türbenin sorularını doğru bilip mühürlerini alın. Şu an ${open.length - kalan.length} / ${open.length} mührünüz var. Kalan türbeler:</p>
         <div class="row">${kalan.map(s => `<a class="btn main" href="#${s.id}">${esc(s.kisaAd)}</a>`).join("")}</div>`}
    </div></section>`;
  }
  // Ad: her kelimenin ilk harfi büyük. Soyad: hepsi büyük. Türkçe i/İ ve ı/I korunur.
  const adYaz = ad => ad.trim().replace(/\s+/g, " ").toLocaleLowerCase("tr").replace(/(^|[ \-'’])(\p{L})/gu, (_, a, h) => a + h.toLocaleUpperCase("tr"));
  const soyadYaz = soyad => soyad.trim().replace(/\s+/g, " ").toLocaleUpperCase("tr");
  // Şablon: "Süslemeli Kutsal Rota Sertifikası" (1491x1055). Üstüne ad, mekânlar ve tarih yazılır.
  let sablon = null;
  const sablonYukle = () => sablon ||= (async () => {
    const yol = "assets/sertifika/sablon.jpg", im = new Image();
    im.src = location.protocol === "file:" ? await yerelYukle(yol) : yol;
    await im.decode();
    return im;
  })().catch(e => { sablon = null; throw e; });
  async function drawCert(name) {
    const im = await sablonYukle(), c = document.createElement("canvas"), g = c.getContext("2d");
    c.width = im.naturalWidth; c.height = im.naturalHeight;
    const cx = c.width / 2, yazi = (bicim, boy) => `${bicim} ${boy}px "Times New Roman", Georgia, serif`;
    g.drawImage(im, 0, 0);
    g.textAlign = "center"; g.fillStyle = "#3a2418";
    let boy = 58;
    do g.font = yazi("italic 600", boy); while (g.measureText(name).width > 660 && (boy -= 2) > 28);
    g.fillText(name, cx, 548, 660); // yandaki süslere değmez
    g.font = yazi("400", 26); g.fillText(new Date().toLocaleDateString("tr-TR"), cx, 818);
    g.fillStyle = "#7a2a22"; g.font = yazi("italic 400", 25);
    g.fillText(open.filter(muhurlu).map(s => s.ad).join(" · "), cx, 690, 900);
    return c.toDataURL("image/png");
  }
  /* ---------- 360° ---------- */
  function placeholderPano(title) {
    // Gerçek çekim yokken çizilen örnek eşdikdörtgen görüntü
    const c = document.createElement("canvas"); c.width = 2048; c.height = 1024;
    const g = c.getContext("2d");
    let gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#5aa6c8"); gr.addColorStop(1, "#d8eef2");
    g.fillStyle = gr; g.fillRect(0, 0, 2048, 512);
    gr = g.createLinearGradient(0, 512, 0, 1024); gr.addColorStop(0, "#b9a88a"); gr.addColorStop(1, "#7d6c52");
    g.fillStyle = gr; g.fillRect(0, 512, 2048, 512);
    // Avlu duvarı
    g.fillStyle = "#e8dfcf"; g.fillRect(0, 430, 2048, 90);
    g.fillStyle = "#cbbfa8"; for (let i = 0; i < 2048; i += 64) g.fillRect(i, 430, 2, 90);
    // Ağaçlar
    g.fillStyle = "#3f6b45";
    [300, 520, 1500, 1720, 1900].forEach(xx => { g.beginPath(); g.ellipse(xx, 400, 60, 110, 0, 0, 7); g.fill(); });
    // Türbe (yaw 0 = görüntünün ortası)
    g.fillStyle = "#efe6d6"; g.fillRect(904, 320, 240, 200);
    g.fillStyle = "#8d9a9c"; g.beginPath(); g.ellipse(1024, 320, 130, 90, 0, Math.PI, 0); g.fill();
    g.fillStyle = "#c8a84b"; g.fillRect(1020, 210, 8, 30);
    g.fillStyle = "#4b3a2a"; g.beginPath(); g.moveTo(994, 520); g.lineTo(994, 450); g.arc(1024, 450, 30, Math.PI, 0); g.lineTo(1054, 520); g.fill();
    g.fillStyle = "#127c80"; g.fillRect(944, 350, 160, 26);
    // Bilgi yazısı
    g.fillStyle = "rgba(16,41,44,.75)"; g.fillRect(824, 700, 400, 90);
    g.fillStyle = "#fff"; g.textAlign = "center"; g.font = "600 26px sans-serif";
    g.fillText(title, 1024, 738); g.font = "20px sans-serif"; g.fillText("Örnek görüntü, gerçek 360° çekim eklenecek", 1024, 770);
    return c.toDataURL("image/jpeg", 0.85);
  }
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STR = { loadingLabel: "Yükleniyor…", loadButtonLabel: "360° görüntüyü yükle", loadingLabel2: "" };
  // Bir mekânın bütün sahnelerini tek bir gezi olarak kurar; oklarla sahneler arası geçilir.
  function tourConfig(s, first) {
    const scenes = {};
    s.sahneler.forEach(sc => {
      scenes[sc.id] = {
        title: sc.ad, type: "equirectangular", yaw: sc.yaw || 0,
        panorama: sc.dosya || placeholderPano(s.ad + " · " + sc.ad),
        hotSpots: [
          ...sc.noktalar.map(n => ({ pitch: n.pitch, yaw: n.yaw, type: "info", text: n.baslik + ": " + n.metin })),
          ...sc.gecisler.map(g => ({ pitch: g.pitch, yaw: g.yaw, type: "scene", sceneId: g.hedef, text: g.metin }))
        ]
      };
    });
    return {
      default: { firstScene: first || s.sahneler[0].id, autoLoad: true, sceneFadeDuration: 800,
        autoRotate: still() ? 0 : -2, showZoomCtrl: false, hfov: 105, strings: STR },
      scenes
    };
  }
  // index.html çift tıklanarak (file://) açılınca tarayıcı fotoğrafların okunmasını engeller.
  // O durumda fotoğraflar assets/360/yerel/<ad>.js kopyalarından yüklenir; sunucuda JPG'ler kullanılır.
  const yerel = {};
  const yerelYukle = dosya => yerel[dosya] ||= new Promise(bitti => {
    const ad = dosya.split("/").pop(), sc = document.createElement("script");
    sc.src = dosya.slice(0, -ad.length) + "yerel/" + ad.replace(/\.\w+$/, ".js");
    sc.onload = () => {
      const b64 = window.PANO360?.[ad];
      if (!b64) return bitti(dosya);
      delete window.PANO360[ad];
      bitti(URL.createObjectURL(new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], { type: "image/jpeg" })));
    };
    sc.onerror = () => bitti(dosya);
    document.head.append(sc);
  });
  let panoSira = 0;
  async function mountPano(s, el = document.getElementById("pano"), first) {
    const sira = ++panoSira;
    if (!el || !s.sahneler.length) return;
    if (!window.pannellum) { el.innerHTML = '<p style="color:#fff;padding:20px">360° görüntüleyici yüklenemedi.</p>'; return; }
    if (location.protocol === "file:") {
      const sahneler = await Promise.all(s.sahneler.map(async sc => sc.dosya ? { ...sc, dosya: await yerelYukle(sc.dosya) } : sc));
      // Yüklenirken başka sayfaya ya da mekâna geçildiyse vazgeç.
      if (sira !== panoSira || !el.isConnected) return;
      s = { ...s, sahneler };
    }
    viewer = pannellum.viewer(el, tourConfig(s, first));
    viewer.on("scenechange", id => document.querySelectorAll("[data-scene]").forEach(b => b.setAttribute("aria-pressed", b.dataset.scene === id)));
  }

  /* ---------- Sanal gezi ---------- */
  const gezilen = () => S.find(s => s.id === tourPick && s.sahneler.length) || S.find(s => s.sahneler.length);
  // Sayfa o türbenin rengini alır (css/style.css, [data-mekan]).
  const renkVer = s => { if (s) app.dataset.mekan = s.id; else delete app.dataset.mekan; };
  function tour() {
    const list = S.filter(s => s.sahneler.length), cur = gezilen();
    return `<section class="band tile"><div class="wrap">
      <h1>Sanal gezi</h1>
      <p>Mekânları 360° gezin. Sürükleyerek etrafa bakın, oklara dokunarak bir sonraki noktaya geçin.</p>
      <div class="row" style="margin-bottom:12px">
        <label for="tsite" style="font-weight:600">Mekân</label>
        <select id="tsite">${list.map(s => `<option value="${s.id}" ${s === cur ? "selected" : ""}>${esc(s.ad)}</option>`).join("")}</select>
      </div>
      <div class="row" id="tscenes" style="margin-bottom:12px">${sceneBtns(cur)}</div>
      <div id="pano" class="pano"></div>
    </div></section>
    <section class="band"><div class="wrap split" id="thikaye">${geziHikaye(cur)}</div></section>
    <section class="band pale"><div class="wrap" id="tsoru">${soruGecis(cur)}</div></section>`;
  }
  // Gezinin sonunda, seçili türbenin sorularına geçiş
  const soruGecis = s => s.durum !== "acik" ? "" : `<h2>Sıra sorularda</h2>
      <p>${muhurlu(s) ? `${esc(s.kisaAd)} mührünü aldınız. Sorulara yeniden bakabilirsiniz.` : `${esc(s.ad)} ile ilgili üç soruyu doğru bilin, mührünü alın.`}</p>
      <div class="row"><a class="btn main" href="#${s.id}/sorular">Sorulara git</a></div>`;
  const sceneBtns = s => s.sahneler.map((sc, i) =>
    `<button class="btn" data-scene="${sc.id}" aria-pressed="${i === 0}">${esc(sc.ad)}</button>`).join("");
  let tourPick = null;

  /* ---------- Yönlendirme ---------- */
  function render() {
    if (viewer) { try { viewer.destroy(); } catch {} viewer = null; }
    if (lmap) { try { lmap.remove(); } catch {} lmap = null; }
    try { speechSynthesis.cancel(); } catch {}
    const [h = "ana", bolum] = location.hash.slice(1).split("/").filter(Boolean);
    const s = open.find(x => x.id === h);
    renkVer(s || (h === "gezi" && gezilen()));
    app.innerHTML = s ? site(s) : h === "gezi" ? tour() : h === "harita" ? map() : h === "kronoloji" ? chrono() : h === "sertifika" ? cert() : home();
    document.querySelectorAll(".bar nav a").forEach(a => a.getAttribute("href") === "#" + h ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    if (s) mountPano(s); else if (h === "gezi") mountPano(gezilen()); else if (h === "ana" || !h) mountPano(open[0]); else if (h === "harita") mountMap();
    const soru = s && bolum === "sorular" && document.getElementById("sorular");
    // Üst menü sayfanın üstünde durduğu için bölüm onun altına hizalanır.
    window.scrollTo(0, soru ? soru.getBoundingClientRect().top + scrollY - document.querySelector(".bar").offsetHeight : 0);
    if (soru) soru.querySelector("h2").focus({ preventScroll: true });
  }

  // Yalnız değişen soruyu yeniden çizer; odak yeni içeriğe geçer (klavye ve ekran okuyucu için).
  function soruCiz(s, i, odak) {
    document.querySelector(`.q[data-yer="${i}"]`).outerHTML = question(s, i);
    document.querySelector(`.q[data-yer="${i}"] ${odak}`).focus({ preventScroll: true });
  }
  app.addEventListener("click", e => {
    const o = e.target.closest(".opt");
    if (o) {
      const s = open.find(x => x.id === o.dataset.s), i = +o.dataset.q;
      const y = yerler(s)[i];
      if (y.cevap != null) return;
      y.cevap = +o.dataset.o;
      if (!bildi(s, y) && !(st.yanlis[s.id] ||= []).includes(y.soru)) st.yanlis[s.id].push(y.soru);
      save(st);
      soruCiz(s, i, ".note");
      document.getElementById("done").innerHTML = doneBox(s);
      return;
    }
    const bs = e.target.closest(".baska");
    if (bs) {
      const s = open.find(x => x.id === bs.dataset.s), i = +bs.dataset.q;
      baskaSoru(s, i);
      soruCiz(s, i, "b");
      return;
    }
    const tp = e.target.closest("[data-tour]");
    if (tp) tourPick = tp.dataset.tour;
    const sb = e.target.closest("[data-scene]");
    if (sb && viewer) { viewer.loadScene(sb.dataset.scene); return; }
    const pl = e.target.closest("[data-place]");
    if (pl) { flyTo(pl.dataset.place); return; }
    const fc = e.target.closest("[data-focus]");
    if (fc) focusPick = fc.dataset.focus;
    const sp = e.target.closest("#speak");
    if (sp) {
      const s = open.find(x => x.id === location.hash.slice(1).split("/")[0]);
      try {
        if (speechSynthesis.speaking) { speechSynthesis.cancel(); sp.textContent = "Sesli dinle"; return; }
        const u = new SpeechSynthesisUtterance(s.anlati.join(" "));
        u.lang = "tr-TR"; u.rate = 0.95;
        u.onend = u.onerror = () => { sp.textContent = "Sesli dinle"; anlatimBitti(u); };
        anlatimBasladi(u);
        speechSynthesis.speak(u); sp.textContent = "Durdur";
      } catch { sp.textContent = "Bu tarayıcıda sesli okuma yok"; }
    }
  });
  app.addEventListener("submit", async e => {
    if (e.target.id !== "cform") return;
    e.preventDefault();
    const adEl = document.getElementById("ad"), soyadEl = document.getElementById("soyad"), cout = document.getElementById("cout");
    st.ad = adEl.value = adYaz(adEl.value); st.soyad = soyadEl.value = soyadYaz(soyadEl.value);
    if (!st.ad || !st.soyad) return;
    save(st);
    const name = st.ad + " " + st.soyad;
    let url;
    try { url = await drawCert(name); }
    catch { cout.innerHTML = "<p>Sertifika görseli yüklenemedi. Sayfayı yenileyip yeniden deneyin.</p>"; return; }
    cout.innerHTML =
      `<img class="cert" src="${url}" alt="${esc(name)} adına ziyaret sertifikası">
       <div class="row" style="margin-top:14px"><a class="btn main" href="${url}" download="sertifika.png">PNG olarak indir</a>
       <small>İndirme çalışmazsa görsele basılı tutup kaydedin.</small></div>`;
  });

  app.addEventListener("change", e => {
    if (e.target.id === "tsite") {
      const s = S.find(x => x.id === e.target.value); tourPick = s.id; renkVer(s);
      if (viewer) { try { viewer.destroy(); } catch {} viewer = null; }
      document.getElementById("tscenes").innerHTML = sceneBtns(s);
      document.getElementById("thikaye").innerHTML = geziHikaye(s);
      document.getElementById("tsoru").innerHTML = soruGecis(s);
      mountPano(s);
    }
  });

  /* ---------- Manyetik buton yazıları ----------
     Fare bir butonun üstündeyken içindeki yazı imlece doğru hafifçe kayar,
     çıkınca yaylanarak yerine döner. Buton yerinde kalır.
     Dokunmatik ekranda ve "hareketi azalt" ayarında kapalıdır. */
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let magText = null;
    const release = () => { if (magText) { magText.classList.remove("mag-on"); magText.style.transform = ""; magText = null; } };
    // Butonun yazısını bir kez <span class="btn-yazi"> içine alır.
    const textOf = b => {
      let t = b.querySelector(":scope > .btn-yazi");
      if (!t) { t = document.createElement("span"); t.className = "btn-yazi"; t.append(...b.childNodes); b.append(t); }
      return t;
    };
    document.addEventListener("pointermove", e => {
      const b = still() ? null : e.target.closest(".btn, .bar nav a");
      const t = b && !b.disabled ? textOf(b) : null;
      if (magText !== t) release();
      if (!t) return;
      const r = b.getBoundingClientRect();
      const oran = (v, yari) => Math.max(-1, Math.min(1, v / yari));
      // Kenara yaklaştıkça en fazla 4px yatay, 2.5px dikey kayar.
      const px = oran(e.clientX - r.left - r.width / 2, r.width / 2) * 4, py = oran(e.clientY - r.top - r.height / 2, r.height / 2) * 2.5;
      t.classList.add("mag-on");
      t.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`;
      magText = t;
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
  }

  /* ---------- Fon müziği ----------
     Tarayıcı izin verirse hemen, vermezse ziyaretçinin ilk dokunuşunda başlar.
     Sesli anlatım çalarken susar, anlatım bitince ya da durunca kaldığı yerden sürer. */
  const fonBtn = document.getElementById("fon"), FON = "kutsal-rota-fon";
  const fon = new Audio("assets/ses/fon-muzigi.mp3?v=2");
  fon.loop = true; fon.volume = 0;
  let fonIstek = true, engelli = false, anlatan = null, fonSayac = 0, fonGec = 0, calmali = false;
  try { fonIstek = localStorage.getItem(FON) !== "kapali"; } catch {}
  function fonAyarla() {
    const cal = calmali = fonIstek && !engelli && !anlatan && !document.hidden;
    const acik = fonIstek && !engelli;
    fonBtn.classList.toggle("acik", acik);
    fonBtn.title = acik ? "Fon müziğini kapat" : "Fon müziğini aç";
    fonBtn.setAttribute("aria-label", fonBtn.title);
    clearInterval(fonSayac);
    if (cal && fon.paused) fon.play().catch(e => { if (e.name === "NotAllowedError") { engelli = true; fonAyarla(); } });
    if (!cal && fon.paused) return;
    // Ses birden değil, yumuşakça açılıp kısılır.
    // Geçen süreye bakar; tarayıcı zamanlayıcıyı yavaşlatsa da geçiş uzamaz.
    const ilk = fon.volume, t0 = performance.now();
    fonSayac = setInterval(() => {
      const gecen = performance.now() - t0, v = Math.max(0, Math.min(1, ilk + (cal ? gecen / 1700 : -gecen / 400)));
      fon.volume = v;
      if (v === (cal ? 1 : 0)) { clearInterval(fonSayac); if (!cal) fon.pause(); }
    }, 50);
  }
  function anlatimBasladi(kim) { clearTimeout(fonGec); anlatan = kim; fonAyarla(); }
  function anlatimBitti(kim) {
    if (anlatan !== kim) return;
    clearTimeout(fonGec);
    // Kısa bekleme: anlatım ileri sarılırken müzik araya girmesin.
    fonGec = setTimeout(() => { if (kim instanceof Element && !kim.paused && !kim.ended) return; anlatan = null; fonAyarla(); }, 700);
  }
  app.addEventListener("play", e => {
    const a = e.target;
    a.onpause = a.onended = () => anlatimBitti(a); // sayfadan kaldırılınca da çalışır
    anlatimBasladi(a);
  }, true);
  fonBtn.addEventListener("click", () => {
    fonIstek = !(fonIstek && !engelli); engelli = false;
    try { localStorage.setItem(FON, fonIstek ? "acik" : "kapali"); } catch {}
    fonAyarla();
  });
  for (const tur of ["pointerup", "keydown"]) document.addEventListener(tur, e => {
    if (engelli && !e.target.closest?.("#fon")) { engelli = false; fonAyarla(); }
  }, true);
  document.addEventListener("visibilitychange", fonAyarla);
  // Klavyenin, kulaklığın ya da telefonun duraklat tuşu: her şey susar, düğme de kapalı görünür.
  fon.addEventListener("pause", () => { if (calmali) { fonIstek = false; fonAyarla(); } });
  try {
    navigator.mediaSession.setActionHandler("pause", () => { fonIstek = false; if (anlatan instanceof Element) anlatan.pause(); fonAyarla(); });
    navigator.mediaSession.setActionHandler("play", () => { fonIstek = true; engelli = false; fonAyarla(); });
  } catch {}
  fonAyarla();

  addEventListener("hashchange", render);
  render();
}
