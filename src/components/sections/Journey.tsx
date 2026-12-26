import { journeyLead, milestones } from "@/data/journey";
import { PaperCard } from "@/components/ui/PaperCard";
import { RevealSection } from "@/components/ui/RevealSection";
import { TornHeader } from "@/components/ui/TornHeader";

/** Timeline of milestones; each one fills in as the pinned section scrolls. */
export function Journey() {
  return (
    <RevealSection id="journey" aria-labelledby="journey-title" className="relative py-28 md:py-32">
      <div className="container-x">
        <TornHeader id="journey" color="#ffffff" note={journeyLead}>
          My journey
        </TornHeader>

        <ol className="relative mx-auto max-w-3xl space-y-8 border-l-2 border-dashed border-line-strong pl-8 md:pl-12">
          {milestones.map((m, i) => (
            <li key={m.title} className="relative">
              <span
                aria-hidden
                className="absolute top-6 -left-[calc(2rem+7px)] size-3 rounded-full bg-ocean ring-4 ring-sky md:-left-[calc(3rem+7px)]"
              />
              <PaperCard tilt={i % 2 ? "right" : "left"} tape={i % 3 === 1 ? "top" : "none"} className="p-5 md:p-6">
                <p className="eyebrow text-burnt">{m.period}</p>
                <h3 data-reveal className="mt-2 font-display text-xl font-bold text-brick">
                  {m.title}
                </h3>
                <p data-reveal className="mt-1.5 text-sm leading-relaxed text-slate">
                  {m.text}
                </p>
              </PaperCard>
            </li>
          ))}
        </ol>
      </div>
    </RevealSection>
  );
}
