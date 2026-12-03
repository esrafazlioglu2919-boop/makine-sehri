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

- **Durak 1 bitti** (`bolumler/bolum-1.html`): Yavaş hikâye (sinema bileti → x ekseni → y ekseni → eksen kelimesi → orijin (origo) → neden x ve y (Descartes) → (3, 2) örneği) → 1) Kendi noktanı koy (serbest tıklama, orijinden yol tarifi) → 2) Konum görevleri → 3) Makine çizim yapıyor (çıkan noktayı kullanıcı işaretler; neden düz → doğru/doğrusal) → 4) Kelime kilidi (renkli kartlar: eksen, orijin, sıralı ikili, y = f(x), doğrusal; sabit terim ve katsayı önce taksi örneği, sonra grafik) → 5) Bu nokta makineye ait mi? (numaralı yönerge, listeden ya da en yakın noktaya tıklayarak seçim) → 6) Kanıt (geniş grafik) → 7) İki doğru kesişirse (iki taksi, sonra f ve g kesişimi) → 8) 6 soru.
- Grafikten nokta seçilen yerlerde: büyük grafik, fareyle koordinat gösterimi, aday noktalar varsa `grafik.enYakin()` ile en yakın noktaya yapışan seçim.
- **Hazine Haritası bitti** (`oyunlar/hazine-haritasi.html`): 3 kazma hakkı, yön ipucu. Kolay 4 tur (pozitif), Orta 7 tur (dört bölge), Zor 10 tur (konum fonksiyonla: doğru üzerinde, y eksenini kestiği yer, iki doğrunun kesişimi).
- **Ortak grafik motoru bitti** (`js/grafik.js`): new Grafik(kutu, {xMin, xMax, yMin, yMax, birim}), .nokta(), .dogru(f), .cizgi(), .yazi(), .tikla(cb), .temizle(). Bütün grafikler bununla çizilir.

- **Durak 2 bitti** (`bolumler/bolum-2.html`): Hikâye (ayna → fotokopi → ayna makinesi f(x) = x → noktalar → doğru → "referans" kelimesi) → 1) Ayna makinesini çalıştır (eksi ve ondalıklı sayılar, noktalar grafiğe düşer, x = y) → 2) Kelime kilidi (referans fonksiyon, ℝ, tanım kümesi = otomatın kabul ettiği paralar, görüntü kümesi; grafikte eksenler renkli) → 3) Artan mı? (yokuş, sürgüyle yürüyen nokta) → 4) İşaret ve sıfır (termometre, pozitif/negatif bölge renkli, sıfır, işaret tablosu) → 5) En büyük, en küçük (önce günlük hayat: “12 yaş ve altı” / “12 yaşından küçük”, sayı doğrusunda dolu/boş nokta, kontrol sorusu; sonra grafikte iki sürgüyle aralık, açık aralıkta “Daha da yaklaş” düğmesi 2,9 → 2,99 → 2,999) → 6) Bire bir (okul numarası / doğum ayı, yatay çizgi testi) → 7) Kanıt (x₁, x₂ YOK: önce iki sayıyla dene, sonra a ve b harfleriyle kanıt adımlarını sıraya diz; harf = formdaki boşluk gibi) → 8) 6 soru.
- **Durak 2'nin 3 oyunu var, sırayla oynanır** (`DURAKLAR[2].oyunlar`):
  1. **Eşini Bul** (`oyunlar/eslestirme.html`, bire bir): BAĞLA turu (girdiye, sonra çıktısına tıkla, ok çizilir; dolu çıktıya ikinci ok "Bire bir değil!") ve KARAR turu (hazır ok şeması: bire bir mi? değilse iki ok gelen çıktıyı bul). Sadece Kolay 3 tur + Orta 4 tur (Zor kaldırıldı, kullanıcı sıkıldı).
  2. **Ayna Avcısı** (`oyunlar/ayna-avcisi.html`, referans fonksiyon f(x) = x): Noktalar belirip kaybolur, sadece x = y olanlara tıklanır; tuzaklar (3, 2), (2, −2) gibi. Kolay 30 sn hedef 8 (y = x soluk çizili, yazılar var), Orta 35 sn hedef 10 (doğru gizli), Zor 40 sn hedef 8 (yazılar da gizli; görev her 10 sn değişir: negatif / pozitif / [−2, 3] aralığı). Kendiliğinden başlamaz, "Başla" düğmesi var.
  3. **Artan 2048** (`oyunlar/artan-2048.html`, artan fonksiyon): Klasik 2048. Alt sıra makine: f(kutu sırası) = taş. 4 kutu dolu ve soldan sağa büyüyorsa "Artan ✓", çubuk grafikte gösterilir; değilse nedeni yazılır. Kolay 32, Orta 64, Zor 128 taşı; yıldız artan hamle sayısına göre.
