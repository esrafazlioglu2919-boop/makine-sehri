/* =========================================================
   MAKİNE.JS — Animasyonlu makine parçası (bütün duraklarda kullanılır)
   Kullanım:
     const m = new Makine(document.getElementById("kutu"), {
       kural: function (x) { return 2 * x + 1; },  // makinenin içindeki kural
       etiket: "?"                                   // makinenin üstünde yazan (gizliyse "?")
     });
     m.calistir(5).then(function (sonuc) { ... });   // 5'i atar, animasyon bitince sonucu verir
   Animasyon için lib/gsap.min.js gerekir. Yoksa animasyonsuz çalışır.
   ========================================================= */

function Makine(kap, ayar) {
  this.kural = ayar.kural;
  this.mesgul = false;  // animasyon sürerken ikinci sayı atılmasın diye

  // Aynı sayfada birden çok makine olabilir: renk geçişinin adı her makinede farklı olmalı
  Makine.sayac = (Makine.sayac || 0) + 1;
  const gid = "mk-govde-" + Makine.sayac;
  // Makinenin çizimi. viewBox 640x300: solda giriş bandı, ortada makine, sağda çıkış.
  kap.innerHTML =
    '<svg class="makine-svg" viewBox="0 0 640 300" role="img" aria-label="Sayı makinesi">' +
    '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" style="stop-color:var(--vurgu)"/><stop offset="1" style="stop-color:var(--vurgu2)"/></linearGradient></defs>' +
    // Bant
    '<rect x="0" y="240" width="640" height="14" rx="7" class="mk-bant"/>' +
    // Giren ve çıkan sayı kutuları (makinenin ARKASINDA kalsın diye önce çiziliyor)
    '<g class="mk-giren" opacity="0"><rect x="40" y="172" width="68" height="68" rx="16"/><text x="74" y="218">0</text></g>' +
    '<g class="mk-cikan" opacity="0"><rect x="300" y="172" width="68" height="68" rx="16"/><text x="334" y="218">0</text></g>' +
    // Makine gövdesi
    '<rect x="220" y="64" width="200" height="186" rx="30" fill="url(#' + gid + ')" class="mk-govde"/>' +
    '<rect x="248" y="88" width="144" height="64" rx="14" class="mk-ekran"/>' +
    '<text x="320" y="132" class="mk-etiket"></text>' +
    // Dişli
    '<g transform="translate(320 200)"><g class="mk-disli">' +
    [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) {
      return '<rect x="-5" y="-30" width="10" height="12" rx="2" transform="rotate(' + a + ')"/>';
    }).join("") +
    '<circle r="21"/><circle r="8" class="mk-disli-delik"/></g></g>' +
    // Yazılar
    '<text x="74" y="285" class="mk-yazi">giren</text><text x="566" y="285" class="mk-yazi">çıkan</text>' +
    '</svg>';

  this.svg = kap.querySelector("svg");
  this.giren = kap.querySelector(".mk-giren");
  this.cikan = kap.querySelector(".mk-cikan");
  this.disli = kap.querySelector(".mk-disli");
  this.etiketYaz(ayar.etiket === undefined ? "?" : ayar.etiket);
}

// Makinenin ekranındaki yazıyı değiştirir (örnek: "?" yerine "2 katı + 1")
Makine.prototype.etiketYaz = function (metin) {
  const t = this.svg.querySelector(".mk-etiket");
  t.textContent = metin;
  t.setAttribute("font-size", metin.length > 6 ? 26 : 44);
};

// Sayıyı makineye atar. Animasyon bitince Promise sonucu döner.
Makine.prototype.calistir = function (sayi) {
  const self = this;
  const sonuc = this.kural(sayi);
  if (this.mesgul) return Promise.resolve(null);
  this.mesgul = true;

  this.giren.querySelector("text").textContent = sayi;
  this.cikan.querySelector("text").textContent = sonuc;

  return new Promise(function (bitti) {
    if (typeof gsap === "undefined") {          // GSAP yoksa animasyonsuz
      self.cikan.setAttribute("opacity", 1);
      self.mesgul = false;
      bitti(sonuc);
      return;
    }
    gsap.timeline({ onComplete: function () { self.mesgul = false; bitti(sonuc); } })
      // 1) Giren kutu soldan belirir ve makineye kayar
      .set(self.giren, { x: 0, opacity: 1 })
      .set(self.cikan, { x: 0, opacity: 0 })
      .to(self.giren, { x: 200, duration: 0.7, ease: "power2.in" })
      .set(self.giren, { opacity: 0 })
      // 2) Dişli döner, makine hafifçe sallanır
      .to(self.disli, { rotation: "+=180", svgOrigin: "0 0", duration: 0.6, ease: "power1.inOut" })
      .to(self.svg.querySelector(".mk-govde"), { y: -4, duration: 0.1, yoyo: true, repeat: 3 }, "<")
      // 3) Çıkan kutu makineden sağa doğru çıkar
      .set(self.cikan, { opacity: 1 })
      .to(self.cikan, { x: 232, duration: 0.7, ease: "back.out(1.4)" });
  });
};
