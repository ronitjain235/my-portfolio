"use client";

import { useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";

export const C = {
  cream: "#fff4e6",
  wall: "#fbead3",
  wallSide: "#f3dcbf",
  floor: "#e2b98a",
  plank: "#d3a676",
  wood: "#c98b52",
  woodDark: "#8f5a32",
  orange: "#f59e4b",
  burnt: "#c4561a",
  sun: "#ffc93c",
  lavender: "#b9a6f0",
  purple: "#7b5cd6",
  pink: "#f4a6c0",
  lime: "#c6f36b",
  leaf: "#5f9e5a",
  ink: "#2b1d14",
  white: "#ffffff",
  grey: "#d8cfc4",
  dark: "#3a2a1f",
};

export type V3 = [number, number, number];

export function Box({
  size,
  position,
  color,
  rotation,
  cast = true,
  emissive,
  emissiveIntensity = 1,
}: {
  size: V3;
  position: V3;
  color: string;
  rotation?: V3;
  cast?: boolean;
  emissive?: string;
  emissiveIntensity?: number;
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow={cast} receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={0.8}
        emissive={emissive ?? "#000000"}
        emissiveIntensity={emissive ? emissiveIntensity : 0}
      />
    </mesh>
  );
}

/** Static canvas texture. `draw` must be stable (module-level). */
export function useCanvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    draw(canvas.getContext("2d")!);
    const tex = new CanvasTexture(canvas);
    tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [w, h]);
}
