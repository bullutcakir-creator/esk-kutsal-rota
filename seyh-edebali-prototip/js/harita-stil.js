/* Sayfa dosya olarak açılınca kullanılan OpenFreeMap "Bright" çizimini, OpenStreetMap'in
   bilinen görünümüne (renkler, cadde kalınlıkları, demiryolu, yazılar) yaklaştırır. */
window.osmGibi = stil => {
  const K = Object.fromEntries(stil.layers.map(k => [k.id, k]));
  const boya = (id, p) => { if (K[id]) K[id].paint = { ...K[id].paint, ...p }; };
  const kat = (...n) => ["interpolate", ["exponential", 1.3], ["zoom"], ...n];
  const alan = (id, renk, opaklik = 1) => boya(id, { "fill-color": renk, "fill-opacity": opaklik });
  boya("background", { "background-color": "#f2efe9" });
  alan("landuse-residential", "#e0dfdf"); alan("landuse-suburb", "#e0dfdf"); alan("landuse-commercial", "#f2dad9");
  alan("landuse-industrial", "#ebdbe8"); alan("landuse-railway", "#ebdbe8"); alan("landuse-cemetery", "#aacbaf");
  alan("landuse-hospital", "#ffffe4"); alan("landuse-school", "#ffffe4");
  alan("park", "#c8facc", .5); alan("landcover-wood", "#add19e"); alan("landcover-grass", "#cdebb0"); alan("landcover-grass-park", "#c8facc");
  alan("water", "#aad3df"); alan("building", "#d9d0c9"); alan("building-top", "#d9d0c9", 1);
  boya("building-top", { "fill-outline-color": "#c4b8ab" });
  for (const id in K) if (id.startsWith("waterway") && K[id].type === "line") boya(id, { "line-color": "#aad3df" });
  // Yollar: [dolgu, kenar]
  const yol = (ad, dolgu, kenar, ic, dis) => { for (const on of ["highway", "bridge", "tunnel"]) {
    boya(`${on}-${ad}`, { "line-color": dolgu, "line-width": ic, "line-opacity": 1 }); boya(`${on}-${ad}-casing`, { "line-color": kenar, "line-width": dis, "line-opacity": 1 }); } };
  const ikincil = (a, b) => ["match", ["get", "class"], "secondary", a, b];
  const genis = [kat(9, 1.2, 11.5, 3.2, 13, 6, 15, 11, 19, 30), kat(9, 1.8, 11.5, 4.4, 13, 7.6, 15, 13, 19, 33)];
  const orta = [kat(9, .5, 11.5, 2.2, 13, 4.6, 15, 9, 19, 26), kat(9, .9, 11.5, 3.2, 13, 6, 15, 10.8, 19, 29)];
  yol("motorway", "#e892a2", "#dc6a84", ...genis); yol("trunk", "#f9b29c", "#d98169", ...genis); yol("primary", "#fcd6a4", "#c99a4f", ...genis);
  yol("trunk-primary", ["match", ["get", "class"], "trunk", "#f9b29c", "#fcd6a4"], ["match", ["get", "class"], "trunk", "#d98169", "#c99a4f"], ...genis);
  yol("secondary-tertiary", ikincil("#f7fabf", "#fff"), ikincil("#a5ad52", "#a3a3a3"), ...orta);
  yol("link", "#f9c9a8", "#cf9470", ...orta); yol("motorway-link", "#e892a2", "#dc6a84", ...orta);
  yol("minor", "#fff", "#bfbdba", kat(11, .7, 12.5, 1.5, 13, 2.6, 15, 6.5, 19, 20), kat(11, 1, 12.5, 2.4, 13, 3.8, 15, 8, 19, 22.5));
  // Demiryolu: koyu çizgi üstünde beyaz kesikler
  for (const on of ["railway", "bridge-railway", "tunnel-railway"]) {
    boya(on, { "line-color": "#707070", "line-width": kat(8, .8, 12, 2.6, 16, 5) });
    boya(on + "-hatching", { "line-color": "#fff", "line-dasharray": [4, 4], "line-width": kat(10, 0, 11, .9, 12, 1.4, 16, 3) });
  }
  boya("railway-transit", { "line-color": "#6e6e6e", "line-width": kat(10, .8, 14, 1.6, 18, 3) });
  boya("bridge-railway-hatching", { "line-color": "#fff" });
  // Yazılar
  const yazi = (id, renk, duzen = {}, enaz) => { const k = K[id]; if (!k) return; boya(id, { "text-color": renk, "text-halo-color": "rgba(255,255,255,.75)", "text-halo-width": 1.3, "text-halo-blur": 0 }); k.layout = { ...k.layout, ...duzen }; if (enaz) k.minzoom = enaz; };
  yazi("highway-name-major", "#000", { "text-size": kat(11, 10, 15, 13), "symbol-spacing": 260 }, 11);
  yazi("highway-name-minor", "#000", { "text-size": kat(13, 9.5, 16, 12) }, 13.5);
  yazi("label_other", "#777", { "text-transform": "none", "text-letter-spacing": 0, "text-font": ["Noto Sans Regular"], "text-size": kat(10, 11, 13, 15) });
  yazi("label_town", "#222", { "text-size": kat(8, 11, 13, 16) });
  // Yer adları Türkçe ("Eskisehir" değil "Eskişehir")
  for (const k of stil.layers) if (JSON.stringify(k.layout?.["text-field"] ?? "").includes("name")) k.layout["text-field"] = ["coalesce", ["get", "name:tr"], ["get", "name"]];
  return stil;
};