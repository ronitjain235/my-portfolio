"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { CanvasTexture, SRGBColorSpace, type MeshBasicMaterial } from "three";
import { projects } from "@/data/projects";
import { sceneState } from "../sceneState";
import { Box, C } from "./parts";

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number, lines = 3) {
  const words = text.split(" ");
  let line = "";
  let n = 0;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > max && line) {
      ctx.fillText(line, x, y + n * lh);
      line = w;
      if (++n >= lines) return;
    } else line = test;
  }
  ctx.fillText(line, x, y + n * lh);
}

/** Draws a "browser window" preview of one project onto the monitor. */
function drawProject(ctx: CanvasRenderingContext2D, i: number) {
  const p = projects[i];
  const [a, b] = p.palette;
  const W = 1024;
  const H = 576;
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, a);
  g.addColorStop(1, b);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // Title bar
  ctx.fillStyle = "rgba(43,29,20,0.85)";
  ctx.fillRect(0, 0, W, 44);
  ["#ff6b5b", "#ffc93c", "#6fd36f"].forEach((c, k) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(28 + k * 28, 22, 8, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = "rgba(255,255,255,0.15)";
  ctx.beginPath();
  ctx.roundRect(140, 10, 560, 24, 12);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = "16px ui-monospace, monospace";
  ctx.fillText(p.live ? p.live.replace(/^https?:\/\//, "") : `${p.slug}.local`, 160, 28);
  // Decorative blobs
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(820, 300, 190, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(940, 500, 110, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  // Text
  ctx.fillStyle = C.ink;
  ctx.font = "bold 22px ui-monospace, monospace";
  ctx.fillText(`PROJECT ${p.index}`, 64, 120);
  ctx.font = "bold 84px system-ui, sans-serif";
  ctx.fillText(p.title, 60, 210);
  ctx.font = "30px system-ui, sans-serif";
  ctx.fillStyle = "rgba(43,29,20,0.8)";
  wrap(ctx, p.tagline, 64, 270, 620, 40, 2);
  // Stack chips
  let x = 64;
  ctx.font = "bold 20px ui-monospace, monospace";
  for (const s of p.stack.slice(0, 5)) {
    const w = ctx.measureText(s).width + 32;
    if (x + w > 760) break;
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath();
    ctx.roundRect(x, 380, w, 40, 20);
    ctx.fill();
    ctx.fillStyle = C.ink;
    ctx.fillText(s, x + 16, 407);
    x += w + 12;
  }
  if (p.status === "coming-soon") {
    ctx.fillStyle = C.ink;
    ctx.font = "bold 26px system-ui, sans-serif";
    ctx.fillText("Coming soon…", 64, 410);
  }
  // Fake content rows
  ctx.fillStyle = "rgba(43,29,20,0.18)";
  for (let r = 0; r < 3; r++) {
    ctx.beginPath();
    ctx.roundRect(64, 460 + r * 26, 520 - r * 120, 12, 6);
    ctx.fill();
  }
}

/**
 * The monitor's material owns a canvas texture that is redrawn whenever
 * sceneState.projectIndex changes. Everything is mutated through the
 * material ref so React never sees a changing value.
 */
function MonitorScreen() {
  const mat = useRef<MeshBasicMaterial>(null);
  const shown = useRef(-1);
  const tex = useRef<CanvasTexture | null>(null);

  useEffect(() => {
    const m = mat.current;
    if (!m) return;
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 576;
    const t = new CanvasTexture(canvas);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    tex.current = t;
    m.map = t;
    m.needsUpdate = true;
    shown.current = -1;
    return () => {
      m.map = null;
      tex.current = null;
      t.dispose();
    };
  }, []);

  useFrame(() => {
    const t = tex.current;
    const i = sceneState.projectIndex;
    if (!t || i === shown.current) return;
    shown.current = i;
    drawProject((t.image as HTMLCanvasElement).getContext("2d")!, i);
    tex.current!.needsUpdate = true;
  });

  return (
    <mesh position={[0, 1.735, -0.266]}>
      <planeGeometry args={[1.42, 0.8]} />
      <meshBasicMaterial ref={mat} toneMapped={false} />
    </mesh>
  );
}

export function Desk() {
  return (
    <group position={[1.4, 0, -3.35]}>
      {/* Desk top + legs */}
      <Box size={[3, 0.1, 1.2]} position={[0, 1, 0]} color={C.wood} />
      <Box size={[0.08, 1, 1.1]} position={[-1.42, 0.5, 0]} color={C.woodDark} />
      {/* PC tower */}
      <Box size={[0.55, 1, 1.05]} position={[1.15, 0.5, 0]} color={C.white} />
      <Box size={[0.03, 0.75, 0.6]} position={[0.86, 0.5, 0.05]} color={C.lavender} emissive={C.lavender} emissiveIntensity={0.8} />
      {/* Monitor */}
      <Box size={[0.4, 0.03, 0.24]} position={[0, 1.065, -0.3]} color={C.dark} />
      <Box size={[0.07, 0.36, 0.05]} position={[0, 1.24, -0.33]} color={C.dark} />
      <Box size={[1.5, 0.88, 0.06]} position={[0, 1.72, -0.3]} color={C.dark} />
      <MonitorScreen />
      {/* Keyboard + mouse pad */}
      <Box size={[0.85, 0.035, 0.28]} position={[-0.1, 1.07, 0.2]} color={C.white} />
      <Box size={[0.76, 0.015, 0.2]} position={[-0.1, 1.095, 0.2]} color={C.grey} />
      <Box size={[0.42, 0.01, 0.34]} position={[0.55, 1.055, 0.2]} color={C.purple} />
      <Box size={[0.08, 0.035, 0.13]} position={[0.55, 1.075, 0.2]} color={C.white} />
      {/* Headphone stand */}
      <group position={[-1.05, 1.05, -0.2]}>
        <Box size={[0.22, 0.03, 0.16]} position={[0, 0, 0]} color={C.dark} />
        <Box size={[0.03, 0.42, 0.03]} position={[0, 0.22, 0]} color={C.dark} />
        <mesh position={[0, 0.42, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.13, 0.03, 8, 24, Math.PI]} />
          <meshStandardMaterial color={C.orange} />
        </mesh>
      </group>
      {/* Mug */}
      <mesh position={[-0.75, 1.13, 0.3]} castShadow>
        <cylinderGeometry args={[0.07, 0.065, 0.16, 20]} />
        <meshStandardMaterial color={C.orange} roughness={0.5} />
      </mesh>
      {/* Lava lamp */}
      <group position={[-1.25, 1.05, 0.3]}>
        <mesh position={[0, 0.06, 0]}>
          <cylinderGeometry args={[0.07, 0.1, 0.12, 16]} />
          <meshStandardMaterial color={C.dark} />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.04, 0.08, 0.36, 16]} />
          <meshStandardMaterial color={C.pink} emissive={C.pink} emissiveIntensity={0.9} transparent opacity={0.85} />
        </mesh>
      </group>
    </group>
  );
}

export function Chair() {
  return (
    <group position={[1.3, 0, -2.25]} rotation={[0, 0.25, 0]}>
      <Box size={[0.78, 0.12, 0.72]} position={[0, 0.66, 0]} color={C.sun} />
      <Box size={[0.74, 0.95, 0.1]} position={[0, 1.2, 0.35]} rotation={[-0.12, 0, 0]} color={C.sun} />
      <Box size={[0.5, 0.2, 0.06]} position={[0, 1.55, 0.4]} rotation={[-0.12, 0, 0]} color={C.white} />
      <mesh position={[0, 0.34, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.58, 12]} />
        <meshStandardMaterial color={C.dark} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <Box
          key={i}
          size={[0.42, 0.04, 0.05]}
          position={[Math.cos((i * Math.PI * 2) / 5) * 0.2, 0.06, Math.sin((i * Math.PI * 2) / 5) * 0.2]}
          rotation={[0, -(i * Math.PI * 2) / 5, 0]}
          color={C.dark}
        />
      ))}
    </group>
  );
}
