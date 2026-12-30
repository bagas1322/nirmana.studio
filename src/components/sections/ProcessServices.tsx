"use client";

import { Check } from "lucide-react";
import { useLenisScroll } from "@/components/providers/SmoothScrollProvider";
import { CanvaLogo, FigmaLogo } from "@/components/ui/ToolLogos";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

interface PricingTier {
  id: string;
  name: string;
  price: string;
  unit: string;
  turnaround: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
  badge?: string;
  packageOption: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Brief & Riset",
    description:
      "Memetakan tujuan materi, target audiens, referensi visual, serta pilihan platform kerja (Canva atau Figma) yang paling pas untuk tim Anda.",
  },
  {
    number: "02",
    title: "Konsep & Layout",
    description:
      "Menyusun struktur grid, hierarki tipografi, dan arah tone warna agar pesan utama terbaca cepat di layar ponsel maupun cetak.",
  },
  {
    number: "03",
    title: "Eksekusi Canva & Figma",
    description:
      "Merakit seluruh komposisi, manipulasi cahaya, tekstur, dan detail tipografi di Canva maupun Figma dengan struktur layer yang rapi.",
  },
  {
    number: "04",
    title: "Handover File Editable",
    description:
      "Menyerahkan tautan Canva atau file Figma siap edit beserta hasil ekspor resolusi tinggi (PNG, JPG, PDF) agar mudah diperbarui kapan saja.",
  },
];

const PRICING_TIERS: PricingTier[] = [
  {
    id: "non-formal",
    name: "Desain Non-Formal",
    price: "Rp 30k – 60k",
    unit: "/ desain",
    turnaround: "Selesai 1–2 Hari",
    summary:
      "Cocok untuk konten feed/story Instagram harian, ucapan, poster komunitas, menu sederhana, dan kebutuhan personal cepat.",
    deliverables: [
      "1–2 opsi layout bersih & siap pakai",
      "Revisi ringan hingga 2x putaran",
      "Export PNG/JPG resolusi HD",
      "Editable Canva Link terstruktur",
    ],
    packageOption: "Desain Non-Formal (Rp 30k – 60k)",
  },
  {
    id: "event-sekolah",
    name: "Event Sekolah & Kampus",
    price: "Rp 100k – 600k",
    unit: "/ paket",
    turnaround: "2–5 Hari Kerja",
    badge: "PALING DIMINATI",
    featured: true,
    summary:
      "Dirancang untuk OSIS, pensi, lomba, seminar kampus, banner acara, ID card panitia, sertifikat, dan feeds publikasi event.",
    deliverables: [
      "Satu kesatuan identitas visual acara",
      "Poster utama, banner, ID card, sertifikat & feed",
      "Revisi terarah hingga desain siap cetak",
      "Master Editable Canva Link untuk tim panitia",
    ],
    packageOption: "Event Sekolah & Kampus (Rp 100k – 600k)",
  },
  {
    id: "formal-bisnis",
    name: "Desain Formal & Bisnis",
    price: "Rp 80k – 500k",
    unit: "/ proyek",
    turnaround: "2–4 Hari Kerja",
    summary:
      "Cocok untuk pitch deck presentasi, company profile, poster promosi resmi, infografis laporan, dan materi branding UMKM/instansi.",
    deliverables: [
      "Hierarki visual & tipografi standar presentasi",
      "Penyelarasan palet warna identitas brand",
      "Export PDF siap presentasi + PNG/JPG HD",
      "Editable Canva Template mudah dipakai ulang",
    ],
    packageOption: "Desain Formal & Bisnis (Rp 80k – 500k)",
  },
];

