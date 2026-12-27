"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * RJ monogram. The R's leg runs into the bowl of the J, making one ligature.
 * A tilted orbit with a single "planet" ties it to the space theme.
 * Drawn on a 64×64 grid so it stays crisp at favicon size.
 */
export const RJ_PATHS = {
  r: "M17 46V18h11a8 8 0 0 1 0 16H17",
  leg: "M27 34l9.5 12",
  j: "M46 18v19a9 9 0 0 1-18 0",
  jCap: "M40 18h12",
};

type Props = {
  size?: number;
  className?: string;
  /** Draw the strokes in on mount. */
  animate?: boolean;
  /** Show the orbit ring and planet. */
  orbit?: boolean;
  title?: string;
  delay?: number;
};

export function RJLogo({
  size = 40,
  className,
  animate = false,
  orbit = true,
  title = "Ronit Jain",
  delay = 0,
}: Props) {
  // `initial` must match between server and client, so it depends only on
  // props. Reduced motion (known only on the client) just zeroes the timing.
  const reduce = useReducedMotion();
  const draw = animate;
  const t = (duration: number, d: number) => (reduce ? { duration: 0, delay: 0 } : { duration, delay: d });

  const stroke = (i: number) =>
    draw
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: {
            pathLength: { ...t(1.1, delay + i * 0.18), ease: [0.65, 0, 0.35, 1] as const },
            opacity: t(0.2, delay + i * 0.18),
          },
        }
      : {};

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label={title}
      className={className}
    >
      <title>{title}</title>
      <defs>
        <linearGradient id="rj-stroke" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2b1d14" />
          <stop offset="0.6" stopColor="#8a3b12" />
          <stop offset="1" stopColor="#c4561a" />
        </linearGradient>
        <linearGradient id="rj-orbit" x1="4" y1="40" x2="60" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c4561a" stopOpacity="0" />
          <stop offset="0.5" stopColor="#c4561a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffd9a8" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      {orbit && (
        <motion.g
          style={{ transformOrigin: "32px 32px" }}
          initial={draw ? { rotate: -40, opacity: 0 } : false}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ ...t(1.6, delay + 0.5), ease: [0.16, 1, 0.3, 1] }}
        >
          <ellipse
            cx="32"
            cy="32"
            rx="29"
            ry="10"
            transform="rotate(-24 32 32)"
            stroke="url(#rj-orbit)"
            strokeWidth="1.4"
          />
          <circle cx="57.2" cy="21.4" r="2.6" fill="#ffd9a8" />
        </motion.g>
      )}

      <g stroke="url(#rj-stroke)" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <motion.path d={RJ_PATHS.r} {...stroke(0)} />
        <motion.path d={RJ_PATHS.leg} {...stroke(1)} />
        <motion.path d={RJ_PATHS.j} {...stroke(2)} />
        <motion.path d={RJ_PATHS.jCap} {...stroke(3)} />
      </g>
    </svg>
  );
}
