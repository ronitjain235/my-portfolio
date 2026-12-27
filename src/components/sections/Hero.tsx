"use client";

import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { scrollToId } from "@/components/providers/SmoothScroll";
import { Stage } from "@/components/ui/Stage";

/** Types `text` one letter at a time once its stage is shown; instant with reduced motion. */
function useTyped(text: string, stepMs = 75) {
  const [n, setN] = useState(text.length);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = document.getElementById("home");
    if (!stage) return;
    let id: ReturnType<typeof setInterval> | undefined;
    let started = false;
    let raf = 0;
    const start = () => {
      if (started || stage.dataset.state !== "active") return;
      started = true;
      let i = 0;
      // The heading is still transparent here, so the reset never shows.
      raf = requestAnimationFrame(() => setN(0));
      // Wait for the eyebrow and "Hi, I'm" lines first.
      setTimeout(() => {
        id = setInterval(() => {
          i += 1;
          setN(i);
          if (i >= text.length && id) clearInterval(id);
        }, stepMs);
      }, 520);
    };
    const mo = new MutationObserver(start);
    mo.observe(stage, { attributes: true, attributeFilter: ["data-state"] });
    start();
    return () => {
      mo.disconnect();
      cancelAnimationFrame(raf);
      if (id) clearInterval(id);
    };
  }, [text, stepMs]);
  return text.slice(0, n);
}

/**
 * First stop: the whole room on screen. The camera stays put until the
 * visitor scrolls. Desktop puts the text on the left with the room on the
 * right; phones put the room in the top half and the text below it.
 */
export function Hero() {
  const typed = useTyped(profile.name);

  return (
    <Stage id="home" side="left" labelledBy="hero-title" mobileEnd hold="short">
      <div className="max-w-md">
        <p data-step className="eyebrow text-brick/80">
          {profile.role} · Indore, IN
        </p>
        <p data-step className="heading-script mt-4 text-3xl text-brick md:text-4xl">
          Hi, I&apos;m
        </p>
        <h1
          id="hero-title"
          data-step
          className="font-display text-[clamp(2.6rem,7vw,4.5rem)] font-bold leading-[0.95] tracking-tight text-white [text-shadow:0_4px_24px_rgb(43_29_20/0.25)]"
        >
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden className="caret">
            {typed || "\u00a0"}
          </span>
        </h1>
        <p data-step className="mt-5 max-w-sm text-base leading-relaxed text-brick md:text-lg">
          {profile.intro}
        </p>
        <div data-step className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("projects");
            }}
            className="inline-flex min-h-12 items-center rounded-full bg-brick px-6 text-sm font-medium text-white transition-colors hover:bg-burnt"
          >
            See my work
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("contact");
            }}
            className="inline-flex min-h-12 items-center rounded-full border border-brick/25 bg-white/85 px-6 text-sm font-medium text-brick transition-colors hover:bg-white"
          >
            Get in touch
          </a>
        </div>
        <p data-step className="mt-8 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-brick/70">
          <ArrowDown className="size-4 animate-bounce" aria-hidden /> Scroll to walk through the room
        </p>
      </div>
    </Stage>
  );
}
