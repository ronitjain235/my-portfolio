export type Role = {
  title: string;
  type: string;
  period: string;
  current?: boolean;
  points: string[];
};

export const company = {
  name: "Getit Express Private Limited",
  product: "Auxify",
  location: "Indore, India",
  website: "https://auxify.live/",
};

// Source: resume (Main.pdf). Most recent first.
export const roles: Role[] = [
  {
    title: "Full Stack Developer",
    type: "Full-Time",
    period: "September 2026 — Present",
    current: true,
    points: [
      "Develop and maintain full-stack web application features using React.js, Next.js, Node.js, and TypeScript.",
      "Build and integrate RESTful APIs, backend services, and database operations to support application workflows.",
      "Develop responsive and reusable frontend components and connect them with backend services.",
      "Debug application issues and improve code maintainability, performance, and reliability.",
    ],
  },
  {
    title: "Full Stack Developer",
    type: "Intern",
    period: "June 2026 — August 2026",
    points: [
      "Contributed to frontend and backend development of web application features using the project technology stack.",
      "Assisted with REST API integration, database operations, application testing, and debugging.",
    ],
  },
];
