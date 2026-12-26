import type { ReactNode } from "react";

/**
 * A card hanging from a pin on two strings, swaying gently.
 * The sway is CSS-only and switched off by the global reduced-motion rule.
 */
export function HangingCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`sway relative pt-24 ${className}`}>
      {/* Pin */}
      <span aria-hidden className="absolute left-1/2 top-0 z-10 size-5 -translate-x-1/2 rounded-full bg-burnt shadow-[inset_-3px_-3px_0_rgb(0_0_0/0.2),0_3px_6px_rgb(43_29_20/0.4)]" />
      {/* Strings */}
      <svg aria-hidden className="absolute inset-x-0 top-2 h-24 w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M50 2 L16 100 M50 2 L84 100" stroke="#2b1d14" strokeWidth="0.6" vectorEffect="non-scaling-stroke" fill="none" />
      </svg>
      <div className="relative rounded-xl bg-pink p-6 shadow-[0_24px_50px_-20px_rgb(43_29_20/0.5)] ring-4 ring-white md:p-9">
        {/* Grommets where the strings attach */}
        <span aria-hidden className="absolute left-[16%] top-3 size-3 -translate-x-1/2 rounded-full bg-white ring-2 ring-brick/30" />
        <span aria-hidden className="absolute left-[84%] top-3 size-3 -translate-x-1/2 rounded-full bg-white ring-2 ring-brick/30" />
        {children}
      </div>
    </div>
  );
}
