import { skillGroups, type Skill } from "@/data/skills";
import { Stage, StageHeading } from "@/components/ui/Stage";

function SkillChip({ skill }: { skill: Skill }) {
  return (
    <li className="flex min-h-10 items-center gap-2 rounded-lg bg-cream px-2.5 py-1.5 text-sm font-medium text-brick ring-1 ring-frost">
      {skill.path ? (
        <svg viewBox="0 0 24 24" aria-hidden className="size-4 shrink-0" style={{ fill: skill.color }}>
          <path d={skill.path} />
        </svg>
      ) : (
        <span aria-hidden className="font-mono text-[0.65rem] font-bold" style={{ color: skill.color }}>
          {skill.glyph}
        </span>
      )}
      <span className="truncate">{skill.name}</span>
    </li>
  );
}

/**
 * Stop at the rug and robot. Every group is visible at once (no hover or
 * tabs needed), as a 1-column list on phones and a 2-column grid above.
 */
export function Skills() {
  return (
    <Stage id="skills" side="left" wide hold="long">
      <StageHeading
        id="skills"
        eyebrow="03 · Skills"
        note="The technologies I use to design, build and ship applications, from interface to infrastructure."
      >
        Toolkit
      </StageHeading>

      <div className="grid gap-3 sm:grid-cols-2 md:gap-4">
        {skillGroups.map((g) => (
          <section key={g.id} data-step aria-labelledby={`skills-${g.id}`} className="panel p-4 md:p-5">
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h3 id={`skills-${g.id}`} className="font-display text-lg font-bold text-brick">
                {g.label}
              </h3>
              <span className="font-mono text-xs text-slate">{g.skills.length}</span>
            </div>
            <p className="mb-3 text-sm text-slate">{g.blurb}</p>
            <ul className="grid grid-cols-2 gap-2">
              {g.skills.map((s) => (
                <SkillChip key={s.name} skill={s} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Stage>
  );
}
