import { siGithub } from "simple-icons";

type IconProps = { className?: string; title?: string };

export function GithubIcon({ className = "size-4", title }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden={!title} role={title ? "img" : undefined}>
      {title && <title>{title}</title>}
      <path d={siGithub.path} />
    </svg>
  );
}

// LinkedIn's mark isn't in simple-icons, so this is a simple "in" glyph.
export function LinkedinIcon({ className = "size-4", title }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden={!title} role={title ? "img" : undefined}>
      {title && <title>{title}</title>}
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm7 0h3.8v1.6h.06c.53-1 1.84-2.05 3.79-2.05C21.2 9.3 22 11.6 22 14.6V21h-4v-5.7c0-1.36-.03-3.1-1.9-3.1-1.9 0-2.2 1.48-2.2 3V21h-4V9.75Z" />
    </svg>
  );
}
