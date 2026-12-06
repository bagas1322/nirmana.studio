# nirmana.studio

**Visual Craft & Editorial Composition in Canva.**

`nirmana.studio` adalah website portofolio studio desain butik yang berfokus pada karya visual berbasis Canva, mulai dari poster sinematik, key art, hingga perangkat identitas acara sekolah, kampus, dan materi bisnis formal.

Dibangun dengan pendekatan **Matte Editorial Minimalist** (warna solid tanpa gradasi), website ini memadukan ketenangan tipografi editorial dengan interaksi 3D yang responsif di desktop maupun ponsel.

---

## Filosofi Desain & Palet Warna

Seluruh antarmuka dirancang agar karya desain menjadi titik fokus utama tanpa gangguan visual berlebihan.

| Peran | Hex | Penggunaan |
| :--- | :--- | :--- |
| Background Utama | `#F7F6F2` | Latar halaman hangat yang nyaman di mata |
| Permukaan Kartu | `#FFFFFF` | Kartu proyek, formulir brief, dan kertas FAQ |
| Permukaan Sekunder | `#EFECE6` | Chip filter, badge estimasi, dan blok ringkasan |
| Teks Utama | `#18181B` | Judul, label penting, dan isi utama |
| Teks Sekunder | `#57554F` | Deskripsi pendukung dan keterangan metadata |
| Aksen Utama | `#1E3F32` | Tombol aksi utama, pill navigasi aktif, dan kartu unggulan |
| Panggung Gelap | `#111113` | Latar 3D Concave Showcase dengan tinta `#F3EDE4` |

Tipografi menggabungkan **Plus Jakarta Sans** untuk judul antarmuka, **Instrument Serif** (Condensed Editorial Serif) khusus untuk judul setiap karya proyek, dan **Inter** untuk keterbacaan paragraf.

---

## Fitur & Interaksi Utama

- **Floating Split Navbar + Lenis Smooth Scroll**: Tiga kapsul melayang (brand, navigasi dengan indikator pill `layoutId`, dan CTA) yang otomatis menyembunyikan diri saat memasuki panggung Showcase 3D agar galeri tampil bersih penuh.
- **Hero Editorial + 3D iPhone Mockup**: Judul utama beranimasi karakter melalui GSAP `SplitText` (`hoverEffect="lift"`), mengapit mockup iPhone 3D interaktif yang merespons gerak kursor dan memutar 6 karya vertikal secara otomatis.
- **Sticky Stacking Parallax**: Transisi tumpang tindih khusus antara Hero dan Showcase, sementara bagian selanjutnya tetap bergulir normal.
- **Full-Bleed 3D Concave Showcase**: Dinding lengkung 3D selebar viewport penuh (`100vw`) menampilkan 6 karya vertikal unik tanpa duplikasi, lengkap dengan drag gesture, navigasi keyboard, dan HUD judul serif di bawah.
- **Arsip Karya Interaktif (`Masonry` + `JellyRadio`)**: Filter kategori berpijak pegas (`Semua`, `Poster & Key Art`, `Event & Organisasi`), kartu 3D tilt, `focusOnHover`, drag reorder, dukungan panel panoramik `span: 2` untuk desain tali lanyard, serta Lightbox penuh `object-fit: contain`.
- **Perbandingan Before & After**: Slider interaktif untuk melihat perbedaan draf mentah dengan komposisi redesain Canva yang terstruktur.
- **Paket Tarif & Form Brief Langsung ke WhatsApp**: Tiga kategori layanan transparan (Non-Formal `Rp 30k - 60k`, Event Sekolah & Kampus `Rp 100k - 600k`, Formal & Bisnis `Rp 80k - 500k`) yang otomatis mengisi formulir brief dan meneruskan pesan terformat langsung ke WhatsApp.
- **Standalone 3D Folder FAQ**: Satu folder matte interaktif di tengah layar berisi 4 lembar pertanyaan umum yang dapat diklik untuk diperbesar dan dibaca.

---

## Teknologi yang Digunakan

- **Framework**: Next.js (App Router) + React + TypeScript (strict mode)
- **Styling**: Tailwind CSS + CSS custom properties 3 lapis (primitive, semantic, component)
- **Animasi & Scroll**: GSAP (`ScrollTrigger`, `SplitText`), `@gsap/react`, Motion (Framer Motion), Lenis
- **Ikon**: `lucide-react`, `@hugeicons/react`, `@hugeicons/core-free-icons`

---

## Struktur Proyek

```text
c:\design
├── public/
│   └── projects/              # Aset karya poster, ID card, dan lanyard
├── src/
│   ├── app/
│   │   ├── globals.css        # Token warna matte, font editorial, dan utilitas
│   │   ├── layout.tsx         # Google Fonts & SmoothScrollProvider
│   │   └── page.tsx           # Komposisi seluruh section halaman utama
│   ├── components/
│   │   ├── providers/         # SmoothScrollProvider (Lenis + GSAP ticker)
│   │   ├── sections/          # Hero, Showcase, ProjectArchive, BeforeAfter, ProcessServices, FAQ, ContactFooter
│   │   └── ui/                # FloatingSplitNavbar, SplitText, Phone3DMockup, ConcaveCarousel, JellyRadio, Masonry, Folder
│   └── data/
│       └── projects.ts        # Single source of truth katalog karya & FAQ
└── components.json            # Konfigurasi registry shadcn & React Bits Pro
```

---

## Menjalankan Secara Lokal

Pastikan Node.js 20+ sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser Anda.

Untuk memeriksa TypeScript dan build produksi:

```bash
npx tsc --noEmit
npm run build
```

---

## Menambah Karya Baru

1. Simpan file gambar karya Anda di folder `public/projects/` (hindari spasi pada nama file).
2. Tambahkan objek proyek baru ke array `PORTFOLIO_PROJECTS` di `src/data/projects.ts`.
3. Atur `showInShowcase: true` jika ingin menampilkannya di Showcase 3D, atau tambahkan `span: 2` untuk karya berbentuk strip panoramik lebar.

---

## Kontak Studio

- **WhatsApp**: [0812-9486-2060](https://wa.me/6281294862060)
- **Instagram**: [@zaestraa](https://instagram.com/zaestraa)
- **Email**: [rajibjugi02@gmail.com](mailto:rajibjugi02@gmail.com)
