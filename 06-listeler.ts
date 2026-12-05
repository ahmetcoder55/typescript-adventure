// C#'taki Model / Entity sınıfımız gibi
interface IGorev {
    id: number;
    baslik: string;
    tamamlandiMi: boolean;
}

// C#'taki: List<IGorev> gorevListesi = new List<IGorev>();
let gorevListesi: Array<IGorev> = [
    { id: 1, baslik: "TypeScript fonksiyonları öğren", tamamlandiMi: true },
    { id: 2, baslik: ".NET Web API projesini ayağa kaldır", tamamlandiMi: false }
];

// --- KÜÇÜK UYGULAMA: MİNİ TODO YÖNETİCİSİ ---

// 1. Listeye Yeni Görev Ekleme Metodu
const gorevEkle = (yeniBaslik: string): void => {
    const yeniGorev: IGorev = {
        id: gorevListesi.length + 1,
        baslik: yeniBaslik,
        tamamlandiMi: false
    };
    gorevListesi.push(yeniGorev);
    console.log(`➕ Eklendi: "${yeniBaslik}"`);
};

// 2. Görevi Tamamlandı Olarak İşaretleme Metodu
const gorevTamamla = (id: number): void => {
    const bulunanGorev = gorevListesi.find(g => g.id === id);
    if (bulunanGorev) {
        bulunanGorev.tamamlandiMi = true;
        console.log(`✔️ Tamamlandı: "${bulunanGorev.baslik}"`);
    } else {
        console.log(`⚠️ ID ${id} bulunamadı.`);
    }
};

// 3. Listeyi Ekrana Yazdırma Metodu
const listeyiGoster = (): void => {
    console.log("\n--- GÜNCEL GÖREV LİSTESİ ---");
    gorevListesi.forEach(g => {
        const durumIkonu = g.tamamlandiMi ? "[X]" : "[ ]";
        console.log(`${durumIkonu} ${g.id}. ${g.baslik}`);
    });
    console.log("----------------------------\n");
};

// Uygulamayı Test Edelim
listeyiGoster();
gorevEkle("React projesine başla");
gorevTamamla(2);
listeyiGoster();
