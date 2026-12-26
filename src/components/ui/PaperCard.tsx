import type { ReactNode } from "react";

type Tilt = "left" | "right" | "none";
type Tint = "paper" | "ice" | "frost" | "sky";

const tilts: Record<Tilt, string> = {
  left: "-rotate-[1.4deg]",
  right: "rotate-[1.2deg]",
  none: "",
};

const tints: Record<Tint, string> = {
  paper: "bg-paper",
  ice: "bg-[#ffeedd]",
  frost: "bg-frost",
  sky: "bg-sky",
};

/** Hand-drawn paperclip clipped over the top edge of a card. */
function Paperclip() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 90"
      className="absolute -top-8 left-10 z-10 h-20 w-9 rotate-[8deg] drop-shadow-[0_2px_2px_rgb(43_29_20/0.3)]"
      fill="none"
      stroke="#9aa0a6"
      strokeWidth="4"
      strokeLinecap="round"
    >
      <path d="M12 70 V18 a8 8 0 0 1 16 0 V74 a12 12 0 0 1 -24 0 V28" />
    </svg>
  );
}

/**
 * Scrapbook sheet: paper with a slight tilt and tape, a paperclip, or nothing
 * on top. `stacked` adds two colored sheets peeking out behind it.
 */
export function PaperCard({
  children,
  className = "",
  tilt = "none",
  tint = "paper",
  tape = "corners",
  stacked = false,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  tilt?: Tilt;
  tint?: Tint;
  tape?: "corners" | "top" | "clip" | "none";
  stacked?: boolean;
  as?: "div" | "article" | "li" | "form";
}) {
  const card = (
    <Tag
      className={`relative rounded-[0.6rem] border border-frost ${tints[tint]} shadow-[0_1px_2px_rgb(43_29_20/0.06),0_18px_40px_-18px_rgb(43_29_20/0.28)] transition-[transform,box-shadow] duration-500 ease-out-expo hover:rotate-0 hover:-translate-y-1 hover:shadow-[0_2px_4px_rgb(43_29_20/0.06),0_26px_50px_-18px_rgb(43_29_20/0.32)] ${tilts[tilt]} ${stacked ? "" : className}`}
    >
      {tape === "corners" && (
        <>
          <span aria-hidden className="tape -left-7 -top-2 -rotate-[38deg]" />
          <span aria-hidden className="tape -right-7 -top-2 rotate-[38deg]" />
        </>
      )}
      {tape === "top" && <span aria-hidden className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-2" />}
      {tape === "clip" && <Paperclip />}
      {stacked ? <div className={className}>{children}</div> : children}
    </Tag>
  );

  if (!stacked) return card;
  return (
    <div className="relative">
      <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-2 rotate-[4deg] rounded-[0.6rem] bg-[#5b8def]" />
      <div aria-hidden className="absolute inset-0 -translate-x-2 translate-y-3 -rotate-[3deg] rounded-[0.6rem] bg-[#ef5b5b]" />
      {card}
    </div>
  );
}
