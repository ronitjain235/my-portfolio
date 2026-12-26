# Ronit Jain — Portfolio

A cinematic, space-themed developer portfolio built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, React Three Fiber, GSAP ScrollTrigger, Framer Motion and Lenis.

## Run

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, Open Graph, sitemap and robots. |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL` | Enable the contact form. Without them, `/api/contact` returns 503 and the form tells the visitor to use email or LinkedIn. |
| `CONTACT_FROM_EMAIL` | Optional sender address on a domain verified in Resend. |
| `GITHUB_TOKEN` | Optional. Raises the GitHub API rate limit. GitHub data is cached for an hour. |

## Editing content

All content lives in `src/data/`:

- `profile.ts`: name, intro, links, education, certifications
- `experience.ts`: roles at Getit Express (Auxify)
- `skills.ts`: skill categories and icons
- `projects.ts`: featured projects. Add `github`, `live` or `image` (a file in `public/`, e.g. `/projects/derma-scan.webp`) to a project and the UI picks it up. Projects without an image get generated cover art.

## Structure

```
src/app/          layout, page, 404, sitemap, robots, OG image, icon, /api/contact
src/components/
  brand/          RJ monogram + intro
  three/          WebGL scene (planet shader, starfield, shards, camera rig) + static fallback
  sections/       Hero, About, Experience, Skills, Projects, Philosophy, GitHub, Contact
  layout/         Navbar, Footer
  ui/             Reveal animations, buttons, headings, brand icons
  providers/      Lenis smooth scroll + Framer Motion config
src/data/         Content
src/lib/          GitHub fetcher, device tier detection, validation
```

## Performance & accessibility

- The 3D scene loads lazily after first paint (`next/dynamic`, `ssr: false`) and caps the pixel ratio at 1.5.
- Devices with reduced motion, Save-Data, low memory or CPU, or no WebGL get a static CSS/SVG planet instead.
- Reduced motion also disables Lenis and the intro overlay, and Framer Motion respects it.
- Semantic landmarks, a skip link, visible focus rings, `aria-current` navigation and an accessible tabs pattern.
