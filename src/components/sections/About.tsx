"use client";

import { useRef } from "react";
import { Award } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { PaperCard } from "@/components/ui/PaperCard";
import { TornHeader } from "@/components/ui/TornHeader";
import { useScrubReveal } from "@/lib/useScrubReveal";

export function About() {
  const ref = useRef<HTMLElement>(null);
  useScrubReveal(ref);
  return (
    <section ref={ref} id="about" aria-labelledby="about-title" className="relative py-28 md:py-36">
      <div className="container-x">
        <TornHeader id="about" color="#ffffff">
          About me
        </TornHeader>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,34rem)_1fr]">
          <div className="space-y-8">
            <Reveal>
              <PaperCard tilt="left" tape="top" className="p-6 md:p-8">
                <p data-reveal className="text-lg leading-relaxed text-brick">{profile.about}</p>
                <p className="mt-4 leading-relaxed text-slate">
                  My approach: understand the problem first, then build software that stays reliable, readable and easy
                  to change.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {profile.interests.map((it) => (
                    <li key={it} className="sticker px-3 py-1 text-sm font-medium">
                      {it}
                    </li>
                  ))}
                </ul>
              </PaperCard>
            </Reveal>

            <div className="grid gap-8">
              <Reveal index={1}>
                <PaperCard tilt="left" tape="top" className="h-full p-6">
                  <h3 className="eyebrow mb-3 flex items-center gap-2">
                    <Award className="size-4" /> Certifications
                  </h3>
                  <ul className="space-y-1.5 text-sm text-brick">
                    {profile.certifications.map((c) => (
                      <li key={c} className="flex gap-2.5">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-burnt" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </PaperCard>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
