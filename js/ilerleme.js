/* =========================================================
   İLERLEME.JS — XP, seri, rozet ve kilit sistemi
   Veritabanı yok: her şey tarayıcının hafızasında (localStorage) "ms_ilerleme"
   anahtarıyla tek bir kayıt olarak durur.
   Bütün sayfalar bu dosyayı kullanır. Örnek:
     Ilerleme.xpEkle(10);          -> 10 XP ekler
     Ilerleme.durakBitir(0);       -> Durak 0'ı bitmiş sayar, Durak 1'i açar
     Ilerleme.durakAcikMi(3);      -> Durak 3 açık mı? (true / false)
   Bu dosyadan önce veri.js eklenmiş olmalı (ROZETLER oradan okunur).
   ========================================================= */

// Durak sayfası hazır mı? (veri.js'te hazir: false ise "Yakında")
function durakHazir(no) { const d = DURAKLAR[no]; return !!(d && d.hazir); }
// Oyunun ait olduğu durak
function oyununDuragi(anahtar) { return DURAKLAR.find(function (d) { return d.oyunlar.indexOf(anahtar) > -1; }); }

const Ilerleme = (function () {
  const ANAHTAR = "ms_ilerleme";

  // Hiç kayıt yokken kullanılacak başlangıç hâli
  function bosKayit() {
    return {
      xp: 0,
      bitenler: [],        // bitirilen durak numaraları, örnek: [0, 1]
      seri: 0,             // kaç gündür üst üste çalışılıyor
      enUzunSeri: 0,
      sonAktifGun: null,   // "2026-11-26" biçiminde
      rozetler: [],        // kazanılan rozet id'leri
      oyunlar: {}          // oyunlardaki en iyi sonuçlar, örnek: { "kural-avcisi": { "1": 3, "2": 2 } } (seviye: yıldız)
    };
  }

  // Kaydı hafızadan oku. Hafıza bozuksa veya kapalıysa boş kayıtla devam et.
  function oku() {
    try {
      const ham = localStorage.getItem(ANAHTAR);
      return ham ? Object.assign(bosKayit(), JSON.parse(ham)) : bosKayit();
    } catch (e) {
      return bosKayit();
    }
  }

  // Kaydı hafızaya yaz
  function yaz(kayit) {
    try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch (e) { /* hafıza kapalıysa sessizce geç */ }
  }

  // Bugünün tarihini yerel saatle "YYYY-AA-GG" biçiminde verir
  function gunMetni(tarih) {
    const y = tarih.getFullYear();
    const a = String(tarih.getMonth() + 1).padStart(2, "0");
    const g = String(tarih.getDate()).padStart(2, "0");
    return y + "-" + a + "-" + g;
  }
  function bugun() { return gunMetni(new Date()); }
  function dun() { const t = new Date(); t.setDate(t.getDate() - 1); return gunMetni(t); }

  // Seri kuralı: son aktif gün dün ise +1, bugün ise değişmez, daha eskiyse 1'den başlar.
  // Bir şey yapıldığında (XP kazanıldığında) çağrılır.
  function seriGuncelle(kayit) {
    const b = bugun();
    if (kayit.sonAktifGun === b) return;
    kayit.seri = (kayit.sonAktifGun === dun()) ? kayit.seri + 1 : 1;
    kayit.sonAktifGun = b;
    if (kayit.seri > kayit.enUzunSeri) kayit.enUzunSeri = kayit.seri;
  }

  // Kazanılan yeni rozetleri ekler, yeni kazanılanların listesini döner
  function rozetKontrol(kayit) {
    const yeniler = [];
    ROZETLER.forEach(function (r) {
      if (kayit.rozetler.indexOf(r.id) === -1 && r.kosul(kayit)) {
        kayit.rozetler.push(r.id);
        yeniler.push(r);
      }
    });
    return yeniler;
  }

  // Bir değişiklik yapıldıktan sonra diğer parçalara (üst bar gibi) haber verir
  function haberVer(yeniRozetler) {
    document.dispatchEvent(new CustomEvent("ilerleme-degisti", { detail: { yeniRozetler: yeniRozetler || [] } }));
  }

  return {
    // Tüm kaydı okumak için (sadece okuma)
    durum: function () { return oku(); },

    // Ekranda gösterilecek seri: son aktif gün dünden eskiyse seri bozulmuştur, 0 gösterilir
    gorunenSeri: function () {
      const k = oku();
      return (k.sonAktifGun === bugun() || k.sonAktifGun === dun()) ? k.seri : 0;
    },

    xpEkle: function (miktar) {
      const k = oku();
      k.xp += miktar;
      seriGuncelle(k);
      const yeni = rozetKontrol(k);
      yaz(k);
      haberVer(yeni);
    },

    // Durak bitince: 50 XP verir, durağı bitenlere ekler (sıradaki durak ve oyun böylece açılır)
    durakBitir: function (no) {
      if (!durakHazir(no)) return;   // "Yakında" olan durak bitirilemez
      const k = oku();
      if (k.bitenler.indexOf(no) === -1) {
        k.bitenler.push(no);
        k.xp += 50;
      }
      seriGuncelle(k);
      const yeni = rozetKontrol(k);
      yaz(k);
      haberVer(yeni);
    },

    durakBittiMi: function (no) { return durakHazir(no) && oku().bitenler.indexOf(no) !== -1; },
    durakHazirMi: function (no) { return durakHazir(no); },
    // Gerçekten bitmiş (sayfası hazır) durak sayısı: ilerleme çubuğu bunu gösterir
    bitenSayisi: function () { return oku().bitenler.filter(durakHazir).length; },

    // Durak 0 hep açık. Diğerleri, bir önceki durak bitmişse açık.
    durakAcikMi: function (no) { return no === 0 || this.durakBittiMi(no - 1); },

    // Oyun, ait olduğu durak hazırsa açıktır (durağı bitirmek gerekmez)
    oyunAcikMi: function (oyunAnahtari) {
      // Oyunlar duraklara bağlı değil: Durağın sayfası hazırsa oyunu herkes oynayabilir
      const durak = oyununDuragi(oyunAnahtari);
      return durak ? durakHazir(durak.no) : false;
    },

    // Bir oyun bitince nereye gidilir? Aynı duraktaki sıradaki oyun; yoksa sıradaki (hazır) durak; yoksa harita.
    // Dönen: { ad, sayfa (bulunduğun klasöre göre "../" ile), tur: "oyun" | "durak" | "harita" }
    sonrakiAdim: function (oyunAnahtari) {
      const durak = oyununDuragi(oyunAnahtari);
      if (durak) {
        const i = durak.oyunlar.indexOf(oyunAnahtari);
        if (i + 1 < durak.oyunlar.length) {
          const o = OYUNLAR[durak.oyunlar[i + 1]];
          return { ad: o.ad + " (" + o.konu + ")", sayfa: "../" + o.sayfa, tur: "oyun" };
        }
        const d = DURAKLAR[durak.no + 1];
        if (d && d.hazir) return { ad: "Durak " + d.no + ": " + d.ad, sayfa: "../" + d.sayfa, tur: "durak" };
      }
      return { ad: "Haritaya dön", sayfa: "../index.html", tur: "harita" };
    },

    // Oyun bitince çağrılır: o seviyedeki en iyi yıldız sayısını saklar, dişli ekler
    oyunSonucu: function (oyunAnahtari, seviye, yildiz, disli) {
      const k = oku();
      k.oyunlar[oyunAnahtari] = k.oyunlar[oyunAnahtari] || {};
      const onceki = k.oyunlar[oyunAnahtari][seviye] || 0;
      if (yildiz > onceki) k.oyunlar[oyunAnahtari][seviye] = yildiz;
      k.xp += disli || 0;
      seriGuncelle(k);
      const yeni = rozetKontrol(k);
      yaz(k);
      haberVer(yeni);
    },

    // Bir oyunun bir seviyesindeki en iyi yıldız sayısı (hiç oynanmadıysa 0)
    oyunEnIyi: function (oyunAnahtari, seviye) {
      const o = oku().oyunlar[oyunAnahtari];
      return (o && o[seviye]) || 0;
    },

    // Her şeyi siler (sergi modunda ve test için)
    sifirla: function () {
      try { localStorage.removeItem(ANAHTAR); } catch (e) {}
      haberVer();
    }
  };
})();


