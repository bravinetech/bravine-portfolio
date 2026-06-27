export const profile = {
  name: "Bravine Ochieng",
  roles: ["IT Assistant", "IT Technician", "Software Developer"],
  tagline:
    "Building modern web applications, AI-powered solutions, and automation tools that solve real-world problems.",
  location: "Nairobi, Kenya",
  email: "vinicious40@gmail.com",
  phone: "+254 700 000 000",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/bravinetech",
    linkedin: "https://linkedin.com/in/bravine-ochieng",
    email: "mailto:vinicious40@gmail.com",
  },
};

export const about = {
  paragraphs: [
    "Hello! I'm Bravine Ochieng, an Information Technology student and aspiring Software Engineer from Kenya.",
    "I enjoy building websites, desktop applications, AI systems, and automation tools, and solving real-world problems through technology.",
    "I have experience in IT support, networking, web development, and database management through my internship at KALRO and a range of personal software projects. I'm passionate about learning emerging technologies and contributing to innovative teams.",
  ],
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  category: string;
  github?: string;
  demo?: string;
};

export const projectCategories = ["All", "Web", "AI", "Automation", "Desktop"];

export const projects: Project[] = [
  {
    title: "AI Personalized Learning System",
    description:
      "A machine-learning platform that recommends tailored learning paths and resources to students based on their performance and goals.",
    tags: ["Python", "Flask", "MySQL", "Machine Learning"],
    category: "AI",
    github: "https://github.com/bravinetech",
  },
  {
    title: "Bus Booking System",
    description:
      "A responsive bus booking interface for searching routes, selecting seats, and reserving tickets online.",
    tags: ["React", "CSS", "JavaScript"],
    category: "Web",
    github: "https://github.com/bravinetech",
  },
  {
    title: "Kerugoya Municipality Boarding School Website",
    description:
      "A school website with an admission system and online application workflow for prospective students.",
    tags: ["React", "Tailwind CSS"],
    category: "Web",
    github: "https://github.com/bravinetech",
  },
  {
    title: "WhatsApp Bot",
    description:
      "An automation bot that responds to commands and handles messaging workflows on WhatsApp.",
    tags: ["Node.js", "Automation"],
    category: "Automation",
    github: "https://github.com/bravinetech",
  },
  {
    title: "Fingerprint Login System",
    description:
      "A biometric authentication system that secures application access using fingerprint verification.",
    tags: ["Python", "Biometrics"],
    category: "Desktop",
    github: "https://github.com/bravinetech",
  },
];

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["HTML", "CSS", "JavaScript", "Python", "C#", "SQL"],
  },
  {
    category: "Frameworks",
    items: ["React", "Flask", "Bootstrap", "Tailwind CSS"],
  },
  {
    category: "Databases",
    items: ["MySQL"],
  },
  {
    category: "Tools",
    items: ["VS Code", "Git", "GitHub", "Figma", "Windows Server"],
  },
];

export type TimelineItem = {
  title: string;
  org: string;
  period: string;
  description: string;
  points?: string[];
};

export const timeline: TimelineItem[] = [
  {
    title: "IT Technician",
    org: "KALRO",
    period: "April 2024 — August 2024",
    description: "IT support and infrastructure internship.",
    points: [
      "Computer maintenance and hardware diagnostics",
      "Printer installation and Windows installation",
      "Network troubleshooting",
      "User support",
    ],
  },
  {
    title: "BSc, Information Technology",
    org: "Kirinyaga University",
    period: "Student",
    description:
      "Pursuing a Bachelor of Information Technology, focusing on software development, networking, and databases.",
  },
];

export type Certification = {
  title: string;
  issuer?: string;
};

export const certifications: Certification[] = [
  { title: "ISC2 Cybersecurity Candidate" },
  { title: "Information Technology" },
  { title: "Networking" },
  { title: "Web Development" },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];
