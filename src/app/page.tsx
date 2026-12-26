import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { IntroLoader } from "@/components/brand/IntroLoader";
import { SceneBackground } from "@/components/three/SceneBackground";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { Journey } from "@/components/sections/Journey";
import { Education } from "@/components/sections/Education";
import { RevealSection } from "@/components/ui/RevealSection";
import { GithubActivity, GithubActivitySkeleton } from "@/components/sections/GithubActivity";
import { TornHeader } from "@/components/ui/TornHeader";
import { DotCursor } from "@/components/ui/DotCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { BackToTop } from "@/components/ui/BackToTop";
import { getCopyrightYear } from "@/lib/year";

export default async function Home() {
  const year = await getCopyrightYear();
  return (
    <>
      <IntroLoader />
      <SceneBackground />
      <DotCursor />
      <ScrollProgress />
      <BackToTop />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Journey />
        <RevealSection id="github" aria-labelledby="github-title" className="relative py-28 md:py-40">
          <div className="container-x">
            <TornHeader
              id="github"
              color="#ffffff"
              note="Live data from my public GitHub profile: activity, languages and repositories."
            >
              On GitHub
            </TornHeader>
            <Suspense fallback={<GithubActivitySkeleton />}>
              <GithubActivity />
            </Suspense>
          </div>
        </RevealSection>
        <Contact />
      </main>
      <Footer year={year} />
    </>
  );
}
