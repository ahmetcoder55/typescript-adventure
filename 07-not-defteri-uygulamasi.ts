// 1. UNION TYPE: Sadece bu 3 kategoriye izin veriyoruz
type Kategori = "Yazılım" | "Kişisel" | "İş";

// 2. INTERFACE: Not nesnemizin şablonu
interface INot {
    id: number;
    baslik: string;
    icerik: string;
    kategori: Kategori;
    onemliMi: boolean;
    etiketler?: string[]; // Opsiyonel dizi
}

// 3. LİSTE (VERİTABANI SİMÜLASYONU)
let notDefteri: Array<INot> = [
    {
        id: 1,
        baslik: "ASP.NET Core CORS Ayarı",
        icerik: "Program.cs içinde AddCors ve UseCors eklemeyi unutma.",
        kategori: "Yazılım",
        onemliMi: true,
        etiketler: ["dotnet", "api", "backend"]
    },
    {
        id: 2,
        baslik: "Market Alışverişi",
        icerik: "Kahve, süt ve yumurta alınacak.",
        kategori: "Kişisel",
        onemliMi: false
    }
];

// === UYGULAMA METOTLARI (CRUD İŞLEMLERİ) ===

// A) YENİ NOT EKLEME (CREATE)
const notEkle = (baslik: string, icerik: string, kategori: Kategori, onemliMi: boolean = false, etiketler?: string[]): void => {
    const yeniNot: INot = {
        id: notDefteri.length > 0 ? Math.max(...notDefteri.map(n => n.id)) + 1 : 1,
        baslik,
        icerik,
        kategori,
        onemliMi,
        ...(etiketler ? { etiketler } : {}) // Eğer etiketler varsa objeye ekle, yoksa hiç koyma!
    };

    // Spread operatörü ile orijinal listeyi bozmadan üzerine ekleme (React stili!)
    notDefteri = [...notDefteri, yeniNot];
    console.log(`✅ YENİ NOT EKLENDİ: "${baslik}" [${kategori}]`);
};

// B) NOT SİLME (DELETE)
const notSil = (id: number): void => {
    const silinecekVarMi = notDefteri.some(n => n.id === id);

    if (!silinecekVarMi) {
        console.log(`⚠️ HATA: ${id} numaralı not bulunamadı!`);
        return;
    }

    // Filter metodu ile silinecek ID hariç diğerlerini tutuyoruz
    notDefteri = notDefteri.filter(n => n.id !== id);
    console.log(`🗑️ SİLİNDİ: ${id} numaralı not defterden kaldırıldı.`);
};

// C) NOT GÜNCELLEME (UPDATE - Önem Durumunu Değiştirme)
const onemDurumuDegistir = (id: number): void => {
    const not = notDefteri.find(n => n.id === id);
    if (not) {
        not.onemliMi = !not.onemliMi; // True ise False, False ise True yapar
        console.log(`⭐ GÜNCELLENDİ: "${not.baslik}" önem durumu -> ${not.onemliMi ? "Önemli" : "Normal"}`);
    }
};

// D) KATEGORİYE GÖRE FİLTRELEME (READ - FILTER)
const kategoriyeGoreListele = (kategori: Kategori): void => {
    console.log(`\n🔍 --- '${kategori}' KATEGORİSİNDEKİ NOTLAR ---`);
    const filtrelenmis = notDefteri.filter(n => n.kategori === kategori);

    if (filtrelenmis.length === 0) {
        console.log("Bu kategoride henüz not yok.");
        return;
    }

    filtrelenmis.forEach(notYazdir);
};

// E) TÜM NOTLARI LİSTELEME (READ - ALL)
const tumNotlariGoster = (): void => {
    console.log("\n📒 ================= TÜM NOT DEFTERİ =================");
    if (notDefteri.length === 0) {
        console.log("Not defteriniz şu an bomboş.");
    } else {
        notDefteri.forEach(notYazdir);
    }
    console.log("======================================================\n");
};

// Yardımcı Formatlama Fonksiyonu (Tek bir notu ekrana şık basar)
const notYazdir = (not: INot): void => {
    const yildiz = not.onemliMi ? "⭐" : "  ";
    const etiketMetni = not.etiketler ? ` | Etiketler: #${not.etiketler.join(" #")}` : "";
    console.log(`${yildiz} [${not.id}] ${not.baslik.toUpperCase()} (${not.kategori})`);
    console.log(`    İçerik: ${not.icerik}${etiketMetni}\n`);
};

// === SENARYO TESTİ (UYGULAMAYI ÇALIŞTIRALIM) ===

tumNotlariGoster(); // Başlangıç notlarını gör

notEkle("TypeScript Generics Çalış", "C# ile kıyaslayarak Generic yapısını kavra.", "Yazılım", true, ["ts", "öğrenme"]);
notEkle("Toplantı Notu", "Pazartesi sabah 10:00'da sprint planlaması var.", "İş", false);

onemDurumuDegistir(2); // Market alışverişini önemli yap
notSil(1);             // 1 numaralı notu sil

tumNotlariGoster();    // Son durumu gör
kategoriyeGoreListele("Yazılım"); // Sadece Yazılım notlarını filtrele
