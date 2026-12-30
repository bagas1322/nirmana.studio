"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfterSection() {
  const [split, setSplit] = useState<number>(50);

  return (
    <section
      aria-labelledby="before-after-heading"
      className="w-full bg-[#F7F6F2] px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 border-t border-[#E2DFD7]/80 pt-14 sm:gap-10 sm:pt-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Left editorial copy */}
        <div className="space-y-5">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57554F]">
            Before &amp; After
          </p>
          <h2
            id="before-after-heading"
            className="font-heading text-3xl font-semibold leading-tight text-[#18181B] sm:text-4xl"
          >
            Dari potongan aset mentah menjadi atmosfer sinematik yang menyatu.
          </h2>
          <p className="text-sm leading-relaxed text-[#57554F] sm:text-base">
            Geser pembatas di samping untuk melihat perbedaan komposit awal
            sebelum penataan cahaya dengan hasil akhir yang sudah melalui proses
            blending kabut, rim-light, efek sihir, dan color grading di Canva
            serta Figma.
          </p>

          <dl className="grid grid-cols-1 gap-4 border-t border-[#E2DFD7] pt-5 sm:grid-cols-2">
            <div>
              <dt className="font-heading text-sm font-semibold text-[#18181B]">
                Sebelum
              </dt>
              <dd className="mt-1 text-sm text-[#57554F]">
                Potongan subjek, latar gunung, dan tipografi masih terpisah
                secara kontras dan pencahayaan.
              </dd>
            </div>
            <div>
              <dt className="font-heading text-sm font-semibold text-[#1E3F32]">
                Sesudah (nirmana.studio)
              </dt>
              <dd className="mt-1 text-sm text-[#57554F]">
                Atmosfer badai menyatu, cahaya oranye dan hijau memantul natural
                ke karakter, serta grain film terkendali.
              </dd>
            </div>
          </dl>
        </div>

        {/* Right interactive real Before/After comparison frame */}
        <div className="flex flex-col gap-3">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[430px] overflow-hidden rounded-[18px] border border-[#E2DFD7] bg-[#111113] select-none shadow-[0_24px_48px_-24px_rgba(24,24,27,0.3)]">
            {/* After layer (Photo 1: finished cinematic composite) */}
            <div className="absolute inset-0">
              <img
                src="/projects/before-after-after.jpg"
                alt="Sesudah: hasil akhir komposit Doomsday dengan pencahayaan atmosfer, glow, dan color grading"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute right-3 top-3 rounded-[8px] bg-[#1E3F32] px-3 py-1 text-xs font-semibold text-[#F7F6F2]">
                Sesudah
              </span>
            </div>

            {/* Before layer (Photo 2: raw composite clipped by split %) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              <img
                src="/projects/before-after-before.jpg"
                alt="Sebelum: draf komposit mentah sebelum pencahayaan, efek kabut, dan color grading"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute left-3 top-3 rounded-[8px] bg-[#18181B] px-3 py-1 text-xs font-semibold text-[#F7F6F2]">
                Sebelum
              </span>
            </div>

            {/* Divider line and handle */}
            <div
              aria-hidden="true"
              style={{ left: `${split}%` }}
              className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-[#FFFFFF]"
            >
              <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2DFD7] bg-[#FFFFFF] text-[#18181B] shadow-[0_6px_18px_rgba(24,24,27,0.28)]">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>

            {/* Accessible full-frame range control */}
            <input
              type="range"
              min={8}
              max={92}
              value={split}
              onChange={(event) => setSplit(Number(event.target.value))}
              aria-label="Geser perbandingan desain sebelum dan sesudah"
              aria-valuetext={`${split} persen tampilan sebelum`}
              className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>

          <p className="text-center text-xs text-[#57554F]">
            Geser ke kiri atau kanan (atau gunakan tombol panah keyboard saat
            fokus).
          </p>
        </div>
      </div>
    </section>
  );
}
