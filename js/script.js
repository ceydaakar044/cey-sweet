/* =========================================================
   Cey Sweet - js/script.js
   Tüm sayfalarda çalışır. Bir sayfada olmayan öğeler için
   getElementById null döner; bu yüzden her bölüm if ile kontrol edilir.
   ========================================================= */

// Ücretsiz teslimat sınırı (sabit: büyük harfle yazılır)
const UCRETSIZ_TESLIMAT = 500;

// ===== Ürünler: nesne dizisi (her tatlı bir nesne) =====
// Yeni tatlı eklemek için bu diziye bir nesne eklemek yeterli;
// kartlar, sepet ve iletişim formundaki liste kendiliğinden güncellenir.
const urunler = [
    {
        id: "profiterol", ad: "Profiterol", fiyat: 180, kategori: "çikolatalı",
        gorsel: "images/profiterol.jpg", alt: "Çikolata soslu ve fıstıklı profiterol",
        aciklama: "Kremalı hamur topları, çikolata sosu ve fıstık ile."
    },
    {
        id: "cikolatali-cupcake", ad: "Çikolatalı Cupcake", fiyat: 140, kategori: "çikolatalı",
        gorsel: "images/cupcake.jpg", alt: "Üzerinde kiraz olan çikolatalı cupcake",
        aciklama: "Çikolatalı krema, çikolata parçaları ve kiraz ile."
    },
    {
        id: "kruvasan", ad: "Kruvasan", fiyat: 110, kategori: "hamur işi",
        gorsel: "images/kruvasan.jpg", alt: "Mermer tahta üzerinde altın renginde kruvasan",
        aciklama: "Kat kat, dışı çıtır ve içi yumuşak."
    },
    {
        id: "sutlac", ad: "Sütlaç", fiyat: 120, kategori: "sütlü",
        gorsel: "images/sutlac.jpg", alt: "Toprak kasede, üzeri kızarmış ve fıstıklı fırın sütlaç",
        aciklama: "Fırında, üzeri kızarmış ev usulü sütlaç."
    },
    {
        id: "cheesecake", ad: "Cheesecake", fiyat: 195, kategori: "sütlü",
        gorsel: "images/cheesecake.jpg", alt: "Orman meyveli sos ve çilekle cheesecake dilimi",
        aciklama: "Bisküvi tabanlı, orman meyveli sos ile."
    },
    {
        id: "cilekli-magnolia", ad: "Çilekli Magnolia", fiyat: 150, kategori: "sütlü",
        gorsel: "images/magnolia.jpg", alt: "Bardakta kat kat krema, bisküvi ve çilekli magnolia",
        aciklama: "Kat kat krema, bisküvi ve taze çilek."
    },
    {
        id: "tiramisu", ad: "Tiramisu", fiyat: 185, kategori: "sütlü",
        gorsel: "images/tiramisu.jpg", alt: "Kakao serpilmiş, kahve çekirdekli tiramisu dilimi",
        aciklama: "Kahveli kedidili, mascarpone kreması ve kakao."
    },
    {
        id: "brownie", ad: "Brownie", fiyat: 135, kategori: "çikolatalı",
        gorsel: "images/brownie.jpg", alt: "Üst üste üç dilim çikolata soslu brownie",
        aciklama: "İçi yumuşak, bol çikolatalı ve fıstıklı."
    },
    {
        id: "ekler", ad: "Ekler", fiyat: 125, kategori: "hamur işi",
        gorsel: "images/ekler.jpg", alt: "Çikolata kaplı ve fıstıklı kremalı ekler",
        aciklama: "Vanilyalı krema dolgulu, çikolata kaplı."
    },
    {
        id: "san-sebastian", ad: "San Sebastian", fiyat: 230, kategori: "sütlü",
        gorsel: "images/san-sebastian.jpg", alt: "Dilimi kesilmiş, üzeri meyveli San Sebastian cheesecake",
        aciklama: "Dışı karamelize, içi akışkan yanık cheesecake."
    },
    {
        id: "trilece", ad: "Trileçe", fiyat: 140, kategori: "sütlü",
        gorsel: "images/trilece.jpg", alt: "Karamel soslu, üzeri krema ve Antep fıstıklı trileçe dilimi",
        aciklama: "Üç sütlü yumuşak kek, karamel sos ve Antep fıstığı."
    },
    {
        id: "makaron", ad: "Makaron", fiyat: 160, kategori: "hamur işi",
        gorsel: "images/makaron.jpg", alt: "Tabakta pembe, mor, yeşil, sarı ve çikolatalı makaronlar",
        aciklama: "Rengârenk, kremalı 6'lı makaron kutusu."
    },
    {
        id: "kurabiye", ad: "Kurabiye", fiyat: 95, kategori: "çikolatalı",
        gorsel: "images/kurabiye.jpg", alt: "Tabakta bol çikolata parçacıklı kurabiyeler",
        aciklama: "Dışı çıtır, içi yumuşak, bol çikolata parçacıklı."
    },
    {
        id: "donut", ad: "Donut", fiyat: 90, kategori: "hamur işi",
        gorsel: "images/donut.jpg", alt: "Pembe glazürlü ve renkli şeker serpintili donut",
        aciklama: "Pembe glazür ve rengârenk şeker serpintisi."
    },
    {
        id: "waffle", ad: "Waffle", fiyat: 175, kategori: "hamur işi",
        gorsel: "images/waffle.jpg", alt: "Çikolata soslu, çilek, ahududu ve yaban mersinli waffle",
        aciklama: "Çikolata sosu ve taze orman meyveleriyle."
    }
];

// ===== Ürün detayları (urun.html sayfasında gösterilir) =====
// Anahtar: ürünün id'si. Besin değerleri 1 porsiyon için yaklaşık değerlerdir.
const SERIN_KURU = "Serin ve kuru yerde, doğrudan güneş ışığından uzak saklayınız.";
const BUZDOLABI = "Buzdolabında (+4 °C) saklayınız.";
const IZ_UYARISI = "Fındık, ceviz ve diğer sert kabuklu yemişlerle aynı ortamda üretildiğinden iz miktarda içerebilir.";

