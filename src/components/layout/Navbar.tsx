"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, type SectionId } from "@/data/nav";
import { profile } from "@/data/profile";
import { RJLogo } from "@/components/brand/RJLogo";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { scrollToId } from "@/components/providers/SmoothScroll";

/** Tracks which nav section sits under the middle of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<SectionId>("home");
  useEffect(() => {
    const ids = navItems.map((n) => n.id);
    // Sections not in the nav (github) map to their nearest nav parent.
    const parent: Record<string, SectionId> = { journey: "projects", education: "projects", github: "projects" };
    const els = [...ids, ...Object.keys(parent)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const id = e.target.id;
            setActive((parent[id] ?? id) as SectionId);
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Navbar() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-[calc(var(--nav-h)+1.5rem)] bg-gradient-to-b from-sky via-sky/85 to-transparent transition-opacity duration-500 ${scrolled ? "opacity-100" : "opacity-0"}`}
      />
      <div
        className={`container-x flex h-[var(--nav-h)] items-center justify-between transition-[padding] duration-500 ${scrolled ? "md:pt-3" : "md:pt-5"}`}
      >
        <a
          href="#home"
          onClick={go("home")}
          className="flex items-center gap-3 rounded-full"
          aria-label="Ronit Jain — back to top"
        >
          <span className="animate-float">
            <RJLogo size={38} animate delay={1.9} title="" />
          </span>
          <span className="hidden font-display text-sm font-medium tracking-wide text-navy sm:block">
            Ronit Jain
          </span>
        </a>

        <nav
          aria-label="Primary"
          className={`hidden items-center gap-1 rounded-full p-1.5 transition-colors duration-500 md:flex ${scrolled ? "glass" : "border border-frost bg-paper/70 backdrop-blur-sm"}`}
        >
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={go(item.id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative isolate rounded-full px-4 py-2 text-sm transition-colors duration-300 ${isActive ? "text-paper" : "text-slate hover:text-navy"}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-ocean"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="grid size-10 place-items-center rounded-full text-mist transition-colors hover:bg-paper hover:text-navy"
          >
            <GithubIcon className="size-[18px]" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="grid size-10 place-items-center rounded-full text-mist transition-colors hover:bg-paper hover:text-navy"
          >
            <LinkedinIcon className="size-[18px]" />
          </a>
        </div>

        <button
          type="button"
          className="glass grid size-11 place-items-center rounded-full md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 top-[var(--nav-h)] z-40 bg-sky/95 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Mobile" className="container-x flex h-full flex-col justify-between pb-10 pt-6">
              <ul className="flex flex-col">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={go(item.id)}
                      aria-current={active === item.id ? "true" : undefined}
                      className="flex items-baseline gap-4 border-b border-line py-4 font-display text-3xl font-medium"
                    >
                      <span className="font-mono text-xs text-dim">0{i + 1}</span>
                      <span className={active === item.id ? "text-gradient" : "text-ink"}>{item.label}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="flex gap-3">
                <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-2 rounded-full px-5 py-3 text-sm">
                  <GithubIcon /> GitHub
                </a>
                <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-2 rounded-full px-5 py-3 text-sm">
                  <LinkedinIcon /> LinkedIn
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
