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
    }));
  }, [selectedCategory]);

  return (
    <section
      id="proyek"
      aria-labelledby="proyek-heading"
      className="w-full bg-[#F7F6F2] px-4 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-7 sm:gap-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-lg space-y-2">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#57554F]">
              Arsip Karya
            </p>
            <h2
              id="proyek-heading"
              className="font-heading text-3xl font-semibold text-[#18181B] sm:text-4xl"
            >
              Kurasi Karya Canva
            </h2>
            <p className="text-sm text-[#57554F] sm:text-base">
              Saring antara poster sinematik atau identitas event organisasi.
              Klik karya untuk membuka pratinjau utuh di lightbox.
            </p>
          </div>

          <JellyRadio
            options={radioOptions}
            value={selectedCategory}
            onChange={setSelectedCategory}
            gap={10}
            swell={0.14}
            barge={4}
            chipColor="#EFECE6"
            activeColor="#1E3F32"
            textColor="#18181B"
            activeTextColor="#F7F6F2"
            ariaLabel="Filter kategori arsip proyek"
          />
        </div>

        <Masonry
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
