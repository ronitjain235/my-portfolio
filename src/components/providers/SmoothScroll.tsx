"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let lenisInstance: Lenis | null = null;

/** Scroll to a section id (or top), using Lenis when it's running. */
export function scrollToId(id: string) {
  const target = id === "home" || id === "top" ? 0 : document.getElementById(id);
  if (target === null) return;
  if (lenisInstance) {
    // A pinned section's own rect moves while pinned; its pin-spacer doesn't.
    const anchor = target === 0 ? null : (target.closest(".pin-spacer") ?? target);
    const y = anchor ? anchor.getBoundingClientRect().top + window.scrollY : 0;
    lenisInstance.scrollTo(y);
  } else if (target === 0) {
    window.scrollTo({ top: 0 });
  } else {
    target.scrollIntoView();
  }
  if (target !== 0) history.replaceState(null, "", `#${id}`);
  else history.replaceState(null, "", location.pathname);
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      // In-page links call scrollToId, which accounts for pinned sections.
      anchors: false,
      autoRaf: false,
    });
    lenisInstance = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  return <>{children}</>;
}
