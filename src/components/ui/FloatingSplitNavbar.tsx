"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenisScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "beranda", label: "Beranda", href: "#beranda" },
  { id: "showcase", label: "Showcase", href: "#showcase" },
  { id: "proyek", label: "Proyek", href: "#proyek" },
  { id: "layanan", label: "Layanan", href: "#layanan" },
  { id: "faq", label: "FAQ", href: "#faq" },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function FloatingSplitNavbar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollToSection } = useLenisScroll();
  const [activeId, setActiveId] = useState<string>("beranda");
  const [hidden, setHidden] = useState<boolean>(false);
  const [inShowcase, setInShowcase] = useState<boolean>(false);
  const [topHoverReveal, setTopHoverReveal] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const lastScrollY = useRef<number>(0);

  // Track scroll direction and reveal navbar if pointer hovers near top edge
  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (menuOpen) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (currentY > 120 && delta > 6) {
        setHidden(true);
      } else if (delta < -8 || currentY <= 80) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      setTopHoverReveal(event.clientY <= 76);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [menuOpen]);

  // Observe sections for active indicator + immersive Showcase auto-hide
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    const showcaseEl = document.getElementById("showcase");
    let showcaseObserver: IntersectionObserver | null = null;
    if (showcaseEl) {
      showcaseObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          setInShowcase(Boolean(entry?.isIntersecting && entry.intersectionRatio > 0.35));
        },
        { threshold: [0.2, 0.35, 0.5] }
      );
      showcaseObserver.observe(showcaseEl);
    }

    return () => {
      observer.disconnect();
      showcaseObserver?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    href: string
  ) => {
    event.preventDefault();
    setActiveId(id);
    setMenuOpen(false);
    scrollToSection(id === "beranda" ? 0 : href, id === "showcase" ? 0 : -88);
  };

  // Hide cleanly while scrolling down or immersed inside #showcase unless user hovers top edge or opens mobile menu
  const shouldHide = !menuOpen && !topHoverReveal && (hidden || inShowcase);

  return (
    <>
      <motion.header
        aria-label="Navigasi utama nirmana.studio"
        initial={false}
        animate={
          prefersReducedMotion
            ? { y: 0, opacity: 1, scale: 1 }
            : shouldHide
              ? { y: -104, opacity: 0, scale: 0.97 }
              : { y: 0, opacity: 1, scale: scrolled ? 0.985 : 1 }
        }
        transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-50 px-4 py-3.5 transition-colors duration-300 sm:px-6 sm:py-4 lg:px-8",
          scrolled &&
            "border-b border-[#E2DFD7]/70 bg-[#F7F6F2]/75 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          {/* Left brand pill */}
          <a
            href="#beranda"
            onClick={(e) => handleNavClick(e, "beranda", "#beranda")}
            className="pointer-events-auto inline-flex min-h-[44px] items-center rounded-full border border-[#E2DFD7] bg-[#FFFFFF]/90 px-5 font-heading text-sm font-bold tracking-[-0.02em] text-[#18181B] shadow-[0_2px_12px_rgba(24,24,27,0.05)] backdrop-blur-md transition-colors hover:border-[#1E3F32]"
          >
            nirmana.studio
          </a>

          {/* Center floating menu pill (desktop) */}
          <nav
            aria-label="Menu bagian halaman"
            className="pointer-events-auto relative isolate hidden items-center gap-1 rounded-full border border-[#E2DFD7] bg-[#FFFFFF]/90 p-1.5 shadow-[0_2px_12px_rgba(24,24,27,0.05)] backdrop-blur-md md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id, item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative inline-flex min-h-[38px] items-center rounded-full px-4 text-sm font-medium transition-colors",
                    isActive
                      ? "text-[#F7F6F2]"
                      : "text-[#57554F] hover:text-[#18181B]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 z-0 rounded-full bg-[#1E3F32]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right CTA pill (desktop) */}
          <a
            href="#kontak"
            onClick={(e) => handleNavClick(e, "kontak", "#kontak")}
            className="pointer-events-auto hidden min-h-[44px] items-center rounded-full bg-[#1E3F32] px-5 text-sm font-medium text-[#F7F6F2] shadow-[0_2px_10px_rgba(24,24,27,0.06)] transition-colors hover:bg-[#163026] md:inline-flex"
          >
            Mulai Proyek
          </a>

          {/* Mobile 2-line animated hamburger button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="pointer-events-auto inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2.5 rounded-full border border-[#E2DFD7] bg-[#FFFFFF] px-4 text-sm font-medium text-[#18181B] shadow-[0_2px_10px_rgba(24,24,27,0.04)] md:hidden"
          >
            <span>{menuOpen ? "Tutup" : "Menu"}</span>
            <span
              aria-hidden="true"
              className="relative flex h-4 w-5 flex-col items-center justify-center"
            >
              <motion.span
                animate={
                  menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -3.5 }
                }
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                className="absolute h-[1.75px] w-5 rounded-full bg-[#18181B]"
              />
              <motion.span
                animate={
                  menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 3.5 }
                }
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                className="absolute h-[1.75px] w-5 rounded-full bg-[#18181B]"
              />
            </span>
          </button>
        </div>
      </motion.header>

      {/* Full-height mobile overlay drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi mobile"
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -16 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }
            }
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#F7F6F2] px-6 pb-10 pt-28 md:hidden"
          >
            <nav aria-label="Tautan mobile" className="flex flex-col gap-2">
              {[
                ...NAV_ITEMS,
                { id: "kontak", label: "Mulai Proyek", href: "#kontak" },
              ].map((item, index) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id, item.href)}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 18 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 10 }
                    }
                    transition={{
                      duration: 0.34,
                      delay: prefersReducedMotion ? 0 : 0.04 * index,
                      ease: EASE_OUT_EXPO,
                    }}
                    className={cn(
                      "flex min-h-[54px] items-center justify-between border-b border-[#E2DFD7] py-3 font-heading text-2xl font-semibold transition-colors",
                      isActive ? "text-[#1E3F32]" : "text-[#18181B]"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-xs font-medium tracking-wider text-[#57554F]">
                      0{index + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="flex items-center justify-between border-t border-[#E2DFD7] pt-5 text-sm text-[#57554F]">
              <span className="font-heading font-semibold text-[#18181B]">
                nirmana.studio
              </span>
              <span>Crafted in Canva</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
