"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { Box, C } from "./parts";

const W = 8; // inner width/depth of the room

/**
 * Cutaway diorama shell: thick base, plank floor, two walls with wood trim.
 * It rises and scales in once on load (skipped with reduced motion).
 */
export function Shell({ children }: { children?: React.ReactNode }) {
  const group = useRef<Group>(null);
  const start = useRef<number | null>(null);
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    if (start.current === null) start.current = clock.elapsedTime;
    const t = reduce ? 1 : Math.min(1, (clock.elapsedTime - start.current) / 1.6);
    const e = 1 - Math.pow(1 - t, 4);
    g.scale.setScalar(0.6 + 0.4 * e);
    g.position.y = -2.5 * (1 - e);
    g.rotation.y = -0.5 * (1 - e);
  });

  const planks = Array.from({ length: 10 }, (_, i) => -4 + 0.4 + i * 0.8);

  return (
    <group ref={group}>
      {/* Base platform */}
      <Box size={[W + 0.5, 0.5, W + 0.5]} position={[0.25, -0.26, 0.25]} color={C.woodDark} cast={false} />
      <Box size={[W + 0.3, 0.06, W + 0.3]} position={[0.15, -0.02, 0.15]} color={C.cream} cast={false} />
      {/* Floor planks */}
      {planks.map((x, i) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.012, 0]} receiveShadow>
          <planeGeometry args={[0.78, W]} />
          <meshStandardMaterial color={i % 2 ? C.floor : C.plank} roughness={0.9} />
        </mesh>
      ))}
      {/* Walls */}
      <Box size={[W, 5, 0.25]} position={[0, 2.5, -4.12]} color={C.wall} cast={false} />
      <Box size={[0.25, 5, W]} position={[-4.12, 2.5, 0]} color={C.wallSide} cast={false} />
      {/* Wood trim along the top and corner */}
      <Box size={[W + 0.3, 0.18, 0.36]} position={[0.15, 5.05, -4.12]} color={C.wood} cast={false} />
      <Box size={[0.36, 0.18, W + 0.3]} position={[-4.12, 5.05, 0.15]} color={C.wood} cast={false} />
      <Box size={[0.3, 5.2, 0.3]} position={[-4.1, 2.55, -4.1]} color={C.wood} cast={false} />
      {/* Skirting */}
      <Box size={[W, 0.16, 0.05]} position={[0, 0.08, -3.98]} color={C.white} cast={false} />
      <Box size={[0.05, 0.16, W]} position={[-3.98, 0.08, 0]} color={C.white} cast={false} />
      {children}
    </group>
  );
}

export function Window() {
  return (
    <group position={[-2.4, 2.7, -3.98]}>
      <mesh>
        <planeGeometry args={[1.5, 1.7]} />
        <meshStandardMaterial color="#ffd59e" emissive="#ffb86b" emissiveIntensity={0.9} />
      </mesh>
      {/* Sunset sun + hills */}
      <mesh position={[0.25, 0.05, 0.01]}>
        <circleGeometry args={[0.28, 32]} />
        <meshBasicMaterial color="#fff1c2" />
      </mesh>
      <mesh position={[-0.2, -0.75, 0.012]}>
        <circleGeometry args={[0.6, 32, 0, Math.PI]} />
        <meshBasicMaterial color="#e98a4d" />
      </mesh>
      {[
        [0, 0.89, 1.66, 0.08],
        [0, -0.89, 1.66, 0.08],
        [-0.79, 0, 0.08, 1.86],
        [0.79, 0, 0.08, 1.86],
        [0, 0, 0.05, 1.7],
      ].map(([x, y, w, h], i) => (
        <Box key={i} size={[w, h, 0.1]} position={[x, y, 0.04]} color={C.white} />
      ))}
      <Box size={[1.9, 0.07, 0.28]} position={[0, -0.95, 0.13]} color={C.white} />
      {/* Curtain */}
      <Box size={[0.3, 2, 0.06]} position={[-0.95, 0.05, 0.12]} color={C.orange} />
      <Box size={[0.3, 2, 0.06]} position={[0.95, 0.05, 0.12]} color={C.orange} />
      <Box size={[2.3, 0.05, 0.05]} position={[0, 1.08, 0.14]} color={C.woodDark} />
    </group>
  );
}

/** Hexagon wall lights. */
export function HexLights() {
  const hexes: [number, number][] = [
    [-0.9, 4.15],
    [-0.45, 3.9],
    [-0.45, 4.42],
    [0, 4.15],
  ];
  return (
    <group position={[-0.6, 0, -3.97]}>
      {hexes.map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.05, 6]} />
          <meshStandardMaterial color={C.sun} emissive={C.sun} emissiveIntensity={i === 2 ? 0.3 : 1.4} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
