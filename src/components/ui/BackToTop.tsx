"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToId } from "@/components/providers/SmoothScroll";

/** Floating button that appears after the first screen of scrolling. */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useGSAP(() => {
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => setShow(self.scroll() > window.innerHeight),
    });
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => scrollToId("top")}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="group fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border-2 border-brick bg-paper text-brick shadow-[3px_3px_0_var(--color-brick)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[4px_5px_0_var(--color-brick)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick md:bottom-8 md:right-8"
        >
          <ArrowUp className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
