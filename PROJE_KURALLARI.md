# MAKİNE ŞEHRİ — Proje Kuralları ve Durum

Bu dosyayı her yeni sohbetin ya da yapay zekâ oturumunun başında ver:
"Önce PROJE_KURALLARI.md dosyasını oku, sonra şu görevi yap: ..."
Son güncelleme: 1 Aralık 2026 (akşam)

---

## 1. Proje nedir
- 9. sınıf MEB Matematik, 2. Tema "Nicelikler ve Değişimler" (MAT.9.2.1, MAT.9.2.2, MAT.9.2.3) için etkileşimli, oyunlaştırılmış fonksiyon öğretim sitesi. **Sadece 9. sınıf.** 10. sınıf, proje devam ederse sonra eklenecek.
- Ekip: Esra ve Caner. Kodu yapay zekâ yazıyor, ekip yerleştiriyor, test ediyor ve GitHub'a gönderiyor.
- Proje sergiye çıkacak. Hedef kitle herkes: Matematik bilmeyen 60 yaşında bir girişimci de, 17 yaşında bir resim öğrencisi de anlayabilmeli ve eğlenebilmeli.
- Ana fikir: **Fonksiyon bir makinedir.** Sayı girer, kurala göre işlenir, sayı çıkar. Ana sayfa 7 duraklı bir şehir haritası. Biten durak yanar, sıradaki durak ve bir oyun açılır.
- GitHub: `esrafazlioglu2919-boop/makine-sehri` (private). Eski `yemath` projesiyle kod bağı yoktur.

## 2. Şu anki durum
**Bitti:**
- Ana sayfa: şehir haritası, ilerleme çubuğu, oyun kartları (`index.html`, `css/harita.css`)
- Tema: Kuzey Işığı paleti (`css/tema.css`)
- İlerleme sistemi: dişli, günlük seri, rozet, kilit, sergi modu (`js/ilerleme.js`)
- Ortak parçalar: animasyonlu makine (`js/makine.js`), adım sistemi + cümle kurma + soru motoru (`js/bolum.js`), durak sayfası görünüşü (`css/bolum.css`)
- **Durak 0 tamamen bitti** (`bolumler/bolum-0.html`): ~25 sn hikâye animasyonu → 1) Makine nasıl çalışır? (kuralı açık "+5" makinesi, işlem izi 7 → +5 → 12) → 2) Gizli kuralı bul (dedektif ipuçları: ardışık sayılarla artış = katsayı, 0 ile sabit terim; sürgülerle kuralı kurup 0–6 arası sınama) → 3) Kelime kilidi (Neden f?, f(x) gösterimi, girdi/çıktı önce günlük dille sonra terimle, katsayı/sabit terim, günlük hayat formülleri) → 4) Fonksiyon mu? (6 kart) → 5) Kanıt (kural ekranda yazılı, sayı seç, iki adımda hesapla, makineyle karşılaştır) → 6) 6 soru. Yeni duraklar için ÖRNEK SAYFA budur.
- **Makine Ustası oyunu bitti** (`oyunlar/makine-ustasi.html`): Siparişe göre parçaları (×3, +4, −2…) makineye takıp çalıştırma. Turlar her seferinde bilgisayarca ÜRETİLİR ve çözülebilirliği kontrol edilir. Kolay 4 tur (1 parça, 1 sipariş), Orta 7 tur (2 parça, sıra önemli), Zor 10 tur (3 parça). Orta, Kolay bitince; Zor, Orta bitince açılır. İpucu ve Turu atla düğmeleri var. Tur SADECE bütün siparişler tutunca geçer. Yeni oyunlar için ÖRNEK SAYFA budur.
- Durak 0'daki gizli kural her ziyaretçide rastgele: 2 katı + 1, 3 katı + 1, 2 katı + 3, 3 katı + 2 (ezber olmasın diye).
- İç sayfalarda üst barda otomatik "← Haritaya dön" düğmesi var (`ilerleme.js` ekler). Kullanıcı her sayfadan çıkabilmeli.

