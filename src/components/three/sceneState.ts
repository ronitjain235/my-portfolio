/**
 * Shared, mutable scene state. GSAP ScrollTrigger tweens `target`, and the
 * R3F frame loop eases the live camera toward it. Nothing here triggers React
 * renders, so scrolling stays smooth.
 */
export type SceneTarget = {
  /** Camera position. */
  cx: number;
  cy: number;
  cz: number;
  /** Point the camera looks at. */
  lx: number;
  ly: number;
  lz: number;
  /** Page background color for this shot, as 0-255 channels. */
  r: number;
  g: number;
  b: number;
  /** 0 = social stickers hidden, 1 = shown (contact shot). */
  labels: number;
  /** How much farther back the camera sits on phones (portrait screens). */
  narrow: number;
};

function hex(c: string) {
  const n = parseInt(c.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function frame(
  cam: [number, number, number],
  look: [number, number, number],
  bg: string,
  labels = 0,
  narrow = 1.35,
): SceneTarget {
  return { cx: cam[0], cy: cam[1], cz: cam[2], lx: look[0], ly: look[1], lz: look[2], ...hex(bg), labels, narrow };
}

/**
 * Room layout (world units, floor at y=0). The room is a cutaway diorama:
 * back wall at z=-4 and left wall at x=-4, open toward +x and +z.
 * - Back wall: window (x≈-2.4), hex lights, neon sign + monitor/desk (x≈0.6), frames (x≈2.2).
 * - Left wall: bookshelf (z≈-2.6), clock, social shelf above the bed (z≈1).
 * - Floor: rug, low table and robot pet around (0.8, 0, 0.9).
 */
export const sectionFrames: Record<string, SceneTarget> = {
  // Wide isometric shot with the whole room centred, like a diorama on a table.
  home: frame([14.5, 11.8, 14.5], [0, 1.4, 0], "#f59e4b", 0, 2.4),
  about: frame([1.6, 2.7, 2.6], [-3.2, 1.8, -2.4], "#9ad08a"),
  // Close-up of the sketches framed on the back wall, like certificates.
  education: frame([3.2, 3.0, 0.4], [3.2, 3.05, -4], "#f7c59f"),
  experience: frame([1.3, 3, 2.4], [1.3, 2.9, -4], "#f4a6c0"),
  skills: frame([4, 2.6, 3.8], [0.6, 0.6, 0.5], "#ffc93c"),
  projects: frame([2.1, 2.4, -0.1], [2.1, 1.95, -3.6], "#b9a6f0"),
  journey: frame([3.6, 3.4, 4.2], [-1.6, 1.6, -2.2], "#ffd9a8"),
  github: frame([7.4, 5.2, 3.2], [-0.8, 1.4, -0.8], "#ffb36b"),
  contact: frame([0.7, 2.85, 3.0], [-3.9, 2.9, 1.65], "#a8e063", 1),
};

export const sceneState = {
  target: { ...sectionFrames.home },
  pointer: { x: 0, y: 0 },
  /** Index into `projects`; the monitor redraws when it changes. */
  projectIndex: 0,
};
