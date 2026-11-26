# MAKİNE ŞEHRİ — Proje Kuralları (Yapay zekâ için)

Bu dosyayı her yeni oturumun başında yapay zekâya ver: "Önce PROJE_KURALLARI.md dosyasını oku, sonra şu görevi yap: ..."

## 1. Proje nedir
- 9. sınıf MEB Matematik, 2. Tema "Nicelikler ve Değişimler" (MAT.9.2.1, MAT.9.2.2, MAT.9.2.3) için etkileşimli, oyunlaştırılmış öğretim sitesi.
- Hedef kitle: Sergideki herkes. Matematik bilmeyen 60 yaşında bir girişimci de, 17 yaşında bir resim öğrencisi de anlayabilmeli.
- Tema: "Makine Şehri". Her fonksiyon bir makinedir: içine sayı girer, kurala göre işlenir, sayı çıkar. Her bölüm şehirde bir duraktır. Biten durak haritada yanar.

## 2. Teknik kurallar (KESİN)
- Sadece HTML + CSS + saf JavaScript. Framework yok (React, Vue, Laravel yok). Derleme adımı yok (npm build yok).
- Veritabanı YOK. Sunucu tarafı kod YOK. Giriş/kayıt YOK. Herkes misafirdir.
- İlerleme, XP, seri, rozet, kilitler ve defter sayfaları `localStorage` içinde tutulur. Tüm anahtarlar `ms_` ile başlar. Tek bir yardımcı dosya kullanılır: `js/ilerleme.js`.
- Ücretsiz kütüphaneler: Three.js (sadece ana sayfadaki 3B makine), GSAP (animasyon). İkisi de `lib/` klasörüne indirilir, CDN kullanılmaz. Site internetsiz çalışmalıdır.
- Site, index.html dosyasına çift tıklanınca da (sunucusuz, internetsiz) çalışmalıdır. Bu yüzden `type="module"`, `import`/`export` ve `fetch` KULLANILMAZ. Tüm JS dosyaları sırayla `<script src="...">` ile eklenir. Sorular ve içerik verisi JSON dosyasında değil, JS dosyasında değişken olarak durur (örnek: `js/sorular.js` içinde `const SORULAR = [...]`).
- Yazı tipleri (Fredoka, Nunito Sans) `lib/fonts/` klasörüne indirilir ve `@font-face` ile yerelden yüklenir.
- Three.js gerekirse modül gerektirmeyen `three.min.js` dosyası olan bir sürüm kullanılır (r159 veya öncesi).
- Grafikler `js/grafik.js` içindeki ortak çizim motoruyla, `<canvas>` üzerinde çizilir. Her sayfa bu motoru kullanır, kendi grafik kodunu yazmaz.
- Klasör yapısı:
  ```
  index.html            -> Şehir haritası (ana sayfa)
  bolumler/bolum-0.html ... bolum-6.html
  oyunlar/kural-avcisi.html, hazine-haritasi.html, sudoku.html, hedefi-vur.html, isik-anahtari.html, seken-top.html, tarife-duellosu.html (yedek)
  defter.html
  css/tema.css          -> Tüm renkler ve yazı tipleri burada
  js/ilerleme.js  js/grafik.js  js/makine.js  js/sorular.js
  lib/                  -> three.min.js, gsap.min.js
  ```
- Her yeni sayfa `css/tema.css` dosyasını kullanır. Sayfa içinde yeni renk tanımlanmaz.
- Dokunmatik ekranla çalışmalıdır: düğmeler en az 48 px, fareye özel olay yok (pointer olayları kullanılır).

## 3. Dil kuralları (KESİN)
- Önce günlük dil, sonra matematik terimi. Bir terim ilk kez, kullanıcı kavramı oyunla bulduktan SONRA verilir. Bunun için "Kelime kilidi açıldı" kartı kullanılır.
  - Örnek: Önce "giren sayı / çıkan sayı", sonra "Bu giren sayıya kısaca x diyelim."
- Bir ekranda en fazla 2 kısa cümle açıklama olur. Uzun paragraf yasak.
- Türkçe karakterler doğru yazılır (ı, ğ, ş, ç, ö, ü, İ).

## 4. Müfredat kuralları (KESİN)
- 9. sınıfta ÖRTENLİK ve TEKLİK-ÇİFTLİK anlatılmaz.
- Fonksiyon keyfî kümelerle (ok diyagramı, soyut küme) tanımlanmaz. Grafikten ve gerçek hayat durumundan başlanır.
- Dönüşümler g(x) = a·f(x ± r) ± k biçimindedir. Önce sadece k, sonra sadece r, sonra a, en son hepsi birlikte işlenir.
- a = 0 durumu "sabit fonksiyon" olarak adlandırılır.
- h(x) = ax + b fonksiyonunun işareti x = −b/a noktasına göre ayrılmış işaret tablosuyla gösterilir.
- Her ders sayfasının en üstünde HTML yorum satırı olarak kazanım kodu yazılır. Örnek: `<!-- MAT.9.2.1.c, MAT.9.2.1.ç -->`

## 5. Her bölümün sabit akışı
1. Keşfet: Soru yok, makine veya grafikle oynanır.
2. Dene: Sürgüyle değer değiştirilir, sonuç canlı görülür.
3. Kelime kilidi: Kavramın adı verilir.
4. Kendi cümlen: Kullanıcı kuralı kelime bloklarını sürükleyerek cümle kurar.
5. Kanıt: Grafik üzerinde doğrulama veya ispat adımlarını sıralama.
6. 5 soru: Her doğru +10 XP. Bölüm bitince harita durağı yanar, sıradaki bölüm ve oyun açılır.

## 6. Oyunlaştırma
- XP, günlük seri (aynı tarayıcıda), rozetler, kilitler. Sıralama/lig YOK.
- Seri mantığı: son aktif gün dün ise seri +1, bugün ise değişmez, daha eskiyse seri 1 olur. Tarih yerel saatle hesaplanır.
- Her soruda "Deftere taşı" düğmesi vardır. Soru metnini `defter.html` sayfasının üstüne kart olarak taşır.

## 7. Sergi modu
- Adres sonuna `?sergi=1` eklenince: tam ekran düğmesi görünür, 120 saniye dokunulmazsa ilerleme silinir ve ana sayfaya dönülür.

## 8. Yapay zekâdan beklenen
- Bir görevde sadece istenen dosyalara dokun. Diğer dosyaları değiştirmen gerekiyorsa önce söyle.
- Kod bittikten sonra şunları yaz: hangi dosyaları değiştirdin, sayfayı nasıl test edeceğim, bilinen eksikler neler.
- Matematik içeriği yazdığında örnekleri kontrol et: grafik ile cebirsel ifade birbirini tutmalı.
