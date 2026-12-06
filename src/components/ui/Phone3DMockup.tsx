"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import type { PortfolioProject } from "@/data/projects";

interface Phone3DMockupProps {
  projects: PortfolioProject[];
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Phone3DMockup({ projects }: Phone3DMockupProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 22 });

  useEffect(() => {
    if (projects.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [projects.length, isPaused]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 16);
    rawRotateX.set(-py * 14);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    setIsPaused(false);
  };

  const handleCycleSlide = () => {
    if (projects.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const currentProject = projects[activeIndex] ?? projects[0];
  if (!currentProject) return null;

  return (
    <motion.div
      ref={frameRef}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1100 }}
      className="relative mx-auto flex flex-col items-center select-none"
    >
      {/* Layer 2: Continuous gentle levitation loop */}
      <motion.div
        animate={
          prefersReducedMotion
            ? { y: 0 }
            : { y: [0, -9, 0] }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 5.2, repeat: Infinity, ease: "easeInOut" }
        }
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative"
      >
        {/* Solid matte contact shadow under phone */}
        <div
          aria-hidden="true"
          className="mx-auto mt-2 hidden"
        />

        {/* 3D iPhone Chassis (Strictly solid matte tones, proportional mobile scale) */}
        <div className="relative h-[380px] w-[202px] rounded-[36px] border-[3px] border-[#333338] bg-[#1C1C1E] p-[8px] shadow-[0_24px_44px_-20px_rgba(28,28,30,0.34)] sm:h-[490px] sm:w-[254px] sm:rounded-[44px] sm:p-[10px] lg:h-[540px] lg:w-[278px] lg:rounded-[48px] lg:p-[11px]">
          {/* Side hardware buttons */}
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-20 h-7 w-[3px] rounded-l-sm bg-[#2E2E32] sm:top-24 sm:h-8"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-32 h-10 w-[3px] rounded-l-sm bg-[#2E2E32] sm:top-36 sm:h-12"
          />
          <span
            aria-hidden="true"
            className="absolute -right-[5px] top-28 h-14 w-[3px] rounded-r-sm bg-[#2E2E32] sm:top-32 sm:h-16"
          />

          {/* Inner screen bezel */}
          <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[29px] bg-[#121213] sm:rounded-[35px] lg:rounded-[38px]">
            {/* Dynamic Island */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-2.5 z-20 flex h-[18px] w-[64px] -translate-x-1/2 items-center justify-end rounded-full bg-[#0A0A0B] px-2 sm:top-3 sm:h-[22px] sm:w-[76px] sm:px-2.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#242428] sm:h-2 sm:w-2" />
            </div>

            {/* Interactive poster screen */}
            <button
              type="button"
              onClick={handleCycleSlide}
              aria-label={`Pratinjau poster ${currentProject.title}. Klik untuk melihat karya berikutnya.`}
              className="relative flex-1 w-full cursor-pointer overflow-hidden bg-[#121213] text-left focus-visible:outline-offset-[-3px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProject.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                  className="absolute inset-0"
                >
                  <img
                    src={`${currentProject.path}?v=3`}
                    alt={`${currentProject.title} (${currentProject.kicker})`}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>
            </button>

            {/* Bottom matte phone bar for slide indicator */}
            <div className="z-20 flex items-center justify-between border-t border-[#262629] bg-[#121213] px-4 py-3">
              <span className="font-editorial truncate text-base text-[#F3EDE4]">
                {currentProject.title}
              </span>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Pilih slide poster">
                {projects.map((project, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-label={`Tampilkan ${project.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-300 ${
                          selected
                            ? "w-4 bg-[#F3EDE4]"
                            : "w-1.5 bg-[#575652]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
