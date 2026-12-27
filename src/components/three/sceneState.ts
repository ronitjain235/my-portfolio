/**
 * Shared, mutable scene state. The scene director (SceneDirector) writes
 * `target` from the scroll position, and the R3F frame loop eases the live
 * camera toward it. Nothing here triggers React renders, so scrolling stays
 * smooth.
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
  /** Vertical field of view in degrees. */
  fov: number;
  /**
   * Where the look-at point lands on screen, as fractions of the viewport
   * (0.5, 0.5 = centre). Content panels sit in the space this frees up.
   */
  fx: number;
  fy: number;
  /** Page background color for this shot, as 0-255 channels. */
  r: number;
  g: number;
  b: number;
  /** 0 = social tiles resting, 1 = tiles bobbing (contact shot). */
  labels: number;
};

type V3 = [number, number, number];

function hex(c: string) {
  const n = parseInt(c.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

type Shot = {
  cam: V3;
  look: V3;
  bg: string;
  /** Desktop screen position of the look-at point. */
  at: [number, number];
  /** Phones: camera distance relative to desktop, and screen position. */
  mDist?: number;
  mAt?: [number, number];
  /** Phones: optional extra camera offset after scaling. */
  mShift?: V3;
  labels?: number;
};

const DESKTOP_FOV = 32;
const MOBILE_FOV = 42;

function build(s: Shot, mobile: boolean): SceneTarget {
  const [lx, ly, lz] = s.look;
  let [cx, cy, cz] = s.cam;
  let [fx, fy] = s.at;
  if (mobile) {
    const k = s.mDist ?? 1;
    cx = lx + (cx - lx) * k;
    cy = ly + (cy - ly) * k;
    cz = lz + (cz - lz) * k;
    if (s.mShift) {
      cx += s.mShift[0];
      cy += s.mShift[1];
      cz += s.mShift[2];
    }
    [fx, fy] = s.mAt ?? [0.5, 0.22];
  }
  return {
    cx, cy, cz, lx, ly, lz,
    fov: mobile ? MOBILE_FOV : DESKTOP_FOV,
    fx, fy,
    ...hex(s.bg),
    labels: s.labels ?? 0,
  };
}

/**
 * Room layout (world units, floor at y=0). The room is a cutaway diorama:
 * back wall at z=-4 and left wall at x=-4, open toward +x and +z.
 * - Back wall: window (x≈-2.4), hex lights, neon sign (x≈0.9), monitor on
 *   the desk (x≈1.4), sketch frames (x≈2.7-3.5).
 * - Left wall: bookshelf (z≈-2.6), clock, social shelf above the bed (z≈1).
 * - Floor: rug, low table and robot pet around (0.8, 0, 0.9).
 *
 * Each shot puts its subject on one side of the screen (desktop) or in the
 * top band (phones) so the section's content panel never covers it.
 */
const shots: Record<string, Shot> = {
  // The whole room on its plinth, like a diorama on a table.
  home: { cam: [14.5, 11.8, 14.5], look: [0, 1.6, 0], bg: "#f59e4b", at: [0.66, 0.5], mDist: 1.55, mAt: [0.5, 0.3] },
  // Window and bookshelf corner.
  about: { cam: [2.2, 3.1, 3.2], look: [-3.0, 1.9, -2.6], bg: "#9ad08a", at: [0.3, 0.5], mDist: 1.0, mAt: [0.5, 0.2] },
  // The sketches framed on the back wall, like certificates.
  education: { cam: [2.4, 3.1, 0.6], look: [3.15, 3.1, -4], bg: "#f7c59f", at: [0.72, 0.5], mDist: 1.25, mAt: [0.5, 0.2] },
  // Neon sign over the desk: where the work happens.
  experience: { cam: [-0.6, 2.9, 1.6], look: [1.0, 2.9, -4], bg: "#f4a6c0", at: [0.3, 0.48], mDist: 1.05, mAt: [0.5, 0.2] },
  // Rug, table and robot: the toolkit laid out on the floor.
  skills: { cam: [4.6, 3.2, 4.4], look: [1.2, 0.5, 1.1], bg: "#ffc93c", at: [0.72, 0.55], mDist: 1.05, mAt: [0.5, 0.2] },
  // The monitor, which shows the current project.
  projects: { cam: [0.9, 2.05, 0.3], look: [1.4, 1.75, -3.65], bg: "#b9a6f0", at: [0.3, 0.5], mDist: 1.25, mAt: [0.5, 0.21] },
  // A look back across the room.
  journey: { cam: [4.6, 4.2, 5.2], look: [-1.6, 1.4, -2.2], bg: "#ffd9a8", at: [0.7, 0.52], mDist: 1.35, mAt: [0.5, 0.22] },
  // High wide shot over the desk and PC.
  github: { cam: [6.8, 6.4, 1.8], look: [0.6, 1.2, -2.6], bg: "#ffb36b", at: [0.3, 0.5], mDist: 1.25, mAt: [0.5, 0.2] },
  // Social tiles on the shelf above the bed.
  contact: { cam: [0.9, 2.95, 3.4], look: [-3.7, 2.75, 1.0], bg: "#a8e063", at: [0.27, 0.34], mDist: 1.15, mAt: [0.5, 0.17], labels: 1 },
};

export const stageOrder = Object.keys(shots);

export const sectionFrames = {
  desktop: Object.fromEntries(Object.entries(shots).map(([k, s]) => [k, build(s, false)])) as Record<string, SceneTarget>,
  mobile: Object.fromEntries(Object.entries(shots).map(([k, s]) => [k, build(s, true)])) as Record<string, SceneTarget>,
};

export const MOBILE_QUERY = "(max-width: 767.98px)";

export function isMobileViewport() {
  return typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches;
}

export function framesFor(mobile: boolean) {
  return mobile ? sectionFrames.mobile : sectionFrames.desktop;
}

const KEYS = ["cx", "cy", "cz", "lx", "ly", "lz", "fov", "fx", "fy", "r", "g", "b", "labels"] as const;

/** Writes the blend of `a` toward `b` at `p` (0-1) into `out`. */
export function blendInto(out: SceneTarget, a: SceneTarget, b: SceneTarget, p: number) {
  for (const k of KEYS) out[k] = a[k] + (b[k] - a[k]) * p;
  // Lift the camera a little mid-travel so moves read as a crane, not a slide.
  if (p > 0 && p < 1) {
    const d = Math.hypot(b.cx - a.cx, b.cz - a.cz);
    out.cy += Math.sin(Math.PI * p) * Math.min(1.2, d * 0.12);
  }
  return out;
}

export const sceneState = {
  target: { ...sectionFrames.desktop.home },
  pointer: { x: 0, y: 0 },
  /** Index into `projects`; the monitor redraws when it changes. */
  projectIndex: 0,
};
