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
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative bg-[var(--bg-primary)]">
      {/* Sticky Hero layer (ONLY for Hero -> Showcase transition) */}
      <div
        ref={heroLayerRef}
        className="sticky top-0 z-10 origin-top will-change-transform"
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
