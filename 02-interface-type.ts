// === 1. INTERFACE KULLANIMI ===
interface IUrun {
    id: number;
    ad: string;
    fiyat: number;
    aciklama?: string; // '?' işareti: Bu alan gelmese de olur (Opsiyonel)
}

// Şablona uygun bir nesne oluşturalım
const laptop: IUrun = {
    id: 1,
    ad: "MacBook Pro",
    fiyat: 65000
    // Dikkat: aciklama yazmadık ama '?' koyduğumuz için TypeScript kızmadı!
};

// HATA TESTİ: Eğer 'fiyat' alanını silersen veya string yazarsan VS Code anında kırmızı çizer!
console.log("Ürün Bilgisi:", laptop);


// === 2. INTERFACE KALITIMI (EXTENDS) ===
// IUrun özelliklerini alıp üzerine yeni özellik ekleme
interface IIndirimliUrun extends IUrun {
    indirimOrani: number;
}

const kampanyaliTelefon: IIndirimliUrun = {
    id: 2,
    ad: "iPhone 15",
    fiyat: 50000,
    aciklama: "Süper fırsat",
    indirimOrani: 15
};
console.log("Kampanyalı Ürün:", kampanyaliTelefon);


// === 3. TYPE VE UNION TYPES (SADECE BELİRLİ DEĞERLERİ KABUL ETME) ===
// C#'taki Enum mantığının çok daha pratik hali!
type SiparisDurumu = "Hazirlaniyor" | "Kargoda" | "TeslimEdildi" | "Iptal";

let mevcutSiparis: SiparisDurumu = "Kargoda";

// HATA TESTİ: Aşağıdaki yorumu açarsan hata verir, çünkü listede "Beklemede" yok!
// mevcutSiparis = "Beklemede"; 

console.log("Siparişin Son Durumu:", mevcutSiparis);
