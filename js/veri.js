/* =========================================================
   VERİ.JS — Durakların ve oyunların listesi
   Haritada ne görüneceği buradan okunur.
   Yeni durak/oyun eklemek ya da adını değiştirmek için sadece burayı düzenle.
   ========================================================= */

/* Ödül birimi: üst barda ve bildirimlerde görünen puanın adı ve simgesi.
   Adı değiştirmek için sadece burayı değiştir. */
const ODUL = {
  ad: "dişli",
  ikon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9.6" y="0.8" width="4.8" height="6" rx="1.2" transform="rotate(0 12 12)"/><rect x="9.6" y="0.8" width="4.8" height="6" rx="1.2" transform="rotate(45 12 12)"/><rect x="9.6" y="0.8" width="4.8" height="6" rx="1.2" transform="rotate(90 12 12)"/><rect x="9.6" y="0.8" width="4.8" height="6" rx="1.2" transform="rotate(135 12 12)"/><rect x="9.6" y="0.8" width="4.8" height="6" rx="1.2" transform="rotate(180 12 12)"/><rect x="9.6" y="0.8" width="4.8" height="6" rx="1.2" transform="rotate(225 12 12)"/><rect x="9.6" y="0.8" width="4.8" height="6" rx="1.2" transform="rotate(270 12 12)"/><rect x="9.6" y="0.8" width="4.8" height="6" rx="1.2" transform="rotate(315 12 12)"/><circle cx="12" cy="12" r="7.6"/><circle cx="12" cy="12" r="3.2" fill="#fff"/></svg>'
};

const DURAKLAR = [
  // no: durak numarası | ad: haritada yazan isim | hazir: sayfası yapıldı mı (false ise "Yakında", bitirilemez)
  // oyunlar: bu durak bitince açılan oyunlar, OYNANACAKLARI SIRAYLA (bir oyun bitince sıradakine geçilir)
  // ipucu: ana sayfada, durak bitince oyunların altında görünen "Hatırla" notu
  // kazanim: MEB kazanım kodu | sayfa: durağın dosyası | x, y: haritadaki konumu
  { no: 0, ad: "Makine nedir",      hazir: true,  oyunlar: ["makine-ustasi"],   kazanim: "Giriş",     sayfa: "bolumler/bolum-0.html", x: 110,  y: 450,
    ipucu: "Fonksiyon bir makinedir: Girdi alır, kurala göre tek bir çıktı verir. f(x) = 2x + 1'de 2 katsayı, 1 sabit terim." },
  { no: 1, ad: "Makinenin günlüğü", hazir: true,  oyunlar: ["hazine-haritasi"], kazanim: "Giriş",     sayfa: "bolumler/bolum-1.html", x: 350,  y: 270,
    ipucu: "(x, y) noktasında önce x kadar sağa ya da sola, sonra y kadar yukarı ya da aşağı gidilir. Makinenin noktaları (x, f(x)) bir doğru üzerinde dizilir." },
  { no: 2, ad: "Ayna makinesi",     hazir: true,  oyunlar: ["eslestirme", "ayna-avcisi", "artan-2048"], kazanim: "MAT.9.2.1", sayfa: "bolumler/bolum-2.html", x: 590, y: 450,
    ipucu: "f(x) = x referans fonksiyondur: Her noktasında x = y. Artandır, sıfırı x = 0, x < 0 iken negatif, x > 0 iken pozitif. Bire birdir: Farklı girdi, farklı çıktı." },
  { no: 3, ad: "Ayar düğmeleri",    hazir: true,  oyunlar: ["hedefi-vur"],      kazanim: "MAT.9.2.1", sayfa: "bolumler/bolum-3.html", x: 830,  y: 270,
    ipucu: "g(x) = a · f(x − r) + k: k yukarı-aşağı, r sağa-sola öteler (x − 2 sağa!), a eğimdir. a < 0 ise azalan, a = 0 ise sabit fonksiyon. Sadeleşince f(x) = ax + b." },
  { no: 4, ad: "Artı mı eksi mi",   hazir: true,  oyunlar: ["isik-anahtari"],   kazanim: "MAT.9.2.1", sayfa: "bolumler/bolum-4.html", x: 1070, y: 450,
    ipucu: "ax + b = 0 → x = −b/a (fonksiyonun sıfırı). a > 0 ise sıfırın solu −, sağı +; a < 0 ise tersi. Azalanda en büyük değer aralığın başında. Parçalı fonksiyonda önce aralığa bak." },
  { no: 5, ad: "Yansıtıcı makine",  hazir: true,  oyunlar: ["seken-top"],       kazanim: "MAT.9.2.2", sayfa: "bolumler/bolum-5.html", x: 1310, y: 270,
    ipucu: "|x| sayının 0'a uzaklığıdır, hiç eksi olmaz: x ≥ 0 ise x, x < 0 ise −x. Grafiği V. a·|x − r| + k'nin tepesi (r, k); a > 0 ise tepe en küçük değer, a < 0 ise en büyük. Bire bir değildir." },
  { no: 6, ad: "İki makine yarışı", hazir: true,  oyunlar: ["tarife-duellosu"], kazanim: "MAT.9.2.3", sayfa: "bolumler/bolum-6.html", x: 1550, y: 450,
    ipucu: "f(x) = g(x) denklemi: iki grafiğin kesişimi. f(x) < g(x) eşitsizliği: f'nin g'nin altında kaldığı aralık. |x − r| = c'nin iki çözümü var (r ± c). |x − r| ≤ c arası, |x − r| > c dışarısıdır." }
];

