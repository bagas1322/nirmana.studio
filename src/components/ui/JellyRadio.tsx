"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import "./JellyRadio.css";

export interface JellyRadioOption<T extends string = string> {
  label: string;
  value: T;
  count?: number;
}

interface JellyRadioProps<T extends string = string> {
  options: JellyRadioOption<T>[];
  value: T;
  onChange: (value: T) => void;
  gap?: number;
  swell?: number;
  barge?: number;
  chipColor?: string;
  activeColor?: string;
  textColor?: string;
  activeTextColor?: string;
  ariaLabel?: string;
  className?: string;
}

export function JellyRadio<T extends string = string>({
  options,
  value,
  onChange,
  gap = 10,
  swell = 0.14,
  barge = 4,
  chipColor = "#EFECE6",
  activeColor = "#1E3F32",
  textColor = "#18181B",
  activeTextColor = "#F7F6F2",
  ariaLabel = "Filter kategori proyek",
  className = "",
}: JellyRadioProps<T>) {
  const prefersReducedMotion = useReducedMotion();
  const activeIdx = options.findIndex((o) => o.value === value);

  const cssVars = {
    "--jr-gap": `${gap}px`,
    "--jr-chip": chipColor,
    "--jr-active": activeColor,
    "--jr-text": textColor,
    "--jr-active-text": activeTextColor,
  } as CSSProperties;

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      style={cssVars}
      className={`jr-group no-scrollbar ${className}`.trim()}
    >
      {options.map((option, idx) => {
        const isActive = option.value === value;
        const nudge =
          prefersReducedMotion || isActive || activeIdx === -1
            ? 0
            : idx < activeIdx
              ? -barge * 0.25
              : barge * 0.25;

        return (
          <motion.button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            data-active={isActive ? "true" : "false"}
            onClick={() => onChange(option.value)}
            animate={{ x: nudge }}
            whileTap={
              prefersReducedMotion
                ? undefined
                : { scaleX: 1 + swell * 0.35, scaleY: 1 - swell * 0.45 }
            }
            transition={{ type: "spring", stiffness: 460, damping: 28 }}
            className="jr-chip"
          >
            {isActive && (
              <motion.span
                layoutId="nirmana-jelly-radio-pill"
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        type: "spring",
                        stiffness: 420,
                        damping: 28,
                        mass: 0.85,
                      }
                }
                className="jr-active-pill"
              />
            )}
            <span className="jr-label">{option.label}</span>
            {typeof option.count === "number" && (
              <span className="jr-count">{option.count}</span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