const urunDetaylari = {
    "profiterol": {
        uzunAciklama: "Çıtır hamur toplarının içi vanilyalı kremayla dolar, üzerine bol bitter çikolata sosu ve Antep fıstığı gelir.",
        icindekiler: "Un, tereyağı, yumurta, süt, şeker, krema, bitter çikolata, Antep fıstığı, vanilya.",
        alerjenler: "Gluten, yumurta, süt ve Antep fıstığı",
        besin: { enerji: 480, karbonhidrat: 48, protein: 9, yag: 28 },
        saklama: BUZDOLABI + " Tazeliğini koruması için 2 gün içinde tüketilmesi önerilir."
    },
    "cikolatali-cupcake": {
        uzunAciklama: "Yoğun çikolata kreması, yumuşacık kek dokusu ve nefis lezzetiyle çikolata severler için özel.",
        icindekiler: "Un, şeker, yumurta, süt, kakao, tereyağı, bitter çikolata, krema, kabartma tozu, vanilya.",
        alerjenler: "Gluten, yumurta, süt ve süt ürünleri",
        besin: { enerji: 420, karbonhidrat: 52, protein: 6, yag: 20 },
        saklama: SERIN_KURU + " Tazeliğini koruması için 2 gün içinde tüketilmesi önerilir."
    },
    "kruvasan": {
        uzunAciklama: "Tereyağlı hamurun katları tek tek açılır; dışı çıtır, içi yumuşacık bir kahvaltı klasiği.",
        icindekiler: "Un, tereyağı, süt, şeker, maya, yumurta, tuz.",
        alerjenler: "Gluten, yumurta, süt ve süt ürünleri",
        besin: { enerji: 330, karbonhidrat: 36, protein: 7, yag: 18 },
        saklama: SERIN_KURU + " En iyi lezzet için aynı gün tüketilmesi önerilir."
    },
    "sutlac": {
        uzunAciklama: "Ağır ateşte pişen sütlaç fırında kızartılır; üzerine Antep fıstığı serpilir.",
        icindekiler: "Süt, pirinç, şeker, pirinç unu, vanilya, Antep fıstığı.",
        alerjenler: "Süt ve Antep fıstığı",
        besin: { enerji: 280, karbonhidrat: 45, protein: 8, yag: 7 },
        saklama: BUZDOLABI + " 3 gün içinde tüketilmesi önerilir."
    },
    "cheesecake": {
        uzunAciklama: "Tereyağlı bisküvi tabanı üzerinde kremamsı peynirli dolgu ve taze orman meyvesi sosu.",
        icindekiler: "Krem peynir, bisküvi, tereyağı, şeker, yumurta, krema, orman meyveleri, vanilya.",
        alerjenler: "Gluten, yumurta, süt ve süt ürünleri",
        besin: { enerji: 450, karbonhidrat: 38, protein: 7, yag: 30 },
        saklama: BUZDOLABI + " 3 gün içinde tüketilmesi önerilir."
    },
    "cilekli-magnolia": {
        uzunAciklama: "Hafif vanilyalı krema, ufalanmış bisküvi ve taze çilek bardakta kat kat buluşur.",
        icindekiler: "Süt, krema, bisküvi, şeker, nişasta, yumurta sarısı, taze çilek, vanilya.",
        alerjenler: "Gluten, yumurta, süt ve süt ürünleri",
        besin: { enerji: 350, karbonhidrat: 42, protein: 6, yag: 17 },
        saklama: BUZDOLABI + " 2 gün içinde tüketilmesi önerilir."
    },
    "tiramisu": {
        uzunAciklama: "Espressoya batırılmış kedidili bisküviler, mascarpone kreması ve bol kakao.",
        icindekiler: "Mascarpone, kedidili bisküvi, espresso kahve, yumurta, şeker, krema, kakao.",
        alerjenler: "Gluten, yumurta, süt ve süt ürünleri; kafein içerir",
        besin: { enerji: 410, karbonhidrat: 36, protein: 7, yag: 26 },
        saklama: BUZDOLABI + " 2 gün içinde tüketilmesi önerilir."
    },
    "brownie": {
        uzunAciklama: "Dışı ince kabuklu, içi nemli ve yoğun; bitter çikolata ve Antep fıstığıyla.",
        icindekiler: "Bitter çikolata, tereyağı, şeker, yumurta, un, kakao, Antep fıstığı.",
        alerjenler: "Gluten, yumurta, süt ve Antep fıstığı",
        besin: { enerji: 460, karbonhidrat: 52, protein: 6, yag: 26 },
        saklama: SERIN_KURU + " 3 gün içinde tüketilmesi önerilir."
    },
    "ekler": {
        uzunAciklama: "Uzun choux hamuru vanilyalı kremayla doldurulur, parlak çikolatayla kaplanır.",
        icindekiler: "Un, tereyağı, yumurta, süt, şeker, krema, bitter çikolata, Antep fıstığı, vanilya.",
        alerjenler: "Gluten, yumurta, süt ve Antep fıstığı",
        besin: { enerji: 320, karbonhidrat: 30, protein: 6, yag: 19 },
        saklama: BUZDOLABI + " Aynı gün tüketilmesi önerilir."
    },
    "san-sebastian": {
        uzunAciklama: "Yüksek ısıda pişen yanık cheesecake: dışı karamelize, içi akışkan ve kremamsı.",
        icindekiler: "Krem peynir, krema, yumurta, şeker, un, orman meyveleri, Antep fıstığı.",
        alerjenler: "Gluten, yumurta, süt ve Antep fıstığı",
        besin: { enerji: 480, karbonhidrat: 32, protein: 9, yag: 35 },
        saklama: BUZDOLABI + " 3 gün içinde tüketilmesi önerilir."
    },
    "trilece": {
        uzunAciklama: "Üç çeşit sütle ıslatılmış yumuşacık kek, karamel sos ve Antep fıstığıyla.",
        icindekiler: "Un, yumurta, şeker, süt, krema, karamel sos, Antep fıstığı, vanilya.",
        alerjenler: "Gluten, yumurta, süt ve Antep fıstığı",
        besin: { enerji: 390, karbonhidrat: 52, protein: 8, yag: 16 },
        saklama: BUZDOLABI + " 2 gün içinde tüketilmesi önerilir."
    },
    "makaron": {
        uzunAciklama: "Badem unlu ince kabuklar ve aromalı kremalar: 6 farklı renk, 6 farklı lezzet.",
        icindekiler: "Badem unu, pudra şekeri, yumurta akı, tereyağı, krema, meyve püresi, kakao, Antep fıstığı.",
        alerjenler: "Badem, yumurta, süt ve Antep fıstığı",
        besin: { enerji: 540, karbonhidrat: 72, protein: 10, yag: 24 },
        saklama: BUZDOLABI + " 4 gün içinde tüketilmesi önerilir."
    },
    "kurabiye": {
        uzunAciklama: "Kenarları çıtır, ortası yumuşak; bol bitter çikolata parçacıklı klasik kurabiye.",
        icindekiler: "Un, tereyağı, esmer şeker, yumurta, bitter çikolata parçaları, vanilya, kabartma tozu.",
        alerjenler: "Gluten, yumurta, süt ve süt ürünleri",
        besin: { enerji: 210, karbonhidrat: 26, protein: 3, yag: 11 },
        saklama: SERIN_KURU + " Hava almayan bir kapta 5 gün içinde tüketilmesi önerilir."
    },
    "donut": {
        uzunAciklama: "Mayalı, pofuduk hamur; pembe glazür ve rengârenk şeker serpintisiyle.",
        icindekiler: "Un, süt, maya, şeker, yumurta, tereyağı, pudra şekeri, renkli şeker.",
        alerjenler: "Gluten, yumurta, süt ve süt ürünleri",
        besin: { enerji: 300, karbonhidrat: 38, protein: 5, yag: 14 },
        saklama: SERIN_KURU + " En iyi lezzet için aynı gün tüketilmesi önerilir."
    },
    "waffle": {
        uzunAciklama: "Dışı çıtır Belçika waffle'ı; çikolata sosu ve taze orman meyveleriyle.",
        icindekiler: "Un, süt, yumurta, tereyağı, şeker, çikolata sosu, çilek, ahududu, yaban mersini.",
        alerjenler: "Gluten, yumurta, süt ve süt ürünleri",
        besin: { enerji: 520, karbonhidrat: 62, protein: 10, yag: 24 },
        saklama: "Sıcak servis edilir; hazırlandıktan sonra hemen tüketilmesi önerilir."
    }
};