- **Oyun zinciri:** Bir oyunun son seviyesi bitince sonuç kartında büyük "Sıradaki: …" düğmesi çıkar (aynı durağın sıradaki oyunu, sonra sıradaki hazır durak, yoksa harita). Ara seviyelerde de küçük "Sıradaki" düğmesi var. Kod: `Ilerleme.sonrakiAdim(oyun)`, `siradakiYolGoster(kap, oyun, ana)` (ilerleme.js).
- **Hazır olmayan duraklar:** veri.js'te `hazir: false` olan durak haritada soluk ve "Yakında" görünür, bitirilemez, ilerleme çubuğunda sayılmaz (eski test kayıtları da sayılmaz). Yer tutucu sayfalardaki "Test: bu durağı bitir" düğmeleri kaldırıldı. Yeni durak yapılınca `hazir: true` yap.
- **Ana sayfa Oyunlar bölümü:** Bütün oyunlar tek ızgarada, HEP AÇIK (durağı bitirmek gerekmez; sergide doğrudan oynanabilsin). Karta tıklayınca altında bilgi paneli açılır: durak ve konu, "Hatırla" notu (`DURAKLAR[].ipucu`), "Oyna" ve "Önce konuyu öğren / Konuyu tekrar et: Durak N" düğmeleri. `Ilerleme.oyunAcikMi` artık sadece durağın hazır olup olmadığına bakar.

- Örnekler duraklar arasında TEKRAR ETMEZ (taksi Durak 0 ve 1'de kullanıldı; Durak 3'te fidan, soruda mum). Yeni durakta yeni, özgün bir günlük hayat örneği seç.
- **Durak 3 bitti** (`bolumler/bolum-3.html`, `hazir: true`): Hikâye (büyüyen fidan: dikildiğinde 20 cm, haftada 10 cm uzar, cetvel ve boy ekranı → f(x) = 10x + 20 → ayna makinesi → üç ayar düğmesi tek tek döner, doğru kayar/döner) → 1) Yukarı-aşağı (k; herkesin notuna 5 puan; sürgü, tablo, hedef doğru) → 2) Sağa-sola (r; geç başlayan film; f(x − r), eksi işareti sağa götürür) → 3) Eğim (a; 3 görev: dikleştir, ters çevir (azalan), yatay yap (sabit fonksiyon)) → 4) Kelime kilidi (öteleme, eğim, azalan, sabit fonksiyon, f(x) = ax + b) → 5) Hepsi birlikte (3 sürgü, 2 hedef doğru, sadeleştirme gösterilir) → 6) Kanıt (fidan: hafta seç, 10 ile çarp, 20 ekle, nokta doğruya düşer) → 7) 6 soru.
- **Hedefi Vur bitti** (`oyunlar/hedefi-vur.html`): Balonlar hedef doğrunun üstünde; a, r, k düğmeleri (− / + adımcılar), "Ateş!" ile doğru çizilir. Doğru ateşten önce GÖRÜNMEZ, son atış soluk kalır, kaçınca ipucu (eğim yönü/kaydırma). Kolay 3 tur (tek düğme: k, r, a), Orta 4 tur (a + k, bir tur sabit fonksiyon), Zor 5 tur (üç düğme, 3 balon, 2 bomba). Yıldız atış sayısına göre.

