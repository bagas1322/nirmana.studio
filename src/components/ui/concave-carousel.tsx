"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface ConcaveCarouselItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  year: string;
  dominantTone?: string;
}

interface ConcaveCarouselProps {
  items: ConcaveCarouselItem[];
  background?: string;
  ink?: string;
}

export function ConcaveCarousel({
  items,
  background = "#111113",
  ink = "#F3EDE4",
}: ConcaveCarouselProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [renderOffset, setRenderOffset] = useState<number>(0);
  const [stageSize, setStageSize] = useState<{ w: number; h: number }>({
    w: 1440,
    h: 440,
  });

  const stageRef = useRef<HTMLDivElement>(null);
  const targetOffsetRef = useRef<number>(0);
  const currentOffsetRef = useRef<number>(0);
  const draggingRef = useRef<boolean>(false);
  const dragMovedRef = useRef<boolean>(false);
  const startXRef = useRef<number>(0);
  const startOffsetRef = useRef<number>(0);

  const total = items.length;

  const syncIndex = useCallback(
    (raw: number) => {
      if (total === 0) return;
      const wrapped = ((Math.round(raw) % total) + total) % total;
      setActiveIndex(wrapped);
    },
    [total]
  );

  const stepBy = useCallback(
    (delta: number) => {
      const next = Math.round(targetOffsetRef.current) + delta;
      targetOffsetRef.current = next;
      syncIndex(next);
    },
    [syncIndex]
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateSize = () => {
      setStageSize({
        w: stage.clientWidth || window.innerWidth || 1280,
        h: stage.clientHeight || 420,
      });
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const tick = () => {
      const diff = targetOffsetRef.current - currentOffsetRef.current;
      if (reducedMotion || Math.abs(diff) < 0.0008) {
        currentOffsetRef.current = targetOffsetRef.current;
      } else {
        const ease = draggingRef.current ? 0.28 : 0.12;
        currentOffsetRef.current += diff * ease;
      }
      setRenderOffset(currentOffsetRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    dragMovedRef.current = false;
    startXRef.current = event.clientX;
    startOffsetRef.current = targetOffsetRef.current;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = event.clientX - startXRef.current;
    if (Math.abs(dx) > 6) {
      dragMovedRef.current = true;
    }
    const pxPerCard = stageSize.w < 640 ? 200 : 280;
    targetOffsetRef.current = startOffsetRef.current - dx / pxPerCard;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const snapped = Math.round(targetOffsetRef.current);
    targetOffsetRef.current = snapped;
    syncIndex(snapped);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepBy(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepBy(-1);
    }
  };

  if (total === 0) return null;

  const isMobile = stageSize.w < 640;
  // Scale card strictly from stage height & width so 4:5 posters stay sharp with visible curved side previews on 375px phones
  const cardHeight = Math.round(
    Math.min(
      stageSize.h * 0.86,
      isMobile ? Math.min(300, (stageSize.w * 0.62) / 0.8) : 390
    )
  );
  const cardWidth = Math.round(cardHeight * 0.8);
  const xStep = isMobile ? cardWidth * 1.02 : cardWidth * 1.15;
  const angleStep = isMobile ? 22 : 20;
  const zDepthStep = isMobile ? 48 : 82;
  const half = total / 2;

  const activeItem = items[activeIndex] ?? items[0];
  const progressPct = ((activeIndex + 1) / total) * 100;

  return (
    <div
      style={{ backgroundColor: background, color: ink }}
      className="stage-dark flex w-full flex-col justify-between gap-4 sm:gap-5"
      onKeyDown={handleKeyDown}
    >
      {/* Full-bleed 100vw 3D Concave Cylindrical Gallery Stage */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Galeri Concave 3D poster nirmana.studio"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          touchAction: "pan-y",
          perspective: isMobile ? "920px" : "1380px",
          perspectiveOrigin: "50% 50%",
        }}
        className="relative flex h-[52svh] min-h-[320px] max-h-[470px] w-full cursor-grab items-center justify-center overflow-hidden select-none active:cursor-grabbing sm:h-[58svh]"
      >
        <div
          style={{ transformStyle: "preserve-3d" }}
          className="relative flex h-full w-full items-center justify-center"
        >
          {items.map((item, idx) => {
            let rel = (idx - renderOffset) % total;
            if (rel > half) rel -= total;
            if (rel < -half) rel += total;

            const absRel = Math.abs(rel);
            if (absRel > 3.6) return null;

            const translateX = rel * xStep;
            const rotateY = -rel * angleStep;
            const translateZ = absRel * absRel * zDepthStep * 0.45 - 64;
            const scale = Math.max(0.86, 1 - absRel * 0.03);
            const opacity = Math.max(0.24, 1 - absRel * 0.22);
            const zIndex = Math.round(60 - absRel * 10);

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (dragMovedRef.current) return;
                  if (Math.abs(rel) >= 0.35) {
                    stepBy(Math.round(rel));
                  }
                }}
                style={{
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  backgroundColor: item.dominantTone ?? "#18181B",
                }}
                className="absolute overflow-hidden rounded-[16px] border border-[#2E2D2A] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.72)] transition-colors hover:border-[#F3EDE4]/45"
              >
                <img
                  src={`${item.image}?v=3`}
                  alt={`${item.title} (${item.subtitle})`}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Contained Bottom HUD (guaranteed 100% visible inside 100svh viewport) */}
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 border-t border-[#2B2A28] pt-4 sm:flex-row sm:items-end sm:justify-between sm:pt-5">
          <div className="max-w-xl space-y-1">
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#9E9B93] sm:text-xs">
              {activeItem.subtitle} · {activeItem.year}
            </p>
            <h3 className="font-editorial text-4xl text-[#F3EDE4] sm:text-5xl">
              {activeItem.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
            <div className="flex items-center gap-3.5">
              <span className="font-heading text-sm font-semibold tabular-nums text-[#F3EDE4]">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>

              <div
                aria-hidden="true"
                className="h-[2px] w-24 overflow-hidden rounded-full bg-[#2B2A28] sm:w-32"
              >
                <div
                  style={{ width: `${progressPct}%` }}
                  className="h-full bg-[#F3EDE4] transition-all duration-300 ease-out"
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => stepBy(-1)}
                aria-label="Karya sebelumnya"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F3EDE4]/25 bg-[#1B1B1E] text-[#F3EDE4] transition-colors hover:border-[#F3EDE4] hover:bg-[#2A2A2E]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepBy(1)}
                aria-label="Karya berikutnya"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F3EDE4]/25 bg-[#1B1B1E] text-[#F3EDE4] transition-colors hover:border-[#F3EDE4] hover:bg-[#2A2A2E]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
