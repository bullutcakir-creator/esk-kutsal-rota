/*
  Eskişehir Kutsal Mekân Rotası — uygulama
  Sayfalar adres çubuğundaki #etikete göre çizilir:
    #ana         anasayfa ve rota
    #<mekan-id>  mekân sayfası (ör. #seyh-edebali)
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
  let st = load(); st.muhur ||= {}; st.cevap ||= {};

  const draft = s => s.dogrulandi ? "" : ' <span class="draft">taslak</span>';

  /* ---------- Anasayfa ---------- */
  function home() {
    const first = open[0];
    const done = open.filter(s => st.muhur[s.id]).length;
    return `
    <section class="band tile"><div class="wrap hero">
      <div>
        <h1>${esc(R.baslik)}</h1>
        <p>${esc(R.altBaslik)}</p>
        <div class="row">
          <a class="btn main" href="#${first.id}">${esc(first.kisaAd)} ile başla</a>
          <a class="btn" href="#harita">Haritayı gör</a>
        </div>
        <p style="margin-top:16px">${done} / ${open.length} mekânda mühür aldınız.</p>
      </div>
      <div id="pano" class="pano" aria-label="${esc(first.ad)} 360 derece görüntü"></div>
    </div></section>
    <section class="band"><div class="wrap">
      <h2>Rotadaki mekânlar</h2>
      <p>Her mekânda anlatıyı okuyun ya da dinleyin, 360° görüntüde gezin, kısa soruları yanıtlayıp mühür alın. Mühür aldığınız mekânlar sertifikanıza yazılır.</p>
      <div class="cards">${S.map(card).join("")}</div>
    </div></section>`;
  }
  function card(s) {
    const on = s.durum === "acik", pano = !on && s.sahneler.length;
    return `<a class="card ${on || pano ? "" : "off"}" ${on ? `href="#${s.id}"` : pano ? `href="#gezi" data-tour="${s.id}"` : 'aria-disabled="true"'}>
      <small>${esc(s.donem || "Yakında")}</small>
      <h3>${esc(s.ad)}</h3>
      <p>${esc(s.ozet)}</p>
      ${st.muhur[s.id] ? '<span class="stamp">Mühür alındı</span>' : on ? '<span class="tag">Ziyaret et</span>' : pano ? '<span class="tag">360° gezi hazır</span>' : '<span class="tag">Yakında</span>'}
    </a>`;
  }

  /* ---------- Mekân sayfası ---------- */
  function site(s) {
    return `
    <section class="band tile"><div class="wrap">
      <p><a href="#ana">← Rota</a></p>
      <h1>${esc(s.ad)}</h1>
      <p>${esc(s.donem)} · ${esc(s.konum.adres)}${draft(s)}</p>
      <div id="pano" class="pano" aria-label="${esc(s.ad)} 360 derece görüntü"></div>
      <p style="margin-top:10px;font-size:14px">Sürükleyerek etrafa bakın. Kırmızı noktalar bilgi verir, oklar sizi başka noktaya götürür. <a href="#gezi">Tam ekran sanal gezi</a></p>
    </div></section>
    <section class="band"><div class="wrap split">
      <article>
        <h2>Hikâyesi</h2>
        ${audio(s)}
        ${s.anlati.map(p => `<p>${esc(p)}</p>`).join("")}
        ${s.alinti ? `<blockquote>“${esc(s.alinti.metin)}”<small>${esc(s.alinti.not)}</small></blockquote>` : ""}
      </article>
      <aside>
        <h3>Ziyaret adabı</h3>
        <ul class="adab">${s.ziyaretAdabi.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        <h3 style="margin-top:28px">Zaman çizgisi</h3>
        ${timeline(s.kronoloji)}
        <a class="btn" href="https://www.openstreetmap.org/?mlat=${s.konum.lat}&mlon=${s.konum.lng}#map=17/${s.konum.lat}/${s.konum.lng}">Yol tarifi için haritada aç</a>
      </aside>
    </div></section>
    <section class="band pale"><div class="wrap">
      <h2>Mekânı tanıyalım</h2>
      <p>Üç kısa soru. Puan yok; her sorudan sonra doğru bilgiyi görürsünüz. Hepsini yanıtlayınca mühür alırsınız.</p>
      <div class="quiz" id="quiz">${s.sorular.map((q, i) => question(s, q, i)).join("")}</div>
      <div id="done" style="margin-top:20px">${doneBox(s)}</div>
    </div></section>`;
  }
  function audio(s) {
    if (s.ses) return `<div class="audio"><audio controls src="${esc(s.ses)}" style="width:100%"></audio></div>`;
    return `<div class="audio"><button class="btn" id="speak">Sesli dinle</button>
      <small>Geçici tarayıcı sesi. ElevenLabs kaydı gelince data.js'te "ses" alanına eklenecek.</small></div>`;
  }
  function question(s, q, i) {
    const a = st.cevap[s.id + ":" + i];
    return `<div class="q"><b>${i + 1}. ${esc(q.soru)}</b>
      <div class="opts">${q.secenekler.map((o, j) => {
        const cls = a == null ? "" : j === q.dogru ? "ok" : j === a ? "no" : "";
        return `<button class="opt ${cls}" data-s="${s.id}" data-q="${i}" data-o="${j}" ${a != null ? "disabled" : ""}>${esc(o)}</button>`;
      }).join("")}</div>
      ${a != null ? `<p class="note">${a === q.dogru ? "Doğru. " : ""}${esc(q.aciklama)}</p>` : ""}
    </div>`;
  }
  function doneBox(s) {
    if (!st.muhur[s.id]) return "";
    return `<div class="row"><span class="stamp">${esc(s.kisaAd)} mührü alındı</span>
      <a class="btn main" href="#sertifika">Sertifikamı oluştur</a></div>`;
  }
  function timeline(list) {
    if (!list.length) return "<p>Henüz bilgi yok.</p>";
    return `<ol class="tl">${list.map(k => `<li><b>${esc(k.yil)}</b>${esc(k.olay)}${k.mekan ? `<br><small>${esc(k.mekan)}</small>` : ""}</li>`).join("")}</ol>`;
  }

  /* ---------- Harita ----------
     Gerçek Eskişehir haritası (Leaflet + CARTO Voyager / OpenStreetMap, ücretsiz, anahtarsız), Yusuf'un harita-bolumu.html
     çalışmasından uyarlandı: işaretler, kalıcı etiketler, açılır bilgi kartı ve
     listeden mekâna yumuşak uçuş. Leaflet yüklenemezse eski şematik harita gösterilir.
     Koordinatlar js/data.js'teki "konum" alanından gelir. */
  let lmap = null;
  function map() {
    return `
    <section class="band"><div class="wrap">
      <h1>Rota haritası</h1>
      <p>Mekânların Eskişehir'deki yeri. Bir işarete ya da listedeki mekâna dokunun. Konumlar taslaktır.</p>
      <div class="map-layout">
        <div class="mapwrap"><div id="realmap" class="realmap" role="region" aria-label="Eskişehir haritası"></div></div>
        <div class="placelist" id="placelist">${S.map(s => `<button class="place" data-place="${s.id}"><b>${esc(s.ad)}</b><small>${s.durum === "acik" ? "Ziyarete açık" : s.sahneler.length ? "360° gezi hazır" : "Yakında"}</small></button>`).join("")}</div>
      </div>
    </div></section>`;
  }
  function mountMap() {
    const el = document.getElementById("realmap");
    if (!el) return;
    let fly = null;
    document.getElementById("placelist").addEventListener("click", e => {
      const b = e.target.closest("[data-place]"); if (!b || !fly) return;
      fly(S.find(x => x.id === b.dataset.place));
      document.querySelectorAll(".place").forEach(x => x.classList.toggle("on", x === b));
    });
    fly = leaflet(el);
  }
  function leaflet(el) {
    if (!window.L) { el.outerHTML = schematic(); return null; }
    const osm = s => `https://www.openstreetmap.org/?mlat=${s.konum.lat}&mlon=${s.konum.lng}#map=17/${s.konum.lat}/${s.konum.lng}`;
    // Yakınlaştırma küçük adımlarla ve yavaş ilerler.
    lmap = L.map(el, { scrollWheelZoom: false, zoomControl: true, zoomSnap: 0.25, zoomDelta: 0.5 });
    // Ücretsiz, anahtarsız harita: CARTO "Voyager" (OpenStreetMap verisi, Google Maps'e benzer görünüm).
    // CARTO yanıt vermezse doğrudan OpenStreetMap karolarına geçilir.
    const attr = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> katkıda bulunanlar &copy; <a href="https://carto.com/attributions">CARTO</a>';
    let errs = 0;
    const carto = L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", { subdomains: "abcd", maxZoom: 20, attribution: attr }).addTo(lmap);
    carto.on("tileerror", () => {
      if (++errs !== 6) return;
      lmap.removeLayer(carto);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> katkıda bulunanlar' }).addTo(lmap);
    });
    const markers = {}, pts = [];
    S.forEach(s => {
      const on = s.durum === "acik", c = s.konum;
      const icon = L.divIcon({ className: "", html: `<div class="mpin ${on ? "" : "off"}"><span></span></div>`,
        iconSize: on ? [34, 34] : [28, 28], iconAnchor: on ? [17, 34] : [14, 28], popupAnchor: [0, -30] });
      const go = on ? `<a class="btn main" href="#${s.id}">Mekâna git</a>` : s.sahneler.length ? `<a class="btn main" href="#gezi" data-tour="${s.id}">360° gez</a>` : "";
      markers[s.id] = L.marker([c.lat, c.lng], { icon, title: s.ad, alt: s.ad }).addTo(lmap)
        .bindPopup(`<h3>${esc(s.ad)}</h3><p>${esc(s.ozet)}</p><div class="row">${go}<a class="btn" target="_blank" rel="noopener" href="${osm(s)}">Yol tarifi</a></div>`, { maxWidth: 280 })
        .bindTooltip(s.kisaAd, { permanent: true, direction: "right", offset: [14, -16], className: "mlabel" });
      pts.push([c.lat, c.lng]);
    });
    lmap.fitBounds(pts, { padding: [60, 60], maxZoom: 14 });
    // Listeden mekâna yumuşakça uçar.
    return s => { lmap.flyTo([s.konum.lat, s.konum.lng], 16, { duration: 1.8, easeLinearity: 0.15 }); markers[s.id].openPopup(); };
  }
  // Yedek: Leaflet yüklenemezse çizilen şematik harita
  function schematic() {
    const pts = S.map(s => s.konum);
    const lats = pts.map(p => p.lat), lngs = pts.map(p => p.lng);
    const pad = 0.012;
    const minLa = Math.min(...lats) - pad, maxLa = Math.max(...lats) + pad;
    const minLo = Math.min(...lngs) - pad, maxLo = Math.max(...lngs) + pad;
    const W = 1000, H = 625;
    const x = lng => (lng - minLo) / (maxLo - minLo) * W;
    const y = lat => H - (lat - minLa) / (maxLa - minLa) * H;
    const pins = S.map(s => {
      const on = s.durum === "acik", px = x(s.konum.lng), py = y(s.konum.lat);
      return `<g class="pin" ${on ? `data-go="${s.id}" role="link" tabindex="0"` : ""} aria-label="${esc(s.ad)}">
        <circle cx="${px}" cy="${py}" r="${on ? 14 : 10}" fill="${on ? "var(--red)" : "var(--soft)"}" stroke="#fff" stroke-width="3"/>
        <text x="${px + 20}" y="${py + 5}">${esc(s.kisaAd)}${on ? "" : " (yakında)"}</text></g>`;
    }).join("");
    return `<div class="map"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Şematik Eskişehir haritası">
        <path d="M0 ${H * .55} C ${W * .25} ${H * .45}, ${W * .45} ${H * .62}, ${W * .7} ${H * .5} S ${W} ${H * .48}, ${W} ${H * .46}" fill="none" stroke="var(--tile)" stroke-width="14" opacity=".45"/>
        <text x="${W * .05}" y="${H * .5}" fill="var(--tile)" style="font:600 16px Lexend">Porsuk Çayı (şematik)</text>
        ${pins}
      </svg></div>`;
  }

  /* ---------- Kronoloji ---------- */
  function chrono() {
    const all = open.flatMap(s => s.kronoloji.map(k => ({ ...k, mekan: s.ad })));
    return `<section class="band"><div class="wrap split">
      <div><h1>Kronoloji</h1>
      <p>Rotadaki mekânların ve kişilerin zaman içindeki yeri. Yeni mekânlar eklendikçe bu çizgi uzar.</p>
      <p><span class="draft">Tarihler taslak, doğrulanacak</span></p></div>
      <div>${timeline(all)}</div>
    </div></section>`;
  }

  /* ---------- Sertifika ---------- */
  function cert() {
    const got = open.filter(s => st.muhur[s.id]);
    return `<section class="band"><div class="wrap">
      <h1>Ziyaret sertifikası</h1>
      ${got.length ? `
        <p>Adınızı yazın; sertifika bu cihazda oluşturulur, hiçbir yere gönderilmez.</p>
        <form class="form" id="cform">
          <label for="ad">Ad soyad</label>
          <input type="text" id="ad" maxlength="40" autocomplete="name" required value="${esc(st.ad || "")}">
          <button class="btn main" type="submit">Sertifikayı oluştur</button>
        </form>
        <div id="cout"></div>`
      : `<p>Sertifika için en az bir mekânın sorularını tamamlayıp mühür alın.</p>
         <a class="btn main" href="#${open[0].id}">${esc(open[0].kisaAd)} sayfasına git</a>`}
    </div></section>`;
  }
  function drawCert(name) {
    const c = document.createElement("canvas"); c.width = 1600; c.height = 1130;
    const g = c.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, 1600, 1130);
    // Çini bordür
    g.fillStyle = "#127c80"; g.fillRect(0, 0, 1600, 70); g.fillRect(0, 1060, 1600, 70); g.fillRect(0, 0, 70, 1130); g.fillRect(1530, 0, 70, 1130);
    g.fillStyle = "#c8372d";
    for (let i = 0; i < 1600; i += 80) { g.beginPath(); g.arc(i + 40, 35, 12, 0, 7); g.arc(i + 40, 1095, 12, 0, 7); g.fill(); }
    for (let i = 80; i < 1060; i += 80) { g.beginPath(); g.arc(35, i + 40, 12, 0, 7); g.arc(1565, i + 40, 12, 0, 7); g.fill(); }
    g.textAlign = "center"; g.fillStyle = "#10292c";
    g.font = "600 40px Lexend, sans-serif"; g.fillText(R.baslik, 800, 220);
    g.font = "600 86px Lexend, sans-serif"; g.fillStyle = "#127c80"; g.fillText("Ziyaret Sertifikası", 800, 340);
    g.fillStyle = "#10292c"; g.font = "64px 'Noto Sans', sans-serif"; g.fillText(name, 800, 500);
    g.fillRect(450, 525, 700, 3);
    g.font = "30px 'Noto Sans', sans-serif";
    const got = open.filter(s => st.muhur[s.id]).map(s => s.ad).join(", ");
    g.fillText("aşağıdaki mekânları dijital rotada ziyaret ederek tanımıştır:", 800, 610);
    g.font = "600 34px 'Noto Sans', sans-serif"; g.fillText(got, 800, 670);
    const d = new Date();
    g.font = "26px 'Noto Sans', sans-serif"; g.fillStyle = "#4a6366";
    g.fillText(d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }), 800, 900);
    g.fillText("TÜBİTAK projesi kapsamında hazırlanmıştır", 800, 950);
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
  function mountPano(s, el = document.getElementById("pano"), first) {
    if (!el || !s.sahneler.length) return;
    if (!window.pannellum) { el.innerHTML = '<p style="color:#fff;padding:20px">360° görüntüleyici yüklenemedi.</p>'; return; }
    viewer = pannellum.viewer(el, tourConfig(s, first));
    viewer.on("scenechange", id => document.querySelectorAll("[data-scene]").forEach(b => b.setAttribute("aria-pressed", b.dataset.scene === id)));
  }

  /* ---------- Sanal gezi ---------- */
  function tour() {
    const list = S.filter(s => s.sahneler.length);
    const cur = list.find(s => s.id === tourPick) || list[0];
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
    <section class="band pale"><div class="wrap">
      <h2>Kendi 360° fotoğrafını dene</h2>
      <p>Bir 360° fotoğrafı (eşdikdörtgen JPG, genişliği yüksekliğinin iki katı) seçin; siteye eklemeden önce nasıl görüneceğini burada görün. Fotoğraf cihazınızdan çıkmaz.</p>
      <input type="file" id="tfile" accept="image/jpeg,image/png,image/webp">
      <div id="tprev" class="pano" style="margin-top:16px;display:none"></div>
    </div></section>`;
  }
  const sceneBtns = s => s.sahneler.map((sc, i) =>
    `<button class="btn" data-scene="${sc.id}" aria-pressed="${i === 0}">${esc(sc.ad)}</button>`).join("");
  let preview = null, blobUrl = null, tourPick = null;

  /* ---------- Yönlendirme ---------- */
  function render() {
    if (viewer) { try { viewer.destroy(); } catch {} viewer = null; }
    if (lmap) { lmap.remove(); lmap = null; }
    if (preview) { try { preview.destroy(); } catch {} preview = null; }
    if (blobUrl) { URL.revokeObjectURL(blobUrl); blobUrl = null; }
    try { speechSynthesis.cancel(); } catch {}
    const h = location.hash.slice(1) || "ana";
    const s = open.find(x => x.id === h);
    app.innerHTML = s ? site(s) : h === "gezi" ? tour() : h === "harita" ? map() : h === "kronoloji" ? chrono() : h === "sertifika" ? cert() : home();
    document.querySelectorAll(".bar nav a").forEach(a => a.getAttribute("href") === "#" + h ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    if (s) mountPano(s); else if (h === "gezi") mountPano(S.find(x => x.id === tourPick) || S.find(x => x.sahneler.length)); else if (h === "ana" || !h) mountPano(open[0]); else if (h === "harita") mountMap();
    window.scrollTo(0, 0);
  }

  app.addEventListener("click", e => {
    const o = e.target.closest(".opt");
    if (o) {
      const s = open.find(x => x.id === o.dataset.s), i = +o.dataset.q;
      st.cevap[s.id + ":" + i] = +o.dataset.o;
      if (s.sorular.every((_, k) => st.cevap[s.id + ":" + k] != null)) st.muhur[s.id] = true;
      save(st);
      o.closest(".q").outerHTML = question(s, s.sorular[i], i);
      document.getElementById("done").innerHTML = doneBox(s);
      return;
    }
    const tp = e.target.closest("[data-tour]");
    if (tp) tourPick = tp.dataset.tour;
    const sb = e.target.closest("[data-scene]");
    if (sb && viewer) { viewer.loadScene(sb.dataset.scene); return; }
    const pin = e.target.closest("[data-go]");
    if (pin) { location.hash = pin.dataset.go; return; }
    if (e.target.id === "speak") {
      const s = open.find(x => x.id === location.hash.slice(1));
      try {
        if (speechSynthesis.speaking) { speechSynthesis.cancel(); e.target.textContent = "Sesli dinle"; return; }
        const u = new SpeechSynthesisUtterance(s.anlati.join(" "));
        u.lang = "tr-TR"; u.rate = 0.95;
        u.onend = () => { e.target.textContent = "Sesli dinle"; };
        speechSynthesis.speak(u); e.target.textContent = "Durdur";
      } catch { e.target.textContent = "Bu tarayıcıda sesli okuma yok"; }
    }
  });
  app.addEventListener("keydown", e => {
    const pin = e.target.closest?.("[data-go]");
    if (pin && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); location.hash = pin.dataset.go; }
  });
  app.addEventListener("submit", e => {
    if (e.target.id !== "cform") return;
    e.preventDefault();
    const name = document.getElementById("ad").value.trim();
    if (!name) return;
    st.ad = name; save(st);
    const url = drawCert(name);
    document.getElementById("cout").innerHTML =
      `<img class="cert" src="${url}" alt="${esc(name)} adına ziyaret sertifikası">
       <div class="row" style="margin-top:14px"><a class="btn main" href="${url}" download="sertifika.png">PNG olarak indir</a>
       <small>İndirme çalışmazsa görsele basılı tutup kaydedin.</small></div>`;
  });

  app.addEventListener("change", e => {
    if (e.target.id === "tsite") {
      const s = S.find(x => x.id === e.target.value); tourPick = s.id;
      if (viewer) { try { viewer.destroy(); } catch {} viewer = null; }
      document.getElementById("tscenes").innerHTML = sceneBtns(s);
      mountPano(s);
    }
    if (e.target.id === "tfile" && e.target.files[0] && window.pannellum) {
      if (preview) { try { preview.destroy(); } catch {} }
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      blobUrl = URL.createObjectURL(e.target.files[0]);
      const el = document.getElementById("tprev"); el.style.display = "block";
      preview = pannellum.viewer(el, { type: "equirectangular", panorama: blobUrl, autoLoad: true, showZoomCtrl: false, hfov: 105, strings: STR });
    }
  });

  addEventListener("hashchange", render);
  render();
}
