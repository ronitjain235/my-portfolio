export type Project = {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  period?: string;
  stack: string[];
  contribution: string[];
  /** Leave undefined when not public; the UI shows an honest "not public" state. */
  github?: string;
  live?: string;
  /** Optional screenshot in /public, e.g. "/projects/auxify.webp". */
  image?: string;
  status?: "coming-soon";
  /** Accent hue pair used by the generated cover art. */
  palette: [string, string];
  motif: "orbit" | "scan" | "leaf" | "wave";
};

// Sources: resume (Main.pdf) and the portfolio brief. Nothing here is invented;
// add links, screenshots and details as they become available.
export const projects: Project[] = [
  {
    slug: "auxify",
    index: "01",
    title: "Auxify",
    tagline: "AI-powered customer communication & automation platform",
    description:
      "A platform for AI-assisted customer communication and workflow automation, built at Getit Express Private Limited where I work as a Full Stack Developer.",
    stack: ["React.js", "Next.js", "Node.js", "TypeScript", "REST APIs"],
    contribution: [
      "Develop and maintain full-stack features across the React/Next.js frontend and Node.js backend.",
      "Build and integrate RESTful APIs, backend services and database operations.",
      "Build reusable frontend components and connect them to backend services.",
      "Debug issues and improve maintainability, performance and reliability.",
    ],
    live: "https://auxify.live/",
    palette: ["#ffd9a8", "#c4561a"],
    motif: "orbit",
  },
  {
    slug: "derma-scan",
    index: "02",
    title: "Derma Scan",
    tagline: "Deep-learning pre-diagnostic evaluation of skin conditions",
    description:
      "An AI-based image classification system for preliminary identification of common dermatological conditions, returning confidence-based predictions.",
    period: "January 2025 — May 2025",
    stack: ["Python", "TensorFlow", "MobileNetV2", "CNN", "Flask"],
    contribution: [
      "Built the image classification pipeline on a MobileNetV2-based CNN.",
      "Implemented image preprocessing and model evaluation.",
      "Generated confidence-based predictions served through a Flask app.",
    ],
    palette: ["#f1e2cf", "#f5a25d"],
    motif: "scan",
  },
  {
    slug: "vedacure",
    index: "03",
    title: "VedaCure",
    tagline: "Ayurvedic drug & formulation recommendation system",
    description:
      "A web platform that recommends Ayurvedic formulations based on patient symptoms and relevant patient information.",
    period: "July 2025 — December 2025",
    stack: ["Python", "Django", "HTMX", "HTML", "CSS"],
    contribution: [
      "Implemented the Django backend workflows.",
      "Structured the formulation data model.",
      "Added safety alerts and downloadable PDF recommendations.",
    ],
    palette: ["#9fd1b8", "#ffd9a8"],
    motif: "leaf",
  },
  {
    slug: "music-app",
    index: "04",
    title: "Personal Music App",
    tagline: "A modern music streaming experience",
    description:
      "A music streaming application focused on a premium listening experience. A full write-up, stack and links are on the way.",
    stack: [],
    contribution: [],
    status: "coming-soon",
    palette: ["#f0d9a8", "#ffd9a8"],
    motif: "wave",
  },
];