// ===== Hesaplama fonksiyonları =====

// Tutara göre teslimat mesajı döndürür (if + return)
function teslimatMesaji(tutar) {
    if (tutar >= UCRETSIZ_TESLIMAT) {
        return "Teslimat ücretsiz";
    }
    return `Ücretsiz teslimat için ${UCRETSIZ_TESLIMAT - tutar} TL daha ekleyin`;
}

// Sepetteki tutarı hesaplar: her satır için fiyat × adet (for...of döngüsü)
function sepetToplami(liste) {
    let toplam = 0;
    for (const urun of liste) {
        toplam += urun.fiyat * urun.adet;
    }
    return toplam;
}

// Sepetteki toplam ürün adedi (menüdeki "Sepetim (3)" sayısı)
function toplamAdet(liste) {
    let adet = 0;
    for (const urun of liste) {
        adet += urun.adet;
    }
    return adet;
}

// ===== Ürün kartı (ana sayfa) =====
// Kartın görünümü style.css'teki .kartlar (Grid) ve .kart kurallarından gelir
// izRiskli = true ise kartın üstüne "İz riski" etiketi eklenir (alerji filtresi)
function kartOlustur(u, izRiskli = false) {
    // Görsel varsa ekle, yoksa boş bırak (görsel kartın en üstünde)
    let gorselHtml = "";
    if (u.gorsel !== "") {
        gorselHtml = `<img src="${u.gorsel}" alt="${u.alt}" width="800" height="1000" loading="lazy">`;
    }

    let etiket = "";
    if (izRiskli) {
        etiket = `<span class="iz-etiket">⚠ İz riski</span>`;
    }

    return `
        <article class="kart">
            ${etiket}
            ${gorselHtml}
            <h3>${u.ad}</h3>
            <p>${u.aciklama}</p>
            <p class="fiyat">${u.fiyat} TL</p>
            <a href="urun.html?urun=${u.id}" class="dugme urun-incele">Ürünü incele</a>
        </article>`;
}

// ===== Bu Ayın Favorileri (ana sayfa) =====
// Favori tatlıların adları (sayfada bu sırayla görünür; en popüler ortada)
const favoriAdlari = ["Çilekli Magnolia", "Profiterol", "Cheesecake"];
const enPopuler = "Profiterol";

// map + find: her favori adı için urunler dizisinden o tatlının nesnesini bulur
const favoriler = favoriAdlari.map(ad => urunler.find(u => u.ad === ad));

function favoriKartOlustur(u) {
    // En popüler tatlıya rozet ve vurgulu kart (koşula göre class)
    let rozet = "";
    let ekClass = "";
    if (u.ad === enPopuler) {
        rozet = `<span class="rozet">★ En Popüler</span>`;
        ekClass = " one-cikan";
    }

    return `
        <article class="favori-kart${ekClass}">
            ${rozet}
            <img src="${u.gorsel}" alt="${u.alt}" width="800" height="1000" loading="lazy">
            <h3>${u.ad}</h3>
            <p>${u.aciklama}</p>
            <p class="fiyat">${u.fiyat} TL</p>
        </article>`;
}

const favoriAlani = document.getElementById("favori-kartlar");
if (favoriAlani) {
    favoriAlani.innerHTML = "";
    favoriler.forEach(u => {
        favoriAlani.innerHTML += favoriKartOlustur(u);
    });
}

// ===== SEPET (tüm sayfalarda) =====
// Sepet localStorage'da saklanır; böylece sayfa değişince kaybolmaz.
// Her satır bir nesne: { id, ad, fiyat, adet }
// JSON.stringify: diziyi metne çevirir, JSON.parse: metni tekrar diziye çevirir
function sepetiYukle() {
    const kayit = localStorage.getItem("ceySepet");
    if (kayit === null) {
        return [];          // daha önce kayıt yoksa boş sepet
    }

    // Eski kayıtlarda adet yoktu ve aynı ürün birden çok satırdı: tek satırda birleştir
    const liste = [];
    for (const u of JSON.parse(kayit)) {
        const ayni = liste.find(x => x.ad === u.ad);
        if (ayni) {
            ayni.adet += u.adet || 1;
        } else {
            liste.push({ id: u.id, ad: u.ad, fiyat: u.fiyat, adet: u.adet || 1 });
        }
    }
    return liste;
}

function sepetiKaydet() {
    localStorage.setItem("ceySepet", JSON.stringify(sepet));
}

const sepet = sepetiYukle();

// Üst menüdeki "Sepetim (0)" sayısını günceller
function sayaciGuncelle() {
    const sayac = document.getElementById("sepet-sayaci");
    if (sayac) {
        sayac.textContent = toplamAdet(sepet);
    }
}

// Ürün sepette varsa adedini 1 artır, yoksa yeni satır ekle
function sepeteEkle(urun) {
    const satir = sepet.find(x => x.ad === urun.ad);
    if (satir) {
        satir.adet++;
    } else {
        sepet.push({ id: urun.id, ad: urun.ad, fiyat: urun.fiyat, adet: 1 });
    }
    sepetiKaydet();
    sayaciGuncelle();
    sepetiGoster();
}

// − / + düğmeleri: adet en az 1 olabilir (silmek için çöp kutusu kullanılır)
function adetDegistir(sira, fark) {
    const yeniAdet = sepet[sira].adet + fark;
    if (yeniAdet < 1 || yeniAdet > 20) {
        return;
    }
    sepet[sira].adet = yeniAdet;
    sepetiKaydet();
    sayaciGuncelle();
    sepetiGoster();
}

function sepettenCikar(sira) {
    sepet.splice(sira, 1);   // sira numaralı elemandan 1 tane siler
    sepetiKaydet();
    sayaciGuncelle();
    sepetiGoster();
}

// ===== Sipariş özeti: teslimat ve indirim kuponu =====
const TESLIMAT_UCRETI = 50;
// Kupon kodu: indirim yüzdesi. Yeni kupon eklemek için listeye "KOD": yüzde yaz
const KUPONLAR = { "CEYCEY10": 10 };
// Uygulanan kupon localStorage'da saklanır; ödeme sayfasında da geçerli olsun
let uygulananKupon = localStorage.getItem("ceyKupon") || "";
// Kayıtlı kupon artık listede yoksa temizle
if (uygulananKupon !== "" && KUPONLAR[uygulananKupon] === undefined) {
    uygulananKupon = "";
    localStorage.removeItem("ceyKupon");
}