**Sırada:**
1. Durak 1 + Hazine Haritası
2. Ortak grafik motoru (`js/grafik.js`), Durak 2 + Sudoku
3. Durak 3 + Hedefi Vur, Durak 4 + Işık Anahtarı, Durak 5 + Seken Top
4. Durak 6, karalama defteri (`defter.html`), test
5. Yedek (süre kalırsa): Tarife Düellosu, ana sayfada 3B makine, sergi tanıtım videosu

Diğer bütün durak ve oyun sayfaları şu an "Yapım aşamasında" yazan geçici sayfalar.

## 3. Duraklar ve oyunlar

| Durak | Konu | Kazanım | Açtığı oyun |
|---|---|---|---|
| 0 Makine nedir | Girdi → kural → çıktı, "fonksiyon" kelimesi | Giriş | Makine Ustası: parçaları takıp siparişe uygun makineyi kur (bulmaca) |
| 1 Makinenin günlüğü | Tablo → nokta → grafik, koordinat düzlemi. "Giren sayıya x diyelim" burada gelir | Giriş | Hazine Haritası: "sağa 3, yukarı 2" ile hazine bul (ilham: Mayın Tarlası) |
| 2 Ayna makinesi | f(x) = x: tanım/görüntü kümesi, artanlık, sıfır, bire birlik | MAT.9.2.1 a, b, h | Fonksiyon Sudokusu 4×4: her satır bire bir eşleme |
| 3 Ayar düğmeleri | g(x) = a·f(x ± r) ± k, sabit fonksiyon (a = 0), taksimetre örneği | MAT.9.2.1 c–g | Hedefi Vur: sürgülerle doğruyu hedeflerden geçir |
| 4 Artı mı eksi mi | İşaret tablosu (x = −b/a), açık/kapalı aralıkta max-min, parçalı fonksiyon (buz deneyi) | MAT.9.2.1 | Işık Anahtarı: doğru eksiden artıya geçtiği anda bas |
| 5 Yansıtıcı makine | ±\|x\|, ±\|ax + b\| ± c, parçalı gösterim, termostat örneği | MAT.9.2.2 | Seken Top: \|ax + b\| + c ile topu V yoldan sektir |
| 6 İki makine yarışı | f(x) = g(x), f(x) < 0, \|f(x)\| < k, tarife karşılaştırma, arz-talep | MAT.9.2.3 | Tarife Düellosu (yedek) |

Liste `js/veri.js` içindedir. Durak/oyun adı değişirse sadece orası değişir.

## 4. Teknik kurallar (KESİN)
- Sadece HTML + CSS + saf JavaScript. Framework YOK (React, Vue, Laravel yok). npm ve derleme adımı YOK.
- Veritabanı YOK. Sunucu tarafı kod YOK. Giriş/kayıt YOK. Herkes misafirdir.
- İlerleme `localStorage` içinde, `ms_ilerleme` anahtarıyla, sadece `js/ilerleme.js` üzerinden yazılır. Sayfalar doğrudan localStorage'a yazmaz.
- Site `index.html`'e çift tıklanınca (sunucusuz, internetsiz) çalışmalı. Bu yüzden `type="module"`, `import`/`export` ve `fetch` KULLANILMAZ. JS dosyaları sırayla `<script src="...">` ile eklenir. Sorular ve veriler JS dosyasında değişken olarak durur.
- CDN YOK. Kütüphaneler ve yazı tipleri `lib/` klasöründe: `lib/gsap.min.js`, `lib/fonts/` (Fredoka, Nunito Sans).
- Three.js gerekirse modülsüz `three.min.js` olan bir sürüm kullanılır (r159 veya öncesi).
- Dokunmatik ekranla çalışmalı: düğmeler en az 48 px, fareye özel olay yok.

