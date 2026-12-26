"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { sceneState, sectionFrames } from "./sceneState";

function paintBackground() {
  const t = sceneState.target;
  document.documentElement.style.setProperty(
    "--scene-bg",
    `rgb(${Math.round(t.r)} ${Math.round(t.g)} ${Math.round(t.b)})`,
  );
}

/**
 * Scroll choreography. When a section crosses mid-viewport, the shared target
 * tweens to that section's camera shot and background color. It runs with or
 * without WebGL, so the static fallback still gets the per-section colors.
 */
export function SceneDirector() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      sceneState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    paintBackground();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const triggers = Object.entries(sectionFrames).flatMap(([id, frame]) => {
      const el = document.getElementById(id);
      if (!el) return [];
      const go = () =>
        gsap.to(sceneState.target, {
          ...frame,
          duration: reduce ? 0.01 : 1.8,
          ease: "power3.inOut",
          overwrite: true,
          onUpdate: paintBackground,
        });
      return ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        // Measure after the pinned sections have added their spacing.
        refreshPriority: -1,
        onEnter: go,
        onEnterBack: go,
      });
    });

    // Section pins are created after these triggers (sections mount later in
    // the tree), so sort by refreshPriority and re-measure once they exist,
    // and again when web fonts change text heights.
    const remeasure = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    const raf = requestAnimationFrame(remeasure);
    let alive = true;
    document.fonts?.ready.then(() => alive && remeasure());

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return null;
}
