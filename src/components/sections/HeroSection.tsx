"use client";

import { SplitText } from "@/components/ui/SplitText";
import { Phone3DMockup } from "@/components/ui/Phone3DMockup";
import { ToolStackBadges } from "@/components/ui/ToolLogos";
import { useLenisScroll } from "@/components/providers/SmoothScrollProvider";
import { SHOWCASE_PROJECTS } from "@/data/projects";

export function HeroSection() {
  const { scrollToSection } = useLenisScroll();

  return (
    <section
      id="beranda"
      aria-label="Beranda nirmana.studio"
      className="relative flex min-h-[100dvh] w-full items-center bg-[#F7F6F2] px-5 pb-12 pt-24 sm:px-8 sm:pb-16 sm:pt-28 lg:min-h-[100svh] lg:px-12 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left column: Pure SplitText headline directly on #F7F6F2 */}
        <div className="mx-auto max-w-md text-center lg:col-span-4 lg:mx-0 lg:max-w-none lg:text-left">
          <SplitText
            tag="h1"
            text="Visual Craft in Canva & Figma."
            className="text-[clamp(2.2rem,8.4vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-[#18181B]"
            effect="rise"
            splitType="chars"
            delay={32}
            duration={1.05}
            staggerFrom="start"
            trigger="load"
            hoverEffect="lift"
            accentColor="#1E3F32"
            textAlign="left"
          />
        </div>

        {/* Center column: 3D iPhone Mockup */}
        <div className="flex justify-center lg:col-span-4">
          <Phone3DMockup projects={SHOWCASE_PROJECTS} />
        </div>

        {/* Right column: Concise SplitText intro + solid CTA + Canva & Figma logos */}
        <div className="mx-auto flex max-w-md flex-col items-center gap-5 text-center lg:col-span-4 lg:mx-0 lg:max-w-none lg:items-start lg:gap-6 lg:pl-4 lg:text-left">
          <SplitText
            tag="p"
            text="Studio desain grafis berbasis Canva dan Figma yang merancang poster sinematik, kebutuhan event sekolah, hingga materi visual bisnis yang rapi dan siap diedit ulang."
            className="text-[15px] leading-relaxed text-[#57554F] sm:text-base lg:text-lg"
            effect="fade"
            splitType="words"
            delay={22}
            duration={0.9}
            trigger="load"
            hoverEffect="none"
            textAlign="left"
          />

          <a
            href="#showcase"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection("#showcase", 0);
            }}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[10px] bg-[#1E3F32] px-7 text-sm font-medium text-[#F7F6F2] transition-colors hover:bg-[#163026] sm:w-auto"
          >
            Lihat Karya
          </a>

          <div className="flex flex-col items-center gap-2 pt-1 lg:items-start">
            <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#57554F]">
              Dirancang dengan
            </span>
            <ToolStackBadges />
          </div>
        </div>
      </div>
    </section>
  );
}
