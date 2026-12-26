"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { scrollToId } from "@/components/providers/SmoothScroll";
import { useScrubReveal } from "@/lib/useScrubReveal";

const EASE = [0.16, 1, 0.3, 1] as const;
// The intro overlay clears at about 2.1s, so hero motion starts just before it.
const START = 1.9;

/** Types `text` one letter at a time once mounted; instant with reduced motion. */
function useTyped(text: string, delayMs: number, stepMs = 85) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0;
    let id: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      if (reduce) {
        setN(text.length);
        return;
      }
      id = setInterval(() => {
        i += 1;
        setN(i);
        if (i >= text.length && id) clearInterval(id);
      }, stepMs);
    }, reduce ? 0 : delayMs);
    return () => {
      clearTimeout(start);
      if (id) clearInterval(id);
    };
  }, [text, delayMs, stepMs]);
  return text.slice(0, n);
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  // The intro paragraph scrubs in while the hero is pinned, then the content
  // and scroll cue fade out before the pin releases.
  useScrubReveal(ref, {
    outro: (tl, section) =>
      tl.to(section.querySelectorAll("[data-hero-fade]"), { opacity: 0, y: -24, duration: 0.35 }, "+=0.15"),
  });
  const typed = useTyped(profile.name, (START + 0.5) * 1000);

  return (
    <section
      ref={ref}
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-end pb-24 pt-[calc(var(--nav-h)+2rem)] md:pb-16"
    >
      <div data-hero-fade className="container-x flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: START }}
          className="poster text-[clamp(4rem,13vw,10.5rem)]"
          aria-hidden
        >
          Code
          <br />
          Driven
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: START + 0.3 }}
          className="max-w-sm md:pb-4 md:text-right"
        >
          <p className="heading-script text-3xl text-brick">Hi, I&apos;m</p>
          <h1 id="hero-title" className="font-display text-[clamp(2.4rem,5vw,3.6rem)] font-bold leading-none tracking-tight text-white">
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden className="caret">{typed}</span>
          </h1>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-brick/80">
            {profile.role} · Indore, IN
          </p>
          <p data-reveal className="mt-4 text-base leading-relaxed text-brick/85">{profile.intro}</p>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        data-hero-fade
        onClick={(e) => {
          e.preventDefault();
          scrollToId("about");
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: START + 1 }}
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full bg-white/80 text-brick shadow-md backdrop-blur-sm hover:bg-white"
      >
        <ChevronDown className="size-5 animate-bounce" />
      </motion.a>
    </section>
  );
}
