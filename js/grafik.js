/* =========================================================
   GRAFİK.JS — Ortak koordinat düzlemi (bütün grafikler bununla çizilir)
   Kullanım:
     const g = new Grafik(document.getElementById("kutu"), { xMin: -5, xMax: 5, yMin: -5, yMax: 5 });
     g.nokta(3, 2, { etiket: "(3, 2)" });           // nokta koyar
     g.dogru(function (x) { return 2 * x + 1; });    // doğru çizer
     g.tikla(function (x, y) { ... });              // tıklanan en yakın tam sayılı nokta
     g.temizle("noktalar");                          // bir katmanı siler
   Ayarlar: xMin, xMax, yMin, yMax, birim (1 birim kaç piksel, varsayılan 44),
            birimY (dikeyde 1 birim kaç piksel; verilmezse birim ile aynı),
            etiketAdim / etiketAdimY (eksen yazıları kaç birimde bir), izle (fare gezinirken koordinat göster),
            renkliEksen (x ekseni turkuaz, y ekseni mor)
   ========================================================= */

function Grafik(kap, ayar) {
  this.a = Object.assign({ xMin: -5, xMax: 5, yMin: -5, yMax: 5, birim: 44, etiketAdim: 1, izle: true }, ayar);
  const a = this.a;
  if (!a.birimY) a.birimY = a.birim;
  if (!a.etiketAdimY) a.etiketAdimY = a.etiketAdim;
  const PAY = 34;   // kenar boşluğu (eksen yazıları için)
  this.PAY = PAY;
  const gen = (a.xMax - a.xMin) * a.birim + PAY * 2;
  const yuk = (a.yMax - a.yMin) * a.birimY + PAY * 2;
  Grafik.sayac = (Grafik.sayac || 0) + 1;
  const kirpId = "gk-kirp-" + Grafik.sayac;
  const self = this;

  kap.innerHTML =
    '<svg class="grafik" viewBox="0 0 ' + gen + " " + yuk + '" role="img" aria-label="Koordinat düzlemi">' +
    '<defs><clipPath id="' + kirpId + '"><rect x="' + PAY + '" y="' + PAY + '" width="' + (gen - 2 * PAY) + '" height="' + (yuk - 2 * PAY) + '"/></clipPath></defs>' +
    '<rect class="gk-zemin" x="' + PAY + '" y="' + PAY + '" width="' + (gen - 2 * PAY) + '" height="' + (yuk - 2 * PAY) + '" rx="10"/>' +
    '<g class="gk-izgara"></g><g class="gk-eksen"></g>' +
    '<g class="gk-cizgiler" clip-path="url(#' + kirpId + ')"></g>' +
    '<g class="gk-noktalar"></g><g class="gk-ust"></g></svg>' +
    '<div class="gk-bilgi" aria-live="polite"></div>';
  this.svg = kap.querySelector("svg");
  this.bilgi = kap.querySelector(".gk-bilgi");
  this.katman = {
    izgara: this.svg.querySelector(".gk-izgara"), eksen: this.svg.querySelector(".gk-eksen"),
    cizgiler: this.svg.querySelector(".gk-cizgiler"), noktalar: this.svg.querySelector(".gk-noktalar"),
    ust: this.svg.querySelector(".gk-ust")
  };

  // Izgara çizgileri ve eksen yazıları
  let izgara = "", eksen = "";
  for (let x = a.xMin; x <= a.xMax; x++) {
    izgara += '<line x1="' + this.px(x) + '" y1="' + this.py(a.yMin) + '" x2="' + this.px(x) + '" y2="' + this.py(a.yMax) + '"/>';
    if (x !== 0 && x % a.etiketAdim === 0) eksen += '<text class="gk-sayi" x="' + this.px(x) + '" y="' + (this.py(Math.max(a.yMin, Math.min(0, a.yMax))) + 20) + '" text-anchor="middle">' + x + "</text>";
  }
  for (let y = a.yMin; y <= a.yMax; y++) {
    if (a.birimY >= 14 || y % a.etiketAdimY === 0) izgara += '<line x1="' + this.px(a.xMin) + '" y1="' + this.py(y) + '" x2="' + this.px(a.xMax) + '" y2="' + this.py(y) + '"/>';
    if (y !== 0 && y % a.etiketAdimY === 0) eksen += '<text class="gk-sayi" x="' + (this.px(Math.max(a.xMin, Math.min(0, a.xMax))) - 8) + '" y="' + (this.py(y) + 5) + '" text-anchor="end">' + y + "</text>";
  }
  // Eksenler (0 aralıktaysa)
  const x0 = Math.max(a.xMin, Math.min(0, a.xMax)), y0 = Math.max(a.yMin, Math.min(0, a.yMax));
  const xs = a.renkliEksen ? " x-renk" : "", ys = a.renkliEksen ? " y-renk" : "";
  eksen += '<line class="gk-eksen-cizgi' + xs + '" x1="' + this.px(a.xMin) + '" y1="' + this.py(y0) + '" x2="' + (this.px(a.xMax) + 14) + '" y2="' + this.py(y0) + '"/>';
  eksen += '<line class="gk-eksen-cizgi' + ys + '" x1="' + this.px(x0) + '" y1="' + this.py(a.yMin) + '" x2="' + this.px(x0) + '" y2="' + (this.py(a.yMax) - 14) + '"/>';
  eksen += '<path class="gk-ok' + xs + '" d="M' + (this.px(a.xMax) + 16) + " " + this.py(y0) + " l-10 -6 v12 z\"/>";
  eksen += '<path class="gk-ok' + ys + '" d="M' + this.px(x0) + " " + (this.py(a.yMax) - 16) + " l-6 10 h12 z\"/>";
  eksen += '<text class="gk-eksen-adi' + xs + '" x="' + (this.px(a.xMax) + 4) + '" y="' + (this.py(y0) - 10) + '" text-anchor="end">x</text>';
  eksen += '<text class="gk-eksen-adi' + ys + '" x="' + (this.px(x0) + 10) + '" y="' + (this.py(a.yMax) - 2) + '">y</text>';
  if (a.xMin <= 0 && a.yMin <= 0) eksen += '<text class="gk-sayi" x="' + (this.px(0) - 8) + '" y="' + (this.py(0) + 20) + '" text-anchor="end">0</text>';
  this.katman.izgara.innerHTML = izgara;
  this.katman.eksen.innerHTML = eksen;

  // Fare/parmak gezinirken en yakın noktayı ve koordinatını göster
  this._hayalet = null;
  if (a.izle) {
    this.svg.addEventListener("pointermove", function (e) {
      const k = self.koordinat(e);
      if (!k) { self._hayaletGizle(); return; }
      if (!self._hayalet) {
        self._hayalet = document.createElementNS("http://www.w3.org/2000/svg", "g");
        self._hayalet.setAttribute("class", "gk-hayalet");
        self._hayalet.innerHTML = '<circle r="9"/><text dy="-16" text-anchor="middle"></text>';
        self.katman.ust.appendChild(self._hayalet);
      }
      self._hayalet.setAttribute("transform", "translate(" + self.px(k.x) + " " + self.py(k.y) + ")");
      self._hayalet.querySelector("text").textContent = "(" + k.x + ", " + k.y + ")";
      self._hayalet.style.display = "";
    });
    this.svg.addEventListener("pointerleave", function () { self._hayaletGizle(); });
  }
}