function teslimatUcreti(araToplam) {
    if (araToplam === 0 || araToplam >= UCRETSIZ_TESLIMAT) {
        return 0;
    }
    return TESLIMAT_UCRETI;
}

function indirimTutari(araToplam) {
    if (uygulananKupon === "") {
        return 0;
    }
    return Math.round(araToplam * KUPONLAR[uygulananKupon] / 100);
}

// Sepet ve ödeme sayfalarının ortak hesabı: tüm tutarları bir nesne olarak döndürür
function siparisTutarlari() {
    const ara = sepetToplami(sepet);
    const teslimat = teslimatUcreti(ara);
    const indirim = indirimTutari(ara);
    return { ara: ara, teslimat: teslimat, indirim: indirim, genel: ara + teslimat - indirim };
}

// Özet kutusundaki satırları doldurur (sepet.html ve odeme.html aynı id'leri kullanır)
function ozetiYaz() {
    const t = siparisTutarlari();
    document.getElementById("ozet-ara").textContent = `${t.ara} TL`;
    document.getElementById("ozet-teslimat").textContent = t.teslimat === 0 ? "Ücretsiz" : `${t.teslimat} TL`;
    document.getElementById("ozet-indirim").textContent = t.indirim === 0 ? "0 TL" : `-${t.indirim} TL`;
    document.getElementById("ozet-genel").textContent = `${t.genel} TL`;
    return t;
}

// Sepet sayfasındaki satırları ve özeti çizer (yalnızca sepet.html'de)
function sepetiGoster() {
    const sepetListesi = document.getElementById("sepet-listesi");
    if (!sepetListesi) {
        return;   // bu sayfada sepet listesi yok
    }

    const bos = sepet.length === 0;
    document.getElementById("sepet-bos").classList.toggle("gizli", !bos);
    document.getElementById("sepet-dolu").classList.toggle("gizli", bos);

    sepetListesi.innerHTML = "";
    sepet.forEach((u, i) => {
        // Görsel ve kısa açıklama urunler dizisinden alınır
        const urun = urunler.find(x => x.ad === u.ad);
        let gorselHtml = "";
        let aciklama = "";
        if (urun) {
            gorselHtml = `<img src="${urun.gorsel}" alt="${urun.alt}" class="sepet-gorsel" width="120" height="90">`;
            aciklama = urun.aciklama;
        }

        sepetListesi.innerHTML += `
            <li class="sepet-satir">
                ${gorselHtml}
                <div class="sepet-urun">
                    <h3>${u.ad}</h3>
                    <p>${aciklama}</p>
                </div>
                <p class="sepet-birim" data-etiket="Birim fiyat">${u.fiyat} TL</p>
                <div class="adet-kutu" data-etiket="Adet">
                    <button type="button" class="adet-azalt" data-sira="${i}" aria-label="${u.ad} adedini azalt">−</button>
                    <span>${u.adet}</span>
                    <button type="button" class="adet-artir" data-sira="${i}" aria-label="${u.ad} adedini artır">+</button>
                </div>
                <p class="sepet-satir-toplam" data-etiket="Toplam">${u.fiyat * u.adet} TL</p>
                <button type="button" class="sepetten-cikar" data-sira="${i}" aria-label="${u.ad} ürününü sepetten çıkar">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
                </button>
            </li>`;
    });

    // Yeni oluşan düğmelere click olayı bağla
    document.querySelectorAll(".adet-azalt").forEach(d => {
        d.addEventListener("click", () => adetDegistir(Number(d.dataset.sira), -1));
    });
    document.querySelectorAll(".adet-artir").forEach(d => {
        d.addEventListener("click", () => adetDegistir(Number(d.dataset.sira), 1));
    });
    document.querySelectorAll(".sepetten-cikar").forEach(d => {
        d.addEventListener("click", () => sepettenCikar(Number(d.dataset.sira)));
    });

    // Sipariş özeti
    const tutarlar = ozetiYaz();
    document.getElementById("ozet-not").textContent = bos ? "" : teslimatMesaji(tutarlar.ara) + ".";
}
// ===== ANA SAYFA: tatlı kartları =====
// Her kartta "Ürünü incele" bağlantısı var; ürün id'si adrese eklenir (urun.html?urun=...)
const kartAlani = document.getElementById("kartlar");

// Verilen ürün listesini kart olarak çizer (filtre sonrası da kullanılır)
function kartlariGoster(liste) {
    kartAlani.innerHTML = "";
    liste.forEach(u => {
        kartAlani.innerHTML += kartOlustur(u);
    });
}

if (kartAlani) {
    kartlariGoster(urunler);
}

// ===== ANA SAYFA: alerjene göre tatlı önerisi =====
// Bir tatlının içindekiler + alerjen metninde aranan kelime geçiyor mu?
// toLocaleLowerCase("tr"): Türkçe "İ/I" harflerini doğru küçültür
function alerjenIceriyorMu(urun, kelime) {
    const detay = urunDetaylari[urun.id];
    const metin = (detay.icindekiler + " " + detay.alerjenler).toLocaleLowerCase("tr");
    return metin.includes(kelime);
}

// İz riski: tüm tatlılarımız sert kabuklu yemişlerle AYNI MUTFAKTA hazırlanır (bkz. IZ_UYARISI).
// Bu alerjenlerden biri seçilirse, tarifinde olmasa bile bulaşma (iz) riski vardır.
const IZ_ALERJENLERI = ["fındık", "ceviz", "fıstı", "badem"];

function izRiskiTasiyorMu(kelime) {
    return IZ_ALERJENLERI.includes(kelime);
}

// Alerjen düğmesine tıklanınca seçili / seçili değil arasında geçiş yap
// (ana sayfa ve profil sayfası ortak kullanır)
function alerjenDugmeleriniHazirla(dugmeler) {
    dugmeler.forEach(d => {
        d.addEventListener("click", () => {
            const seciliMi = d.getAttribute("aria-pressed") === "true";
            d.setAttribute("aria-pressed", String(!seciliMi));
        });
    });
}

// Profil bilgileri localStorage'da "ceyProfil" anahtarıyla nesne olarak saklanır
function profiliYukle() {
    return JSON.parse(localStorage.getItem("ceyProfil")) || null;
}

