// Hafta 7 - Adım 1: script.js bağlantı testi
console.log("Merhaba Cey Sweet!");

// Hafta 7 - Adım 2: Değişkenler ve veri tipleri
const dukkanAdi = "Cey Sweet";       // string: değişmez
const profiterolFiyati = 120;        // number
const cupcakeFiyati = 90;            // number
const kruvasanFiyati = 75;           // number
const UCRETSIZ_TESLIMAT = 200;       // sabit: büyük harfle yazılır
let acikMi = true;                   // boolean: değişebilir

console.log(dukkanAdi, profiterolFiyati, cupcakeFiyati, kruvasanFiyati);
console.log(`Ücretsiz teslimat sınırı: ${UCRETSIZ_TESLIMAT} TL`);
console.log("Dükkân açık mı?", acikMi);
console.log(typeof dukkanAdi, typeof profiterolFiyati, typeof acikMi);

// Hafta 7 - Adım 3-5: prompt ile sipariş (Hafta 8 - Adım 6: fonksiyona taşındı)
// Artık sayfa açılınca otomatik sorulmuyor. Denemek için Console'a siparisAl() yazın.
function siparisAl() {
    const adetProfiterol = Number(prompt("Kaç profiterol istersiniz?"));
    const adetCupcake = Number(prompt("Kaç cupcake istersiniz?"));
    const adetKruvasan = Number(prompt("Kaç kruvasan istersiniz?"));

    const toplam = adetProfiterol * profiterolFiyati
                 + adetCupcake * cupcakeFiyati
                 + adetKruvasan * kruvasanFiyati;

    console.log("Adetler:", adetProfiterol, adetCupcake, adetKruvasan, typeof adetProfiterol);
    console.log("Toplam:", toplam);

    // Hafta 7 - Adım 5: hatalı girişi kontrol etme
    // isNaN → sayı değil mi? || → biri bile doğruysa true
    const hataliGiris = isNaN(adetProfiterol) || isNaN(adetCupcake) || isNaN(adetKruvasan)
                     || adetProfiterol < 0 || adetCupcake < 0 || adetKruvasan < 0;

    if (hataliGiris) {
        alert("Lütfen her tatlı için 0 veya daha büyük bir sayı girin.");
    } else if (toplam === 0) {
        alert("Sepetiniz boş. En az bir tatlı seçin.");
    } else {
        // Hafta 7 - Adım 4: if / else ile teslimat mesajı
        let mesaj = `${dukkanAdi}: toplam tutarınız ${toplam} TL. `;

        if (toplam >= UCRETSIZ_TESLIMAT) {
            mesaj += "Teslimat ücretsiz!";
        } else {
            const kalan = UCRETSIZ_TESLIMAT - toplam;
            mesaj += `Ücretsiz teslimat için ${kalan} TL daha ekleyin.`;
        }

        console.log(mesaj);
        alert(mesaj);
    }
}

// Hafta 8 - Adım 1: ürünler dizisi (nesne dizisi)
const urunler = [
    {
        ad: "Profiterol", fiyat: profiterolFiyati, kategori: "çikolatalı",
        gorsel: "images/profiterol.jpg", alt: "Çikolata soslu ve fıstıklı profiterol",
        aciklama: "Kremalı hamur topları, çikolata sosu ve fıstık ile."
    },
    {
        ad: "Çikolatalı Cupcake", fiyat: cupcakeFiyati, kategori: "çikolatalı",
        gorsel: "images/cupcake.jpg", alt: "Üzerinde kiraz olan çikolatalı cupcake",
        aciklama: "Çikolatalı krema, çikolata parçaları ve kiraz ile."
    },
    {
        ad: "Kruvasan", fiyat: kruvasanFiyati, kategori: "hamur işi",
        gorsel: "images/kruvasan.jpg", alt: "Mermer tahta üzerinde altın renginde kruvasan",
        aciklama: "Kat kat, dışı çıtır ve içi yumuşak."
    },
    {
        ad: "Sütlaç", fiyat: 65, kategori: "sütlü",
        gorsel: "", alt: "",   // görsel henüz yok
        aciklama: "Fırında, üzeri kızarmış ev usulü sütlaç."
    }
];

console.log("İlk ürün:", urunler[0].ad);
console.log("Son ürün:", urunler[urunler.length - 1].ad);
console.log("Ürün sayısı:", urunler.length);
console.table(urunler);

// Hafta 8 - Adım 2: fonksiyonlar
// Parametre: fiyat, adet  →  return ile sonucu geri verir
function toplamTutar(fiyat, adet) {
    return fiyat * adet;
}

// Tutara göre teslimat mesajı döndürür
function teslimatMesaji(tutar) {
    if (tutar >= UCRETSIZ_TESLIMAT) {
        return "Teslimat ücretsiz";
    }
    return `Ücretsiz teslimat için ${UCRETSIZ_TESLIMAT - tutar} TL daha ekleyin`;
}