/* ---------------------------------------------------------
   ÜST BAR: Sayfada id="xp", id="seri", id="rozet" olan yerleri doldurur.
   Her değişiklikte kendini yeniler.
   --------------------------------------------------------- */
function ustBariGuncelle() {
  const k = Ilerleme.durum();
  const xp = document.getElementById("xp");
  const seri = document.getElementById("seri");
  const rozet = document.getElementById("rozet");
  if (xp) xp.innerHTML = ODUL.ikon + k.xp + " " + ODUL.ad;
  if (seri) seri.textContent = "Seri: " + Ilerleme.gorunenSeri() + " gün";
  if (rozet) rozet.textContent = "Rozet: " + k.rozetler.length + " / " + ROZETLER.length;
}

/* Ekranın altında kısa bir mesaj gösterir. Örnek: bildirimGoster("Durak açıldı!") */
function bildirimGoster(metin) {
  let kutu = document.querySelector(".bildirim");
  if (!kutu) {
    kutu = document.createElement("div");
    kutu.className = "bildirim";
    document.body.appendChild(kutu);
  }
  kutu.textContent = metin;
  kutu.classList.add("gorunur");
  clearTimeout(kutu._zamanlayici);
  kutu._zamanlayici = setTimeout(function () { kutu.classList.remove("gorunur"); }, 2500);
}

