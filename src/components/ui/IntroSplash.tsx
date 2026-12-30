"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const WORDMARK = "Nirmana.Studio";
const EASE_CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];
const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function IntroSplash() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1350);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
    }
  }, [visible]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Memuat Nirmana.Studio"
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.72, ease: EASE_CURTAIN }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#111113] px-6 text-[#F3EDE4] select-none"
        >
          <div className="flex flex-col items-center gap-6">
            {/* Masked editorial character reveal */}
            <div className="overflow-hidden py-1">
              <div
                aria-hidden="true"
                className="flex items-baseline font-editorial text-5xl tracking-[-0.02em] text-[#F3EDE4] sm:text-7xl"
              >
                {WORDMARK.split("").map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.62,
                      delay: 0.06 + idx * 0.028,
                      ease: EASE_OUT_EXPO,
                    }}
                    className={
                      char === "."
                        ? "inline-block px-0.5 text-[#4E8C72]"
                        : "inline-block"
                    }
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Minimal 1px matte progress line */}
            <div className="h-[1px] w-40 overflow-hidden bg-[#2B2A28] sm:w-52">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.1, delay: 0.12, ease: EASE_OUT_EXPO }}
                style={{ transformOrigin: "left center" }}
                className="h-full w-full bg-[#F3EDE4]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35, ease: EASE_OUT_EXPO }}
              className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#9E9B93]"
            >
              Canva &amp; Figma Design Studio
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
