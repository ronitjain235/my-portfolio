"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { blendInto, framesFor, MOBILE_QUERY, sceneState, stageOrder } from "./sceneState";

/**
 * Scroll positions, as fractions of the viewport height, relative to a stage
 * section's top (`ARRIVE`, `TRAVEL_END`) or bottom (`LEAVE`).
 *
 * Each stage section is a sticky full-height panel plus a hold spacer:
 *
 *   section top − 1vh ──► section top − TRAVEL_END   camera travels (panel hidden)
 *   section top − ARRIVE ──► bottom − 1vh − LEAVE    content shown, camera still
 *   then the content hides, and the next stage's travel starts once the
 *   panel has scrolled away.
 */
const TRAVEL_END = 0.06;
const ARRIVE = 0.03;
const LEAVE = 0.15;
/** Delay before the first item of a stage appears, so the camera settles. */
const REVEAL_DELAY_MS = 280;
const STEP_MS = 85;

/** Reading pause, in viewport heights, before overflowing content scrolls. */
const READ_LEAD = 0.15;

type Seg = {
  el: HTMLElement;
  id: string;
  top: number;
  bottom: number;
  final: boolean;
  /** Content wrapper inside the clipped window, and how far it can move. */
  scroll: HTMLElement | null;
  overflow: number;
  shift: number;
};
type StageState = "before" | "active" | "after";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

function paintBackground() {
  const t = sceneState.target;
  document.documentElement.style.setProperty(
    "--scene-bg",
    `rgb(${Math.round(t.r)} ${Math.round(t.g)} ${Math.round(t.b)})`,
  );
}

/** Gives each `[data-step]` in a stage its reveal delay, in DOM order. */
function stagger(stage: HTMLElement) {
  stage.querySelectorAll<HTMLElement>("[data-step]").forEach((el, i) => {
    el.style.setProperty("--d", `${REVEAL_DELAY_MS + Math.min(i, 14) * STEP_MS}ms`);
  });
}

/**
 * The single scroll controller for the page. From one scroll listener it
 *  - moves the camera between stage shots (scrubbed, so it reverses with the
 *    scroll and never runs on a timer),
 *  - shows a stage's content only after the camera has arrived, and hides it
 *    before the camera leaves (CSS transitions keyed on `data-state`),
 *  - paints the page background for the current shot.
 * It runs with or without WebGL, so the static fallback gets the same
 * content choreography and colors.
 */
