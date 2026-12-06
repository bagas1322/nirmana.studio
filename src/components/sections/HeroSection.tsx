"use client";

import { SplitText } from "@/components/ui/SplitText";
import { Phone3DMockup } from "@/components/ui/Phone3DMockup";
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
            text="Visual Craft in Canva."
            className="text-[clamp(2.35rem,9vw,4.25rem)] font-bold leading-[1.05] tracking-tight text-[#18181B]"
            effect="rise"
            splitType="chars"
            delay={40}
            duration={1.1}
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

        {/* Right column: Concise SplitText intro + solid CTA */}
        <div className="mx-auto flex max-w-md flex-col items-center gap-5 text-center lg:col-span-4 lg:mx-0 lg:max-w-none lg:items-start lg:gap-6 lg:pl-4 lg:text-left">
          <SplitText
            tag="p"
            text="Studio desain spesialis materi visual Canva yang rapi, terstruktur, dan siap pakai untuk kebutuhan personal, event sekolah, hingga bisnis."
            className="text-[15px] leading-relaxed text-[#57554F] sm:text-base lg:text-lg"
            effect="fade"
            splitType="words"
            delay={25}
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
        </div>
      </div>
    </section>
  );
}
