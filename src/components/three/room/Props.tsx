"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Mesh } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { siGithub } from "simple-icons";
import { mulberry32 } from "@/lib/random";
import { sceneState } from "../sceneState";
import { Box, C, useCanvasTexture, type V3 } from "./parts";

/* ---------- Back wall ---------- */

function drawNeon(ctx: CanvasRenderingContext2D) {
  ctx.clearRect(0, 0, 1024, 256);
  ctx.font = "italic 700 150px 'Brush Script MT', 'Segoe Script', cursive";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.shadowColor = "#ff7ad9";
  ctx.shadowBlur = 30;
  ctx.strokeStyle = "#ff9be6";
  ctx.lineWidth = 12;
  ctx.strokeText("Ronit", 512, 132);
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#fff6fd";
  ctx.fillText("Ronit", 512, 132);
}

export function NeonSign() {
  const tex = useCanvasTexture(1024, 256, drawNeon);
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    const m = ref.current?.material as { opacity: number } | undefined;
    if (m) m.opacity = 0.9 + Math.sin(clock.elapsedTime * 9) * 0.04 + (Math.sin(clock.elapsedTime * 0.7) > 0.97 ? -0.4 : 0);
  });
  return (
    <group position={[0.9, 3.45, -3.96]}>
      <Box size={[2.1, 0.62, 0.04]} position={[0, 0, 0]} color={C.purple} cast={false} />
      <mesh ref={ref} position={[0, 0, 0.03]}>
        <planeGeometry args={[2.2, 0.55]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
      <pointLight position={[0, 0, 0.6]} intensity={1.4} distance={3} color="#ff9be6" />
    </group>
  );
}

function drawSketch(ctx: CanvasRenderingContext2D, seed: number) {
  ctx.fillStyle = "#fffaf2";
  ctx.fillRect(0, 0, 256, 256);
  const rand = mulberry32(seed);
  ctx.strokeStyle = C.ink;
  ctx.lineCap = "round";
  ctx.lineWidth = 3;
  // A loose doodle: a few bezier strokes and circles.
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(40 + rand() * 176, 40 + rand() * 176);
    ctx.bezierCurveTo(rand() * 256, rand() * 256, rand() * 256, rand() * 256, 40 + rand() * 176, 40 + rand() * 176);
    ctx.stroke();
  }
  ctx.fillStyle = [C.orange, C.lavender, C.pink][seed % 3];
  ctx.beginPath();
  ctx.arc(80 + rand() * 96, 80 + rand() * 96, 26, 0, Math.PI * 2);
  ctx.fill();
}

function Sketch({ position, size, seed }: { position: V3; size: [number, number]; seed: number }) {
  const map = useCanvasTexture(256, 256, SKETCHES[seed]);
  return (
    <group position={position}>
      <Box size={[size[0] + 0.1, size[1] + 0.1, 0.05]} position={[0, 0, 0]} color={C.dark} />
      <mesh position={[0, 0, 0.03]}>
        <planeGeometry args={size} />
        <meshStandardMaterial map={map} />
      </mesh>
    </group>
  );
}
const SKETCHES = [0, 1, 2].map((s) => (ctx: CanvasRenderingContext2D) => drawSketch(ctx, s + 3));

export function Frames() {
  return (
    <group>
      <Sketch position={[2.75, 3.3, -3.97]} size={[0.75, 0.95]} seed={0} />
      <Sketch position={[3.55, 3.45, -3.97]} size={[0.55, 0.55]} seed={1} />
      <Sketch position={[3.5, 2.75, -3.97]} size={[0.6, 0.45]} seed={2} />
    </group>
  );
}

/* ---------- Left wall ---------- */

