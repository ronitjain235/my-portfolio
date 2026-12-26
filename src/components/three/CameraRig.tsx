"use client";

import { useFrame } from "@react-three/fiber";
import { Color, Fog, Vector3 } from "three";
import { sceneState, sectionFrames } from "./sceneState";

const look = new Vector3();
const pos = new Vector3();
const liveLook = new Vector3(
  sectionFrames.home.lx,
  sectionFrames.home.ly,
  sectionFrames.home.lz,
);
const fogColor = new Color();

/**
 * Eases the live camera toward the shared target (set by SceneDirector) and
 * adds a little mouse parallax. Fog follows the section's background color.
 */
export function CameraRig() {
  useFrame(({ camera, size, scene }, delta) => {
    const k = 1 - Math.pow(0.03, delta);
    const t = sceneState.target;
    const p = sceneState.pointer;
    const narrow = size.width < 768;

    look.set(t.lx, t.ly, t.lz);
    // Phones get a slightly wider shot so the room still reads behind cards.
    pos.set(t.cx, t.cy, t.cz).sub(look).multiplyScalar(narrow ? t.narrow : 1).add(look);
    pos.x += p.x * 0.3;
    pos.y += -p.y * 0.18;

    camera.position.lerp(pos, k);
    liveLook.lerp(look, k);
    camera.lookAt(liveLook);

    if (scene.fog instanceof Fog) {
      fogColor.setRGB(t.r / 255, t.g / 255, t.b / 255, "srgb");
      scene.fog.color.copy(fogColor);
    }
  });

  return null;
}