export function SceneDirector() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia(MOBILE_QUERY);
    let segs: Seg[] = [];
    let vh = window.innerHeight;
    let introDone = reduceMq.matches || root.hasAttribute("data-loaded");
    let forced: HTMLElement | null = null;

    const measure = () => {
      vh = window.innerHeight;
      const staged = root.hasAttribute("data-stages");
      const els = [...document.querySelectorAll<HTMLElement>("[data-stage]")];
      // Pass 1: size every hold from its content overflow. Reads before
      // writes, so layout is computed once per pass.
      const sized = els.map((el) => {
        const win = el.querySelector<HTMLElement>("[data-window]");
        const scroll = el.querySelector<HTMLElement>("[data-scroll]");
        const hold = el.querySelector<HTMLElement>("[data-hold]");
        if (scroll) scroll.style.transform = "";
        const overflow = staged && win && scroll ? Math.max(0, Math.ceil(scroll.scrollHeight - win.clientHeight)) : 0;
        return { el, scroll, hold, overflow };
      });
      sized.forEach(({ el, hold, overflow }) => {
        if (!hold) return;
        const base = Number(hold.dataset.hold) || 0;
        const final = el.hasAttribute("data-final");
        const lead = overflow ? READ_LEAD * vh : 0;
        // A final stage only needs room to scroll its overflow.
        hold.style.height = staged ? `${Math.round((final ? 0 : base * vh) + lead + overflow)}px` : "";
      });
      const y = window.scrollY;
      segs = sized
        .map(({ el, scroll, overflow }) => {
          const r = el.getBoundingClientRect();
          return {
            el,
            id: el.dataset.stage ?? "",
            top: r.top + y,
            bottom: r.bottom + y,
            final: el.hasAttribute("data-final"),
            scroll,
            overflow,
            shift: -1,
          };
        })
        .filter((s) => stageOrder.includes(s.id));
    };

    const update = (y = window.scrollY) => {
      if (!segs.length) return;
      const frames = framesFor(mobileMq.matches);
      const reduce = reduceMq.matches;

      // Camera: find the travel segment we're in (or past), latest first.
      let placed = false;
      for (let i = segs.length - 1; i >= 1; i--) {
        const s = segs[i];
        const start = s.top - vh;
        if (y < start) continue;
        let p = clamp01((y - start) / ((1 - TRAVEL_END) * vh));
        if (reduce) p = p < 0.5 ? 0 : 1;
        const from = frames[segs[i - 1].id] ?? frames.home;
        const to = frames[s.id] ?? frames.home;
        blendInto(sceneState.target, from, to, easeInOut(p));
        placed = true;
        break;
      }
      if (!placed) Object.assign(sceneState.target, frames[segs[0].id] ?? frames.home);
      paintBackground();

      // Content: at most one stage is active at a time.
      let active = -1;
      segs.forEach((s, i) => {
        const a = i === 0 ? -Infinity : s.top - ARRIVE * vh;
        const b = s.final ? Infinity : s.bottom - (1 + LEAVE) * vh;
        if (y >= a && y <= b) active = i;
      });
      if (active === 0 && !introDone) active = -1;

      // Overflowing content scrolls inside its window during the hold.
      segs.forEach((s) => {
        if (!s.scroll || !s.overflow) return;
        const start = s.top + READ_LEAD * vh;
        const shift = Math.round(Math.min(s.overflow, Math.max(0, y - start)));
        if (shift === s.shift) return;
        s.shift = shift;
        s.scroll.style.transform = `translate3d(0,${-shift}px,0)`;
      });

      segs.forEach((s, i) => {
        const state: StageState =
          i === active || s.el === forced ? "active" : s.top > y + 1 ? "before" : "after";
        if (s.el.dataset.state === state) return;
        if (state === "active") stagger(s.el);
        s.el.dataset.state = state;
      });
    };

    const refresh = () => {
      measure();
      update();
    };
    // Hold heights changed the page length: let every ScrollTrigger re-measure.
    const remeasure = () => ScrollTrigger.refresh();

    // Hide stages only when motion is allowed; otherwise everything stays visible.
    const setMotionAttr = () => {
      if (reduceMq.matches) delete root.dataset.stages;
      else root.dataset.stages = "";
    };
    const applyMotionPref = () => {
      setMotionAttr();
      remeasure();
    };
    setMotionAttr();
    refresh();

    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => update(self.scroll()),
      onRefresh: refresh,
    });

    // Re-measure when content changes height (fonts, streamed GitHub data,
    // tab switches), then let every ScrollTrigger recompute.
    let t: ReturnType<typeof setTimeout> | undefined;
    const ro = new ResizeObserver(() => {
      clearTimeout(t);
      t = setTimeout(() => ScrollTrigger.refresh(), 120);
    });
    const main = document.getElementById("main");
    if (main) ro.observe(main);

    // Hold the hero's reveal until the intro overlay has cleared.
    let introTimer: ReturnType<typeof setTimeout> | undefined;
    const finishIntro = (delay: number) => {
      if (introDone) return;
      introTimer = setTimeout(() => {
        introDone = true;
        update();
      }, delay);
    };
    const mo = new MutationObserver(() => {
      if (root.hasAttribute("data-loaded")) finishIntro(450);
    });
    mo.observe(root, { attributes: true, attributeFilter: ["data-loaded"] });
    const fallback = setTimeout(() => finishIntro(0), 4200);

    // Keyboard users: a focused control is always visible, even mid-travel.
    const onFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      const stage = target?.closest?.<HTMLElement>("[data-stage]") ?? null;
      // If the focused control is clipped inside a scrolling stage window,
      // move the page to the scroll position that brings it into view.
      const seg = segs.find((s) => s.el === stage);
      if (seg?.scroll && seg.overflow && target) {
        const win = seg.scroll.parentElement!.getBoundingClientRect();
        const r = target.getBoundingClientRect();
        if (r.top < win.top || r.bottom > win.bottom) {
          const offset = r.top - seg.scroll.getBoundingClientRect().top;
          const shift = Math.min(seg.overflow, Math.max(0, offset - win.height / 3));
          window.scrollTo({ top: Math.round(seg.top + READ_LEAD * vh + shift), behavior: "instant" });
        }
      }
      if (stage === forced) return;
      forced = stage;
      update();
    };
    const release = () => {
      if (!forced) return;
      forced = null;
      update();
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      sceneState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    document.addEventListener("focusin", onFocus);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    mobileMq.addEventListener("change", refresh);
    reduceMq.addEventListener("change", applyMotionPref);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      st.kill();
      ro.disconnect();
      mo.disconnect();
      clearTimeout(t);
      clearTimeout(introTimer);
      clearTimeout(fallback);
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
      window.removeEventListener("pointermove", onPointer);
      mobileMq.removeEventListener("change", refresh);
      segs.forEach((s) => s.scroll && (s.scroll.style.transform = ""));
      reduceMq.removeEventListener("change", applyMotionPref);
      delete root.dataset.stages;
    };
  }, []);

  return null;
}
