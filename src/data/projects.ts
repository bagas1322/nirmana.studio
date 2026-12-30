export type DesignTool = "Canva" | "Figma";

export type ProjectCategory =
  | "Semua"
  | "Poster & Key Art"
  | "Sports & Editorial"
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
  tools: DesignTool[];
  year: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Semua",
  "Poster & Key Art",
  "Sports & Editorial",
  "Event & Organisasi",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "watch-out",
    filename: "watch-out.jpg",
    path: "/projects/watch-out.jpg",
    width: 768,
    height: 1024,
    title: "Watch Out!",
    kicker: "Surreal Editorial · Photo Manipulation",
    category: "Poster & Key Art",
    showInShowcase: true,
    caption:
      "Manipulasi visual surealis lampu lalu lintas dan zebra cross dengan tekstur film grain serta tipografi ekspresif di Figma.",
    aspectRatio: "3:4",
    dominantTone: "#1F2224",
    tools: ["Figma"],
    year: "2026",
  },
  {
    id: "obsession",
    filename: "obsession.jpg",
    path: "/projects/obsession.jpg",
    width: 768,
    height: 1024,
    title: "Obsession",
    kicker: "Thriller Movie Poster · Atmospheric",
    category: "Poster & Key Art",
    showInShowcase: true,
    caption:
      "Poster film thriller dengan kontras merah menyala di pintu masuk, siluet mobil klasik, dan judul bergaya chromatic blur.",
    aspectRatio: "3:4",
    dominantTone: "#231212",
    tools: ["Figma"],
    year: "2026",
  },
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
    id: "spiderman-brand-new-day",
    filename: "spiderman-brand-new-day.jpg",
    path: "/projects/spiderman-brand-new-day.jpg",
    width: 768,
    height: 1024,
    title: "Spider-Man: Brand New Day",
    kicker: "Action Key Art · Multi-Composite",
    category: "Poster & Key Art",
    showInShowcase: true,
    caption:
      "Komposisi aksi multi-karakter di jalanan kota dengan kedalaman perspektif dan penyelarasan warna sinematik di Figma.",
    aspectRatio: "3:4",
    dominantTone: "#2D2926",
    tools: ["Figma"],
    year: "2026",
  },
  {
    id: "persib-matchday",
    filename: "persib-matchday.jpg",
    path: "/projects/persib-matchday.jpg",
    width: 819,
    height: 1024,
    title: "Persib Matchday",
    kicker: "Sports Poster · Stadium Composite",
    category: "Sports & Editorial",
    showInShowcase: true,
    caption:
      "Poster selebrasi sepak bola dengan manipulasi rumput, percikan tanah, pencahayaan senja stadion, dan efek gerak bola di Figma.",
    aspectRatio: "4:5",
    dominantTone: "#1E2B3A",
    tools: ["Figma"],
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
    id: "selamat-hari-natal",
    filename: "selamat-hari-natal.jpg",
    path: "/projects/selamat-hari-natal.jpg",
    width: 819,
    height: 1024,
    title: "Selamat Hari Natal",
    kicker: "Seasonal Campaign · 3D Collage in Figma",
    category: "Event & Organisasi",
    showInShowcase: true,
    caption:
      "Poster ucapan Natal bergaya ruang perspektif 3D dengan tekstur noise halus dan kolase karakter meriah di Figma.",
    aspectRatio: "4:5",
    dominantTone: "#183B7A",
    tools: ["Figma"],
    year: "2026",
  },
  {
    id: "doomsday-council",
    filename: "doomsday-council.jpg",
    path: "/projects/doomsday-council.jpg",
    width: 819,
    height: 1024,
    title: "Avengers: Council of Doom",
    kicker: "Movie Key Art · Depth & Lighting",
    category: "Poster & Key Art",
    showInShowcase: false,
    caption:
      "Komposisi simetris lima figur bertudung dengan efek depth-of-field latar depan dan cahaya backlight dramatis di Figma.",
    aspectRatio: "4:5",
    dominantTone: "#141914",
    tools: ["Figma"],
    year: "2026",
  },
  {
    id: "doomsday-duel",
    filename: "doomsday-duel.jpg",
    path: "/projects/doomsday-duel.jpg",
    width: 768,
    height: 1024,
    title: "Doomsday: Strange vs Doom",
    kicker: "Fantasy Composite · Lighting FX",
    category: "Poster & Key Art",
    showInShowcase: false,
    caption:
      "Adegan duel epik di puncak pegunungan badai dengan efek cahaya sihir oranye dan api hijau yang menyatu di Figma.",
    aspectRatio: "3:4",
    dominantTone: "#16242E",
    tools: ["Figma"],
    year: "2026",
  },
  {
    id: "otw-juara-mlbb",
    filename: "otw-juara-mlbb.jpg",
    path: "/projects/otw-juara-mlbb.jpg",
    width: 768,
    height: 1024,
    title: "OTW Juara (Esports)",
    kicker: "Esports Poster · Team Manipulation",
    category: "Sports & Editorial",
    showInShowcase: false,
    caption:
      "Komposisi tim esports dengan latar tebing samudra bergelora, piala turnamen, dan penataan tipografi bold di Figma.",
    aspectRatio: "3:4",
    dominantTone: "#142736",
    tools: ["Figma"],
    year: "2026",
  },
  {
    id: "chromatic-portrait",
    filename: "chromatic-portrait.jpg",
    path: "/projects/chromatic-portrait.jpg",
    width: 819,
    height: 1024,
    title: "Chromatic Pop Portrait",
    kicker: "Experimental Editorial · Halftone",
    category: "Sports & Editorial",
    showInShowcase: false,
    caption:
      "Eksperimen potret editorial bergaya cetak halftone retro dengan aksen titik warna pop dan tekstur denim.",
    aspectRatio: "4:5",
    dominantTone: "#233042",
    tools: ["Figma"],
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
    showInShowcase: false,
    caption:
      "Eksplorasi siluet bercahaya tinggi (high-key glow), tekstur film grain halus, dan nuansa mint-teal.",
    aspectRatio: "4:5",
    dominantTone: "#4C6A6E",
    tools: ["Canva"],
    year: "2026",
  },
  {
    id: "christmas-pplg",
    filename: "christmas-pplg.jpg",
    path: "/projects/christmas-pplg.jpg",
    width: 819,
    height: 1024,
    title: "Merry Christmas XI PPLG 3",
    kicker: "Greeting Poster · Frosted Glass",
    category: "Event & Organisasi",
    showInShowcase: false,
    caption:
      "Poster ucapan Natal kelas XI PPLG 3 dengan tekstur kaca buram (frosted glass) dan tipografi serif bersih di Figma.",
    aspectRatio: "4:5",
    dominantTone: "#183B8C",
    tools: ["Figma"],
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
    showInShowcase: false,
    caption:
      "Desain sampul kilas balik tahunan bergaya Wrapped dengan tekstur noise monokrom dan aura warna pastel.",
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
    showInShowcase: false,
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
    tools: ["Canva", "Figma"],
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
    shortTitle: "Canva & Figma",
    question: "Apakah file hasil desain bisa diminta dalam format Canva atau Figma?",
    answer:
      "Ya. nirmana.studio mengerjakan proyek menggunakan Canva dan Figma. Anda dapat memilih handover berupa Editable Canva Link atau file Figma yang layernya sudah dikelompokkan rapi, ditambah file ekspor siap pakai (PNG, JPG, PDF).",
    tag: "Alat & File",
  },
  {
    id: "faq-02",
    shortTitle: "Akun Gratis / Pro",
    question: "Apakah saya wajib berlangganan Canva Pro atau Figma berbayar?",
    answer:
      "Tidak wajib. Di tahap brief, cukup beri tahu apakah Anda memakai akun Canva Free/Pro atau Figma Starter. Tim nirmana.studio akan menyesuaikan elemen dan font agar semua tetap bisa dibuka dan diedit tanpa kendala.",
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
      "Cukup kirim brief melalui formulir kontak atau WhatsApp. Setelah konsep dan estimasi tarif disepakati, pengerjaan dimulai dengan DP 50%, preview dikirim untuk revisi, lalu tautan Canva atau Figma diserahkan penuh setelah pelunasan.",
    tag: "Pemesanan",
  },
];
