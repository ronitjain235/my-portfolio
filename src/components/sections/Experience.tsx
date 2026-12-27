import { ArrowUpRight } from "lucide-react";
import { company, roles } from "@/data/experience";
import { Stage, StageHeading } from "@/components/ui/Stage";

/** Stop under the neon sign by the desk: both roles on a vertical timeline. */
export function Experience() {
  return (
    <Stage id="experience" side="right" hold="long">
      <StageHeading
        id="experience"
        eyebrow="02 · Experience"
        note={
          <>
            Building <span className="font-semibold">{company.product}</span> at {company.name}, {company.location}.
          </>
        }
      >
        Experience
      </StageHeading>

      <ol className="relative space-y-4 border-l-2 border-brick/20 pl-5 md:pl-6">
        {roles.map((role) => (
          <li key={role.period} data-step className="relative">
            <span
              aria-hidden
              className={`absolute -left-[calc(1.25rem+7px)] top-6 size-3 rounded-full ring-4 ring-white md:-left-[calc(1.5rem+7px)] ${role.current ? "bg-burnt" : "bg-brick/40"}`}
            />
            <article className="panel p-5 md:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-slate">{role.period}</p>
                {role.current && (
                  <span className="rounded-full bg-pink/40 px-2.5 py-0.5 text-[0.7rem] font-semibold text-brick">Current</span>
                )}
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-brick md:text-2xl">{role.title}</h3>
              <p className="mt-0.5 text-sm font-medium text-slate">
                {company.name} · {role.type}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-brick/90">
                {role.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-brick/60" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>

      <a
        data-step
        href={company.website}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-white/90 px-5 font-display font-semibold text-brick ring-1 ring-frost transition-colors hover:bg-white"
      >
        {company.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        <ArrowUpRight className="size-4" aria-hidden />
      </a>
    </Stage>
  );
}