// Bir ürün listesindeki fiyatları toplar (for...of döngüsü)
function sepetToplami(liste) {
    let toplam = 0;
    for (const urun of liste) {
        toplam += urun.fiyat;
    }
    return toplam;
}

// Arrow function: kısa yazım
const indirimliFiyat = (fiyat, yuzde) => fiyat - fiyat * yuzde / 100;

console.log("2 profiterol:", toplamTutar(profiterolFiyati, 2), "TL");
console.log("150 TL için:", teslimatMesaji(150));
console.log("Her üründen birer tane:", sepetToplami(urunler), "TL");
console.log("Cupcake %10 indirimli:", indirimliFiyat(cupcakeFiyati, 10), "TL");
console.log("İç içe çağrı:", teslimatMesaji(toplamTutar(kruvasanFiyati, 3)));

// Hafta 8 - Adım 3: dizi metotları
// filter: koşula uyan TÜM ürünleri yeni dizi olarak verir
const ucuzlar = urunler.filter(u => u.fiyat <= 80);
const cikolatalilar = urunler.filter(u => u.kategori === "çikolatalı");

// find: koşula uyan İLK ürünü verir (yoksa undefined)
const ilkPahali = urunler.find(u => u.fiyat > 100);

// map: her üründen yeni bir değer üretir → yeni dizi
const urunAdlari = urunler.map(u => u.ad);

// reduce: tüm diziyi tek bir değere indirir (0 = başlangıç)
const fiyatToplami = urunler.reduce((t, u) => t + u.fiyat, 0);

// includes / indexOf: dizide var mı, kaçıncı sırada?
const adVarMi = urunAdlari.includes("Kruvasan");
const kruvasanSirasi = urunAdlari.indexOf("Kruvasan");

// En pahalı ürün: döngü + karşılaştırma
let enPahali = urunler[0];
for (const urun of urunler) {
    if (urun.fiyat > enPahali.fiyat) {
        enPahali = urun;
    }
}

console.log("80 TL ve altı:", ucuzlar.map(u => u.ad).join(", "));
console.log("Çikolatalılar:", cikolatalilar.length, "ürün");
console.log("100 TL üstü ilk ürün:", ilkPahali.ad);
console.log("Ürün adları:", urunAdlari.join(" | "));
console.log("reduce ile toplam:", fiyatToplami, "TL");
console.log("Kruvasan var mı?", adVarMi, "- sırası:", kruvasanSirasi);
console.log("En pahalı:", enPahali.ad, `(${enPahali.fiyat} TL)`);

// Hafta 8 - Adım 4: listeyi sayfada gösterme
// HTML'de: <ul id="urun-listesi"></ul> ve <p id="toplam"></p>
const liste = document.getElementById("urun-listesi");
liste.innerHTML = "";   // önce temizle, sonra doldur

for (const urun of urunler) {
    liste.innerHTML += `<li>${urun.ad} — ${urun.fiyat} TL</li>`;
}

document.getElementById("toplam").textContent =
    `Menüde ${urunler.length} tatlı var. En pahalısı: ${enPahali.ad} (${enPahali.fiyat} TL)`;

// Hafta 8 - Adım 5: ürün kartlarını JavaScript ile oluşturma
// HTML'de: <div class="kartlar" id="kartlar"></div>
// Kartın görünümü style.css'teki .kartlar (Grid) ve .kart kurallarından gelir
function kartOlustur(u) {
    // Görsel varsa figure ekle, yoksa boş bırak
    let gorselHtml = "";
    if (u.gorsel !== "") {
        gorselHtml = `
            <figure>
                <img src="${u.gorsel}" alt="${u.alt}" width="300">
            </figure>`;
    }

    return `
        <article class="kart">
            <h3>${u.ad}</h3>
            ${gorselHtml}
            <p>${u.aciklama}</p>
            <p class="fiyat">${u.fiyat} TL</p>
        </article>`;
}

const kartAlani = document.getElementById("kartlar");
kartAlani.innerHTML = "";
urunler.forEach(u => {
    kartAlani.innerHTML += kartOlustur(u);
});

// Hafta 8 - Adım 6: sepet dizisi ve sepeteEkle fonksiyonu
// Hafta 9'da bu fonksiyon bir "Sepete ekle" düğmesine bağlanacak
const sepet = [];

function sepeteEkle(urun) {
    sepet.push(urun);
    sepetiGoster();
}

function sepetiGoster() {
    const sepetListesi = document.getElementById("sepet-listesi");
    sepetListesi.innerHTML = "";
    sepet.forEach(u => {
        sepetListesi.innerHTML += `<li>${u.ad} — ${u.fiyat} TL</li>`;
    });

    const tutar = sepetToplami(sepet);   // Adım 2'deki fonksiyon
    document.getElementById("sepet-ozeti").textContent =
        `Sepette ${sepet.length} ürün, toplam ${tutar} TL. ${teslimatMesaji(tutar)}.`;
}

// Örnek: profiterol ve sütlaç ekle
sepeteEkle(urunler[0]);
sepeteEkle(urunler.find(u => u.ad === "Sütlaç"));
