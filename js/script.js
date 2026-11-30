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

// Hafta 7 - Adım 3: prompt ile adet alma ve toplam hesaplama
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