export function ProcessServices() {
  const { scrollToSection } = useLenisScroll();

  const handleSelectPackage = (packageOption: string) => {
    window.dispatchEvent(
      new CustomEvent("nirmana:select-package", {
        detail: { packageValue: packageOption },
      })
    );
    scrollToSection("#kontak", -88);
  };

  return (
    <section
      id="layanan"
      aria-labelledby="layanan-heading"
      className="w-full bg-[#F7F6F2] px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 border-t border-[#E2DFD7]/80 pt-14 sm:gap-24 sm:pt-20">
        {/* 4-Step Editorial Process */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57554F]">
              Proses Kerja &amp; Alat Studio
            </p>
            <h2 className="font-heading text-3xl font-semibold text-[#18181B] sm:text-4xl">
              Empat tahap terukur dari brief sampai file siap edit.
            </h2>
            <p className="text-sm leading-relaxed text-[#57554F] sm:text-base">
              nirmana.studio memadukan kecepatan kolaborasi Canva dan presisi
              komposisi Figma agar setiap karya tampil tajam sekaligus mudah
              diedit ulang.
            </p>

            {/* Studio Craft Tools Card (Canva + Figma with official logos) */}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex items-start gap-3 rounded-[14px] border border-[#E2DFD7] bg-[#FFFFFF] p-4">
                <CanvaLogo size={24} className="mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-heading text-sm font-semibold text-[#18181B]">
                    Canva
                  </p>
                  <p className="text-xs leading-relaxed text-[#57554F]">
                    Eksekusi cepat untuk konten media sosial, poster promosi,
                    dan template link yang langsung bisa diedit klien.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-[14px] border border-[#E2DFD7] bg-[#FFFFFF] p-4">
                <FigmaLogo size={24} className="mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-heading text-sm font-semibold text-[#18181B]">
                    Figma
                  </p>
                  <p className="text-xs leading-relaxed text-[#57554F]">
                    Presisi grid editorial, manipulasi tipografi kompleks,
                    efek tekstur modern, dan sistem desain identitas acara.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <ol className="divide-y divide-[#E2DFD7] border-y border-[#E2DFD7]">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.number}
                className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-[72px_1fr] sm:gap-6 sm:py-7"
              >
                <span className="font-heading text-sm font-semibold tabular-nums text-[#1E3F32]">
                  {step.number}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-heading text-xl font-semibold text-[#18181B]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#57554F] sm:text-base">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Custom Pricing Grid (Non-Formal, Event Sekolah Featured, Formal Bisnis) */}
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57554F]">
                Layanan &amp; Tarif · nirmana.studio
              </p>
              <h2
                id="layanan-heading"
                className="font-heading text-3xl font-semibold text-[#18181B] sm:text-4xl"
              >
                Paket Desain Transparan Sesuai Skala Kebutuhan
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#57554F]">
              Klik paket di bawah untuk langsung mengisi kategori layanan pada
              formulir brief.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
            {PRICING_TIERS.map((tier) => {
              const isFeatured = Boolean(tier.featured);

              return (
                <article
                  key={tier.id}
                  className={
                    isFeatured
                      ? "relative flex flex-col justify-between rounded-[20px] border border-[#1E3F32] bg-[#1E3F32] p-5 text-[#F7F6F2] shadow-[0_24px_48px_-22px_rgba(30,63,50,0.45)] sm:p-8 lg:-translate-y-2"
                      : "relative flex flex-col justify-between rounded-[20px] border border-[#E2DFD7] bg-[#FFFFFF] p-5 text-[#18181B] transition-colors hover:border-[#1E3F32] sm:p-8"
                  }
                >
                  <div className="space-y-5">
                    {/* Top meta row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={
                          isFeatured
                            ? "inline-flex items-center rounded-[8px] border border-[#F7F6F2]/25 bg-[#163026] px-3 py-1 text-xs font-medium text-[#F7F6F2]"
                            : "inline-flex items-center rounded-[8px] border border-[#E2DFD7] bg-[#EFECE6] px-3 py-1 text-xs font-medium text-[#18181B]"
                        }
                      >
                        {tier.turnaround}
                      </span>

                      {tier.badge && (
                        <span className="inline-flex items-center rounded-[8px] bg-[#F7F6F2] px-3 py-1 text-[11px] font-bold tracking-[0.08em] uppercase text-[#1E3F32]">
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    {/* Title & Custom Rate */}
                    <div
                      className={
                        isFeatured
                          ? "space-y-2 border-b border-[#F7F6F2]/18 pb-5"
                          : "space-y-2 border-b border-[#E2DFD7] pb-5"
                      }
                    >
                      <h3
                        className={
                          isFeatured
                            ? "font-heading text-2xl font-semibold text-[#F7F6F2]"
                            : "font-heading text-2xl font-semibold text-[#18181B]"
                        }
                      >
                        {tier.name}
                      </h3>
                      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                        <span
                          className={
                            isFeatured
                              ? "font-heading text-2xl font-bold tracking-tight text-[#F7F6F2] sm:text-3xl"
                              : "font-heading text-2xl font-bold tracking-tight text-[#1E3F32] sm:text-3xl"
                          }
                        >
                          {tier.price}
                        </span>
                        <span
                          className={
                            isFeatured
                              ? "text-sm text-[#F7F6F2]/80"
                              : "text-sm text-[#57554F]"
                          }
                        >
                          {tier.unit}
                        </span>
                      </div>
                    </div>

                    <p
                      className={
                        isFeatured
                          ? "text-sm leading-relaxed text-[#F7F6F2]/88"
                          : "text-sm leading-relaxed text-[#57554F]"
                      }
                    >
                      {tier.summary}
                    </p>

                    <ul className="space-y-2.5 pt-1 text-sm">
                      {tier.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            aria-hidden="true"
                            className={
                              isFeatured
                                ? "mt-0.5 h-4 w-4 shrink-0 text-[#F7F6F2]"
                                : "mt-0.5 h-4 w-4 shrink-0 text-[#1E3F32]"
                            }
                          />
                          <span
                            className={
                              isFeatured ? "text-[#F7F6F2]/95" : "text-[#18181B]"
                            }
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectPackage(tier.packageOption)}
                    className={
                      isFeatured
                        ? "mt-8 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[10px] bg-[#F7F6F2] px-5 text-sm font-semibold text-[#1E3F32] transition-colors hover:bg-[#EFECE6]"
                        : "mt-8 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[10px] border border-[#1E3F32] bg-[#FFFFFF] px-5 text-sm font-semibold text-[#1E3F32] transition-colors hover:bg-[#1E3F32] hover:text-[#F7F6F2]"
                    }
                  >
                    Pilih Paket Ini
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
