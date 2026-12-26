"use client";

import type { RefObject } from "react";
import { gsap, SplitText, useGSAP } from "./gsap";

const DESKTOP = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
const MOBILE = "(max-width: 767.98px) and (prefers-reduced-motion: no-preference)";

/** Hidden text sits at this opacity, tinted toward --color-slate. */
const HIDDEN = { opacity: 0.15, color: "rgb(107, 85, 70)" };
const SCRUB = 0.6;

type Options = {
  /**
   * Extra tweens that play after the text reveal. On desktop they join the
   * pinned timeline; on phones they scrub as the section scrolls away.
   */
  outro?: (tl: gsap.core.Timeline, section: HTMLElement) => void;
};

type Target = { pieces: Element[]; color: string | null };

function split(el: HTMLElement): Target {
  const chars = el.dataset.reveal === "chars";
  const s = SplitText.create(el, { type: chars ? "words,chars" : "words", aria: "auto", tag: "span" });
  // GSAP can tween rgb() but not the oklab() that Tailwind opacity modifiers
  // compute to, so only tint when the color is plain rgb.
  const computed = getComputedStyle(el).color;
  return { pieces: chars ? s.chars : s.words, color: /^rgba?\(/.test(computed) ? computed : null };
}

function from(t: Target) {
  return t.color ? HIDDEN : { opacity: HIDDEN.opacity };
}

function to(t: Target) {
  return t.color ? { opacity: 1, color: t.color } : { opacity: 1 };
}

/**
 * Scroll-scrubbed text reveal for every `[data-reveal]` element inside the
 * section (`data-reveal="chars"` for headings, any other value for words).
 *
 * - Desktop/tablet: the section pins at the top of the viewport while its
 *   text fills in, in DOM order, then releases.
 * - Phones: no pin; each text block scrubs as it moves up the viewport.
 * - Reduced motion: nothing is split or animated.
 *
 * Runs once per mount; gsap.matchMedia reverts triggers and splits on
 * unmount or when a breakpoint flips.
 */
export function useScrubReveal(ref: RefObject<HTMLElement | null>, { outro }: Options = {}) {
  useGSAP(
    () => {
      const section = ref.current;
      if (!section) return;
      const mm = gsap.matchMedia();

      mm.add(DESKTOP, () => {
        const targets = gsap.utils.toArray<HTMLElement>("[data-reveal]", section).map(split);
        if (!targets.length && !outro) return;
        const count = targets.reduce((n, t) => n + t.pieces.length, 0);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            // Longer text gets more scroll distance, within 0.6–1.6 screens.
            end: () => `+=${gsap.utils.clamp(0.6, 1.6, 0.35 + count * 0.02) * window.innerHeight}`,
            pin: true,
            scrub: SCRUB,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        targets.forEach((t, i) => {
          tl.fromTo(t.pieces, from(t), { ...to(t), duration: 0.3, stagger: 0.05 }, i ? "+=0.1" : 0);
        });
        if (outro) outro(tl, section);
        // A short hold so the finished text sits still before the pin releases.
        tl.to({}, { duration: 0.3 });
      });

      mm.add(MOBILE, () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]", section).forEach((el) => {
          const t = split(el);
          gsap.fromTo(t.pieces, from(t), {
            ...to(t),
            ease: "none",
            stagger: 0.05,
            scrollTrigger: { trigger: el, start: "top 85%", end: "top 35%", scrub: SCRUB },
          });
        });
        if (outro) {
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: section, start: "top top", end: "bottom 30%", scrub: SCRUB },
          });
          outro(tl, section);
        }
      });
    },
    { scope: ref },
  );
}
