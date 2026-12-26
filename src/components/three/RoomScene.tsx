"use client";

import { Canvas } from "@react-three/fiber";
import { PCFSoftShadowMap } from "three";
import { Room } from "./room";
import { CameraRig } from "./CameraRig";
import { sectionFrames } from "./sceneState";

const h = sectionFrames.home;

export default function RoomScene({ onReady }: { onReady?: () => void }) {
  return (
    <Canvas
      shadows={{ type: PCFSoftShadowMap }}
      dpr={[1, 1.5]}
      camera={{ position: [h.cx, h.cy, h.cz], fov: 32, near: 0.1, far: 120 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ camera }) => {
        camera.lookAt(h.lx, h.ly, h.lz);
        onReady?.();
      }}
      aria-hidden
    >
      <hemisphereLight args={["#fff4e6", "#c98b52", 1.5]} />
      <ambientLight intensity={0.35} />
      {/* Warm key light from the open front-right corner */}
      <directionalLight
        position={[6, 9, 5]}
        intensity={2.3}
        color="#fff0dc"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={-0.0005}
      />
      <fog attach="fog" args={["#f59e4b", 30, 70]} />
      <Room />
      <CameraRig />
    </Canvas>
  );
}
