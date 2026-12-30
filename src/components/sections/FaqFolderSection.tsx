"use client";

import { useMemo } from "react";
import { Folder, type FolderPaperItem } from "@/components/ui/Folder";
import { FAQ_ITEMS } from "@/data/projects";

export function FaqFolderSection() {
  const folderItems = useMemo<FolderPaperItem[]>(() => {
    return FAQ_ITEMS.map((item, idx) => ({
      id: item.id,
      ariaLabel: `Baca FAQ ${idx + 1}: ${item.question}`,
      preview: (
        <>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold tracking-wider uppercase text-[#1E3F32]">
              0{idx + 1}
            </span>
            <span className="truncate text-[10px] font-medium text-[#57554F]">
              {item.tag}
            </span>
          </div>
          <div className="space-y-1">
            <p className="font-heading text-xs font-semibold leading-snug text-[#18181B] sm:text-sm">
              {item.shortTitle}
            </p>
            <p className="line-clamp-2 text-[11px] leading-snug text-[#57554F]">
              {item.question}
            </p>
          </div>
          <span className="block h-[2px] w-7 rounded-full bg-[#E2DFD7]" />
        </>
      ),
      fullContent: (
        <div className="space-y-4 pr-10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1E3F32]">
            FAQ 0{idx + 1} · {item.tag}
          </p>
          <h3 className="font-heading text-2xl font-semibold leading-snug text-[#18181B]">
            {item.question}
          </h3>
          <p className="text-base leading-relaxed text-[#57554F]">
            {item.answer}
          </p>
        </div>
      ),
    }));
  }, []);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full bg-[#F7F6F2] px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 border-t border-[#E2DFD7]/80 pt-14 text-center sm:pt-20">
        <div className="max-w-lg space-y-2">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57554F]">
            Pertanyaan Umum
          </p>
          <h2
            id="faq-heading"
            className="font-heading text-3xl font-semibold text-[#18181B] sm:text-4xl"
          >
            Buka Folder FAQ nirmana.studio
          </h2>
          <p className="text-sm text-[#57554F] sm:text-base">
            Klik folder di bawah, lalu pilih kertas pertanyaan untuk memperbesar
            dan membaca jawaban lengkapnya.
          </p>
        </div>

        {/* Standalone centered 3D interactive Folder */}
        <Folder
          mode="flap"
          variant="matte"
          color="#1E3F32"
          paperColor="#FFFFFF"
          theme="light"
          size={1.35}
          label="nirmana.studio"
          zoomOnClick={true}
          draggable={true}
          items={folderItems}
        />
      </div>
    </section>
  );
}