// Matematik koordinatını SVG pikseline çevirir
Grafik.prototype.px = function (x) { return this.PAY + (x - this.a.xMin) * this.a.birim; };
Grafik.prototype.py = function (y) { return this.PAY + (this.a.yMax - y) * this.a.birimY; };

Grafik.prototype._hayaletGizle = function () { if (this._hayalet) this._hayalet.style.display = "none"; };

// Ekrandaki fare konumunu SVG'nin kendi koordinatlarına çevirir.
// getScreenCTM, SVG en-boy oranı korunarak küçültüldüğünde (max-height) de doğru sonuç verir.
Grafik.prototype._svgNokta = function (e) {
  const m = this.svg.getScreenCTM();
  if (m) {
    const p = this.svg.createSVGPoint();
    p.x = e.clientX; p.y = e.clientY;
    const q = p.matrixTransform(m.inverse());
    return { x: q.x, y: q.y };
  }
  const r = this.svg.getBoundingClientRect(), vb = this.svg.viewBox.baseVal;
  return { x: (e.clientX - r.left) * vb.width / r.width, y: (e.clientY - r.top) * vb.height / r.height };
};

// Bir fare/dokunma olayından en yakın tam sayılı (x, y) noktasını bulur. Alan dışıysa null.
Grafik.prototype.koordinat = function (e) {
  const s = this._svgNokta(e), sx = s.x, sy = s.y;
  const x = Math.round(this.a.xMin + (sx - this.PAY) / this.a.birim);
  const y = Math.round(this.a.yMax - (sy - this.PAY) / this.a.birimY);
  if (x < this.a.xMin || x > this.a.xMax || y < this.a.yMin || y > this.a.yMax) return null;
  return { x: x, y: y };
};

