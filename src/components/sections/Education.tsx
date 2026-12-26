import { Download, FileText, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { PaperCard } from "@/components/ui/PaperCard";
import { RevealSection } from "@/components/ui/RevealSection";
import { TornHeader } from "@/components/ui/TornHeader";
import { buttonClass } from "@/components/ui/Button";

export const resumeFile = { href: "/resume/Ronit-Jain-Resume.pdf", name: "Ronit Jain Resume.pdf" };

/** Degree details plus a downloadable copy of the resume. */
export function Education() {
  const { degree, school, year } = profile.education;
  return (
    <RevealSection id="education" aria-labelledby="education-title" className="relative py-28 md:py-32">
      <div className="container-x">
        <TornHeader id="education" color="#ffffff" note="Where I studied, and a copy of my resume to take with you.">
          Education
        </TornHeader>

        <div className="grid items-stretch gap-8 md:grid-cols-2">
          <PaperCard tilt="left" tint="ice" tape="top" className="h-full p-6 md:p-8">
            <h3 className="eyebrow mb-4 flex items-center gap-2">
              <GraduationCap className="size-4" /> Degree
            </h3>
            <p data-reveal className="font-display text-2xl font-bold text-brick">
              {degree}
            </p>
            <p data-reveal className="mt-2 leading-relaxed text-slate">
              {school} · {year}
            </p>
          </PaperCard>

          <PaperCard tilt="right" tape="top" className="flex h-full flex-col p-6 md:p-8">
            <h3 className="eyebrow mb-4 flex items-center gap-2">
              <FileText className="size-4" /> Resume
            </h3>
            <p data-reveal className="leading-relaxed text-brick">
              My experience, projects, skills and certifications on one page, as a PDF.
            </p>
            <div className="mt-6 md:mt-auto md:pt-6">
              <a href={resumeFile.href} download={resumeFile.name} className={buttonClass("primary")}>
                <Download className="size-4" aria-hidden /> Download resume
              </a>
            </div>
          </PaperCard>
        </div>
      </div>
    </RevealSection>
  );
}
