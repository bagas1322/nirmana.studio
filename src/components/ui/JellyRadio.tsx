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
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <motion.button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            data-active={isActive ? "true" : "false"}
            onClick={() => onChange(option.value)}
            whileTap={
              prefersReducedMotion
                ? undefined
                : { scale: 0.97 }
            }
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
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
                        stiffness: 380,
                        damping: 32,
                        mass: 0.8,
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