function drawClock(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = C.white;
  ctx.beginPath();
  ctx.arc(128, 128, 124, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = C.ink;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(128 + Math.sin(a) * 100, 128 - Math.cos(a) * 100, i % 3 ? 4 : 8, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function Clock() {
  const face = useCanvasTexture(256, 256, drawClock);
  const hour = useRef<Group>(null);
  const minute = useRef<Group>(null);
  useFrame(() => {
    const d = new Date();
    const m = d.getMinutes() + d.getSeconds() / 60;
    const h = (d.getHours() % 12) + m / 60;
    if (minute.current) minute.current.rotation.z = -(m / 60) * Math.PI * 2;
    if (hour.current) hour.current.rotation.z = -(h / 12) * Math.PI * 2;
  });
  return (
    <group position={[-3.97, 3.75, -0.9]} rotation={[0, Math.PI / 2, 0]}>
      <mesh>
        <cylinderGeometry args={[0.42, 0.42, 0.06, 40]} />
        <meshStandardMaterial color={C.orange} />
      </mesh>
      <mesh position={[0, 0, 0.035]} rotation={[0, 0, 0]}>
        <circleGeometry args={[0.37, 40]} />
        <meshBasicMaterial map={face} />
      </mesh>
      <group ref={hour} position={[0, 0, 0.045]}>
        <Box size={[0.03, 0.2, 0.01]} position={[0, 0.09, 0]} color={C.ink} cast={false} />
      </group>
      <group ref={minute} position={[0, 0, 0.05]}>
        <Box size={[0.02, 0.3, 0.01]} position={[0, 0.14, 0]} color={C.burnt} cast={false} />
      </group>
    </group>
  );
}

export function Bookshelf() {
  const books = useMemo(() => {
    const rand = mulberry32(21);
    const colors = [C.orange, C.lavender, C.pink, C.sun, C.burnt, C.white, C.purple, C.lime];
    const out: { y: number; z: number; h: number; w: number; c: string }[] = [];
    for (const y of [0.42, 1.12, 1.82]) {
      let z = -0.6;
      while (z < 0.55) {
        const w = 0.07 + rand() * 0.07;
        const h = 0.4 + rand() * 0.22;
        if (rand() > 0.86) {
          z += 0.15;
          continue;
        }
        out.push({ y, z: z + w / 2, h, w, c: colors[Math.floor(rand() * colors.length)] });
        z += w + 0.01;
      }
    }
    return out;
  }, []);

  return (
    <group position={[-3.68, 0, -2.6]}>
      <Box size={[0.55, 2.4, 0.06]} position={[0, 1.2, -0.72]} color={C.white} />
      <Box size={[0.55, 2.4, 0.06]} position={[0, 1.2, 0.72]} color={C.white} />
      {[0.04, 0.72, 1.42, 2.12, 2.4].map((y) => (
        <Box key={y} size={[0.55, 0.06, 1.5]} position={[0, y, 0]} color={C.white} />
      ))}
      {books.map((b, i) => (
        <Box key={i} size={[0.36, b.h, b.w]} position={[0, b.y - 0.36 + b.h / 2 + 0.04, b.z]} color={b.c} />
      ))}
      {/* Game console + controller on top */}
      <Box size={[0.4, 0.12, 0.6]} position={[0, 2.5, -0.3]} color={C.dark} />
      <Box size={[0.2, 0.06, 0.3]} position={[0, 2.47, 0.35]} color={C.lavender} />
      <Plant position={[0, 2.43, 0.55]} scale={0.35} />
    </group>
  );
}

export function Bed() {
  return (
    <group position={[-3.05, 0, 1.55]}>
      <Box size={[1.8, 0.35, 2.7]} position={[0, 0.25, 0]} color={C.woodDark} />
      <Box size={[1.7, 0.25, 2.6]} position={[0, 0.55, 0]} color={C.white} />
      {/* Blanket */}
      <Box size={[1.76, 0.1, 1.7]} position={[0.02, 0.71, 0.48]} color={C.orange} />
      <Box size={[0.06, 0.4, 1.7]} position={[0.89, 0.52, 0.48]} color={C.orange} />
      {/* Pillow */}
      <Box size={[1.1, 0.18, 0.55]} position={[0, 0.78, -0.95]} rotation={[0.15, 0, 0]} color={C.cream} />
      {/* Headboard */}
      <Box size={[1.8, 0.9, 0.12]} position={[0, 0.75, -1.36]} color={C.wood} />
      {/* Slippers */}
      <Box size={[0.14, 0.05, 0.3]} position={[1.15, 0.03, 0.3]} rotation={[0, 0.2, 0]} color={C.pink} />
      <Box size={[0.14, 0.05, 0.3]} position={[1.35, 0.03, 0.38]} rotation={[0, -0.1, 0]} color={C.pink} />
    </group>
  );
}

/* ---------- Social shelf ---------- */

type PlateKind = "github" | "linkedin" | "mail";
const LINKEDIN =
  "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm7 0h3.8v1.6h.06c.53-1 1.84-2.05 3.79-2.05C21.2 9.3 22 11.6 22 14.6V21h-4v-5.7c0-1.36-.03-3.1-1.9-3.1-1.9 0-2.2 1.48-2.2 3V21h-4V9.75Z";

function drawPlate(ctx: CanvasRenderingContext2D, kind: PlateKind) {
  ctx.clearRect(0, 0, 256, 256);
  ctx.save();
  ctx.translate(48, 48);
  ctx.scale(160 / 24, 160 / 24);
  ctx.fillStyle = C.white;
  ctx.strokeStyle = C.white;
  if (kind === "github") ctx.fill(new Path2D(siGithub.path));
  else if (kind === "linkedin") ctx.fill(new Path2D(LINKEDIN));
  else {
    ctx.lineWidth = 2.2;
    ctx.lineJoin = "round";
    ctx.strokeRect(2.5, 5, 19, 14);
    ctx.beginPath();
    ctx.moveTo(2.5, 5);
    ctx.lineTo(12, 13);
    ctx.lineTo(21.5, 5);
    ctx.stroke();
  }
  ctx.restore();
}
const drawGh = (c: CanvasRenderingContext2D) => drawPlate(c, "github");
const drawLi = (c: CanvasRenderingContext2D) => drawPlate(c, "linkedin");
const drawMl = (c: CanvasRenderingContext2D) => drawPlate(c, "mail");

/** World positions of the three tiles, in the order Email, LinkedIn, GitHub. */
export const SOCIAL_TILES: V3[] = [
  [-3.62, 2.72, 0.15],
  [-3.62, 2.72, 0.95],
  [-3.62, 2.72, 1.75],
];

export function SocialShelf() {
  const ml = useCanvasTexture(256, 256, drawMl);
  const li = useCanvasTexture(256, 256, drawLi);
  const gh = useCanvasTexture(256, 256, drawGh);
  const geo = useMemo(() => new RoundedBoxGeometry(0.55, 0.55, 0.16, 4, 0.08), []);
  const group = useRef<Group>(null);
  const tiles = [
    { tex: ml, color: C.burnt },
    { tex: li, color: "#0a66c2" },
    { tex: gh, color: C.ink },
  ];

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    const show = sceneState.target.labels;
    const t = clock.elapsedTime;
    g.children.forEach((child, i) => {
      child.position.y = SOCIAL_TILES[i][1] + show * (0.06 + Math.sin(t * 2 + i) * 0.04);
      child.rotation.y = Math.PI / 2 + show * Math.sin(t * 1.2 + i * 1.3) * 0.18;
    });
  });

  return (
    <group>
      <Box size={[0.4, 0.07, 2.4]} position={[-3.8, 2.4, 0.95]} color={C.wood} />
      <group ref={group}>
        {tiles.map((p, i) => (
          <group key={i} position={SOCIAL_TILES[i]} rotation={[0, Math.PI / 2, 0]}>
            <mesh geometry={geo} castShadow>
              <meshStandardMaterial color={p.color} roughness={0.35} />
            </mesh>
            <mesh position={[0, 0, 0.082]}>
              <planeGeometry args={[0.4, 0.4]} />
              <meshBasicMaterial map={p.tex} transparent toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>
      <Plant position={[-3.75, 2.43, 2.0]} scale={0.32} />
    </group>
  );
}

/* ---------- Floor ---------- */

export function RugArea() {
  return (
    <group position={[0.8, 0, 0.9]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <circleGeometry args={[1.7, 48]} />
        <meshStandardMaterial color={C.lavender} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]} receiveShadow>
        <ringGeometry args={[1.3, 1.45, 48]} />
        <meshStandardMaterial color={C.white} roughness={1} />
      </mesh>
      {/* Low round table with a book and a cup */}
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 0.55, 0.07, 32]} />
        <meshStandardMaterial color={C.wood} />
      </mesh>
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.12, 0.4, 16]} />
        <meshStandardMaterial color={C.woodDark} />
      </mesh>
      <Box size={[0.35, 0.05, 0.26]} position={[-0.1, 0.48, 0.05]} rotation={[0, 0.4, 0]} color={C.pink} />
      <mesh position={[0.22, 0.51, -0.15]} castShadow>
        <cylinderGeometry args={[0.06, 0.05, 0.12, 16]} />
        <meshStandardMaterial color={C.white} />
      </mesh>
      {/* Floor cushion */}
      <Box size={[0.6, 0.16, 0.6]} position={[-0.95, 0.1, 0.55]} rotation={[0, 0.5, 0]} color={C.sun} />
    </group>
  );
}

