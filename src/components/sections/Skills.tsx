"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { skillGroups, type Skill } from "@/data/skills";
import { TornHeader } from "@/components/ui/TornHeader";
import { useScrubReveal } from "@/lib/useScrubReveal";
import { Reveal } from "@/components/ui/Reveal";
import { PaperCard } from "@/components/ui/PaperCard";

const NOTE_TINTS = ["bg-paper", "bg-[#ffeedd]", "bg-sky", "bg-paper", "bg-[#fff6ec]", "bg-[#ffeedd]"];
const NOTE_TILTS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-0", "-rotate-[1.5deg]"];

function SkillTile({ skill, i }: { skill: Skill; i: number }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.035 }}
      className="group relative"
      style={{ ["--c" as string]: skill.color }}
    >
      <div className={`relative flex aspect-[5/4] flex-col items-center justify-center gap-4 overflow-hidden rounded-sm border border-frost shadow-[0_12px_24px_-14px_rgb(43_29_20/0.35)] transition-[transform,box-shadow] duration-500 ease-out-expo group-hover:-translate-y-1.5 group-hover:rotate-0 ${NOTE_TINTS[i % NOTE_TINTS.length]} ${NOTE_TILTS[i % NOTE_TILTS.length]}`}>
        <span aria-hidden className="absolute left-1/2 top-0 h-3 w-12 -translate-x-1/2 bg-ice/70" />
        <span
          aria-hidden
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: "radial-gradient(120% 80% at 50% 110%, color-mix(in oklab, var(--c) 22%, transparent), transparent 60%)" }}
        />
        {skill.path ? (
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className="relative size-9 fill-navy transition-transform duration-500 group-hover:scale-110 md:size-10"
          >
            <path d={skill.path} />
          </svg>
        ) : (
          <span
            aria-hidden
            className="relative font-mono text-lg font-medium text-navy transition-transform duration-500 group-hover:scale-110"
          >
            {skill.glyph}
          </span>
        )}
        <span className="relative text-sm font-medium text-slate transition-colors group-hover:text-navy">{skill.name}</span>
      </div>
    </motion.li>
  );
}

export function Skills() {
  const ref = useRef<HTMLElement>(null);
  useScrubReveal(ref);
  const [active, setActive] = useState(skillGroups[0].id);
  const group = skillGroups.find((g) => g.id === active) ?? skillGroups[0];

  return (
    <section ref={ref} id="skills" aria-labelledby="skills-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <TornHeader
          id="skills"
          color="#ffffff"
          note="The technologies I use to design, build and ship applications, from interface to infrastructure."
        >
          Toolkit
        </TornHeader>

        <Reveal>
          <div role="tablist" aria-label="Skill categories" className="mb-10 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
            {skillGroups.map((g) => {
              const selected = g.id === active;
              return (
                <button
                  key={g.id}
                  role="tab"
                  type="button"
                  id={`tab-${g.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${g.id}`}
                  onClick={() => setActive(g.id)}
                  className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm transition-colors duration-300 ${selected ? "text-paper" : "border border-frost bg-paper/85 text-slate hover:border-ocean hover:text-navy"}`}
                >
                  {selected && (
                    <motion.span
                      layoutId="skill-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-ocean"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  {g.label}
                  <span className={`ml-2 font-mono text-xs ${selected ? "text-paper/75" : "text-dim"}`}>
                    {g.skills.length}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <PaperCard tape="corners" className="p-5 md:p-8">
        <div id={`panel-${group.id}`} role="tabpanel" aria-labelledby={`tab-${group.id}`}>
          <p className="heading-script mb-6 text-2xl text-ocean md:text-3xl">{group.blurb}</p>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-4 xl:grid-cols-6">
            <AnimatePresence mode="popLayout">
              {group.skills.map((s, i) => (
                <SkillTile key={`${group.id}-${s.name}`} skill={s} i={i} />
              ))}
            </AnimatePresence>
          </ul>
        </div>
        </PaperCard>
      </div>
    </section>
  );
}
