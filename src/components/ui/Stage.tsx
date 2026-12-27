import type { ReactNode } from "react";

type Side = "left" | "right";

/**
 * One stop on the camera's path through the room.
 *
 * Layout: a sticky, full-height panel followed by a hold spacer. While the
 * section scrolls in, the camera travels and the panel stays hidden; once
 * the camera arrives, the panel's `[data-step]` children reveal in order,
 * stay still for the hold, then hide before the camera moves on. The scene
 * director (SceneDirector) sets `data-state` from the scroll position.
 *
 * - Desktop: the panel sits on `side`, the 3D subject on the other side.
 * - Phones: the subject sits in the top band and the panel starts below it.
 * - Content taller than the space left for it scrolls inside a clipped
 *   window, scrubbed by the page scroll during the hold, so it never covers
 *   the 3D subject. The director lengthens the hold by that overflow.
 * - Without JS or with reduced motion, everything is visible and static.
 */
export function Stage({
  id,
  side = "right",
  hold = "short",
  final = false,
  wide = false,
  mobileEnd = false,
  labelledBy,
  className = "",
  children,
}: {
  id: string;
  side?: Side;
  /** How long the finished content stays on screen before hiding. */
  hold?: "short" | "long";
  /** The last stop: content stays visible to the end of the page. */
  final?: boolean;
  wide?: boolean;
  /** Phones: push the content to the bottom of the screen (hero). */
  mobileEnd?: boolean;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-stage={id}
      {...(final ? { "data-final": "" } : {})}
      aria-labelledby={labelledBy ?? `${id}-title`}
      className={`stage relative ${className}`}
    >
      <div data-panel className="stage-panel relative flex min-h-svh">
        <div
          className={`stage-frame container-x flex min-h-svh w-full ${mobileEnd ? "items-end" : "items-start"} pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[calc(var(--nav-h)+var(--subject-h))] md:items-center md:pb-12 md:pt-[calc(var(--nav-h)+1.5rem)] ${side === "left" ? "md:justify-start" : "md:justify-end"}`}
        >
          <div
            data-window
            className={`stage-window w-full min-w-0 ${wide ? "md:max-w-[min(46rem,58vw)]" : "md:max-w-[min(34rem,46vw)]"}`}
          >
            <div data-scroll>{children}</div>
          </div>
        </div>
      </div>
      <div aria-hidden data-hold={final ? 0 : hold === "long" ? 0.95 : 0.7} />
    </section>
  );
}

/** Stage heading: small eyebrow plus a script title. Both reveal first. */
export function StageHeading({
  id,
  eyebrow,
  children,
  note,
}: {
  id: string;
  eyebrow: string;
  children: ReactNode;
  note?: ReactNode;
}) {
  return (
    <header className="mb-6 md:mb-8">
      <p data-step className="eyebrow text-brick/80">
        {eyebrow}
      </p>
      <h2
        id={`${id}-title`}
        data-step
        className="heading-script mt-2 text-[clamp(2.75rem,6.5vw,4.75rem)] text-brick [text-shadow:0_2px_18px_rgb(255_244_230/0.65)]"
      >
        {children}
      </h2>
      {note && (
        <p data-step className="mt-3 max-w-xl text-base font-medium leading-relaxed text-brick/85 md:text-lg">
          {note}
        </p>
      )}
    </header>
  );
}
