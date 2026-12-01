/* =========================================================
   BOLUM.JS — Bütün durak sayfalarının ortak parçaları
   1) Adım sistemi: sayfadaki <section class="adim"> bölümlerini sırayla gösterir
   2) Cümle kurma: blokları tıklayarak doğru cümleyi kurma
   3) Soru motoru: çoktan seçmeli sorular
   Bu dosyadan önce veri.js ve ilerleme.js eklenmiş olmalı.
   ========================================================= */

const Bolum = (function () {
  let adimlar = [];      // sayfadaki adım bölümleri
  let simdiki = 0;       // şu an gösterilen adımın sırası
  let noktalar = [];     // üstteki ilerleme noktaları

  // Sayfa açılınca çağrılır: adımları bulur, üstteki noktaları çizer, ilk adımı açar
  function baslat() {
    adimlar = Array.prototype.slice.call(document.querySelectorAll(".adim"));
    const kap = document.getElementById("adim-noktalari");
    if (kap) {
      kap.innerHTML = "";
      // Gezinme: ← önceki · noktalar (tıklanabilir) · sonraki →
      // Adım çözülmemiş olsa da serbestçe geçilebilir (sunum yaparken çözmek gerekmesin diye).
      const onceki = document.createElement("button");
      onceki.className = "gezgin-ok";
      onceki.id = "gezgin-onceki";
      onceki.innerHTML = "← Önceki";
      onceki.addEventListener("click", function () { ac(simdiki - 1); });
      kap.appendChild(onceki);

      // "ek" sınıflı bölümler (giriş animasyonu, bitiş) numaralandırılmaz ve nokta olarak gösterilmez
      noktalar = sayilanlar().map(function (a, i) {
        const n = document.createElement("button");
        n.className = "nokta";
        n.title = (i + 1) + ". " + (a.dataset.baslik || "");
        n.setAttribute("aria-label", "Adım " + (i + 1) + ": " + (a.dataset.baslik || ""));
        n.addEventListener("click", function () { ac(adimlar.indexOf(a)); });
        kap.appendChild(n);
        return n;
      });

      const sonraki = document.createElement("button");
      sonraki.className = "gezgin-ok";
      sonraki.id = "gezgin-sonraki";
      sonraki.innerHTML = "Sonraki →";
      sonraki.addEventListener("click", function () { ac(simdiki + 1); });
      kap.appendChild(sonraki);
    }
    // Her adımdaki "Devam" düğmesi bir sonraki adımı açar
    adimlar.forEach(function (a) {
      const ileri = a.querySelector(".ileri");
      if (ileri) ileri.addEventListener("click", function () { ac(simdiki + 1); });
    });
    ac(0);
  }

  // Numaralı adımlar (ek olmayanlar)
  function sayilanlar() {
    return adimlar.filter(function (a) { return !a.classList.contains("ek") && !a.classList.contains("son"); });
  }

  // i. bölümü gösterir
  function ac(i) {
    if (i < 0 || i >= adimlar.length) return;
    adimlar.forEach(function (a, j) { a.classList.toggle("gorunur", j === i); });
    const liste = sayilanlar();
    const sira = liste.indexOf(adimlar[i]);                 // numaralı adımlar içindeki sırası (-1: ek bölüm)
    const sonda = i > adimlar.indexOf(liste[liste.length - 1]);
    noktalar.forEach(function (n, j) {
      n.className = "nokta " + ((sonda || j < sira) ? "bitti" : (j === sira ? "aktif" : ""));
    });
    const sonNumarali = adimlar.indexOf(liste[liste.length - 1]);
    const oncekiBtn = document.getElementById("gezgin-onceki");
    const sonrakiBtn = document.getElementById("gezgin-sonraki");
    if (oncekiBtn) oncekiBtn.disabled = i === 0;
    if (sonrakiBtn) sonrakiBtn.disabled = i >= sonNumarali;   // bitiş ekranına sadece soruları bitirerek gidilir
    const yazi = document.getElementById("adim-yazi");
    if (yazi) yazi.textContent = sira === -1
      ? (adimlar[i].dataset.baslik || "")
      : "Adım " + (sira + 1) + " / " + liste.length + " · " + (adimlar[i].dataset.baslik || "");
    simdiki = i;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Şu anki adımın görevi bitince çağrılır: "Devam" düğmesini açar
  function tamam() {
    const ileri = adimlar[simdiki].querySelector(".ileri");
    if (ileri) { ileri.disabled = false; ileri.classList.add("hazir"); }
  }

  /* ---- Cümle kurma ----
     kap: blokların konacağı kutu
     dogru: doğru sıradaki bloklar, örnek ["Fonksiyon,", "her girdiye", ...]
     celdirici: yanlış bloklar
     bitince: doğru kurulunca çağrılır */
  function cumleKur(kap, dogru, celdirici, bitince) {
    kap.innerHTML =
      '<div class="cumle-alani" aria-label="Kurduğun cümle"></div>' +
      '<div class="blok-havuzu"></div>' +
      '<div class="satir"><button class="dugme ikincil temizle">Temizle</button><button class="dugme kontrol">Kontrol et</button></div>' +
      '<p class="geri-bildirim" role="status"></p>';
    const alan = kap.querySelector(".cumle-alani");
    const havuz = kap.querySelector(".blok-havuzu");
    const geri = kap.querySelector(".geri-bildirim");

    // Blokları karıştırıp havuza koy
    karistir(dogru.concat(celdirici)).forEach(function (metin) {
      const b = document.createElement("button");
      b.className = "blok";
      b.textContent = metin;
      // Havuzdaki bloğa tıklayınca cümleye geçer, cümledekine tıklayınca havuza döner
      b.addEventListener("click", function () {
        (b.parentNode === havuz ? alan : havuz).appendChild(b);
        geri.textContent = "";
      });
      havuz.appendChild(b);
    });

    kap.querySelector(".temizle").addEventListener("click", function () {
      Array.prototype.slice.call(alan.children).forEach(function (b) { havuz.appendChild(b); });
      geri.textContent = "";
    });
    kap.querySelector(".kontrol").addEventListener("click", function () {
      const kurulan = Array.prototype.map.call(alan.children, function (b) { return b.textContent; });
      if (kurulan.join(" ") === dogru.join(" ")) {
        geri.className = "geri-bildirim dogru";
        geri.textContent = "Harika! Cümlen doğru.";
        alan.classList.add("dogru");
        bitince();
      } else {
        geri.className = "geri-bildirim yanlis";
        geri.textContent = "Tam olmadı. Blokların sırasına ve yanlış blok seçip seçmediğine bak.";
      }
    });
  }

  /* ---- Soru motoru ----
     kap: soruların gösterileceği kutu
     sorular: [{ soru: "...", secenekler: ["A", "B", ...], dogru: 1, aciklama: "..." }, ...]
              dogru = doğru seçeneğin sırası (0'dan başlar)
     bitince: bütün sorular bitince çağrılır (doğru sayısıyla) */
  function sorular(kap, liste, bitince) {
    let i = 0, dogruSayisi = 0;

    function goster() {
      const s = liste[i];
      kap.innerHTML =
        '<div class="soru-ust"><span class="cip">Soru ' + (i + 1) + " / " + liste.length + "</span>" +
        '<span class="cip odul">' + ODUL.ikon + "+10 " + ODUL.ad + "</span></div>" +
        '<p class="soru-metni">' + s.soru + "</p>" +
        '<div class="secenekler"></div>' +
        '<p class="geri-bildirim" role="status"></p>' +
        '<div class="satir sag"><button class="dugme sonraki" hidden>' + (i === liste.length - 1 ? "Bitir" : "Sonraki soru") + "</button></div>";
      const secKutu = kap.querySelector(".secenekler");
      const geri = kap.querySelector(".geri-bildirim");
      const sonraki = kap.querySelector(".sonraki");
      let ilkDeneme = true;

      s.secenekler.forEach(function (metin, j) {
        const b = document.createElement("button");
        b.className = "secenek";
        b.innerHTML = '<span class="harf">' + "ABCD"[j] + "</span>" + metin;
        b.addEventListener("click", function () {
          if (j === s.dogru) {
            b.classList.add("dogru");
            secKutu.querySelectorAll(".secenek").forEach(function (x) { x.disabled = true; });
            geri.className = "geri-bildirim dogru";
            geri.textContent = "Doğru! " + (s.aciklama || "");
            if (ilkDeneme) { dogruSayisi++; Ilerleme.xpEkle(10); }
            sonraki.hidden = false;
          } else {
            b.classList.add("yanlis");
            b.disabled = true;
            ilkDeneme = false;
            geri.className = "geri-bildirim yanlis";
            geri.textContent = "Olmadı, bir daha dene." + (s.ipucu ? " İpucu: " + s.ipucu : "");
          }
        });
        secKutu.appendChild(b);
      });

      sonraki.addEventListener("click", function () {
        i++;
        if (i < liste.length) goster();
        else bitince(dogruSayisi);
      });
    }
    goster();
  }

  // Diziyi rastgele karıştırır (Fisher-Yates yöntemi)
  function karistir(dizi) {
    const d = dizi.slice();
    for (let i = d.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = d[i]; d[i] = d[j]; d[j] = t;
    }
    return d;
  }

  return { baslat: baslat, ac: ac, tamam: tamam, simdiki: function () { return simdiki; }, cumleKur: cumleKur, sorular: sorular };
})();
