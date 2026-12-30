"use client";

import { useMemo, useState } from "react";
import { JellyRadio, type JellyRadioOption } from "@/components/ui/JellyRadio";
import { Masonry, type MasonryItem } from "@/components/ui/Masonry";
import {
  PORTFOLIO_PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from "@/data/projects";

export function ProjectArchive() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("Semua");

  const radioOptions = useMemo<JellyRadioOption<ProjectCategory>[]>(() => {
    return PROJECT_CATEGORIES.map((category) => ({
      label: category,
      value: category,
      count:
        category === "Semua"
          ? PORTFOLIO_PROJECTS.length
          : PORTFOLIO_PROJECTS.filter((p) => p.category === category).length,
    })).filter((opt) => (opt.count ?? 0) > 0);
  }, []);

  const filteredItems = useMemo<MasonryItem[]>(() => {
    const list =
      selectedCategory === "Semua"
        ? PORTFOLIO_PROJECTS
        : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

    return list.map((project) => ({
      id: project.id,
      img: project.path,
      width: project.width,
      height: project.height,
      span: project.span,
      title: project.title,
      kicker: project.kicker,
      category: project.category,
      description: project.caption,
      aspectRatio: project.aspectRatio,
      year: project.year,
      dominantTone: project.dominantTone,
      tools: project.tools,
    }));
  }, [selectedCategory]);

  return (
    <section
      id="proyek"
      aria-labelledby="proyek-heading"
      className="relative z-30 -mt-6 w-full rounded-t-[28px] bg-[#F7F6F2] px-4 pb-16 pt-16 sm:rounded-t-[36px] sm:px-8 sm:pb-24 sm:pt-24 lg:px-12 lg:pb-28"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-7 sm:gap-10">
        <div className="flex flex-col gap-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57554F]">
              Arsip Karya
            </p>
            <h2
              id="proyek-heading"
              className="font-heading text-3xl font-semibold text-[#18181B] sm:text-4xl"
            >
              Kurasi Karya Canva &amp; Figma
            </h2>
            <p className="text-sm text-[#57554F] sm:text-base">
              Total {PORTFOLIO_PROJECTS.length} karya grafis mulai dari poster
              sinematik, sports editorial, hingga identitas event organisasi.
              Klik karya untuk melihat pratinjau penuh di lightbox.
            </p>
          </div>

          {/* Dedicated full-width filter bar row so pills never clip on any viewport */}
          <div className="flex w-full items-center">
            <JellyRadio
              options={radioOptions}
              value={selectedCategory}
              onChange={setSelectedCategory}
              gap={6}
              swell={0.1}
              barge={2}
              chipColor="transparent"
              activeColor="#1E3F32"
              textColor="#57554F"
              activeTextColor="#F7F6F2"
              ariaLabel="Filter kategori arsip proyek"
            />
          </div>
        </div>

        <Masonry
          key={selectedCategory}
          items={filteredItems}
          columns="auto"
          columnWidth={300}
          gap={20}
          radius={16}
          animateFrom="bottom"
          stagger={0.05}
          duration={0.6}
          bounce={0.15}
          blurToFocus={true}
          revealOnScroll={true}
          hoverEffect="tilt"
          focusOnHover={true}
          captions="hover"
          parallax={0.08}
          lightbox={true}
          draggable={true}
        />
      </div>
    </section>
  );
}
