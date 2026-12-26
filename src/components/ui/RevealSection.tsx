"use client";

import { useRef, type ComponentPropsWithoutRef } from "react";
import { useScrubReveal } from "@/lib/useScrubReveal";

/** A <section> with the scroll-scrubbed text reveal, usable from server components. */
export function RevealSection(props: ComponentPropsWithoutRef<"section">) {
  const ref = useRef<HTMLElement>(null);
  useScrubReveal(ref);
  return <section ref={ref} {...props} />;
}
