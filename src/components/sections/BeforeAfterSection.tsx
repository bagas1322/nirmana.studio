"use client";

import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfterSection() {
  const [split, setSplit] = useState<number>(52);

  return (
    <section
      aria-labelledby="before-after-heading"
      className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Left editorial copy */}
        <div className="space-y-5">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--text-secondary)]">
            Before &amp; After
          </p>
          <h2
            id="before-after-heading"
            className="font-heading text-3xl font-semibold leading-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Dari draf padat menjadi komposisi editorial yang rapi.
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Banyak aset Canva gagal menarik perhatian bukan karena alatnya,
            melainkan karena hierarki teks yang bertumpuk dan warna yang tidak
            terkendali. Geser pembatas di samping untuk membandingkan draf
            mentah dengan redesain terstruktur di Canva.
          </p>

          <dl className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2">
            <div>
              <dt className="font-heading text-sm font-semibold text-[var(--text-primary)]">
                Sebelum
              </dt>
              <dd className="mt-1 text-sm text-[var(--text-secondary)]">
                Kontras rendah, penempatan judul tidak seimbang, dan fokus visual
                terpecah.
              </dd>
            </div>
            <div>
              <dt className="font-heading text-sm font-semibold text-[#1E3F32]">
                Sesudah (nirmana.studio)
              </dt>
              <dd className="mt-1 text-sm text-[#57554F]">
                Grading warna menyatu, tipografi berhierarki jelas, dan ruang
                napas terjaga di rasio 4:5.
              </dd>
            </div>
          </dl>
        </div>

        {/* Right interactive comparison frame */}
        <div className="flex flex-col gap-3">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[#121213] select-none">
            {/* After layer (full crisp Zaestra poster) */}
            <div className="absolute inset-0">
              <Image
                src="/projects/interstellar.jpg"
                alt="Sesudah redesain Canva: poster Interstellar dengan komposisi dan kontras terstruktur"
                fill
                sizes="(max-width: 640px) 100vw, 440px"
                className="object-cover object-center"
              />
              <span className="absolute right-3 top-3 rounded-[8px] bg-[#1E3F32] px-3 py-1 text-xs font-medium text-[#F8F7F4]">
                Sesudah
              </span>
            </div>

            {/* Before layer (clipped by split %) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              <div className="relative h-full w-full bg-[#D8D5CC]">
                <Image
                  src="/projects/interstellar.jpg"
                  alt="Sebelum redesain: draf poster mentah sebelum penataan warna dan tipografi"
                  fill
                  sizes="(max-width: 640px) 100vw, 440px"
                  className="object-cover object-center opacity-55 grayscale contrast-75 brightness-110"
                />
                {/* Unstructured legacy draft overlay */}
                <div className="absolute inset-x-4 top-12 rounded-[6px] border-2 border-dashed border-[#575652] bg-[#F8F7F4]/92 p-3 text-left sm:inset-x-6 sm:top-16 sm:p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[#575652] sm:text-[11px]">
                    Draf Awal (Belum Ditata)
                  </p>
                  <p className="mt-1 font-heading text-base font-bold text-[#1C1C1E] sm:text-xl">
                    INTERSTELLAR EVENT POSTER
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#575652] sm:text-xs">
                    Teks menumpuk di area subjek utama tanpa hierarki ukuran dan
                    tone warna belum diselaraskan.
                  </p>
                </div>
                <span className="absolute left-3 top-3 rounded-[8px] bg-[#1C1C1E] px-3 py-1 text-xs font-medium text-[#F8F7F4]">
                  Sebelum
                </span>
              </div>
            </div>

            {/* Divider line and handle */}
            <div
              aria-hidden="true"
              style={{ left: `${split}%` }}
              className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-[#FFFFFF]"
            >
              <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[#FFFFFF] text-[#1C1C1E] shadow-[0_6px_18px_rgba(28,28,30,0.22)]">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>

            {/* Accessible full-frame range control */}
            <input
              type="range"
              min={10}
              max={90}
              value={split}
              onChange={(event) => setSplit(Number(event.target.value))}
              aria-label="Geser perbandingan desain sebelum dan sesudah"
              aria-valuetext={`${split} persen tampilan sebelum`}
              className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>

          <p className="text-center text-xs text-[var(--text-secondary)]">
            Geser ke kiri atau kanan (atau gunakan tombol panah keyboard saat
            fokus).
          </p>
        </div>
      </div>
    </section>
  );
}
