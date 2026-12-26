import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

/** Hand-drawn curly arrow. `flip` mirrors it horizontally. */
function Doodle({ flip = false, className = "" }: { flip?: boolean; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 70"
      className={`h-12 w-24 text-white drop-shadow-[0_2px_2px_rgb(43_29_20/0.35)] ${flip ? "-scale-x-100" : ""} ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M112 58 C 90 62, 66 50, 70 34 C 74 20, 94 26, 86 38 C 78 50, 48 44, 30 24 C 22 16, 16 12, 8 8" />
      <path d="M8 8 L 20 8 M8 8 L 10 20" />
    </svg>
  );
}

/**
 * Lime sticker labels with doodle arrows. In the contact shot they point up
 * toward the 3D social tiles on the shelf; they are real links either way.
 */
export function SocialStickers() {
  const items = [
    { k: "GitHub", href: profile.links.github, icon: <GithubIcon className="size-5" />, rot: "-rotate-2" },
    { k: "LinkedIn", href: profile.links.linkedin, icon: <LinkedinIcon className="size-5" />, rot: "rotate-3" },
    { k: "Email", href: `mailto:${profile.email}`, icon: <Mail className="size-5" />, rot: "-rotate-6" },
  ];
  return (
    <ul className="flex flex-wrap items-end gap-x-6 gap-y-8 lg:ml-auto lg:w-fit lg:gap-x-16 lg:pr-[10vw]">
      {items.map((c, i) => (
        <li key={c.k} className="flex flex-col items-start">
          <Doodle flip={i % 2 === 1} className="mb-1 ml-6" />
          <a
            href={c.href}
            {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`sticker inline-flex items-center gap-2.5 px-5 py-2.5 font-display text-xl font-bold transition-transform hover:-translate-y-1 hover:rotate-0 ${c.rot}`}
          >
            {c.icon}
            {c.k}
          </a>
        </li>
      ))}
    </ul>
  );
}
