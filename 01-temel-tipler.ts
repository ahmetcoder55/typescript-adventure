// TypeScript'te değişken tanımlarken ':' (iki nokta) ile tipini belirtiriz!

let ad: string = "Enes";
let yas: number = 25;
let aktifMi: boolean = true;

// HATA TESTİ: Aşağıdaki yorum satırını açarsan VS Code anında kırmızı çizgiyle uyarır!
// yas = "Yirmi Beş"; // Hata: Type 'string' is not assignable to type 'number'.

// Dizi (Array) Tanımlama
let diller: string[] = ["C#", "JavaScript", "TypeScript"];
let puanlar: Array<number> = [100,85,95] // C#'taki List<int> yazımına benzer!

console.log(`Geliştirici: ${ad}, Yaş: ${yas}, Bildiği Diller: ${diller.join(", ")}`);