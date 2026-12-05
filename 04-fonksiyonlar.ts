// === 1. PARAMETRE VE DÖNÜŞ TİPİ BELİRTME ===
// C#'taki: public decimal KdvHesapla(decimal fiyat, decimal oran = 0.20m)
function kdvHesapla(fiyat: number, oran: number = 0.20): number {
    return fiyat + (fiyat * oran);
}

// === 2. ARROW FUNCTION & OPSİYONEL PARAMETRE (?) ===
// 'indirimKodu' gelmese de olur (?)
const sepetTutariHesapla = (urunFiyati: number, adet: number, indirimKodu?: string): number => {
    let toplam = urunFiyati * adet;

    if (indirimKodu === "KANKA10") {
        toplam = toplam * 0.90; // %10 indirim uygula
    }

    return toplam;
};

// === 3. VOID FONKSİYON (GERİYE DEĞER DÖNDÜRMEYEN) ===
const fisiYazdir = (musteriAdi: string, odenecekTutar: number): void => {
    console.log("============================");
    console.log(`Müşteri: ${musteriAdi}`);
    console.log(`Ödenecek Net Tutar: ${odenecekTutar} TL`);
    console.log("============================\n");
};

// --- KÜÇÜK UYGULAMA: SİPARİŞ HESAPLAYICI ---
const hamFiyat = 1000;
const kdvliFiyat = kdvHesapla(hamFiyat); // Varsayılan %20 KDV uygulanır
const sonTutar = sepetTutariHesapla(kdvliFiyat, 2, "KANKA10"); // 2 adet + indirim kodu

fisiYazdir("Ahmet", sonTutar);
