import { journeyLead, milestones } from "@/data/journey";
import { Stage, StageHeading } from "@/components/ui/Stage";

/** A look back across the room: milestones on a vertical timeline. */
export function Journey() {
  return (
    <Stage id="journey" side="left" hold="long">
      <StageHeading id="journey" eyebrow="05 · Journey" note={journeyLead}>
        My journey
      </StageHeading>

      <ol className="panel relative space-y-0 p-5 md:p-6">
        <span aria-hidden className="absolute bottom-8 left-[calc(1.25rem+5px)] top-8 w-0.5 bg-brick/15 md:left-[calc(1.5rem+5px)]" />
        {milestones.map((m) => (
          <li key={m.title} data-step className="relative flex gap-4 py-2.5">
            <span aria-hidden className="relative mt-1.5 size-3 shrink-0 rounded-full bg-burnt ring-4 ring-white" />
            <div className="min-w-0">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-slate">{m.period}</p>
              <h3 className="font-display text-base font-bold text-brick md:text-lg">{m.title}</h3>
              <p className="text-sm leading-relaxed text-slate">{m.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Stage>
  );
}
