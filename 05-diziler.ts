// === 1. KLASİK TİP GÜVENLİ DİZİLER ===
let kategoriler: string[] = ["Elektronik", "Giyim", "Kitap"];
kategoriler.push("Spor"); // Sadece string eklenebilir!

// === 2. TUPLE (SABİT UZUNLUKLU VE TİPLİ DİZİ) ===
// İlk eleman kesin string (Ürün Adı), ikinci eleman kesin number (Stok Adedi) olmalı
let urunStokBilgisi: [string, number] = ["Mekanik Klavye", 15];

// === 3. READONLY (SADECE OKUNABİLİR / DEĞİŞTİRİLEMEZ DİZİ) ===
const sabitGunler: readonly string[] = ["Pazartesi", "Salı", "Çarşamba"];
// sabitGunler.push("Perşembe"); // HATA VERİR! Çünkü readonly.

// --- KÜÇÜK UYGULAMA: DEPO STOK KONTROLÜ ---
const stokTakip = (urun: [string, number], satilanAdet: number): void => {
    const [urunAdi, mevcutStok] = urun; // Destructuring ile parçaladık

    console.log(`Ürün: ${urunAdi} | Başlangıç Stoğu: ${mevcutStok}`);

    if (satilanAdet > mevcutStok) {
        console.log(`❌ HATA: Yetersiz stok! En fazla ${mevcutStok} adet satabilirsiniz.`);
    } else {
        const kalanStok = mevcutStok - satilanAdet;
        console.log(`✅ Satış başarılı! Kalan güncel stok: ${kalanStok}`);
    }
};

stokTakip(urunStokBilgisi, 4);  // Başarılı satış
stokTakip(urunStokBilgisi, 20); // Yetersiz stok uyarısı