/** A small, original robot pet that idles on the rug. */
export function RobotPet() {
  const ref = useRef<Group>(null);
  const head = useRef<Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (ref.current) {
      ref.current.position.y = Math.abs(Math.sin(t * 2.2)) * 0.03;
      ref.current.rotation.y = -0.6 + Math.sin(t * 0.4) * 0.5;
    }
    if (head.current) head.current.rotation.z = Math.sin(t * 1.7) * 0.15;
  });
  return (
    <group position={[2.2, 0, 1.7]}>
      <group ref={ref}>
        {/* Body on stubby legs */}
        <Box size={[0.5, 0.28, 0.3]} position={[0, 0.3, 0]} color={C.white} />
        {[
          [-0.18, -0.1],
          [-0.18, 0.1],
          [0.18, -0.1],
          [0.18, 0.1],
        ].map(([x, z], i) => (
          <Box key={i} size={[0.07, 0.17, 0.07]} position={[x, 0.09, z]} color={C.dark} />
        ))}
        <group ref={head} position={[0.32, 0.5, 0]}>
          <Box size={[0.26, 0.22, 0.26]} position={[0, 0, 0]} color={C.white} />
          <Box size={[0.02, 0.07, 0.18]} position={[0.135, 0.02, 0]} color={C.dark} emissive="#5ee0ff" emissiveIntensity={1.4} />
          <Box size={[0.04, 0.12, 0.04]} position={[-0.02, 0.17, 0]} color={C.orange} />
        </group>
        <Box size={[0.14, 0.04, 0.04]} position={[-0.3, 0.42, 0]} rotation={[0, 0, 0.7]} color={C.orange} />
      </group>
    </group>
  );
}

export function Plant({ position, scale = 1 }: { position: V3; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.17, 0.5, 20]} />
        <meshStandardMaterial color={C.burnt} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh
          key={i}
          position={[Math.cos(i) * 0.12, 0.75 + (i % 3) * 0.12, Math.sin(i) * 0.12]}
          rotation={[Math.sin(i) * 0.5, i, Math.cos(i) * 0.5]}
          castShadow
        >
          <sphereGeometry args={[0.2, 10, 8]} />
          <meshStandardMaterial color={C.leaf} roughness={0.8} flatShading />
        </mesh>
      ))}
    </group>
  );
}
