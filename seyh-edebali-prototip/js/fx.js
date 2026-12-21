/*
  Etkileşim animasyonları — yalnız görünüm, hiçbir tuşun işlevine dokunmaz.
  1) Mıknatıs: fare yaklaşınca "… ile başla" tuşunun yazısı fareye doğru hafifçe kayar (tuş yerinde kalır).
  2) Menü alt çizgisi: fare menüdeyken alt çizgi en yakın tuşun altına kayar;
     fare çıkınca açık sayfanın tuşuna döner.
  Dokunmatik ekranlarda ve "hareketi azalt" ayarında mıknatıs kapalıdır.
*/
{
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = document.querySelector(".bar nav");

  // Mıknatıs yalnız "… ile başla" tuşunun YAZISINDA: tuş yerinde kalır, yazı fareyi izler.
  // Yazı, çizimden sonra bir <span class="fx-txt"> içine alınır (tuşun işlevi değişmez).
  const targets = () => [...document.querySelectorAll(".hero .btn.main")].map(btn => {
    let el = btn.querySelector(".fx-txt");
    if (!el) { el = document.createElement("span"); el.className = "fx-txt"; el.append(...btn.childNodes); btn.append(el); }
    return { el, box: btn, r: 0, k: .12, m: 7.2 };
  });

  let px = -1e4, py = -1e4, raf = 0;
  function frame() {
    raf = 0;
    for (const { el, box, r, k, m } of targets()) {
      el.classList.add("fx-mag");
      const b = box.getBoundingClientRect();
      const cx = b.left + b.width / 2, cy = b.top + b.height / 2; // tuş kaymadığı için doğrudan ölçülür
      const dx = px - cx, dy = py - cy;
      const inside = Math.abs(dx) <= b.width / 2 + r && Math.abs(dy) <= b.height / 2 + r; // r = 0: fare tuşun kenarına değince başlar
      el.classList.toggle("fx-live", inside);
      const cl = v => Math.max(-m, Math.min(m, v * k)).toFixed(1) + "px"; // en fazla m piksel kayar
      el.style.setProperty("--mx", inside ? cl(dx) : "0px");
      el.style.setProperty("--my", inside ? cl(dy) : "0px");
    }
  }
  if (fine && !still) {
    addEventListener("pointermove", e => { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(frame); }, { passive: true });
    document.addEventListener("pointerleave", () => { px = py = -1e4; if (!raf) raf = requestAnimationFrame(frame); });
  }

  // Menü alt çizgisi
  if (nav) {
    const ink = document.createElement("span");
    ink.className = "fx-ink"; ink.setAttribute("aria-hidden", "true");
    nav.append(ink);
    const links = () => [...nav.querySelectorAll("a")];
    const place = a => {
      if (!a) { ink.classList.remove("on"); return; }
      const pad = 12; // tuşların iç boşluğu: çizgi yazının altında dursun
      ink.style.width = Math.max(a.offsetWidth - pad * 2, 8) + "px";
      ink.style.transform = `translate(${a.offsetLeft + pad}px, ${a.offsetTop + a.offsetHeight - 8}px)`;
      ink.classList.add("on");
    };
    const current = () => place(nav.querySelector("a[aria-current]"));
    nav.addEventListener("pointermove", e => {
      let best = null, bd = Infinity;
      for (const a of links()) {
        const b = a.getBoundingClientRect(), d = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2));
        if (d < bd) { bd = d; best = a; }
      }
      place(best);
    });
    nav.addEventListener("pointerleave", current);
    nav.addEventListener("focusin", e => e.target.matches("a") && place(e.target));
    nav.addEventListener("focusout", current);
    addEventListener("hashchange", () => requestAnimationFrame(current));
    addEventListener("resize", current);
    requestAnimationFrame(current);
  }
}
