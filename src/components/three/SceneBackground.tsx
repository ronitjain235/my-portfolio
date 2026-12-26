"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useDeviceTier } from "@/lib/useDeviceTier";
import { StaticFallback } from "./StaticFallback";
import { SceneDirector } from "./SceneDirector";

const RoomScene = dynamic(() => import("./RoomScene"), { ssr: false });

/** Lets the intro loader leave, but never sooner than ~0.9s after navigation. */
function markLoaded() {
  const wait = Math.max(0, 900 - performance.now());
  setTimeout(() => {
    document.documentElement.dataset.loaded = "";
  }, wait);
}

/** Fixed background layer behind every section. */
export function SceneBackground() {
  const tier = useDeviceTier();
  const [ready, setReady] = useState(false);

  // Without WebGL the static fallback is already on screen.
  useEffect(() => {
    if (tier === "low") markLoaded();
  }, [tier]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <SceneDirector />
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: ready ? 0 : 1 }}
      >
        <StaticFallback />
      </div>
      {tier === "high" && (
        <div
          className="absolute inset-0 transition-opacity duration-[1600ms]"
          style={{ opacity: ready ? 1 : 0 }}
        >
          <RoomScene
            onReady={() => {
              document.documentElement.dataset.scene = "3d";
              setReady(true);
              markLoaded();
            }}
          />
        </div>
      )}
      {/* Soft vignette in the current section color keeps cards readable. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,color-mix(in_oklab,var(--scene-bg)_60%,transparent)_100%)]" />
    </div>
  );
}
