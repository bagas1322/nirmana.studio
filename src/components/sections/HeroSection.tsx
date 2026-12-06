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
      className="relative flex min-h-[100svh] w-full items-center bg-[#F7F6F2] px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left column (col-span-4): Pure SplitText headline directly on #F7F6F2 */}
        <div className="lg:col-span-4">
          <SplitText
            tag="h1"
            text="Visual Craft in Canva."
            className="text-5xl font-bold leading-[1.05] tracking-tight text-[#18181B] sm:text-6xl lg:text-[4.25rem]"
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

        {/* Center column (col-span-4): 3D iPhone Mockup */}
        <div className="flex justify-center lg:col-span-4">
          <Phone3DMockup projects={SHOWCASE_PROJECTS} />
        </div>

        {/* Right column (col-span-4): Concise SplitText intro + solid CTA */}
        <div className="flex flex-col items-start gap-6 lg:col-span-4 lg:pl-4">
          <SplitText
            tag="p"
            text="Studio desain spesialis materi visual Canva yang rapi, terstruktur, dan siap pakai untuk kebutuhan personal, event sekolah, hingga bisnis."
            className="text-base leading-relaxed text-[#57554F] sm:text-lg"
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
            className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] bg-[#1E3F32] px-7 text-sm font-medium text-[#F7F6F2] transition-colors hover:bg-[#163026]"
          >
            Lihat Karya
          </a>
        </div>
      </div>
    </section>
  );
}
