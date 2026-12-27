"use client";

import { useFrame } from "@react-three/fiber";
import { Fog, type PerspectiveCamera } from "three";
import { sceneState, sectionFrames, type SceneTarget } from "./sceneState";

/** The live shot, eased toward sceneState.target every frame. */
const live: SceneTarget = { ...sectionFrames.desktop.home };
const KEYS = ["cx", "cy", "cz", "lx", "ly", "lz", "fov", "fx", "fy"] as const;

/**
 * Eases the camera toward the shot the scene director picked, adds a little
 * mouse parallax, and shifts the frame so the subject lands where the shot
 * asks (beside the content panel on desktop, above it on phones). Fog
 * follows the section's background color.
 */
export function CameraRig() {
  useFrame(({ camera, size, scene }, delta) => {
    const cam = camera as PerspectiveCamera;
    const t = sceneState.target;
    const p = sceneState.pointer;
    // Short smoothing: the target is already scrubbed by scroll, this only
    // removes jitter from wheel steps.
    const k = 1 - Math.pow(0.004, Math.min(delta, 0.1));
    for (const key of KEYS) live[key] += (t[key] - live[key]) * k;

    cam.position.set(live.cx + p.x * 0.22, live.cy - p.y * 0.12, live.cz);
    cam.lookAt(live.lx, live.ly, live.lz);

    const w = size.width;
    const h = size.height;
    cam.fov = live.fov;
    cam.setViewOffset(w, h, (0.5 - live.fx) * w, (0.5 - live.fy) * h, w, h);
    cam.updateProjectionMatrix();

    if (scene.fog instanceof Fog) scene.fog.color.setRGB(t.r / 255, t.g / 255, t.b / 255, "srgb");
  });

  return null;
}