**Klasör yapısı:**
```
index.html            -> Şehir haritası (ana sayfa)
bolumler/bolum-0..6.html
oyunlar/makine-ustasi.html, hazine-haritasi.html, sudoku.html, hedefi-vur.html,
        isik-anahtari.html, seken-top.html, tarife-duellosu.html
defter.html           -> (yapılacak) karalama defteri
css/tema.css          -> Bütün renkler ve yazı tipleri. Başka yerde yeni renk TANIMLANMAZ.
css/harita.css        -> Sadece ana sayfa
css/bolum.css         -> Bütün durak sayfalarının ortak görünüşü
css/oyun.css          -> Bütün oyun sayfalarının ortak görünüşü (seviye, yıldız, deneme)
css/yazitipleri.css   -> Gömülü yazı tipleri (tema.css @import ile yükler, elle düzenlenmez)
js/veri.js            -> Duraklar, oyunlar, rozetler, ödül birimi (ODUL)
js/ilerleme.js        -> Ilerleme.xpEkle(n), durakBitir(no), durakAcikMi, oyunAcikMi, oyunSonucu(oyun, seviye, yildiz, disli), oyunEnIyi, sifirla
js/makine.js          -> new Makine(kutu, { kural: fonksiyon, etiket: "?" }).calistir(sayi) -> Promise
js/bolum.js           -> Bolum.baslat(), Bolum.tamam(), Bolum.ac(i), Bolum.cumleKur(...), Bolum.sorular(...)
js/grafik.js          -> (yapılacak) ortak grafik motoru, bütün grafikler bununla çizilir
lib/                  -> gsap.min.js, fonts/
```

**Script sırası (durak sayfalarında):** `lib/gsap.min.js` → `js/veri.js` → `js/ilerleme.js` → `js/makine.js` → `js/bolum.js` → sayfanın kendi kodu.