- **Durak 4 bitti** (`bolumler/bolum-4.html`): Hikâye (buz deneyi: −8 °C, dakikada +2 → 4. dk 0 °C, buz erirken 3 dk 0 °C'de bekler, sonra dakikada +3; termometre rengi eksi/sıfır/artı; parçalı grafik) → 1) Sıfırı bul (asansör ve bodrum katlar: K(x) = 2x − 4, sürgüyle zemin kata getir; ax + b = 0 → x = −b/a; 2 pratik: gizli doğrunun sıfırına x ekseninde tıkla) → 2) İşaret tablosu (kutulara tıklayıp −/0/+ seç; çıkan ve inen asansör) → 3) İnen asansör K(x) = −2x + 6'da en büyük/en küçük (azalanda en büyük başta) → 4) Parçalı fonksiyon (buz deneyinin 3 aralığına kural kartı seç, T(8)) → 5) Kelime kilidi (sıfır, işaret, işaret tablosu, parçalı) → 6) Kanıt (x < 2 → 2x < 4 → 2x − 4 < 0) → 7) 6 soru.
- **Işık Anahtarı bitti** (`oyunlar/isik-anahtari.html`): Gezgin x ekseninde soldan sağa yürür; çıktı işaret değiştirdiği anda (sıfırda) anahtara basılır (artan: lamba yak, azalan: söndür; boşluk tuşu da çalışır). Kolay 3 tur (doğru görünür), Orta 4 tur (doğru gizli, kuraldan hesapla), Zor 5 tur (buçuklu sıfırlar, azalan, hızlı). Yıldız: uzaklık ≤ 0,25 / 0,5 / 1; daha uzaksa aynı tur tekrar.

- **Durak 5 bitti** (`bolumler/bolum-5.html`): Hikâye (sokak = sayı doğrusu, ev 0'da, kedi −3 ve +3'e gider: konum farklı, uzaklık aynı; sonra y = x çizili kâğıt x ekseninden katlanır → V) → 1) Yansıtıcı makine (|x| makinesine sayı at, V oluşur, parçalı yazım) → 2) Katla (doğrunun kırılma noktasına tıkla, "Katla!" ile eksi kısım yukarı yansır; 2 tur) → 3) V'nin düğmeleri (a·|x − r| + k, 3 sürgü, 2 hedef: V ve ters V; tepe (r, k), en küçük/en büyük) → 4) Termostat (hedef 22 °C, sapma |x − 22|; 19 ve 25 aynı sapma → bire bir değil, iki çözüm) → 5) Kelime kilidi → 6) Kanıt (durum incelemesi: |x| ≥ 0) → 7) 6 soru.
- **Seken Top bitti** (`oyunlar/seken-top.html`): Grafiğe tıklayıp V'nin tepesini koy, a'yı seç, "Bırak!": top soldan sağa V yolunda kayar, altınları toplar, sepete düşmeli; Zor'da dikenler. Yol bırakana kadar görünmez, son deneme soluk kalır, ipucu verir. Kolay 3 (a = 1), Orta 4 (a: 0,5 / 1 / 2), Zor 5 (ters V, dikenler).
- grafik.js: tıklama koordinatı artık getScreenCTM ile hesaplanıyor (grafik max-height ile küçüldüğünde tıklama kayıyordu, düzeltildi).

