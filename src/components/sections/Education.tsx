import { Download, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { Stage, StageHeading } from "@/components/ui/Stage";

export const resumeFile = { href: "/resume/Ronit-Jain-Resume.pdf", name: "Ronit Jain Resume.pdf" };

/** Stop at the framed sketches: degree details plus the resume download. */
export function Education() {
  const { degree, school, year } = profile.education;
  return (
    <Stage id="education" side="left">
      <StageHeading id="education" eyebrow="06 · Education" note="Where I studied, and a copy of my resume to take with you.">
        Education
      </StageHeading>

      <div data-step className="panel p-5 md:p-7">
        <h3 className="eyebrow mb-3 flex items-center gap-2 text-brick">
          <GraduationCap className="size-4" aria-hidden /> Degree · {year}
        </h3>
        <p className="font-display text-xl font-bold text-brick md:text-2xl">{degree}</p>
        <p className="mt-2 leading-relaxed text-slate">{school}</p>
      </div>

      <div data-step className="panel mt-4 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
        <p className="leading-relaxed text-brick">My experience, projects, skills and certifications on one page.</p>
        <a
          href={resumeFile.href}
          download={resumeFile.name}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-brick px-6 text-sm font-medium text-white transition-colors hover:bg-burnt"
        >
          <Download className="size-4" aria-hidden /> Download resume
        </a>
      </div>
    </Stage>
  );
}
