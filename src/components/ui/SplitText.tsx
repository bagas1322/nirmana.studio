"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText as GSAPSplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, GSAPSplitText, useGSAP);

export interface SplitTextProps {
  text: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  className?: string;
  effect?: "rise" | "fade";
  splitType?: "chars" | "words";
  delay?: number;
  duration?: number;
  staggerFrom?: "start" | "center" | "end" | "edges" | "random";
  trigger?: "load" | "view";
  hoverEffect?: "lift" | "none";
  accentColor?: string;
  textAlign?: "left" | "center" | "right";
}

export function SplitText({
  text,
  tag: Tag = "h1",
  className,
  effect = "rise",
  splitType = "chars",
  delay = 40,
  duration = 1.0,
  staggerFrom = "start",
  trigger = "load",
  hoverEffect = "none",
  accentColor,
  textAlign = "left",
}: SplitTextProps) {
  const elementRef = useRef<HTMLElement>(null);
  const [fontsReady, setFontsReady] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    // Ensure text never stays hidden if document.fonts.ready is slow
    const fallbackTimer = window.setTimeout(() => {
      if (active) setFontsReady(true);
    }, 350);

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) {
          window.clearTimeout(fallbackTimer);
          setFontsReady(true);
        }
      });
    } else {
      setFontsReady(true);
    }

    return () => {
      active = false;
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  useGSAP(
    () => {
      const el = elementRef.current;
      if (!el || !fontsReady) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) {
        gsap.set(el, { opacity: 1, visibility: "visible" });
        return;
      }

      let splitInstance: GSAPSplitText | null = null;
      const listeners: Array<() => void> = [];

      try {
        splitInstance = new GSAPSplitText(el, {
          type: splitType === "chars" ? "words,chars" : "words",
          charsClass: "split-char inline-block will-change-transform",
          wordsClass: "split-word inline-block will-change-transform",
        });

        const targets =
          splitType === "chars" ? splitInstance.chars : splitInstance.words;

        if (!targets || targets.length === 0) return;

        const baseColor = window.getComputedStyle(el).color;
        const fromVars: gsap.TweenVars =
          effect === "rise"
            ? {
                y: 36,
                opacity: 0,
                ...(accentColor ? { color: accentColor } : {}),
              }
            : { opacity: 0, y: 12 };

        const toVars: gsap.TweenVars = {
          y: 0,
          opacity: 1,
          ...(accentColor ? { color: baseColor } : {}),
          duration,
          ease: "power3.out",
          stagger: {
            each: delay / 1000,
            from: staggerFrom,
          },
          clearProps: "transform",
          ...(trigger === "view"
            ? {
                scrollTrigger: {
                  trigger: el,
                  start: "top 88%",
                  once: true,
                },
              }
            : {}),
        };

        gsap.fromTo(targets, fromVars, toVars);

        if (hoverEffect === "lift") {
          targets.forEach((unit) => {
            const onEnter = () => {
              gsap.to(unit, {
                y: -6,
                color: accentColor ?? baseColor,
                duration: 0.24,
                ease: "power2.out",
                overwrite: "auto",
              });
            };
            const onLeave = () => {
              gsap.to(unit, {
                y: 0,
                color: baseColor,
                duration: 0.36,
                ease: "power3.out",
                overwrite: "auto",
              });
            };

            unit.addEventListener("mouseenter", onEnter);
            unit.addEventListener("mouseleave", onLeave);
            listeners.push(() => {
              unit.removeEventListener("mouseenter", onEnter);
              unit.removeEventListener("mouseleave", onLeave);
            });
          });
        }
      } catch {
        gsap.set(el, { opacity: 1, visibility: "visible" });
      }

      return () => {
        listeners.forEach((fn) => fn());
        splitInstance?.revert();
      };
    },
    {
      scope: elementRef,
      dependencies: [
        fontsReady,
        text,
        effect,
        splitType,
        delay,
        duration,
        staggerFrom,
        trigger,
        hoverEffect,
        accentColor,
      ],
    }
  );

  return (
    <Tag
      ref={elementRef as never}
      style={{ textAlign }}
      className={cn(
        Tag === "p" || Tag === "span" ? "font-sans" : "font-heading",
        className
      )}
    >
      {text}
    </Tag>
  );
}