// Verilen noktalardan tıklanan yere en yakın olanın sırasını verir (piksel olarak "yaricap" içindeyse). Yoksa -1.
// Küçük ekranda bile nokta seçmeyi kolaylaştırmak için kullanılır.
Grafik.prototype.enYakin = function (e, noktalar, yaricap) {
  const s = this._svgNokta(e), sx = s.x, sy = s.y;
  let enIyi = -1, enAz = (yaricap || 40);
  const self = this;
  noktalar.forEach(function (n, i) {
    const d = Math.hypot(self.px(n[0]) - sx, self.py(n[1]) - sy);
    if (d < enAz) { enAz = d; enIyi = i; }
  });
  return enIyi;
};

// Tıklanınca en yakın tam sayılı noktayla geri çağırır
Grafik.prototype.tikla = function (geriCagir) {
  const self = this;
  this.svg.classList.add("tiklanir");
  this.svg.addEventListener("pointerdown", function (e) {
    const k = self.koordinat(e);
    if (k) geriCagir(k.x, k.y);
  });
};

// Nokta koyar. Seçenekler: sinif ("dogru", "yanlis", "soluk"), etiket (metin), anim (true/false),
// etiketKonum: "sag-ust" (varsayılan), "sol-ust", "sag-alt", "sol-alt" (etiket noktanın neresinde dursun)
Grafik.prototype.nokta = function (x, y, sec) {
  sec = sec || {};
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("class", "gk-nokta " + (sec.sinif || ""));
  g.setAttribute("transform", "translate(" + this.px(x) + " " + this.py(y) + ")");
  const k = sec.etiketKonum || "sag-ust";
  const dx = k.indexOf("sol") === 0 ? -14 : 14, dy = k.indexOf("alt") > 0 ? 26 : -14;
  g.innerHTML = '<circle r="' + (sec.r || 9) + '"/>' + (sec.etiket ? '<text dx="' + dx + '" dy="' + dy + '"' + (dx < 0 ? ' text-anchor="end"' : "") + ">" + sec.etiket + "</text>" : "");
  this.katman.noktalar.appendChild(g);
  if (sec.anim !== false && typeof gsap !== "undefined") {
    gsap.from(g.querySelector("circle"), { attr: { r: 0 }, duration: 0.45, ease: "back.out(3)" });
    if (sec.etiket) gsap.from(g.querySelector("text"), { opacity: 0, duration: 0.4, delay: 0.15 });
  }
  return g;
};

// Doğrusal (ya da herhangi bir) fonksiyonun grafiğini çizer. sec: sinif, anim, adim (örnekleme aralığı)
Grafik.prototype.dogru = function (f, sec) {
  sec = sec || {};
  const a = this.a, adim = sec.adim || 0.25;
  let d = "";
  for (let x = a.xMin - 1; x <= a.xMax + 1 + 1e-9; x += adim) {
    d += (d ? " L" : "M") + this.px(x).toFixed(1) + " " + this.py(f(x)).toFixed(1);
  }
  const yol = document.createElementNS("http://www.w3.org/2000/svg", "path");
  yol.setAttribute("class", "gk-dogru " + (sec.sinif || ""));
  yol.setAttribute("d", d);
  this.katman.cizgiler.appendChild(yol);
  if (sec.anim !== false && typeof gsap !== "undefined") {
    const uz = yol.getTotalLength();
    gsap.fromTo(yol, { strokeDasharray: uz, strokeDashoffset: uz }, { strokeDashoffset: 0, duration: sec.sure || 1.2, ease: "power1.inOut",
      onComplete: function () { yol.style.strokeDasharray = ""; } });
  }
  return yol;
};

// İki nokta arasına (merdiven, ok gibi) çizgi çizer
Grafik.prototype.cizgi = function (x1, y1, x2, y2, sinif) {
  const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
  l.setAttribute("x1", this.px(x1)); l.setAttribute("y1", this.py(y1));
  l.setAttribute("x2", this.px(x2)); l.setAttribute("y2", this.py(y2));
  l.setAttribute("class", "gk-yardim " + (sinif || ""));
  this.katman.ust.appendChild(l);
  return l;
};

// Bir noktanın yanına yazı koyar
Grafik.prototype.yazi = function (x, y, metin, sinif) {
  const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
  t.setAttribute("x", this.px(x)); t.setAttribute("y", this.py(y));
  t.setAttribute("class", "gk-yazi " + (sinif || ""));
  t.textContent = metin;
  this.katman.ust.appendChild(t);
  return t;
};

// Bir katmanı temizler: "noktalar", "cizgiler", "ust"
Grafik.prototype.temizle = function (katman) {
  if (katman) this.katman[katman].innerHTML = "";
  else ["noktalar", "cizgiler", "ust"].forEach(function (k) { this.katman[k].innerHTML = ""; }, this);
  if (!katman || katman === "ust") this._hayalet = null;   // fare izleyici "ust" katmanındadır
};
