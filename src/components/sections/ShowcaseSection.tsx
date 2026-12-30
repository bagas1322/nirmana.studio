"use client";

import { useMemo } from "react";
import {
  ConcaveCarousel,
  type ConcaveCarouselItem,
} from "@/components/ui/concave-carousel";
import { SHOWCASE_PROJECTS } from "@/data/projects";

export function ShowcaseSection() {
  // 6 unique vertical works (zero duplicates; accurate 01/06 -> 06/06 counter)
  const items = useMemo<ConcaveCarouselItem[]>(() => {
    return SHOWCASE_PROJECTS.map((project) => ({
      id: project.id,
      image: project.path,
      title: project.title,
      subtitle: project.kicker,
      year: project.year,
      dominantTone: project.dominantTone,
    }));
  }, []);

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-heading"
      className="stage-dark relative z-20 flex min-h-[100dvh] w-full flex-col justify-between gap-5 overflow-hidden rounded-t-[24px] bg-[#111113] pb-8 pt-10 text-[#F3EDE4] sm:rounded-t-[36px] sm:pb-10 sm:pt-12 lg:min-h-[100svh]"
    >
      {/* Zone 1: Top Header */}
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#9E9B93] sm:text-xs">
              Showcase 3D · nirmana.studio
            </p>
            <h2
              id="showcase-heading"
              className="mt-0.5 font-heading text-2xl font-semibold text-[#F3EDE4] sm:text-3xl"
            >
              Karya Poster Pilihan
            </h2>
          </div>
          <p className="max-w-xs text-xs text-[#9E9B93] sm:text-right sm:text-sm">
            Seret ke samping atau klik panel kiri dan kanan untuk memutar{" "}
            {items.length} karya pilihan Canva &amp; Figma.
          </p>
        </div>
      </div>

      {/* Zone 2 & 3: Full-bleed 100vw Concave Wall + Contained Bottom HUD */}
      <div className="w-full max-w-none">
        <ConcaveCarousel items={items} background="#111113" ink="#F3EDE4" />
      </div>
    </section>
  );
}