// Yalnızca ana sayfadaki alerji bölümünün düğmeleri (profil sayfasındakiler değil)
const alerjenDugmeleri = document.querySelectorAll("#alerji .alerjen");
if (alerjenDugmeleri.length > 0) {
    alerjenDugmeleriniHazirla(alerjenDugmeleri);

    const filtreBilgi = document.getElementById("filtre-bilgi");
    const alerjiMesaj = document.getElementById("alerji-mesaj");

    // Profilde kayıtlı alerjiler varsa düğmeleri otomatik seçili getir
    const profil = profiliYukle();
    if (profil && (profil.alerjiler.length > 0 || profil.diger !== "")) {
        alerjenDugmeleri.forEach(d => {
            if (profil.alerjiler.includes(d.dataset.alerjen)) {
                d.setAttribute("aria-pressed", "true");
            }
        });
        document.getElementById("alerjen-diger").value = profil.diger;
        alerjiMesaj.className = "alerji-mesaj bilgi";
        alerjiMesaj.textContent = `Merhaba ${profil.ad}, profilinizdeki alerjiler seçildi.`;
    }
    const izBolumu = document.getElementById("iz-bolumu");
    const izKartlar = document.getElementById("iz-kartlar");

    function filtreyiKaldir() {
        kartlariGoster(urunler);
        filtreBilgi.classList.add("gizli");
        izBolumu.classList.add("gizli");
    }

    document.getElementById("uygun-goster").addEventListener("click", () => {
        // Seçili düğmelerin kelimeleri + "Diğer" kutusuna yazılanlar (virgülle ayrılmış)
        const kelimeler = [];
        const adlar = [];
        // Laktoz seçilirse tatlıları elemiyoruz, laktozsuz süt kullanıyoruz
        let laktozSecili = false;
        alerjenDugmeleri.forEach(d => {
            if (d.getAttribute("aria-pressed") === "true") {
                if (d.dataset.alerjen === "laktoz") {
                    laktozSecili = true;
                } else {
                    kelimeler.push(d.dataset.alerjen);
                    adlar.push(d.textContent.trim());
                    // Çikolata seçilince kakaolu tatlılar da elenir
                    if (d.dataset.alerjen === "çikolata") {
                        kelimeler.push("kakao");
                    }
                }
            }
        });
        document.getElementById("alerjen-diger").value.split(",").forEach(parca => {
            const kelime = parca.trim().toLocaleLowerCase("tr");
            if (kelime === "laktoz") {
                laktozSecili = true;
            } else if (kelime.length >= 2) {
                kelimeler.push(kelime);
                adlar.push(parca.trim());
            }
        });

        if (kelimeler.length === 0 && !laktozSecili) {
            alerjiMesaj.className = "alerji-mesaj";
            alerjiMesaj.textContent = "Lütfen en az bir alerjen seçin ya da Diğer kutusuna yazın.";
            return;
        }
        alerjiMesaj.textContent = "";

        // 1. adım (filter + some): tarifinde seçilen kelimelerin HİÇBİRİ olmayan tatlılar
        const icermeyenler = urunler.filter(u => !kelimeler.some(k => alerjenIceriyorMu(u, k)));
        // 2. adım: bunları ikiye ayır. Seçilenlerden biri iz riski taşıyorsa
        // (aynı mutfak), tarifte olmasa da bulaşma olabilir
        const izRiskiVar = kelimeler.some(k => izRiskiTasiyorMu(k));
        let uygunlar = icermeyenler;
        let izRiskliOlanlar = [];
        if (izRiskiVar) {
            uygunlar = [];
            izRiskliOlanlar = icermeyenler;
        }

        kartlariGoster(uygunlar);
        // İz riskli tatlılar altta ayrı bölümde, etiketli kartlarla
        izKartlar.innerHTML = "";
        izRiskliOlanlar.forEach(u => {
            izKartlar.innerHTML += kartOlustur(u, true);
        });
        izBolumu.classList.toggle("gizli", izRiskliOlanlar.length === 0);

        filtreBilgi.classList.remove("gizli");
        let metin = "";
        if (kelimeler.length > 0 && icermeyenler.length === 0) {
            metin = `${adlar.join(", ")} içermeyen tatlımız şu an yok. Lütfen bizimle iletişime geçin.`;
        } else if (kelimeler.length > 0 && uygunlar.length === 0) {
            metin = `Tarifinde ${adlar.join(", ")} olmayan ${izRiskliOlanlar.length} tatlı var; ancak aynı mutfakta hazırlandıkları için iz riski taşırlar. Aşağıda ayrıca listelendi.`;
        } else if (kelimeler.length > 0) {
            metin = `${adlar.join(", ")} içermeyen ${uygunlar.length} tatlı bulundu.`;
        }
        if (laktozSecili && icermeyenler.length > 0) {
            metin += " Sizin için laktozsuz süt kullanacağız.";
            if (kelimeler.length === 0) {
                metin = "Sizin için laktozsuz süt kullanacağız. Tüm tatlılarımızı laktozsuz hazırlayabiliriz.";
            }
        }
        document.getElementById("filtre-metin").textContent = metin.trim();
        document.getElementById("menu").scrollIntoView();
    });

    document.getElementById("filtre-kaldir").addEventListener("click", filtreyiKaldir);

    // Tüm İçerikleri İncele: filtreyi kaldır, tüm tatlılara git
    document.getElementById("tum-icerikler").addEventListener("click", () => {
        filtreyiKaldir();
        document.getElementById("menu").scrollIntoView();
    });
}

// ===== ÜRÜN DETAY SAYFASI (urun.html) =====
// Adres çubuğundaki ?urun=... değerini okuyup o tatlının bilgileriyle sayfayı doldurur
const urunSayfasi = document.getElementById("urun-detay");
if (urunSayfasi) {
    // URLSearchParams: adresteki "?urun=cikolatali-cupcake" kısmını okumayı sağlar
    const parametreler = new URLSearchParams(window.location.search);
    const urunId = parametreler.get("urun");

    const urun = urunler.find(u => u.id === urunId);
    const detay = urunDetaylari[urunId];

    if (!urun || !detay) {
        // Adres yanlışsa veya ürün yoksa kullanıcıya mesaj ver
        urunSayfasi.innerHTML = `
            <div class="urun-bulunamadi">
                <h2>Ürün bulunamadı</h2>
                <p>Aradığınız tatlı menümüzde yok.</p>
                <a href="index.html#menu" class="dugme">Tatlılarımıza dön</a>
            </div>`;
    } else {
        document.title = `${urun.ad} | Cey Sweet`;
        document.getElementById("yol-urun").textContent = urun.ad;
        document.getElementById("urun-gorsel").src = urun.gorsel;
        document.getElementById("urun-gorsel").alt = urun.alt;
        document.getElementById("urun-adi").textContent = urun.ad;
        document.getElementById("urun-aciklama").textContent = detay.uzunAciklama;
        document.getElementById("urun-fiyat").textContent = `${urun.fiyat} TL`;
        document.getElementById("urun-icindekiler").textContent = detay.icindekiler;
        document.getElementById("urun-alerjen").innerHTML =
            `<strong>${detay.alerjenler}</strong> içerir. ${IZ_UYARISI}`;
        document.getElementById("urun-saklama").textContent = detay.saklama;

        // Besin değerleri tablosu: nesnedeki her değer bir satır
        const b = detay.besin;
        document.getElementById("besin-tablosu").innerHTML = `
            <tr><th scope="row">Enerji</th><td>${b.enerji} kcal</td></tr>
            <tr><th scope="row">Karbonhidrat</th><td>${b.karbonhidrat} g</td></tr>
            <tr><th scope="row">Protein</th><td>${b.protein} g</td></tr>
            <tr><th scope="row">Yağ</th><td>${b.yag} g</td></tr>`;

        // Sepete Ekle (click olayı) → sepete ekler ve "başarıyla eklendi" penceresini açar
        document.getElementById("detay-sepete-ekle").addEventListener("click", () => {
            sepeteEkle(urun);
            eklendiPenceresiniAc(urun);
        });
    }
}

