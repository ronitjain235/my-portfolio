export const profile = {
  name: "Ronit Jain",
  initials: "RJ",
  role: "Full Stack Developer",
  location: "Indore, Madhya Pradesh, India",
  email: "jainronit235@gmail.com",
  availability: "Available for opportunities",
  links: {
    github: "https://github.com/ronitjain235",
    linkedin: "https://www.linkedin.com/in/ronit-jain-943914278/",
  },
  githubUser: "ronitjain235",
  headline: ["Building digital experiences", "through code."],
  intro:
    "Hi, I'm Ronit Jain — a Full Stack Developer passionate about building scalable applications, intelligent systems, and beautiful digital experiences.",
  about:
    "I'm a Full Stack Developer who enjoys transforming ideas into practical, scalable digital products. I work across frontend and backend technologies, building applications that combine functionality, performance, and thoughtful user experiences.",
  interests: [
    "Full stack development",
    "Backend engineering",
    "API design & integration",
    "Database architecture",
    "AI-powered applications",
    "Modern web experiences",
  ],
  education: {
    degree: "B.Tech — Computer Science and Engineering",
    school: "Acropolis Institute of Technology and Research, Indore",
    year: "2026",
  },
  certifications: [
    "Oracle Cloud Infrastructure Data Science Professional (2025)",
    "Tata GenAI Powered Data Analytics Job Simulation (2025)",
    "Tata Cybersecurity Analyst Job Simulation (2025)",
    "Deloitte Data Analytics Job Simulation (2025)",
    "IEEE International Conference — ACROSET (2025)",
  ],
} as const;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");
