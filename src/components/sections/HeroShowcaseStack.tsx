"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroShowcaseStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const showcaseLayerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const heroEl = heroLayerRef.current;
      const showcaseEl = showcaseLayerRef.current;
      if (!heroEl || !showcaseEl) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      // Apply sticky overlap parallax on desktop (>= 1024px) so mobile users never have Hero CTA obscured
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.fromTo(
          heroEl,
          { scale: 1, opacity: 1 },
          {
            scale: 0.94,
            opacity: 0.45,
            ease: "none",
            scrollTrigger: {
              trigger: showcaseEl,
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative bg-[#F7F6F2]">
      {/* Sticky Hero layer on desktop; natural non-overlapping flow on mobile */}
      <div
        ref={heroLayerRef}
        className="relative z-10 origin-top lg:sticky lg:top-0 lg:will-change-transform"
      >
        <HeroSection />
      </div>

      {/* Showcase layer rising cleanly over Hero */}
      <div ref={showcaseLayerRef} className="relative z-20">
        <ShowcaseSection />
      </div>
    </div>
  );
}
