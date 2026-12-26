"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/**
 * Single place that registers GSAP plugins. Import gsap, ScrollTrigger,
 * SplitText and useGSAP from here so every component shares one setup.
 * useGSAP reverts its tweens, ScrollTriggers and splits when the component
 * unmounts.
 */
gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, ScrollTrigger, SplitText, useGSAP };
