"use client";

import { ArrowUp, Mail } from "lucide-react";
import { navItems } from "@/data/nav";
import { profile } from "@/data/profile";
import { RJLogo } from "@/components/brand/RJLogo";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { scrollToId } from "@/components/providers/SmoothScroll";

export function Footer({ year }: { year: number }) {
  return (
    <footer className="relative border-t border-line bg-paper/85 backdrop-blur-sm">
      <div className="container-x py-16 md:py-20">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <RJLogo size={52} title="Ronit Jain logo" />
            <p className="mt-6 font-display text-2xl leading-snug text-ink md:text-3xl">
              Designed with curiosity.
              <br />
              <span className="text-mist">Built with code.</span>
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm sm:grid-cols-3">
            {navItems.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId(n.id);
                }}
                className="text-mist transition-colors hover:text-ink"
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hairline my-10" />

        <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-dim">
            © {year} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {[
              { href: profile.links.github, label: "GitHub", icon: <GithubIcon /> },
              { href: profile.links.linkedin, label: "LinkedIn", icon: <LinkedinIcon /> },
              { href: `mailto:${profile.email}`, label: "Email", icon: <Mail className="size-4" /> },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="grid size-10 place-items-center rounded-full border border-line text-mist transition-colors hover:border-line-strong hover:text-ink"
              >
                {s.icon}
              </a>
            ))}
            <button
              type="button"
              onClick={() => scrollToId("top")}
              className="group ml-2 flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-mist transition-colors hover:border-line-strong hover:text-ink"
            >
              Back to top
              <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