// ===== "Sepete başarıyla eklendi" penceresi =====
// Pencere HTML'de hazır ve "gizli" class'ı ile saklı; açarken class'ı kaldırıyoruz
const perde = document.getElementById("eklendi-perdesi");

function eklendiPenceresiniAc(urun) {
    document.getElementById("eklendi-gorsel").src = urun.gorsel;
    document.getElementById("eklendi-gorsel").alt = urun.alt;
    document.getElementById("eklendi-urun").textContent = `${urun.ad} — ${urun.fiyat} TL`;

    const tutar = sepetToplami(sepet);
    document.getElementById("eklendi-toplam").textContent =
        `Sepetinizde ${toplamAdet(sepet)} ürün var, toplam ${tutar} TL. ${teslimatMesaji(tutar)}.`;

    perde.classList.remove("gizli");
    document.getElementById("alisverise-devam").focus();   // klavye kullanıcıları için
}

function eklendiPenceresiniKapat() {
    perde.classList.add("gizli");
}

if (perde) {
    document.getElementById("alisverise-devam").addEventListener("click", eklendiPenceresiniKapat);
    document.getElementById("eklendi-kapat").addEventListener("click", eklendiPenceresiniKapat);

    // Koyu arka plana tıklanınca kapat (kutunun içine tıklanınca değil)
    perde.addEventListener("click", (olay) => {
        if (olay.target === perde) {
            eklendiPenceresiniKapat();
        }
    });

    // Esc tuşuyla kapat
    document.addEventListener("keydown", (olay) => {
        if (olay.key === "Escape") {
            eklendiPenceresiniKapat();
        }
    });
}

// ===== SEPET SAYFASI: kupon, sipariş notu, ödeme =====
const kuponFormu = document.getElementById("kupon-formu");
if (kuponFormu) {
    kuponFormu.addEventListener("submit", (olay) => {
        olay.preventDefault();
        const kod = document.getElementById("kupon").value.trim().toUpperCase();
        const mesaj = document.getElementById("kupon-mesaj");

        if (kod === "") {
            mesaj.className = "kupon-mesaj hata";
            mesaj.textContent = "Lütfen bir kupon kodu girin.";
        } else if (KUPONLAR[kod] === undefined) {
            mesaj.className = "kupon-mesaj hata";
            mesaj.textContent = "Bu kupon kodu geçerli değil.";
        } else {
            uygulananKupon = kod;
            localStorage.setItem("ceyKupon", kod);
            mesaj.className = "kupon-mesaj basarili";
            mesaj.textContent = `${kod} uygulandı: %${KUPONLAR[kod]} indirim.`;
            sepetiGoster();
        }
    });

    // Sipariş notu: input olayı ile her harfte localStorage'a kaydedilir
    const not = document.getElementById("siparis-notu");
    not.value = localStorage.getItem("ceySiparisNotu") || "";
    not.addEventListener("input", () => {
        localStorage.setItem("ceySiparisNotu", not.value);
    });

    // Daha önce uygulanmış kupon varsa mesajını göster
    if (uygulananKupon !== "") {
        const mesaj = document.getElementById("kupon-mesaj");
        mesaj.className = "kupon-mesaj basarili";
        mesaj.textContent = `${uygulananKupon} uygulandı: %${KUPONLAR[uygulananKupon]} indirim.`;
    }

    // Alerji notu: kutu işaretlenince (change olayı) metin alanı açılır
    const alerjiVar = document.getElementById("alerji-var");
    const alerjiAlani = document.getElementById("alerji-alani");
    const alerjiDetay = document.getElementById("alerji-detay");
    const alerjiUyari = document.getElementById("alerji-uyari");

    // Daha önce yazılmış alerji notu varsa geri yükle
    alerjiDetay.value = localStorage.getItem("ceyAlerjiNotu") || "";
    if (alerjiDetay.value !== "") {
        alerjiVar.checked = true;
        alerjiAlani.classList.remove("gizli");
    }

    alerjiVar.addEventListener("change", () => {
        if (alerjiVar.checked) {
            alerjiAlani.classList.remove("gizli");
            alerjiDetay.focus();
        } else {
            alerjiAlani.classList.add("gizli");
            alerjiDetay.value = "";
            alerjiUyari.textContent = "";
            localStorage.removeItem("ceyAlerjiNotu");
        }
    });

    alerjiDetay.addEventListener("input", () => {
        localStorage.setItem("ceyAlerjiNotu", alerjiDetay.value.trim());
        alerjiUyari.textContent = "";
    });

    // Doğrulama: kutu işaretli ama alerji yazılmamışsa ödemeye geçilmez
    function alerjiNotuGecerliMi() {
        if (alerjiVar.checked && alerjiDetay.value.trim().length < 3) {
            alerjiUyari.textContent = "Lütfen alerjinizi ya da hassasiyetinizi yazın (örn: fıstık, gluten).";
            alerjiDetay.focus();
            return false;
        }
        return true;
    }

    // Ödemeye Geç: alerji notu geçerliyse ödeme sayfasına gider
    document.getElementById("odemeye-gec").addEventListener("click", () => {
        if (!alerjiNotuGecerliMi()) {
            return;
        }
        window.location.href = "odeme.html";
    });
}

