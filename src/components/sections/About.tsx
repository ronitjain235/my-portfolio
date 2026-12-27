import { Award } from "lucide-react";
import { profile } from "@/data/profile";
import { Stage, StageHeading } from "@/components/ui/Stage";

/** Second stop: the window and bookshelf corner, with the panel on the right. */
export function About() {
  return (
    <Stage id="about" side="right" hold="long">
      <StageHeading id="about" eyebrow="01 · About">
        About me
      </StageHeading>

      <div className="panel p-5 md:p-7">
        <p data-step className="text-base leading-relaxed text-brick md:text-lg">
          {profile.about}
        </p>
        <p data-step className="mt-4 leading-relaxed text-slate">
          My approach: understand the problem first, then build software that stays reliable, readable and easy to
          change.
        </p>
        <ul data-step className="mt-5 flex flex-wrap gap-2" aria-label="Interests">
          {profile.interests.map((it) => (
            <li key={it} className="rounded-full bg-cream px-3 py-1.5 text-sm font-medium text-brick ring-1 ring-frost">
              {it}
            </li>
          ))}
        </ul>
      </div>

      <div id="certifications" data-step className="panel mt-4 p-5 md:p-6">
        <h3 className="eyebrow mb-3 flex items-center gap-2 text-brick">
          <Award className="size-4" aria-hidden /> Certifications
        </h3>
        <ul className="space-y-2 text-sm leading-snug text-brick">
          {profile.certifications.map((c) => (
            <li key={c} className="flex gap-2.5">
              <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-burnt" />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </Stage>
  );
}