- **Durak 6 bitti** (`bolumler/bolum-6.html`): Hikâye (iki bisiklet dükkânı: Hızlı Pedal 15x, Rahat Teker 5x + 30; sayaçlar saat saat, 3. saatte eşit, sonra lider değişir; kesişim (3, 45)) → 1) Ne zaman eşit? (sürgüyle kesişim, sonra cebir kartlarını sırala) → 2) Hangisi ucuz? (eşitsizlik; sayı doğrusunda yön ve dolu/boş uç seç: x > 3, (3, ∞)) → 3) |x − 2| = 3 (V ile y = 3'ün iki kesişimine tıkla, iki durum) → 4) Kalite kontrol (un paketi |x − 500| ≤ 10, tartı KABUL/RET; arası/dışarısı) → 5) Kelime kilidi (denklem, eşitsizlik, çözüm kümesi, kesişim) → 6) Kanıt (yerine koyarak doğrula + başka çözüm yok) → 7) 6 soru.
- **Tarife Düellosu bitti** (`oyunlar/tarife-duellosu.html`): Her turda iki dükkân (kamp, oyun salonu, fotokopi, kayak, bulut depolama, dil kursu). 1. aşama eşitlik noktasını yaz, 2. aşama müşteri kartlarına ucuz tarifeyi seç (A / eşit / B). Kolay 3 tur (grafik görünür, süre yok), Orta 4 (grafik gizli, 8 sn), Zor 5 (5 sn, eşit müşteriler, sabit ücretli tarifeler).
- Hedefi Vur'a 3 basamaklı İpucu düğmesi eklendi (eğim hesabı → y eksenini kestiği yer → cevap; her biri 1 atış), a düğmesine ±1,5 eklendi.
- Hikâyelerde video düğmeleri var: 5 sn geri, Durdur / Devam et, 5 sn ileri (siyah SVG simgeler, emoji YOK: yarım daire ok) (`Bolum.hikayeKontrol(hikaye)`, bolum.js). Geri/ileri sararken animasyon baştan sessizce hedef saniyeye kadar uygulanır; bu yüzden hikâye adımları `tl.call` ile sahneyi kendisi kurmalı (ilk adım sahneyi sıfırlar).
- Soru motorunda her soruda “İpucu” (dişli kazandırmaz) ve “Soruyu geç” (doğru cevabı ve açıklamayı gösterir) düğmeleri var. Numaralı adımlarda “Bu adımı atla →” düğmesi var (görev bitince gizlenir).
- **Bütün duraklar (0–6) bitti. 9. sınıf Tema 2 kazanımlarının tamamı kapsandı.**

**Sırada:**
1. Karalama defteri (`defter.html`), genel test
2. Yedek (süre kalırsa): ana sayfada 3B makine, sergi tanıtım videosu
3. Proje devam ederse: 10. sınıf

## 3. Duraklar ve oyunlar

| Durak | Konu | Kazanım | Açtığı oyun |
|---|---|---|---|
| 0 Makine nedir | Girdi → kural → çıktı, "fonksiyon" kelimesi | Giriş | Makine Ustası: parçaları takıp siparişe uygun makineyi kur (bulmaca) |
| 1 Makinenin günlüğü | Tablo → nokta → grafik, koordinat düzlemi. "Giren sayıya x diyelim" burada gelir | Giriş | Hazine Haritası: "sağa 3, yukarı 2" ile hazine bul (ilham: Mayın Tarlası) |
| 2 Ayna makinesi | f(x) = x: tanım/görüntü kümesi, artanlık, sıfır, bire birlik | MAT.9.2.1 a, b, h | Eşini Bul (bire bir) → Ayna Avcısı (referans fonksiyon) → Artan 2048 (artan) |
| 3 Ayar düğmeleri | g(x) = a·f(x ± r) ± k, sabit fonksiyon (a = 0), büyüyen fidan örneği | MAT.9.2.1 c–g | Hedefi Vur: düğmelerle nişan al, doğruyu balonlardan geçir |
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
oyunlar/makine-ustasi.html, hazine-haritasi.html, eslestirme.html, hedefi-vur.html,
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
js/grafik.js          -> new Grafik(kutu, {xMin, xMax, yMin, yMax, birim, birimY, etiketAdimY, izle, renkliEksen}): nokta(x, y, {etiket, etiketKonum}), dogru, cizgi, yazi, tikla, enYakin, temizle
lib/                  -> gsap.min.js, fonts/
```

**Script sırası (durak sayfalarında):** `lib/gsap.min.js` → `js/veri.js` → `js/ilerleme.js` → `js/makine.js` → `js/grafik.js` → `js/bolum.js` → sayfanın kendi kodu.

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
- Hikâye animasyonlarında her altyazı en az 5 saniye ekranda kalır (okunabilsin diye).
- Yeni bir kavram (eksen, orijin, f(x) vb.) önce günlük hayattan bir örnekle ya da kelime anlamıyla, sonra matematik terimiyle verilir. Konu anlatımında işlenmeyen bir şey soru ya da oyunda sorulmaz.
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
- Tur sayıları oyuna göre ayarlanır: uzun turlu oyunlarda (bulmaca gibi) az tur. Kullanıcı Durak 2 oyunu için Kolay 3 / Orta 4 / Zor 5 istedi; 7 ve 10 tur sıkıcı olabiliyor.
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
