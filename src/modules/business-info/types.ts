export interface Business {
  id: number;
  name: string;
  description: string;
  model: string;
  industry_sector: string;
  operation_scale: string;
  customer_type: string[];
  financial_literacy_level: string;
  sales_channels_type: string[];
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface BusinessFormData {
  name: string;
  description: string;
  model: string;
  industry_sector: string;
  operation_scale: string;
  customer_type: string[];
  financial_literacy_level: string;
  sales_channels_type: string[];
}

export interface BusinessResponse {
  data: Business;
}

export interface BusinessListResponse {
  data: Business[];
}

export interface BusinessCreateResponse {
  data: { id: number };
}

// Financial Literacy Quiz
export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: "easy" | "medium" | "hard";
  explanation?: string;
}

export interface QuizResult {
  score: number;
  level: string;
  correctAnswers: number;
  totalQuestions: number;
}

// Form Steps
export type FormStep =
  | "welcome"
  | "name"
  | "description"
  | "model"
  | "industry"
  | "scale"
  | "customers"
  | "channels"
  | "pre-quiz"
  | "quiz"
  | "summary";

// Options untuk dropdown
export const BUSINESS_TYPES = [
  "Manufaktur",
  "Perdagangan",
  "Jasa",
  "Teknologi",
  "F&B",
  "Retail",
  "Lainnya",
];

export const BUSINESS_MODELS = [
  "B2B",
  "B2C",
  "B2B2C",
  "C2C",
  "Marketplace",
  "Subscription",
  "Freemium",
];

export const INDUSTRY_SECTORS = [
  "Teknologi",
  "Kesehatan",
  "Pendidikan",
  "Keuangan",
  "Retail",
  "F&B",
  "Otomotif",
  "Properti",
  "Tekstil",
  "Lainnya",
];

export const OPERATION_SCALES = [
  "Mikro (1-4 karyawan)",
  "Kecil (5-19 karyawan)",
  "Menengah (20-99 karyawan)",
  "Besar (100+ karyawan)",
];

export const CUSTOMER_TYPES = [
  "Individu",
  "Perusahaan Kecil",
  "Perusahaan Menengah",
  "Perusahaan Besar",
  "Pemerintah",
  "Organisasi Non-Profit",
];

export const FINANCIAL_LITERACY_LEVELS = [
  "Pemula",
  "Menengah",
  "Lanjutan",
  "Ahli",
];

export const SALES_CHANNELS = [
  "Toko Fisik",
  "Website",
  "Marketplace",
  "Media Sosial",
  "Aplikasi Mobile",
  "Telepon",
  "Email",
  "Direct Sales",
];

