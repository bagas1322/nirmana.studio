"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import "./Folder.css";

export interface FolderPaperItem {
  id: string;
  preview: ReactNode;
  fullContent: ReactNode;
  ariaLabel: string;
}

interface FolderProps {
  mode?: "flap";
  variant?: "matte";
  color?: string;
  paperColor?: string;
  theme?: "light" | "dark";
  size?: number;
  label?: string;
  zoomOnClick?: boolean;
  draggable?: boolean;
  items: FolderPaperItem[];
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Folder({
  mode = "flap",
  variant = "matte",
  color = "#1E3F32",
  paperColor = "#FFFFFF",
  theme = "light",
  size = 1.35,
  label = "ZAESTRA FAQ",
  zoomOnClick = true,
  draggable = true,
  items,
}: FolderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [zoomedItem, setZoomedItem] = useState<FolderPaperItem | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isCompactViewport, setIsCompactViewport] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsCompactViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!zoomedItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setZoomedItem(null);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomedItem]);

  const cssVars = {
    "--folder-color": color,
    "--folder-paper": paperColor,
    "--folder-scale": size,
  } as CSSProperties;

  const getPaperPose = (index: number, total: number, hovered: boolean) => {
    if (!isOpen) {
      return {
        x: (index - (total - 1) / 2) * 8,
        y: -12 - index * 3,
        rotate: (index - (total - 1) / 2) * 1.4,
        scale: 0.94,
      };
    }

    const spread = total > 1 ? index - (total - 1) / 2 : 0;
    const xStep = isCompactViewport ? 44 : 74;
    const baseY = isCompactViewport ? -94 : -118;
    const hoverY = isCompactViewport ? -110 : -142;

    return {
      x: spread * xStep,
      y: hovered ? hoverY : baseY - Math.abs(spread) * 5,
      rotate: hovered ? spread * 2 : spread * (isCompactViewport ? 6 : 7.5),
      scale: hovered ? 1.04 : 1,
    };
  };

  const handlePaperClick = (item: FolderPaperItem) => {
    if (!isOpen) {
      setIsOpen(true);
      return;
    }
    if (zoomOnClick) {
      setZoomedItem(item);
    }
  };

  return (
    <div
      style={cssVars}
      data-folder-mode={mode}
      data-folder-variant={variant}
      data-folder-theme={theme}
      className="rb-folder-root"
    >
      <div className="rb-folder-stage">
        <div aria-hidden="true" className="rb-folder-tab" />
        <div aria-hidden="true" className="rb-folder-back" />

        {/* Interactive paper sheets inside folder */}
        <div className="rb-folder-papers">
          {items.map((item, idx) => {
            const hovered = hoveredIdx === idx;
            const pose = getPaperPose(idx, items.length, hovered);

            return (
              <motion.button
                key={item.id}
                type="button"
                aria-label={item.ariaLabel}
                onClick={() => handlePaperClick(item)}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                drag={draggable && isOpen && !prefersReducedMotion}
                dragSnapToOrigin
                dragElastic={0.18}
                initial={false}
                animate={
                  prefersReducedMotion
                    ? { x: pose.x, y: isOpen ? -110 : -12, rotate: 0, scale: 1 }
                    : pose
                }
                transition={{ duration: 0.46, ease: EASE_OUT_EXPO }}
                style={{ zIndex: hovered ? 32 : 16 + idx }}
                className="rb-folder-paper"
              >
                {item.preview}
              </motion.button>
            );
          })}
        </div>

        {/* Front interactive 3D flap */}
        <motion.button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Tutup folder FAQ" : "Buka folder FAQ"}
          initial={false}
          animate={
            prefersReducedMotion
              ? { rotateX: 0 }
              : { rotateX: isOpen ? -28 : 0 }
          }
          transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
          className="rb-folder-front"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold tracking-[0.16em] uppercase opacity-90">
              {label}
            </span>
            <span className="rounded-full border border-[#F8F7F4]/30 px-3 py-1 text-[11px] font-medium">
              {isOpen ? "Tutup" : "Buka"}
            </span>
          </div>

          <div className="space-y-1">
            <p className="font-heading text-xl font-semibold text-[#F8F7F4]">
              {isOpen ? "Pilih Kertas FAQ" : "Pertanyaan Klien"}
            </p>
            <p className="text-xs text-[#F8F7F4]/80">
              {isOpen
                ? "Klik salah satu kertas di atas untuk memperbesar dan membaca jawaban."
                : "Klik folder untuk membuka 4 dokumen jawaban utama."}
            </p>
          </div>
        </motion.button>
      </div>

      {/* Zoomed Paper Reader Modal */}
      <AnimatePresence>
        {zoomedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={zoomedItem.ariaLabel}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setZoomedItem(null)}
            className="rb-folder-zoom-backdrop"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.95 }}
              transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
              onClick={(event) => event.stopPropagation()}
              className="rb-folder-zoom-card"
            >
              <button
                type="button"
                onClick={() => setZoomedItem(null)}
                aria-label="Tutup kertas FAQ"
                className="absolute right-4 top-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E2E0D8] bg-[#F8F7F4] text-[#1C1C1E] transition-colors hover:border-[#1E3F32] hover:bg-[#1E3F32] hover:text-[#F8F7F4]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {zoomedItem.fullContent}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
