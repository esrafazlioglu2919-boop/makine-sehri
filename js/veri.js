/* =========================================================
   VERİ.JS — Durakların ve oyunların listesi
   Haritada ne görüneceği buradan okunur.
   Yeni durak/oyun eklemek ya da adını değiştirmek için sadece burayı düzenle.
   ========================================================= */

const DURAKLAR = [
  // no: durak numarası | ad: haritada yazan isim | oyun: bu durak bitince açılan oyun
  // kazanim: MEB kazanım kodu | sayfa: durağın dosyası | x, y: haritadaki konumu
  { no: 0, ad: "Makine nedir",      oyun: "kural-avcisi",    kazanim: "Giriş",     sayfa: "bolumler/bolum-0.html", x: 110,  y: 450 },
  { no: 1, ad: "Makinenin günlüğü", oyun: "hazine-haritasi", kazanim: "Giriş",     sayfa: "bolumler/bolum-1.html", x: 350,  y: 270 },
  { no: 2, ad: "Ayna makinesi",     oyun: "sudoku",          kazanim: "MAT.9.2.1", sayfa: "bolumler/bolum-2.html", x: 590,  y: 450 },
  { no: 3, ad: "Ayar düğmeleri",    oyun: "hedefi-vur",      kazanim: "MAT.9.2.1", sayfa: "bolumler/bolum-3.html", x: 830,  y: 270 },
  { no: 4, ad: "Artı mı eksi mi",   oyun: "isik-anahtari",   kazanim: "MAT.9.2.1", sayfa: "bolumler/bolum-4.html", x: 1070, y: 450 },
  { no: 5, ad: "Yansıtıcı makine",  oyun: "seken-top",       kazanim: "MAT.9.2.2", sayfa: "bolumler/bolum-5.html", x: 1310, y: 270 },
  { no: 6, ad: "İki makine yarışı", oyun: "tarife-duellosu", kazanim: "MAT.9.2.3", sayfa: "bolumler/bolum-6.html", x: 1550, y: 450 }
];

const OYUNLAR = {
  // anahtar: oyunun kısa adı (DURAKLAR'daki "oyun" alanıyla aynı olmalı)
  "kural-avcisi":    { ad: "Kural Avcısı",       aciklama: "Gizli makinenin kuralını en az denemede bul.",      sayfa: "oyunlar/kural-avcisi.html" },
  "hazine-haritasi": { ad: "Hazine Haritası",    aciklama: "\"Sağa 3, yukarı 2\" ipuçlarıyla hazineyi bul.",    sayfa: "oyunlar/hazine-haritasi.html" },
  "sudoku":          { ad: "Fonksiyon Sudokusu", aciklama: "Her satır bire bir: aynı çıkan iki kez olamaz.",     sayfa: "oyunlar/sudoku.html" },
  "hedefi-vur":      { ad: "Hedefi Vur",         aciklama: "Düğmelerle doğruyu bütün hedeflerden geçir.",       sayfa: "oyunlar/hedefi-vur.html" },
  "isik-anahtari":   { ad: "Işık Anahtarı",      aciklama: "Doğru eksiden artıya geçtiği anda bas.",            sayfa: "oyunlar/isik-anahtari.html" },
  "seken-top":       { ad: "Seken Top",          aciklama: "Topu V biçimli yoldan sektirip sepete sok.",        sayfa: "oyunlar/seken-top.html" },
  "tarife-duellosu": { ad: "Tarife Düellosu",    aciklama: "Hangi tarife ne zaman daha ucuz?",                  sayfa: "oyunlar/tarife-duellosu.html" }
};

const ROZETLER = [
  // kosul: ilerleme bilgisini (i) alır, rozet kazanıldıysa true döner
  { id: "ilk-makine", ad: "İlk makine",   kosul: function (i) { return i.bitenler.length >= 1; } },
  { id: "uc-gun",     ad: "3 günlük seri", kosul: function (i) { return i.enUzunSeri >= 3; } },
  { id: "yari-yol",   ad: "Yarı yol",      kosul: function (i) { return i.bitenler.length >= 4; } },
  { id: "sehir",      ad: "Şehir kuruldu", kosul: function (i) { return i.bitenler.length >= 7; } }
];
