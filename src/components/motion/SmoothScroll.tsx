"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (reducedMotionQuery.matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      if (href === "#top") {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 1.0 });
        return;
      }
      const section = document.querySelector(href);
      if (section instanceof HTMLElement) {
        event.preventDefault();
        const targetY = Math.max(
          0,
          section.getBoundingClientRect().top + window.scrollY - 84,
        );
        lenis.scrollTo(targetY, { duration: 1.0 });
      }
    };

    const onScrollTopEvent = () => {
      lenis.scrollTo(0, { duration: 0.95 });
    };

    document.addEventListener("click", onAnchorClick);
    window.addEventListener("monograph:scroll-top", onScrollTopEvent);

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        lenis.destroy();
        lenisRef.current = null;
        gsap.ticker.remove(tick);
      }
    };

    reducedMotionQuery.addEventListener("change", onMotionChange);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("monograph:scroll-top", onScrollTopEvent);
      reducedMotionQuery.removeEventListener("change", onMotionChange);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset Lenis cleanly and recalibrate ScrollTrigger on App Router route changes
  useEffect(() => {
    const lenis = lenisRef.current;
    if (typeof window === "undefined") return;

    const hash = window.location.hash;
    if (hash) {
      const target = document.querySelector(hash);
      if (target instanceof HTMLElement) {
        if (lenis) {
          const targetY = Math.max(
            0,
            target.getBoundingClientRect().top + window.scrollY - 84,
          );
          lenis.scrollTo(targetY, { immediate: true });
        } else {
          target.scrollIntoView();
        }
      }
    } else if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const frame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
