// Game catalog data. Names, prices, and item counts are realistic but illustrative.
// Currencies are IDR (Indonesian Rupiah) and intentionally not "fake-precise".

export type Game = {
  id: string;
  name: string;
  short: string; // 2-3 word label
  category: "MOBA" | "Battle Royale" | "RPG" | "FPS" | "Sports";
  denomination: string; // e.g. "86 Diamonds", "250 UC"
  unit: string; // e.g. "DM", "UC"
  packages: { amount: number; price: number }[]; // amount in unit, price in IDR
  hue: string; // background hue for the cover swatch
};

export const GAMES: Game[] = [
  {
    id: "mlbb",
    name: "Mobile Legends",
    short: "MLBB",
    category: "MOBA",
    denomination: "Diamond",
    unit: "DM",
    hue: "#1c2a4d",
    packages: [
      { amount: 86, price: 22000 },
      { amount: 172, price: 43000 },
      { amount: 257, price: 64000 },
      { amount: 706, price: 169000 },
      { amount: 1412, price: 329000 },
    ],
  },
  {
    id: "ff",
    name: "Free Fire",
    short: "FF",
    category: "Battle Royale",
    denomination: "Diamond",
    unit: "DM",
    hue: "#3a1a1f",
    packages: [
      { amount: 70, price: 11000 },
      { amount: 355, price: 53000 },
      { amount: 720, price: 105000 },
      { amount: 1450, price: 209000 },
      { amount: 3640, price: 519000 },
    ],
  },
  {
    id: "pubgm",
    name: "PUBG Mobile",
    short: "PUBGM",
    category: "Battle Royale",
    denomination: "UC",
    unit: "UC",
    hue: "#1a3a2a",
    packages: [
      { amount: 60, price: 14500 },
      { amount: 325, price: 74500 },
      { amount: 660, price: 149000 },
      { amount: 1800, price: 399000 },
    ],
  },
  {
    id: "gi",
    name: "Genshin Impact",
    short: "Genshin",
    category: "RPG",
    denomination: "Genesis Crystal",
    unit: "GC",
    hue: "#2a1f3a",
    packages: [
      { amount: 60, price: 16000 },
      { amount: 300, price: 79000 },
      { amount: 980, price: 249000 },
      { amount: 1980, price: 499000 },
    ],
  },
  {
    id: "valorant",
    name: "Valorant",
    short: "Valorant",
    category: "FPS",
    denomination: "VP",
    unit: "VP",
    hue: "#1a1f2a",
    packages: [
      { amount: 475, price: 50000 },
      { amount: 1000, price: 100000 },
      { amount: 2050, price: 200000 },
    ],
  },
  {
    id: "codm",
    name: "Call of Duty Mobile",
    short: "CODM",
    category: "FPS",
    denomination: "CP",
    unit: "CP",
    hue: "#2a1a1a",
    packages: [
      { amount: 80, price: 14000 },
      { amount: 400, price: 69000 },
      { amount: 1200, price: 199000 },
    ],
  },
  {
    id: "eafc",
    name: "EA FC Mobile",
    short: "EA FC",
    category: "Sports",
    denomination: "FC Points",
    unit: "FC",
    hue: "#1a2a1a",
    packages: [
      { amount: 500, price: 65000 },
      { amount: 1050, price: 129000 },
      { amount: 2200, price: 249000 },
    ],
  },
  {
    id: "hok",
    name: "Honor of Kings",
    short: "HOK",
    category: "MOBA",
    denomination: "Token",
    unit: "TK",
    hue: "#2a2a1a",
    packages: [
      { amount: 60, price: 12000 },
      { amount: 300, price: 59000 },
      { amount: 600, price: 119000 },
    ],
  },
];

export const STATS = [
  { value: "12.4", unit: "dtk", label: "Rata-rata proses" },
  { value: "60+", unit: "game", label: "Didukung" },
  { value: "2.1", unit: "jt", label: "Pengguna aktif" },
  { value: "99.7", unit: "%", label: "Transaksi sukses" },
];

export const PAYMENT_METHODS = [
  { id: "qris", name: "QRIS", group: "Scan bayar" },
  { id: "dana", name: "DANA", group: "E-Wallet" },
  { id: "ovo", name: "OVO", group: "E-Wallet" },
  { id: "gopay", name: "GoPay", group: "E-Wallet" },
  { id: "shopeepay", name: "ShopeePay", group: "E-Wallet" },
  { id: "bca", name: "BCA VA", group: "Virtual Account" },
  { id: "mandiri", name: "Mandiri VA", group: "Virtual Account" },
  { id: "bni", name: "BNI VA", group: "Virtual Account" },
  { id: "alfamart", name: "Alfamart", group: "Retail" },
  { id: "indomaret", name: "Indomaret", group: "Retail" },
];

export const STEPS = [
  {
    n: "01",
    title: "Pilih game",
    body: "Cari game favorit dari 60+ judul. Pilih nominal Diamond, UC, atau item lain yang kamu mau.",
  },
  {
    n: "02",
    title: "Masukkan ID",
    body: "Ketik User ID dan Zone ID kamu. Sistem validasi server target otomatis, jadi salah ketik ketahuan.",
  },
  {
    n: "03",
    title: "Bayar",
    body: "Pakai QRIS, e-wallet, atau virtual account. Struk langsung masuk ke halaman setelah bayar.",
  },
  {
    n: "04",
    title: "Top up masuk",
    body: "Diamond masuk rata-rata 12 detik. Notifikasi WhatsApp opsional, kalau kamu mau di-follow up.",
  },
];

export const FAQ = [
  {
    q: "Berapa lama proses top up?",
    a: "Rata-rata 12 detik untuk QRIS dan e-wallet. Virtual account 1 sampai 3 menit. Kalau lebih dari 5 menit, refund otomatis kami proses.",
  },
  {
    q: "Aman nggak masukin User ID?",
    a: "User ID cuma dipakai untuk mengirim item. Kami tidak bisa login ke akun, ganti password, atau menarik item. Transaksi tercatat di struk digital.",
  },
  {
    q: "Kalau salah ketik ID gimana?",
    a: "Sistem menolak transaksi saat ID tidak cocok dengan server. Jadi salah ketik ketahuan sebelum bayar. Kalau sudah terlanjur bayar, hubungi CS dalam 1 jam.",
  },
  {
    q: "Ada minimum transaksi?",
    a: "Minimum Rp 5.000. Tidak ada maksimum, tapi transaksi di atas Rp 5.000.000 butuh verifikasi KTP satu kali.",
  },
  {
    q: "Bisa bayar pakai pulsa?",
    a: "Bisa, lewat Telkomsel dan XL. Pilih metode Pulsa di halaman pembayaran. Potong langsung dari pulsa utama.",
  },
  {
    q: "Kalian buka 24 jam?",
    a: "Top up otomatis 24 jam. Customer service manusia 06.00 sampai 24.00 WIB lewat WhatsApp.",
  },
];

export const TESTIMONIALS = [
  {
    quote: "Coba tengah malam, QRIS bayar, 8 detik kemudian Diamond masuk. Tidak ada drama.",
    name: "Reyna Aulia",
    role: "Main MLBB, Rank Mythic",
  },
  {
    quote: "Harganya paling fair kalau dibandingin tempat lain. Tidak ada biaya admin nyembunyi.",
    name: "Bagas Pratama",
    role: "Main PUBGM, Squad ranked",
  },
  {
    quote: "Sudah 14 bulan langganan. Pernah ada masalah, CS beneran tangani, bukan robot.",
    name: "Kirana W.",
    role: "Main Genshin, AR 60",
  },
];