// ===== PROFİL SAYFASI (profil.html) =====
// Bilgiler yalnızca bu tarayıcıda (localStorage) saklanır; kart bilgisi hiç kaydedilmez.
const profilFormu = document.getElementById("profil-formu");
if (profilFormu) {
    const profilAlerjenler = profilFormu.querySelectorAll(".alerjen");
    alerjenDugmeleriniHazirla(profilAlerjenler);

    const adAlani = document.getElementById("profil-ad");
    const soyadAlani = document.getElementById("profil-soyad");
    const yasAlani = document.getElementById("profil-yas");
    const digerAlani = document.getElementById("profil-diger");
    const adresAlani = document.getElementById("profil-adres");
    const sonuc = document.getElementById("profil-sonuc");

    // Kayıtlı profil varsa formu doldur
    const kayitli = profiliYukle();
    if (kayitli) {
        adAlani.value = kayitli.ad;
        soyadAlani.value = kayitli.soyad;
        yasAlani.value = kayitli.yas;
        digerAlani.value = kayitli.diger;
        adresAlani.value = kayitli.adres;
        profilAlerjenler.forEach(d => {
            d.setAttribute("aria-pressed", String(kayitli.alerjiler.includes(d.dataset.alerjen)));
        });
    }

    // Form doğrulama: hataları bir diziye toplar
    function profiliDogrula(ad, soyad, yas) {
        const hatalar = [];
        const harfDeseni = /^[a-zA-ZçğıöşüÇĞİÖŞÜ\s]+$/;
        if (ad.length < 2) {
            hatalar.push("Lütfen adınızı girin (en az 2 harf).");
        } else if (!harfDeseni.test(ad)) {
            hatalar.push("Ad yalnızca harflerden oluşmalı.");
        }
        if (soyad.length < 2) {
            hatalar.push("Lütfen soyadınızı girin (en az 2 harf).");
        } else if (!harfDeseni.test(soyad)) {
            hatalar.push("Soyad yalnızca harflerden oluşmalı.");
        }
        // Yaş isteğe bağlı; yazıldıysa 1–120 arası tam sayı olmalı
        if (yas !== "") {
            const sayi = Number(yas);
            if (!Number.isInteger(sayi) || sayi < 1 || sayi > 120) {
                hatalar.push("Yaş 1 ile 120 arasında bir sayı olmalı.");
            }
        }
        return hatalar;
    }

    profilFormu.addEventListener("submit", (olay) => {
        olay.preventDefault();
        const ad = adAlani.value.trim();
        const soyad = soyadAlani.value.trim();
        const yas = yasAlani.value.trim();

        const hatalar = profiliDogrula(ad, soyad, yas);
        if (hatalar.length > 0) {
            sonuc.className = "form-mesaj hata";
            sonuc.textContent = hatalar.join(" ");
            return;
        }

        // Seçili alerjen düğmelerinin değerlerini diziye topla
        const alerjiler = [];
        profilAlerjenler.forEach(d => {
            if (d.getAttribute("aria-pressed") === "true") {
                alerjiler.push(d.dataset.alerjen);
            }
        });

        // Profil nesnesi
        const profil = {
            ad: ad,
            soyad: soyad,
            yas: yas,
            alerjiler: alerjiler,
            diger: digerAlani.value.trim(),
            adres: adresAlani.value.trim()
        };
        localStorage.setItem("ceyProfil", JSON.stringify(profil));

        sonuc.className = "form-mesaj basarili";
        sonuc.textContent = `Bilgileriniz kaydedildi, ${ad}! Alerjileriniz ana sayfadaki filtrede otomatik seçili gelecek.`;
    });

    // Konumumu Kullan: tarayıcının konum özelliği (izin ister)
    const konumMesaj = document.getElementById("konum-mesaj");
    document.getElementById("konum-kullan").addEventListener("click", () => {
        if (!navigator.geolocation) {
            konumMesaj.textContent = "Tarayıcınız konum özelliğini desteklemiyor.";
            return;
        }
        konumMesaj.textContent = "Konumunuz alınıyor...";
        navigator.geolocation.getCurrentPosition(
            (konum) => {
                const enlem = konum.coords.latitude.toFixed(4);
                const boylam = konum.coords.longitude.toFixed(4);
                konumMesaj.textContent = `Konumunuz alındı (${enlem}, ${boylam}). Kuryemizin bulabilmesi için açık adresinizi de yazın.`;
            },
            () => {
                konumMesaj.textContent = "Konum izni verilmedi. Adresinizi elle yazabilirsiniz.";
            }
        );
    });

    // Yeni Kart Ekle: güvenlik nedeniyle kart bilgisi saklanmaz
    document.getElementById("kart-ekle").addEventListener("click", () => {
        document.getElementById("kart-mesaj").textContent =
            "Güvenliğiniz için kart bilgileri kaydedilmez. Kartınızı ödeme sırasında girebilirsiniz.";
    });
}

// ===== ÖDEME SAYFASI (odeme.html) =====
// Bu bir okul projesidir: kart bilgileri hiçbir yere gönderilmez ve kaydedilmez.
const odemeFormu = document.getElementById("odeme-formu");
if (odemeFormu) {
    const odemeBos = document.getElementById("odeme-bos");
    const odemeIcerik = document.getElementById("odeme-icerik");

    // Sağdaki küçük sipariş listesi ve tutarlar
    function odemeOzetiniYaz() {
        const liste = document.getElementById("odeme-urunler");
        liste.innerHTML = "";
        sepet.forEach(u => {
            liste.innerHTML += `<li><span>${u.adet} × ${u.ad}</span><span>${u.fiyat * u.adet} TL</span></li>`;
        });
        const t = ozetiYaz();
        document.getElementById("tamamla-tutar").textContent = `${t.genel} TL`;
    }

    if (sepet.length === 0) {
        odemeBos.classList.remove("gizli");
        odemeIcerik.classList.add("gizli");
    } else {
        odemeOzetiniYaz();
    }

    // Ödeme yöntemi değişince (change olayı) kart alanlarını göster/gizle
    const kartAlanlari = document.getElementById("kart-alanlari");
    const yontemNotu = document.getElementById("yontem-notu");
    const yontemNotlari = {
        kart: "",
        havale: "Siparişinizden sonra IBAN bilgisi e-posta ile gönderilir. Ödeme onaylanınca siparişiniz hazırlanır.",
        kapida: "Teslimat sırasında nakit veya kartla ödeyebilirsiniz."
    };

    document.querySelectorAll('input[name="yontem"]').forEach(secenek => {
        secenek.addEventListener("change", () => {
            kartAlanlari.classList.toggle("gizli", secenek.value !== "kart");
            yontemNotu.textContent = yontemNotlari[secenek.value];
            yontemNotu.classList.toggle("gizli", secenek.value === "kart");
        });
    });

    // Kart numarası: yalnızca rakam, 4'lü gruplar halinde (input olayı)
    const kartNo = document.getElementById("kart-no");
    kartNo.addEventListener("input", () => {
        const rakamlar = kartNo.value.replace(/\D/g, "").slice(0, 16);   // \D: rakam olmayan her şey
        const gruplar = rakamlar.match(/.{1,4}/g) || [];                    // 4'er karakterlik parçalar
        kartNo.value = gruplar.join(" ");
    });

    // Son kullanma tarihi: AA/YY biçiminde, "/" kendiliğinden eklenir
    const sonKullanma = document.getElementById("son-kullanma");
    sonKullanma.addEventListener("input", () => {
        const rakamlar = sonKullanma.value.replace(/\D/g, "").slice(0, 4);
        sonKullanma.value = rakamlar.length > 2 ? rakamlar.slice(0, 2) + "/" + rakamlar.slice(2) : rakamlar;
    });

    // CVV: yalnızca rakam, en fazla 3
    const cvv = document.getElementById("cvv");
    cvv.addEventListener("input", () => {
        cvv.value = cvv.value.replace(/\D/g, "").slice(0, 3);
    });

    // Kart bilgilerini kontrol eder, hataları dizi olarak döndürür
    function kartiDogrula() {
        const hatalar = [];
        const ad = document.getElementById("kart-ad").value.trim();
        const no = kartNo.value.replace(/\s/g, "");
        const tarih = sonKullanma.value;

        if (ad.length < 3) {
            hatalar.push("Kart üzerindeki ad soyadı girin.");
        }
        if (no.length !== 16) {
            hatalar.push("Kart numarası 16 haneli olmalıdır.");
        }

        if (tarih.length !== 5) {
            hatalar.push("Son kullanma tarihini AA/YY biçiminde girin.");
        } else {
            const ay = Number(tarih.slice(0, 2));
            const yil = 2000 + Number(tarih.slice(3));
            const bugun = new Date();
            const buAy = bugun.getMonth() + 1;      // getMonth 0'dan başlar
            const buYil = bugun.getFullYear();
            if (ay < 1 || ay > 12) {
                hatalar.push("Son kullanma ayı 01 ile 12 arasında olmalıdır.");
            } else if (yil < buYil || (yil === buYil && ay < buAy)) {
                hatalar.push("Kartın son kullanma tarihi geçmiş.");
            }
        }

        if (cvv.value.length !== 3) {
            hatalar.push("CVV 3 haneli olmalıdır.");
        }
        return hatalar;
    }

    // Siparişi Tamamla (submit olayı)
    odemeFormu.addEventListener("submit", (olay) => {
        olay.preventDefault();

        const yontem = document.querySelector('input[name="yontem"]:checked').value;
        let hatalar = [];
        if (yontem === "kart") {
            hatalar = kartiDogrula();
        }
        if (!document.getElementById("sozlesme").checked) {
            hatalar.push("Devam etmek için sözleşmeleri onaylamalısınız.");
        }

        const kutu = document.getElementById("odeme-sonuc");
        if (hatalar.length > 0) {
            kutu.className = "form-mesaj hata";
            kutu.innerHTML = "<p>Lütfen şunları düzeltin:</p><ul>"
                + hatalar.map(h => `<li>${h}</li>`).join("")
                + "</ul>";
            return;
        }

        // Başarılı: rastgele sipariş numarası, sepeti ve kuponu temizle
        const siparisNo = "CS" + Math.floor(10000 + Math.random() * 90000);
        const tutar = siparisTutarlari().genel;
        // Alerji notu varsa onay ekranında belirt
        const alerjiNotu = localStorage.getItem("ceyAlerjiNotu") || "";
        const alerjiBilgi = document.getElementById("siparis-alerji");
        if (alerjiNotu !== "") {
            alerjiBilgi.textContent = `Alerji notunuz mutfağımıza iletildi: "${alerjiNotu}"`;
            alerjiBilgi.classList.remove("gizli");
        }

        sepet.length = 0;
        sepetiKaydet();
        localStorage.removeItem("ceyKupon");
        localStorage.removeItem("ceySiparisNotu");
        localStorage.removeItem("ceyAlerjiNotu");
        uygulananKupon = "";
        sayaciGuncelle();

        odemeIcerik.classList.add("gizli");
        const tamam = document.getElementById("odeme-tamam");
        tamam.classList.remove("gizli");
        document.getElementById("siparis-no").textContent = siparisNo;
        document.getElementById("siparis-tutar").textContent = `${tutar} TL`;
        tamam.scrollIntoView();
    });
}

