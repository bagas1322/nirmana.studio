"use client";

import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import { CanvaLogo, FigmaLogo } from "@/components/ui/ToolLogos";
import type { DesignTool } from "@/data/projects";
import "./Masonry.css";

export interface MasonryItem {
  id: string;
  img: string;
  width: number;
  height: number;
  span?: number;
  title: string;
  kicker?: string;
  category: string;
  description: string;
  aspectRatio?: string;
  year?: string;
  dominantTone?: string;
  tools?: DesignTool[];
}

interface MasonryProps {
  items: MasonryItem[];
  columns?: number | "auto";
  columnWidth?: number;
  gap?: number;
  radius?: number;
  animateFrom?: "bottom" | "top";
  stagger?: number;
  duration?: number;
  bounce?: number;
  blurToFocus?: boolean;
  revealOnScroll?: boolean;
  hoverEffect?: "tilt" | "zoom" | "none";
  focusOnHover?: boolean;
  captions?: "hover" | "always" | "none";
  parallax?: number;
  lightbox?: boolean;
  draggable?: boolean;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Masonry({
  items,
  columns = "auto",
  columnWidth = 300,
  gap = 20,
  radius = 16,
  animateFrom = "bottom",
  stagger = 0.05,
  duration = 0.6,
  bounce = 0.15,
  blurToFocus = true,
  revealOnScroll = true,
  hoverEffect = "tilt",
  focusOnHover = true,
  captions = "hover",
  parallax = 0.08,
  lightbox = true,
  draggable = true,
}: MasonryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [orderedItems, setOrderedItems] = useState<MasonryItem[]>(items);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [activeLightboxIdx, setActiveLightboxIdx] = useState<number | null>(
    null
  );
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOrderedItems(items);
    setActiveLightboxIdx(null);
  }, [items]);

  const stepLightbox = useCallback(
    (delta: number) => {
      if (orderedItems.length === 0) return;
      setActiveLightboxIdx((prev) => {
        if (prev === null) return 0;
        return (prev + delta + orderedItems.length) % orderedItems.length;
      });
    },
    [orderedItems.length]
  );

  useEffect(() => {
    if (activeLightboxIdx === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveLightboxIdx(null);
      } else if (event.key === "ArrowRight") {
        stepLightbox(1);
      } else if (event.key === "ArrowLeft") {
        stepLightbox(-1);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeLightboxIdx, stepLightbox]);

  const handleSwap = (targetId: string) => {
    if (!draggedId || draggedId === targetId) return;
    setOrderedItems((prev) => {
      const fromIdx = prev.findIndex((i) => i.id === draggedId);
      const toIdx = prev.findIndex((i) => i.id === targetId);
      if (fromIdx === -1 || toIdx === -1) return prev;
      const copy = [...prev];
      const [moved] = copy.splice(fromIdx, 1);
      copy.splice(toIdx, 0, moved);
      return copy;
    });
  };

  const resolvedCols = columns === "auto" ? 3 : columns;
  const styleVars = {
    "--masonry-cols": resolvedCols,
    "--masonry-gap": `${gap}px`,
    "--masonry-radius": `${radius}px`,
  } as CSSProperties;

  const activeItem =
    activeLightboxIdx !== null ? orderedItems[activeLightboxIdx] ?? null : null;

  return (
    <>
      <div
        data-masonry-col-width={columnWidth}
        data-masonry-parallax={parallax}
        style={styleVars}
        className="masonry-grid"
      >
        {orderedItems.map((item, idx) => (
          <MasonryCardItem
            key={item.id}
            item={item}
            index={idx}
            animateFrom={animateFrom}
            stagger={stagger}
            duration={duration}
            bounce={bounce}
            blurToFocus={blurToFocus}
            revealOnScroll={revealOnScroll}
            hoverEffect={hoverEffect}
            captions={captions}
            draggable={draggable}
            dimmed={focusOnHover && hoveredId !== null && hoveredId !== item.id}
            prefersReducedMotion={prefersReducedMotion}
            onHoverStart={() => setHoveredId(item.id)}
            onHoverEnd={() =>
              setHoveredId((prev) => (prev === item.id ? null : prev))
            }
            onDragStartCard={() => setDraggedId(item.id)}
            onDragOverCard={() => handleSwap(item.id)}
            onDragEndCard={() => setDraggedId(null)}
            onOpen={() => {
              if (lightbox) setActiveLightboxIdx(idx);
            }}
          />
        ))}
      </div>

      {/* Pure React Bits Masonry Lightbox Portal */}
      {mounted &&
        lightbox &&
        createPortal(
          <AnimatePresence>
            {activeItem && activeLightboxIdx !== null && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`Pratinjau karya ${activeItem.title}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={() => setActiveLightboxIdx(null)}
                className="masonry-lightbox"
              >
                <button
                  type="button"
                  onClick={() => setActiveLightboxIdx(null)}
                  aria-label="Tutup lightbox karya"
                  className="masonry-lightbox__close"
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={2} />
                </button>

                <div
                  className="masonry-lightbox__stage"
                  onClick={(event) => event.stopPropagation()}
                >
                  {orderedItems.length > 1 && (
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      aria-label="Karya sebelumnya"
                      className="masonry-lightbox__nav-btn hidden sm:inline-flex"
                    >
                      <HugeiconsIcon
                        icon={ArrowLeft01Icon}
                        size={20}
                        strokeWidth={2}
                      />
                    </button>
                  )}

                  <motion.img
                    key={activeItem.id}
                    src={`${activeItem.img}?v=3`}
                    alt={`${activeItem.title} (${activeItem.description})`}
                    width={activeItem.width}
                    height={activeItem.height}
                    decoding="async"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.94 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.96 }
                    }
                    transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    className="masonry-lightbox__image"
                  />

                  {orderedItems.length > 1 && (
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      aria-label="Karya berikutnya"
                      className="masonry-lightbox__nav-btn hidden sm:inline-flex"
                    >
                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        size={20}
                        strokeWidth={2}
                      />
                    </button>
                  )}
                </div>

                <div
                  className="masonry-lightbox__caption"
                  onClick={(event) => event.stopPropagation()}
                >
                  <h3 className="masonry-lightbox__title">{activeItem.title}</h3>
                  <p className="masonry-lightbox__desc">
                    {activeItem.description} ·{" "}
                    {String(activeLightboxIdx + 1).padStart(2, "0")} /{" "}
                    {String(orderedItems.length).padStart(2, "0")}
                  </p>
                  {orderedItems.length > 1 && (
                    <div className="mt-2 flex items-center gap-3 sm:hidden">
                      <button
                        type="button"
                        onClick={() => stepLightbox(-1)}
                        aria-label="Karya sebelumnya"
                        className="masonry-lightbox__nav-btn"
                      >
                        <HugeiconsIcon
                          icon={ArrowLeft01Icon}
                          size={18}
                          strokeWidth={2}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepLightbox(1)}
                        aria-label="Karya berikutnya"
                        className="masonry-lightbox__nav-btn"
                      >
                        <HugeiconsIcon
                          icon={ArrowRight01Icon}
                          size={18}
                          strokeWidth={2}
                        />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

function MasonryCardItem({
  item,
  index,
  animateFrom,
  stagger,
  duration,
  bounce,
  blurToFocus,
  revealOnScroll,
  hoverEffect,
  captions,
  draggable,
  dimmed,
  prefersReducedMotion,
  onHoverStart,
  onHoverEnd,
  onDragStartCard,
  onDragOverCard,
  onDragEndCard,
  onOpen,
}: {
  item: MasonryItem;
  index: number;
  animateFrom: "bottom" | "top";
  stagger: number;
  duration: number;
  bounce: number;
  blurToFocus: boolean;
  revealOnScroll: boolean;
  hoverEffect: "tilt" | "zoom" | "none";
  captions: "hover" | "always" | "none";
  draggable: boolean;
  dimmed: boolean;
  prefersReducedMotion: boolean | null;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onDragStartCard: () => void;
  onDragOverCard: () => void;
  onDragEndCard: () => void;
  onOpen: () => void;
}) {
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const isPanoramic = (item.span ?? 1) >= 2 || item.width / item.height > 2.5;

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (
      prefersReducedMotion ||
      hoverEffect !== "tilt" ||
      event.pointerType !== "mouse"
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * (isPanoramic ? 4 : 8), ry: px * (isPanoramic ? 4 : 8) });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    onHoverEnd();
  };

  // Pure GPU-composited transform + opacity entrance (zero blur/popLayout jank on category switch)
  const initialMotion = prefersReducedMotion
    ? { opacity: 1 }
    : {
        opacity: 0,
        y: animateFrom === "bottom" ? 18 : -18,
        scale: 0.985,
      };

  const visibleMotion = {
    opacity: 1,
    y: 0,
    scale: 1,
  };

  return (
    <motion.div
      initial={initialMotion}
      animate={visibleMotion}
      transition={{
        duration: Math.min(duration, 0.42),
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.025, 0.18),
        ease: EASE_OUT_EXPO,
      }}
      draggable={draggable}
      onDragStart={onDragStartCard}
      onDragOver={(e) => {
        e.preventDefault();
        onDragOverCard();
      }}
      onDragEnd={onDragEndCard}
      data-span={item.span ?? 1}
      data-dimmed={dimmed ? "true" : "false"}
      className="masonry-item-wrap"
    >
      <motion.button
        type="button"
        onClick={onOpen}
        onMouseEnter={onHoverStart}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        animate={
          prefersReducedMotion ? undefined : { rotateX: tilt.rx, rotateY: tilt.ry }
        }
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        aria-label={`Perbesar karya ${item.title}`}
        className="masonry-card"
      >
        <div
          data-panoramic={isPanoramic ? "true" : "false"}
          className="masonry-card__media"
          style={{ backgroundColor: item.dominantTone ?? "#18181B" }}
        >
          <img
            src={`${item.img}?v=3`}
            alt={`${item.title} (${item.description})`}
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
            className="masonry-card__img"
          />

          {captions === "hover" && (
            <div className="masonry-card__caption" aria-hidden="true">
              <span>Perbesar Karya</span>
              <span>{item.aspectRatio ?? "4:5"}</span>
            </div>
          )}
        </div>

        <div className="masonry-card__meta">
          <div className="masonry-card__kicker">
            <span>{item.category}</span>
            <span className="inline-flex items-center gap-1.5">
              {item.tools?.map((tool) => (
                <span
                  key={tool}
                  title={`Dibuat dengan ${tool}`}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#57554F]"
                >
                  {tool === "Canva" ? (
                    <CanvaLogo size={14} />
                  ) : (
                    <FigmaLogo size={14} />
                  )}
                </span>
              ))}
              {item.year && <span className="tabular-nums">{item.year}</span>}
            </span>
          </div>
          <h3 className="masonry-card__title">{item.title}</h3>
          <p className="masonry-card__desc">{item.description}</p>
        </div>
      </motion.button>
    </motion.div>
  );
}