## 5. Görsel kimlik
- Palet: **Kuzey Işığı.** Aydınlık zemin (#F4F6FF). Köşelerde turkuaz, mor ve pembe aura. Arka planda soluk kareli defter deseni ve yüzen +, ×, =, f(x) sembolleri.
- Vurgu: mor → mavi geçişi (`--vurgu` #7C5CFA, `--vurgu2` #4F8CFF). Başarı: turkuaz → yeşil (`--basari` #22B3A6, `--basari2` #3DD68C). Yazı: lacivert #1B2559.
- Renkler sadece `tema.css`'teki değişkenlerle kullanılır: `var(--vurgu)`, `var(--gecis-vurgu)` gibi.
- Kartlar yarı saydam cam efektli (`.kart`). Düğmeler `.dugme` ve `.dugme.ikincil`.
- Yazı tipleri: başlıklar Fredoka, metinler Nunito Sans.
- Ödül birimi XP DEĞİL, **dişli** (simgesi dişli çark). `js/veri.js` → `ODUL`.

## 6. Dil kuralları (KESİN)
- Önce günlük dil, sonra matematik terimi. Terim, kullanıcı kavramı oyunla bulduktan SONRA "Kelime kilidi açıldı" kartıyla verilir.
- Seviye 9. sınıftır, ilkokul gibi anlatılmaz. Durak 0'ın başında günlük dil (giren / çıkan / kural) kullanılır, kelime kilidinden itibaren f(x) gösterimi, girdi, çıktı, bağımlı/bağımsız değişken kullanılır.
- Hiçbir adım ya da tur kullanıcı görevi yapmadan kendiliğinden geçmez. İlerlemeyi her zaman kullanıcı bir düğmeyle yapar.
- Aynı örnek sürekli tekrar edilmez: Durak 0'daki gizli kural rastgele seçilir, oyun turları her seferinde üretilir.
- Bir ekranda en fazla 2–3 kısa cümle açıklama. Uzun paragraf yasak.
- Türkçe karakterler doğru yazılır (ı, ğ, ş, ç, ö, ü, İ). Ton samimi ama sade, abartılı övgü yok.

## 7. Müfredat kuralları (KESİN)
- 9. sınıfta ÖRTENLİK ve TEKLİK-ÇİFTLİK anlatılmaz.
- Fonksiyon keyfî kümelerle (ok diyagramı, soyut küme) tanımlanmaz. Grafikten ve gerçek hayat durumundan başlanır.
- Dönüşümler g(x) = a·f(x ± r) ± k: önce sadece k, sonra sadece r, sonra a, en son hepsi birlikte.
- a = 0 durumu "sabit fonksiyon" olarak adlandırılır.
- h(x) = ax + b'nin işareti, x = −b/a noktasına göre ayrılmış işaret tablosuyla gösterilir.
- Her durak sayfasının en üstünde HTML yorumu olarak kazanım kodu yazılır: `<!-- MAT.9.2.1.c, MAT.9.2.1.ç -->`
- Matematik içeriği yazılınca örnekler kontrol edilir: Grafik, tablo ve cebirsel ifade birbirini tutmalı.

## 8. Her durağın sabit akışı (bolum-0.html'deki gibi)
0. **Hikâye (numarasız, `class="adim ek"`):** Kısa, kendi kendine oynayan GSAP animasyonu. Konuyu günlük hayattan bir sahneyle açar. Atla / Tekrar izle düğmeleri.
1. **Keşfet:** Soru yok, makine veya grafikle oynanır.
2. **Dene:** Sürgüyle değer değiştirilir, sonuç canlı görülür.
3. **Kelime kilidi:** Kavramın adı verilir.
4. **Pekiştirme oyunu:** Kavramı kullandıran kısa bir etkinlik (Durak 0'da "Fonksiyon mu?" kart ayırma). `Bolum.cumleKur` hâlâ kullanılabilir ama ekip cümle kurmayı zayıf buldu, mümkünse daha etkileşimli bir şey seçilir.
5. **Kanıt:** Grafikte ya da denenmemiş bir sayıyla doğrulama.
6. **5 soru:** `Bolum.sorular`. İlk denemede doğru cevap +10 dişli, yanlışta ipucu.
- **Bitiş:** `Ilerleme.durakBitir(no)` → +50 dişli, sıradaki durak ve oyun açılır, konfeti.
- Her adımın görevi bitince `Bolum.tamam()` çağrılır ve "Devam" düğmesi açılır.
- Üstte "← Önceki / Sonraki →" düğmeleri ve tıklanabilir adım noktaları var (`bolum.js` otomatik ekler). Sunum yaparken adımlar çözülmeden gezilebilir. Bitiş ekranına sadece sorular bitirilerek gidilir.

## 9. Oyunlaştırma
- Dişli, günlük seri (aynı tarayıcıda), rozetler, kilitler. Sıralama/lig YOK.
- Seri: Son aktif gün dün ise +1, bugün ise değişmez, daha eskiyse 1.
- Oyunlar ezbere dönmemeli ve eğlenceli olmalı: açılır kutudan cevap seçtirmek yerine tıklama, takma, sürükleme gibi elle yapılan işler tercih edilir. Her oyunun 3 seviyesi var. Seviye 2 ve 3, sonraki duraklar bitince açılır. Yıldız: az denemede 3, orta 2, çok 1. Dişli = yıldız × 10.
- Karalama defteri (yapılacak): Her soruda "Deftere taşı" düğmesi, soruyu `defter.html` sayfasına taşır. Kalem, silgi, renk, geri al, kareli zemin, PNG indir.

## 10. Sergi modu
- Adres sonuna `?sergi=1` eklenince açılır. 120 saniye dokunulmazsa ilerleme silinir, ana sayfaya dönülür. `?sergi=0` ile kapanır.

## 11. Yapay zekâdan beklenen
- Bir görevde sadece istenen dosyalara dokun. Başka dosyayı değiştirmen gerekiyorsa önce söyle.
- Yeni durak/oyun yazarken var olan ortak dosyaları kullan (`makine.js`, `bolum.js`, `bolum.css`). Aynı işi yapan yeni kod yazma.
- Kod bitince şunları yaz: hangi dosyaları değiştirdin, nasıl test edeceğim, bilinen eksikler neler.
- Kod içinde Türkçe açıklama yorumları olsun. Ekip kodu okuyup anlayabilmeli.
- Ekip terminal yerine Antigravity'nin Source Control panelini kullanıyor. Git adımlarını buna göre anlat.
