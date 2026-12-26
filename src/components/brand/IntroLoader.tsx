/**
 * Full-screen intro on first paint: a spinning two-tone cube and a greeting
 * on a cream-to-orange wash. It is CSS-only, so it clears itself even if
 * JavaScript fails, and reduced motion hides it (see globals.css).
 */
export function IntroLoader() {
  const faces = [
    { t: "translateZ(28px)", c: "#f59e4b" },
    { t: "rotateY(180deg) translateZ(28px)", c: "#f59e4b" },
    { t: "rotateY(90deg) translateZ(28px)", c: "#ffffff" },
    { t: "rotateY(-90deg) translateZ(28px)", c: "#ffffff" },
    { t: "rotateX(90deg) translateZ(28px)", c: "#c4561a" },
    { t: "rotateX(-90deg) translateZ(28px)", c: "#c4561a" },
  ];
  return (
    <div
      aria-hidden="true"
      className="intro-overlay pointer-events-none fixed inset-0 z-[70] grid place-items-center bg-[linear-gradient(160deg,#fff4e6_0%,#ffd3a1_55%,#f59e4b_100%)]"
    >
      <div className="intro-logo flex flex-col items-center gap-8 px-6 text-center sm:flex-row sm:text-left">
        <div className="[perspective:400px]">
          <div className="intro-cube relative size-14">
            {faces.map((f, i) => (
              <span key={i} style={{ transform: f.t, background: f.c }} />
            ))}
          </div>
        </div>
        <p className="intro-name font-display text-2xl font-semibold leading-snug text-brick md:text-3xl">
          Hi, nice to meet you!
          <br />
          I&apos;m <span className="text-ocean">Ronit Jain</span>.
        </p>
      </div>
    </div>
  );
}