const OYUNLAR = {
  // anahtar: oyunun kısa adı (DURAKLAR'daki "oyunlar" listesiyle aynı olmalı) | konu: oyunun çalıştırdığı konu
  "makine-ustasi":   { ad: "Makine Ustası",   simge: "×+",    konu: "Kural kurma",          aciklama: "Parçaları tak, siparişe uygun makineyi kur.",          sayfa: "oyunlar/makine-ustasi.html" },
  "hazine-haritasi": { ad: "Hazine Haritası", simge: "(x,y)", konu: "Koordinat düzlemi",    aciklama: "\"Sağa 3, yukarı 2\" ipuçlarıyla hazineyi bul.",       sayfa: "oyunlar/hazine-haritasi.html" },
  "eslestirme":      { ad: "Eşini Bul",       simge: "1:1",   konu: "Bire bir",             aciklama: "Girdileri çıktılarına bağla, bire bir olmayanı yakala.", sayfa: "oyunlar/eslestirme.html" },
  "ayna-avcisi":     { ad: "Ayna Avcısı",     simge: "y=x",   konu: "Referans fonksiyon",   aciklama: "Beliren noktalardan sadece ayna makinesininkileri yakala.", sayfa: "oyunlar/ayna-avcisi.html" },
  "artan-2048":      { ad: "Artan 2048",      simge: "↗",     konu: "Artan fonksiyon",      aciklama: "Taşları birleştir, alt sırayı artan tut.",              sayfa: "oyunlar/artan-2048.html" },
  "hedefi-vur":      { ad: "Hedefi Vur",      simge: "↗",     konu: "a ve b ayarları",      aciklama: "Düğmelerle nişan al, doğruyu bütün balonlardan geçir.",          sayfa: "oyunlar/hedefi-vur.html" },
  "isik-anahtari":   { ad: "Işık Anahtarı",   simge: "±",     konu: "İşaret",               aciklama: "Çıktı işaret değiştirdiği anda, tam sıfırda anahtara bas.",               sayfa: "oyunlar/isik-anahtari.html" },
  "seken-top":       { ad: "Seken Top",       simge: "|x|",   konu: "Mutlak değer",         aciklama: "V yolunun tepesini koy, top altınları toplayıp sepete düşsün.",           sayfa: "oyunlar/seken-top.html" },
  "tarife-duellosu": { ad: "Tarife Düellosu", simge: "=",     konu: "Karşılaştırma",        aciklama: "Eşitlik noktasını bul, her müşteriye ucuz tarifeyi öner.",                     sayfa: "oyunlar/tarife-duellosu.html" }
};

const ROZETLER = [
  // kosul: ilerleme bilgisini (i) alır, rozet kazanıldıysa true döner
  { id: "ilk-makine", ad: "İlk makine",   kosul: function (i) { return i.bitenler.filter(durakHazir).length >= 1; } },
  { id: "uc-gun",     ad: "3 günlük seri", kosul: function (i) { return i.enUzunSeri >= 3; } },
  { id: "yari-yol",   ad: "Yarı yol",      kosul: function (i) { return i.bitenler.filter(durakHazir).length >= 4; } },
  { id: "sehir",      ad: "Şehir kuruldu", kosul: function (i) { return i.bitenler.filter(durakHazir).length >= 7; } }
];
