import type { Metadata } from "next";
import Link from "next/link";
import { RJLogo } from "@/components/brand/RJLogo";
import { StaticFallback } from "@/components/three/StaticFallback";
import { buttonClass } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="relative grid min-h-dvh place-items-center overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-70">
        <StaticFallback />
      </div>
      <div className="container-x text-center">
        <div className="mx-auto mb-10 w-fit animate-float">
          <RJLogo size={72} title="Ronit Jain logo" />
        </div>
        <p className="eyebrow mb-4">Error 404</p>
        <h1 className="font-display text-[clamp(3rem,12vw,9rem)] font-semibold leading-none tracking-[-0.04em] text-gradient">
          Page not found.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-mist">
          This page got lost somewhere in the room, or it never existed. Let&apos;s get you back.
        </p>
        <Link href="/" className={buttonClass("primary", "mt-10")}>
          Return home
        </Link>
      </div>
    </main>
  );
}
