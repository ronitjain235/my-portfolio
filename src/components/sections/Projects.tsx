"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Lock, Sparkles } from "lucide-react";
import { useRef, useState } from "react";
import { projects } from "@/data/projects";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { PaperCard } from "@/components/ui/PaperCard";
import { TornHeader } from "@/components/ui/TornHeader";
import { useScrubReveal } from "@/lib/useScrubReveal";
import { sceneState } from "@/components/three/sceneState";

const navBtn =
  "grid size-12 place-items-center rounded-full bg-white text-brick shadow-[0_8px_20px_-8px_rgb(43_29_20/0.5)] transition-transform hover:-translate-y-0.5 active:translate-y-0";

export function Projects() {
  const ref = useRef<HTMLElement>(null);
  useScrubReveal(ref);
  const [i, setI] = useState(0);
  const project = projects[i];
  const comingSoon = project.status === "coming-soon";

  const go = (d: number) => {
    const next = (i + d + projects.length) % projects.length;
    setI(next);
    sceneState.projectIndex = next;
  };

  return (
    <section ref={ref} id="projects" aria-labelledby="projects-title" className="relative flex min-h-[100svh] items-center py-28">
      <div className="container-x w-full">
        <TornHeader id="projects" color="#ffffff">
          Projects
        </TornHeader>

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-16">
          {/* Empty on purpose: the 3D monitor shows through this column on desktop. */}
          <div aria-hidden className="hidden lg:block" />

          <div
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") go(-1);
              if (e.key === "ArrowRight") go(1);
            }}
          >
            <div aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, x: 60, rotate: 4 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={{ opacity: 0, x: -40, rotate: -3 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <PaperCard tape="clip" stacked tilt="right" className="p-7 pt-9 md:p-9 md:pt-11">
                    <p className="eyebrow flex items-center gap-3">
                      <span className="text-burnt">
                        {project.index} / {String(projects.length).padStart(2, "0")}
                      </span>
                      {project.period ?? (comingSoon ? "Coming soon" : "Ongoing")}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-bold leading-tight text-brick md:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-medium text-burnt">{project.tagline}</p>

                    {project.stack.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
                        {project.stack.map((t) => (
                          <li key={t} className="rounded-full bg-lavender/35 px-3 py-1 font-mono text-xs text-brick ring-1 ring-lavender">
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}

                    <p data-reveal className="mt-5 leading-relaxed text-slate">{project.description}</p>

                    {project.contribution.length > 0 && (
                      <ul className="mt-4 space-y-1.5 text-sm text-slate">
                        {project.contribution.slice(0, 3).map((c) => (
                          <li key={c} className="flex gap-2.5">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-burnt" />
                            {c}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 rounded-full bg-brick px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-burnt"
                        >
                          Live site
                          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      )}
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-5 py-2.5 text-sm text-brick hover:border-burnt"
                        >
                          <GithubIcon /> Source
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-sm text-dim">
                          {comingSoon ? <Sparkles className="size-3.5" /> : <Lock className="size-3.5" />}
                          {comingSoon ? "Links coming soon" : "Source not public"}
                        </span>
                      )}
                    </div>
                  </PaperCard>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-center gap-5">
              <button type="button" onClick={() => go(-1)} aria-label="Previous project" className={navBtn}>
                <ChevronLeft className="size-5" />
              </button>
              <span className="font-mono text-sm font-medium text-brick">
                {project.index} / {String(projects.length).padStart(2, "0")}
              </span>
              <button type="button" onClick={() => go(1)} aria-label="Next project" className={navBtn}>
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
