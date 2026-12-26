"use client";

import { useEffect, useState } from "react";

export type DeviceTier = "pending" | "high" | "low";

type NavigatorExtras = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Decides whether to run the WebGL scene or the static fallback. */
export function detectTier(): Exclude<DeviceTier, "pending"> {
  const nav = navigator as NavigatorExtras;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "low";
  if (nav.connection?.saveData) return "low";
  if (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) return "low";
  if (nav.deviceMemory && nav.deviceMemory <= 2) return "low";
  if (!hasWebGL()) return "low";
  return "high";
}

export function useDeviceTier(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>("pending");
  useEffect(() => {
    // Wait for idle so the 3D bundle never competes with first paint.
    const run = () => setTier(detectTier());
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(run, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(run, 300);
    return () => clearTimeout(t);
  }, []);
  return tier;
}
