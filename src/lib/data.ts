export const profile = {
  name: "Your Name",
  role: "Software Developer",
  tagline:
    "I build fast, accessible web applications and developer tools. Passionate about clean code, great UX, and shipping products that matter.",
  location: "Nairobi, Kenya",
  email: "you@example.com",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://twitter.com/yourusername",
  },
};

export const about = {
  paragraphs: [
    "I'm a software developer with a love for turning ideas into polished, production-ready software. I enjoy working across the stack, from designing intuitive interfaces to architecting reliable backends.",
    "When I'm not coding, you'll find me contributing to open source, writing technical articles, or exploring the latest in web technology.",
  ],
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "TaskFlow",
    description:
      "A real-time collaborative task manager with drag-and-drop boards, live presence, and offline support. Built for teams that move fast.",
    tags: ["Next.js", "TypeScript", "WebSockets", "PostgreSQL"],
    github: "https://github.com/yourusername/taskflow",
    demo: "https://taskflow.example.com",
  },
  {
    title: "DevMetrics",
    description:
      "An analytics dashboard that surfaces engineering insights from Git history — review times, deploy frequency, and bottlenecks.",
    tags: ["React", "Node.js", "D3", "Docker"],
    github: "https://github.com/yourusername/devmetrics",
    demo: "https://devmetrics.example.com",
  },
  {
    title: "Snippet CLI",
    description:
      "A blazing-fast command-line tool for saving, searching, and sharing code snippets across machines with end-to-end encryption.",
    tags: ["Rust", "CLI", "SQLite"],
    github: "https://github.com/yourusername/snippet-cli",
  },
];

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Go", "Rust", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Vue", "HTML", "CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "PostgreSQL", "Redis", "GraphQL", "REST", "Prisma"],
  },
  {
    category: "Tools & DevOps",
    items: ["Git", "Docker", "AWS", "CI/CD", "Linux", "Vercel"],
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export const experience: Experience[] = [
  {
    role: "Senior Software Engineer",
    company: "Acme Corp",
    period: "2023 — Present",
    description:
      "Lead development of the core platform serving 1M+ users. Drove a migration to a modern Next.js stack, cutting page load times by 40%.",
  },
  {
    role: "Software Engineer",
    company: "Startup Inc",
    period: "2021 — 2023",
    description:
      "Built and shipped features across the stack. Designed the public API and improved test coverage from 35% to 90%.",
  },
  {
    role: "Junior Developer",
    company: "Web Studio",
    period: "2019 — 2021",
    description:
      "Delivered client websites and internal tools. Established the component library still in use today.",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];
