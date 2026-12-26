import type { ReactNode } from "react";

/**
 * Torn strip of colored paper with a handwritten section label, pinned to
 * the left edge of the viewport like the corner of a scrapbook page.
 */
export function TornHeader({
  id,
  children,
  color = "var(--color-cream)",
  note,
}: {
  id: string;
  children: ReactNode;
  color?: string;
  note?: ReactNode;
}) {
  return (
    <header className="relative mb-10 md:mb-14">
      <div
        className="torn relative -ml-5 inline-block -rotate-[2.5deg] py-3 pl-8 pr-14 shadow-[0_14px_30px_-16px_rgb(43_29_20/0.45)] md:-ml-10 md:py-4 md:pl-14 md:pr-20"
        style={{ background: color }}
      >
        <h2 id={`${id}-title`} data-reveal="chars" className="heading-script text-[clamp(3rem,8vw,5.75rem)] text-brick">
          {children}
        </h2>
      </div>
      {note && <p data-reveal className="mt-5 max-w-xl text-lg lg:max-w-md font-medium leading-relaxed text-brick/85">{note}</p>}
    </header>
  );
}
