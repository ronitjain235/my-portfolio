"use client";

import { ArrowUpRight, Lock, Sparkles } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { Stage, StageHeading } from "@/components/ui/Stage";
import { sceneState } from "@/components/three/sceneState";

/** Generated cover art from the project's palette and motif (no screenshots exist yet). */
function Cover({ p }: { p: Project }) {
  const [a, b] = p.palette;
  const gid = `cover-${p.slug}`;
  return (
    <svg viewBox="0 0 320 120" aria-hidden className="block h-24 w-full md:h-28" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="320" height="120" fill={`url(#${gid})`} />
      <g fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="2">
        {p.motif === "orbit" && (
          <>
            <circle cx="240" cy="60" r="18" fill="#fff" fillOpacity="0.8" stroke="none" />
            <ellipse cx="240" cy="60" rx="58" ry="22" />
            <ellipse cx="240" cy="60" rx="38" ry="40" transform="rotate(30 240 60)" />
          </>
        )}
        {p.motif === "scan" && (
          <>
            <rect x="196" y="22" width="88" height="76" rx="10" />
            <path d="M196 60h88" strokeDasharray="6 5" />
            <circle cx="240" cy="60" r="16" fill="#fff" fillOpacity="0.5" stroke="none" />
          </>
        )}
        {p.motif === "leaf" && (
          <>
            <path d="M200 96 C200 46 240 24 286 22 C286 70 256 96 200 96Z" fill="#fff" fillOpacity="0.35" />
            <path d="M204 92 C230 70 256 50 280 28" />
          </>
        )}
        {p.motif === "wave" && (
          <path d="M180 60 q10 -30 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" strokeWidth="3" />
        )}
      </g>
      <text x="20" y="98" fill="#2b1d14" fillOpacity="0.55" fontFamily="ui-monospace, monospace" fontSize="14">
        {p.index}
      </text>
    </svg>
  );
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const comingSoon = p.status === "coming-soon";
  const show = () => {
    sceneState.projectIndex = i;
  };
  return (
    <li data-step onPointerEnter={show} onFocus={show} className="min-w-0">
      <article className="panel flex h-full flex-col overflow-hidden" aria-labelledby={`project-${p.slug}`}>
        <Cover p={p} />
        <div className="flex flex-1 flex-col p-4 md:p-5">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-slate">
            {p.period ?? (comingSoon ? "Coming soon" : "Ongoing")}
          </p>
          <h3 id={`project-${p.slug}`} className="mt-1 font-display text-xl font-bold leading-tight text-brick">
            {p.title}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-burnt">{p.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate">{p.description}</p>

          {p.contribution.length > 0 && (
            <div className="mt-3">
              <p className="eyebrow text-[0.65rem]">My part</p>
              <ul className="mt-1.5 space-y-1 text-sm leading-snug text-brick/90">
                {p.contribution.slice(0, 2).map((c) => (
                  <li key={c} className="flex gap-2">
                    <span aria-hidden className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-burnt" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {p.stack.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
              {p.stack.map((t) => (
                <li key={t} className="rounded-full bg-lavender/30 px-2.5 py-1 font-mono text-[0.7rem] text-brick ring-1 ring-lavender">
                  {t}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-brick px-4 text-sm font-medium text-white transition-colors hover:bg-burnt"
              >
                Live site <ArrowUpRight className="size-4" aria-hidden />
                <span className="sr-only">for {p.title} (opens in a new tab)</span>
              </a>
            )}
            {p.github ? (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong bg-white px-4 text-sm text-brick hover:border-burnt"
              >
                <GithubIcon /> Source
                <span className="sr-only">for {p.title}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs text-slate">
                {comingSoon ? <Sparkles className="size-3.5" aria-hidden /> : <Lock className="size-3.5" aria-hidden />}
                {comingSoon ? "Links coming soon" : "Source not public"}
              </span>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}

/** Stop at the monitor. Hovering or focusing a card puts it on the monitor. */
export function Projects() {
  return (
    <Stage id="projects" side="right" wide hold="long">
      <StageHeading id="projects" eyebrow={`04 · Projects · ${projects.length} builds`}>
        Projects
      </StageHeading>
      <ul className="grid gap-4 sm:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} p={p} i={i} />
        ))}
      </ul>
    </Stage>
  );
}