// Her sayfa açıldığında
sayaciGuncelle();
sepetiGoster();

// ===== İLETİŞİM SAYFASI: form doğrulama (submit olayı) =====
// Kurallar: ad boş olamaz (en az 3 harf), e-posta @ ve . içermeli,
// telefon isteğe bağlı ama yazılırsa en az 10 rakam olmalı, mesaj en az 10 karakter
function formuDogrula(ad, eposta, telefon, mesaj) {
    const hatalar = [];   // bulunan hataları bu diziye ekleriz

    if (ad === "") {
        hatalar.push("Ad Soyad boş bırakılamaz.");
    } else if (ad.length < 3) {
        hatalar.push("Ad Soyad en az 3 karakter olmalıdır.");
    }

    if (eposta === "") {
        hatalar.push("E-posta boş bırakılamaz.");
    } else if (!eposta.includes("@") || !eposta.includes(".")) {
        hatalar.push("Geçerli bir e-posta girin (örnek: ad@ornek.com).");
    }

    // Telefondaki rakamları say: boşluk, + ve parantezler sayılmaz
    if (telefon !== "") {
        let rakamSayisi = 0;
        for (const karakter of telefon) {
            if (karakter >= "0" && karakter <= "9") {
                rakamSayisi++;
            }
        }
        if (rakamSayisi < 10) {
            hatalar.push("Telefon numarası en az 10 rakam olmalıdır.");
        }
    }

    if (mesaj.length < 10) {
        hatalar.push("Mesaj en az 10 karakter olmalıdır.");
    }

    return hatalar;
}

const iletisimFormu = document.getElementById("iletisim-formu");
if (iletisimFormu) {
    iletisimFormu.addEventListener("submit", (olay) => {
        olay.preventDefault();   // sayfanın yenilenmesini engeller

        // .trim(): baştaki ve sondaki boşlukları siler
        const ad = document.getElementById("ad").value.trim();
        const eposta = document.getElementById("eposta").value.trim();
        const telefon = document.getElementById("telefon").value.trim();
        const mesaj = document.getElementById("mesaj").value.trim();

        const hatalar = formuDogrula(ad, eposta, telefon, mesaj);
        const kutu = document.getElementById("form-mesaj");

        if (hatalar.length > 0) {
            // Hata varsa: listele, form gönderilmez
            kutu.className = "form-mesaj hata";
            kutu.innerHTML = "<p>Lütfen şunları düzeltin:</p><ul>"
                + hatalar.map(h => `<li>${h}</li>`).join("")
                + "</ul>";
        } else {
            // Hata yoksa: teşekkür mesajı, formu temizle
            kutu.className = "form-mesaj basarili";
            kutu.textContent = `Teşekkürler ${ad}! Mesajınız alındı, en kısa sürede dönüş yapacağız.`;
            iletisimFormu.reset();
        }
    });
}
// ===== FOOTER: bülten aboneliği (tüm sayfalarda, submit olayı) =====
const bultenFormu = document.querySelector(".bulten-formu");
if (bultenFormu) {
    bultenFormu.addEventListener("submit", (olay) => {
        olay.preventDefault();
        const eposta = document.getElementById("bulten-eposta").value.trim();
        const mesaj = document.getElementById("bulten-mesaj");

        if (eposta === "") {
            mesaj.className = "bulten-mesaj hata";
            mesaj.textContent = "Lütfen e-posta adresinizi girin.";
        } else if (!eposta.includes("@") || !eposta.includes(".")) {
            mesaj.className = "bulten-mesaj hata";
            mesaj.textContent = "Geçerli bir e-posta girin.";
        } else {
            mesaj.className = "bulten-mesaj basarili";
            mesaj.textContent = "Teşekkürler! Bültenimize abone oldunuz.";
            bultenFormu.reset();
        }
    });
}