document.addEventListener("ilerleme-degisti", function (e) {
  ustBariGuncelle();
  // Yeni rozet kazanıldıysa haber ver
  e.detail.yeniRozetler.forEach(function (r) { bildirimGoster("Yeni rozet: " + r.ad); });
});
document.addEventListener("DOMContentLoaded", ustBariGuncelle);

/* İç sayfalarda (bolumler/ ve oyunlar/) üst bara "← Haritaya dön" düğmesi ekler.
   Böylece kullanıcı her an çıkabilir. */
document.addEventListener("DOMContentLoaded", function () {
  if (!/\/(bolumler|oyunlar)\//.test(location.pathname.replace(/\\/g, "/"))) return;
  const bar = document.querySelector(".ust-bar");
  if (!bar || bar.querySelector(".geri-don")) return;
  const a = document.createElement("a");
  a.className = "geri-don";
  a.href = "../index.html";
  a.innerHTML = "<span aria-hidden=\"true\">←</span> Haritaya dön";
  const sol = document.createElement("div");
  sol.className = "ust-sol";
  bar.insertBefore(sol, bar.firstChild);
  sol.appendChild(a);
  sol.appendChild(bar.querySelector(".logo"));
});


/* ---------------------------------------------------------
   OYUN ZİNCİRİ: Seviye sonu kartına "Sıradaki: …" düğmesi koyar.
   Aynı durağın oyunları peş peşe oynansın diye (Eşini Bul → Ayna Avcısı → Artan 2048 → Durak 3).
   siradakiYolGoster(kap, "eslestirme", ana): kap = düğme satırı. ana true ise büyük (birincil) düğme olur.
   siradakiYolGizle(kap): tur sonlarında gizlemek için.
   --------------------------------------------------------- */
function siradakiYolGoster(kap, oyunAnahtari, ana) {
  const s = Ilerleme.sonrakiAdim(oyunAnahtari);
  let a = kap.querySelector(".siradaki-yol");
  if (!a) { a = document.createElement("a"); kap.appendChild(a); }
  a.className = "dugme siradaki-yol" + (ana ? "" : " ikincil");
  a.style.cssText = "text-decoration:none;display:inline-flex;align-items:center";
  a.href = s.sayfa;
  a.textContent = s.tur === "harita" ? "Haritaya dön" : "Sıradaki: " + s.ad + " →";
  a.hidden = false;
  return s;
}
function siradakiYolGizle(kap) { const a = kap.querySelector(".siradaki-yol"); if (a) a.hidden = true; }

/* ---------------------------------------------------------
   SERGİ MODU: Adresin sonuna ?sergi=1 eklenirse çalışır.
   120 saniye kimse dokunmazsa ilerleme silinir, ana sayfaya dönülür.
   Bir kez açılınca sayfa değişse de açık kalır (sessionStorage).
   --------------------------------------------------------- */
(function sergiModu() {
  try {
    if (new URLSearchParams(location.search).get("sergi") === "1") sessionStorage.setItem("ms_sergi", "1");
    if (new URLSearchParams(location.search).get("sergi") === "0") sessionStorage.removeItem("ms_sergi");
    if (sessionStorage.getItem("ms_sergi") !== "1") return;
  } catch (e) { return; }

  const BEKLEME = 120 * 1000;
  let zamanlayici;
  function sayaciBaslat() {
    clearTimeout(zamanlayici);
    zamanlayici = setTimeout(function () {
      Ilerleme.sifirla();
      // Ana sayfanın yolu: bolumler/ veya oyunlar/ içindeysek bir üst klasör
      const icerde = /\/(bolumler|oyunlar)\//.test(location.pathname);
      location.href = icerde ? "../index.html" : "index.html";
    }, BEKLEME);
  }
  ["pointerdown", "keydown", "wheel"].forEach(function (olay) {
    document.addEventListener(olay, sayaciBaslat, { passive: true });
  });
  sayaciBaslat();
})();