// Quiz Questions
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Easy Questions (1-3)
  {
    id: 1,
    difficulty: "easy",
    question: "Apa yang dimaksud dengan cash flow dalam bisnis?",
    options: [
      "Total uang yang dimiliki perusahaan",
      "Aliran masuk dan keluar uang dalam periode tertentu",
      "Keuntungan bersih perusahaan",
      "Modal awal untuk memulai bisnis",
    ],
    correctAnswer: 1,
    explanation:
      "Cash flow adalah aliran masuk dan keluar uang dalam periode tertentu yang menunjukkan likuiditas perusahaan.",
  },
  {
    id: 2,
    difficulty: "easy",
    question: "Manakah yang termasuk aset lancar?",
    options: ["Tanah", "Bangunan", "Kas dan piutang", "Mesin produksi"],
    correctAnswer: 2,
    explanation:
      "Aset lancar adalah aset yang dapat dikonversi menjadi uang tunai dalam waktu kurang dari satu tahun.",
  },
  {
    id: 3,
    difficulty: "easy",
    question: "Apa perbedaan antara revenue dan profit?",
    options: [
      "Revenue sama dengan profit",
      "Revenue adalah total pendapatan, profit adalah pendapatan dikurangi biaya",
      "Revenue adalah keuntungan bersih",
      "Profit adalah total pendapatan",
    ],
    correctAnswer: 1,
    explanation:
      "Revenue adalah total pendapatan kotor, sedangkan profit adalah pendapatan setelah dikurangi semua biaya.",
  },
  // Medium Questions (4-6)
  {
    id: 4,
    difficulty: "medium",
    question: "Apa yang dimaksud dengan Break Even Point (BEP)?",
    options: [
      "Titik dimana perusahaan mulai rugi",
      "Titik dimana total pendapatan sama dengan total biaya",
      "Titik dimana perusahaan mencapai profit maksimum",
      "Titik dimana perusahaan harus tutup",
    ],
    correctAnswer: 1,
    explanation:
      "BEP adalah titik dimana total pendapatan sama dengan total biaya, sehingga tidak ada keuntungan maupun kerugian.",
  },
  {
    id: 5,
    difficulty: "medium",
    question:
      "Manakah rasio yang mengukur kemampuan perusahaan membayar hutang jangka pendek?",
    options: [
      "Debt to Equity Ratio",
      "Return on Investment",
      "Current Ratio",
      "Profit Margin",
    ],
    correctAnswer: 2,
    explanation:
      "Current Ratio mengukur kemampuan perusahaan membayar kewajiban jangka pendek dengan aset lancar.",
  },
  {
    id: 6,
    difficulty: "medium",
    question: "Apa fungsi utama dari laporan laba rugi?",
    options: [
      "Menunjukkan posisi keuangan pada titik waktu tertentu",
      "Menunjukkan performa keuangan dalam periode tertentu",
      "Menunjukkan perubahan modal pemilik",
      "Menunjukkan aliran kas masuk dan keluar",
    ],
    correctAnswer: 1,
    explanation:
      "Laporan laba rugi menunjukkan performa keuangan perusahaan dalam periode tertentu melalui pendapatan dan beban.",
  },
  // Hard Questions (7-10)
  {
    id: 7,
    difficulty: "hard",
    question:
      "Dalam analisis investasi, apa yang dimaksud dengan NPV (Net Present Value)?",
    options: [
      "Nilai investasi saat ini",
      "Selisih antara present value dari cash flow dengan investasi awal",
      "Total return dari investasi",
      "Waktu balik modal investasi",
    ],
    correctAnswer: 1,
    explanation:
      "NPV adalah selisih antara present value dari arus kas masuk dengan investasi awal yang menunjukkan nilai tambah investasi.",
  },
  {
    id: 8,
    difficulty: "hard",
    question:
      "Apa yang dimaksud dengan WACC (Weighted Average Cost of Capital)?",
    options: [
      "Biaya rata-rata pinjaman bank",
      "Biaya modal rata-rata tertimbang dari semua sumber pembiayaan",
      "Tingkat bunga pasar",
      "Biaya operasional perusahaan",
    ],
    correctAnswer: 1,
    explanation:
      "WACC adalah biaya modal rata-rata tertimbang yang mencerminkan biaya dari semua sumber pembiayaan perusahaan.",
  },
  {
    id: 9,
    difficulty: "hard",
    question:
      "Dalam budgeting, apa perbedaan antara variance analysis dan scenario analysis?",
    options: [
      "Variance menganalisis perbedaan budget vs aktual, scenario menganalisis kemungkinan masa depan",
      "Variance untuk jangka pendek, scenario untuk jangka panjang",
      "Variance lebih akurat daripada scenario",
      "Tidak ada perbedaan keduanya",
    ],
    correctAnswer: 0,
    explanation:
      "Variance analysis membandingkan budget dengan aktual, sedangkan scenario analysis menganalisis berbagai kemungkinan di masa depan.",
  },
  {
    id: 10,
    difficulty: "hard",
    question: "Apa yang dimaksud dengan Economic Value Added (EVA)?",
    options: [
      "Keuntungan akuntansi perusahaan",
      "Keuntungan ekonomis setelah dikurangi biaya modal",
      "Nilai tambah dari perspektif pelanggan",
      "Pertumbuhan nilai saham",
    ],
    correctAnswer: 1,
    explanation:
      "EVA adalah keuntungan ekonomis yang tersisa setelah dikurangi biaya modal, menunjukkan nilai tambah yang diciptakan perusahaan.",
  },
];
