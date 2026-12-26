export type Milestone = {
  period: string;
  title: string;
  text: string;
};

// DRAFT copy: the lead line is placeholder wording to edit. Milestones only
// restate facts from profile.ts, projects.ts and experience.ts.
export const journeyLead =
  "From university projects in machine learning to shipping production features at a startup, every step taught me to build things people can rely on.";

export const milestones: Milestone[] = [
  {
    period: "Jan — May 2025",
    title: "Derma Scan",
    text: "Built a deep-learning pre-diagnostic evaluation of skin conditions.",
  },
  {
    period: "2025",
    title: "Certifications",
    text: "Oracle Cloud Data Science Professional, plus Tata and Deloitte job simulations and the ACROSET IEEE conference.",
  },
  {
    period: "Jul — Dec 2025",
    title: "VedaCure",
    text: "Designed an Ayurvedic drug and formulation recommendation system.",
  },
  {
    period: "2026",
    title: "B.Tech, Computer Science",
    text: "Graduated from Acropolis Institute of Technology and Research, Indore.",
  },
  {
    period: "Jun — Aug 2026",
    title: "Full Stack Intern",
    text: "Joined Getit Express to work on Auxify across frontend, backend and APIs.",
  },
  {
    period: "Sep 2026 — Now",
    title: "Full Stack Developer",
    text: "Building and maintaining Auxify full-time with React, Next.js, Node.js and TypeScript.",
  },
];
