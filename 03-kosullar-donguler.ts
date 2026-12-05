// Önce bir şablon (interface) çizelim ki döngülerde tip güvenliğini görelim
interface IOgrenci {
    id: number;
    ad: string;
    not: number;
    aktifMi: boolean;
}

const ogrenciler: IOgrenci[] = [
    { id: 1, ad: "Ahmet", not: 85, aktifMi: true },
    { id: 2, ad: "Mehmet", not: 45, aktifMi: true },
    { id: 3, ad: "Ayşe", not: 92, aktifMi: false },
    { id: 4, ad: "Fatma", not: 70, aktifMi: true }
];

// === 1. KOŞULLAR (IF - ELSE & TERNARY) ===
const gecmeNotu: number = 50;

// === 2. DÖNGÜLER (FOR...OF VE FOREACH) ===
console.log("--- 1. Klasik for...of Döngüsü (C#'taki foreach gibi) ---");

// 'ogrenci' değişkeninin tipini belirtmesek bile TS onun 'IOgrenci' olduğunu otomatik bilir!
for (const ogrenci of ogrenciler) {
    if (!ogrenci.aktifMi) {
        console.log(`${ogrenci.ad} şu an pasif öğrenci.`);
        continue; // Bir sonraki tura geç
    }

    // Kısa if-else (Ternary Operatör)
    const durum: string = ogrenci.not >= gecmeNotu ? "Geçti ✅" : "Kaldı ❌";
    console.log(`Öğrenci: ${ogrenci.ad} | Not: ${ogrenci.not} | Durum: ${durum}`);
}

// === 3. TİP GÜVENLİ DİZİ METOTLARI (FILTER & MAP) ===
console.log("\n--- 2. Geçen Aktif Öğrenciler ---");

// TS burada 'o' parametresinin IOgrenci olduğunu bilir, 'o.' yazdığın an özellikleri listeler
const basariliOgrenciler: IOgrenci[] = ogrenciler.filter(o => o.aktifMi && o.not >= gecmeNotu);

basariliOgrenciler.forEach(o => {
    console.log(`Tebrikler ${o.ad}! Puanın: ${o.not}`);
});
