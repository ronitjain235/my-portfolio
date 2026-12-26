"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { company, roles } from "@/data/experience";
import { HangingCard } from "@/components/ui/HangingCard";
import { TornHeader } from "@/components/ui/TornHeader";
import { useScrubReveal } from "@/lib/useScrubReveal";

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  useScrubReveal(ref);
  const [i, setI] = useState(0);
  const role = roles[i];
  const many = roles.length > 1;

  return (
    <section ref={ref} id="experience" aria-labelledby="experience-title" className="relative flex min-h-[100svh] items-center py-28">
      <div className="container-x grid w-full items-start gap-10 lg:grid-cols-[1fr_minmax(0,34rem)]">
        <div>
          <TornHeader
            id="experience"
            color="#ffffff"
            note={
              <>
                Building <span className="font-semibold">{company.product}</span> at {company.name}, {company.location}.
              </>
            }
          >
            Experience
          </TornHeader>
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="sticker inline-flex -rotate-3 items-center gap-2 px-4 py-2 font-display font-semibold"
          >
            {company.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            <ArrowUpRight className="size-4" />
          </a>
        </div>

        <div className="mx-auto w-full max-w-xl lg:-mt-10">
          <HangingCard>
            <AnimatePresence mode="wait">
              <motion.div
                key={role.period}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                aria-live="polite"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-brick/75">{role.period}</p>
                  {role.current && (
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[0.7rem] font-semibold text-burnt">Current</span>
                  )}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-brick md:text-3xl">{role.title}</h3>
                <p className="mt-1 font-medium text-brick/80">
                  {company.name} · {role.type}
                </p>
                <ul className="mt-5 space-y-2.5 text-brick/90">
                  {role.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed">
                      <span className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-brick" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            {many && (
              <div className="mt-6 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setI((i - 1 + roles.length) % roles.length)}
                  aria-label="Previous role"
                  className="grid size-10 place-items-center rounded-full bg-white text-brick hover:bg-cream"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <span className="font-mono text-xs text-brick/70">
                  {i + 1} / {roles.length}
                </span>
                <button
                  type="button"
                  onClick={() => setI((i + 1) % roles.length)}
                  aria-label="Next role"
                  className="grid size-10 place-items-center rounded-full bg-white text-brick hover:bg-cream"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            )}
          </HangingCard>
        </div>
      </div>
    </section>
  );
}
