export type ProjectCategory =
  | "Semua"
  | "Poster & Key Art"
  | "Event & Organisasi";

export interface PortfolioProject {
  id: string;
  filename: string;
  path: string;
  width: number;
  height: number;
  span?: number;
  title: string;
  kicker: string;
  category: Exclude<ProjectCategory, "Semua">;
  showInShowcase: boolean;
  caption: string;
  aspectRatio: string;
  dominantTone: string;
  tools: string[];
  year: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Semua",
  "Poster & Key Art",
  "Event & Organisasi",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "avengers-doomsday",
    filename: "avengers-doomsday.jpg",
    path: "/projects/avengers-doomsday.jpg",
    width: 810,
    height: 1012,
    title: "Avengers: Doomsday",
    kicker: "Movie Poster · Dark Fantasy",
    category: "Poster & Key Art",
    showInShowcase: true,
    caption:
      "Manipulasi pencahayaan dramatis, komposisi siluet karakter, dan tipografi sinematik bertema Doomsday di Canva.",
    aspectRatio: "4:5",
    dominantTone: "#2A2419",
    tools: ["Canva"],
    year: "2026",
  },
  {
    id: "interstellar",
    filename: "interstellar.jpg",
    path: "/projects/interstellar.jpg",
    width: 810,
    height: 1012,
    title: "Interstellar",
    kicker: "Sci-Fi Poster · Photo Manipulation",
    category: "Poster & Key Art",
    showInShowcase: true,
    caption:
      "Eksplorasi atmosfer salju, depth blending, dan tekstur tipografi distressed untuk poster bertema luar angkasa.",
    aspectRatio: "4:5",
    dominantTone: "#2F3D4C",
    tools: ["Canva"],
    year: "2026",
  },
  {
    id: "archer-survival",
    filename: "archer-survival.jpg",
    path: "/projects/archer-survival.jpg",
    width: 810,
    height: 1012,
    title: "Archer: Survival",
    kicker: "Action Key Art · Composite",
    category: "Poster & Key Art",
    showInShowcase: true,
    caption:
      "Komposisi siluet kontras tinggi dengan efek rim-light bulan purnama dan color grading malam sinematik.",
    aspectRatio: "4:5",
    dominantTone: "#182F38",
    tools: ["Canva"],
    year: "2026",
  },
  {
    id: "glow-effect-poster",
    filename: "glow-effect-poster.jpg",
    path: "/projects/glow-effect-poster.jpg",
    width: 810,
    height: 1012,
    title: "Ethereal Glow Silhouette",
    kicker: "Experimental Poster · Grain & Glow",
    category: "Poster & Key Art",
    showInShowcase: true,
    caption:
      "Eksplorasi siluet bercahaya tinggi (high-key glow), tekstur film grain halus, dan gradasi warna mint-teal di Canva.",
    aspectRatio: "4:5",
    dominantTone: "#4C6A6E",
    tools: ["Canva"],
    year: "2026",
  },
  {
    id: "wrapped-oska-2526",
    filename: "wrapped-oska.jpg",
    path: "/projects/wrapped-oska.jpg",
    width: 810,
    height: 1012,
    title: "Wrapped OSKA 25/26",
    kicker: "Social Media Campaign · Aura Noise",
    category: "Event & Organisasi",
    showInShowcase: true,
    caption:
      "Desain sampul kilas balik tahunan gaya Spotify Wrapped dengan tekstur noise monokrom dan aura warna pastel.",
    aspectRatio: "4:5",
    dominantTone: "#27272A",
    tools: ["Canva"],
    year: "2026",
  },
  {
    id: "id-card-oska-2627",
    filename: "id-card-oska.jpg",
    path: "/projects/id-card-oska.jpg",
    width: 600,
    height: 960,
    title: "ID Card OSKA 26/27",
    kicker: "Event Identity · Classic Frame",
    category: "Event & Organisasi",
    showInShowcase: true,
    caption:
      "Desain kartu identitas panitia OSKA Aetheria dengan bingkai klasik emas, tipografi tegas, dan komposisi dinamis.",
    aspectRatio: "5:8",
    dominantTone: "#1E364D",
    tools: ["Canva"],
    year: "2026",
  },
  {
    id: "lanyard-oska-2627",
    filename: "lanyard-oska.jpg",
    path: "/projects/lanyard-oska.jpg",
    width: 1200,
    height: 180,
    span: 2,
    title: "Lanyard OSKA Aetheria 26/27",
    kicker: "Print Merchandise · Panoramic Strip",
    category: "Event & Organisasi",
    showInShowcase: false,
    caption:
      "Desain tali lanyard panitia OSIS SMKN 1 Ciomas sepanjang 90cm bertema langit malam Aetheria dengan ikon divisi lengkap.",
    aspectRatio: "20:3",
    dominantTone: "#1F3B66",
    tools: ["Canva"],
    year: "2026",
  },
];

export const SHOWCASE_PROJECTS = PORTFOLIO_PROJECTS.filter(
  (project) => project.showInShowcase
);

export interface FaqItem {
  id: string;
  shortTitle: string;
  question: string;
  answer: string;
  tag: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-01",
    shortTitle: "File Editable",
    question: "Apakah hasil desain diberikan dalam bentuk tautan Canva yang bisa diedit?",
    answer:
      "Ya. Setiap proyek di nirmana.studio diserahkan lengkap dengan Editable Canva Link yang layernya sudah dikelompokkan rapi, ditambah file ekspor siap pakai (PNG, JPG, atau PDF cetak) sehingga Anda bisa mengubah teks kapan saja.",
    tag: "Handover",
  },
  {
    id: "faq-02",
    shortTitle: "Canva Free / Pro",
    question: "Apakah saya wajib berlangganan Canva Pro untuk membuka file hasil desain?",
    answer:
      "Tidak wajib. Di tahap brief, cukup beri tahu apakah Anda memakai akun Canva Free atau Pro. Tim nirmana.studio akan menyesuaikan elemen dan font agar semua tetap bisa diedit dan diekspor tanpa watermark.",
    tag: "Kompatibilitas",
  },
  {
    id: "faq-03",
    shortTitle: "Durasi & Revisi",
    question: "Berapa lama waktu pengerjaan dan berapa kali jatah revisi?",
    answer:
      "Desain non-formal selesai dalam 1 sampai 2 hari kerja, event sekolah atau kampus 2 sampai 5 hari kerja, dan materi formal bisnis 2 sampai 4 hari kerja. Setiap paket sudah mencakup 2 kali revisi terarah.",
    tag: "Linimasa",
  },
  {
    id: "faq-04",
    shortTitle: "Sistem Pembayaran",
    question: "Bagaimana alur pemesanan dan pembayaran di nirmana.studio?",
    answer:
      "Cukup kirim brief melalui formulir kontak atau WhatsApp. Setelah konsep dan estimasi tarif disepakati, pengerjaan dimulai dengan DP 50%, preview dikirim untuk revisi, lalu tautan Canva editable diserahkan penuh setelah pelunasan.",
    tag: "Pemesanan",
  },
];
