import {
  siReact,
  siNextdotjs,
  siTypescript,
  siJavascript,
  siHtml5,
  siCss,
  siTailwindcss,
  siNodedotjs,
  siExpress,
  siNestjs,
  siJsonwebtokens,
  siPostgresql,
  siMysql,
  siMongodb,
  siGit,
  siGithub,
  siDocker,
  siLinux,
  siPostman,
  siPython,
  siOpenapiinitiative,
} from "simple-icons";

/** `path` is a 24x24 simple-icons path; `glyph` falls back to a text mark. */
export type Skill = {
  name: string;
  color: string;
  path?: string;
  glyph?: string;
};

export type SkillGroup = {
  id: string;
  label: string;
  blurb: string;
  skills: Skill[];
};

const si = (icon: { title: string; hex: string; path: string }, name?: string): Skill => ({
  name: name ?? icon.title,
  color: `#${icon.hex}`,
  path: icon.path,
});

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    blurb: "Responsive, component-driven interfaces.",
    skills: [
      si(siReact, "React.js"),
      si(siNextdotjs, "Next.js"),
      si(siTypescript),
      si(siJavascript),
      si(siHtml5, "HTML5"),
      si(siCss, "CSS3"),
      si(siTailwindcss, "Tailwind CSS"),
    ],
  },
  {
    id: "backend",
    label: "Backend",
    blurb: "Services, APIs and the logic behind them.",
    skills: [
      si(siNodedotjs, "Node.js"),
      si(siExpress, "Express.js"),
      si(siNestjs, "NestJS"),
      si(siOpenapiinitiative, "REST APIs"),
      si(siJsonwebtokens, "JWT Auth"),
      si(siPython),
    ],
  },
  {
    id: "database",
    label: "Database",
    blurb: "Relational and document data modelling.",
    skills: [
      si(siPostgresql, "PostgreSQL"),
      si(siMysql, "MySQL"),
      si(siMongodb, "MongoDB"),
      { name: "SQL", color: "#7dd3fc", glyph: "SQL" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    blurb: "Shipping, versioning and running software.",
    skills: [
      si(siGit),
      si(siGithub),
      si(siDocker),
      { name: "AWS", color: "#ff9900", glyph: "AWS" },
      si(siLinux),
      si(siPostman),
    ],
  },
];
