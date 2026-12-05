// Everything personal on the site lives in this file and in projects.ts.
// Edit here, rebuild, redeploy.

export const site = {
  name: "Abdelhadi Sayoud",
  role: "Full-Stack Software Engineer",
  location: "Algiers, Algeria",
  // The headline at the top of the home page.
  pitch: "I turn slow, manual processes into web apps people actually use.",
  // The line under the headline.
  lede: "I take projects from an initial idea to a production-ready product, across the entire stack: database design, backend architecture, frontend development and deployment.",
  // The "At a glance" box next to the headline.
  glance: [
    { label: "Current role", value: "Software Development Engineer, Naftal", note: "Since Nov 2024" },
    { label: "Education", value: "Master's in Software Engineering, USTHB", note: "2024" },
    { label: "Builds", value: "Web and mobile apps, end to end" },
    { label: "Freelance", value: "Open to new projects" },
  ],
  toolboxIntro: "What I build with, for web and mobile apps.",
  contactIntro: "A web or mobile app, a store, a dashboard, or a tool that replaces a manual process. Tell me what it should do and I'll come back with questions and a plan.",
  // The About section, one paragraph per item.
  about: [
    "I've always been curious about computers and the software behind them — how things work, how they're built, and how ideas turn into products. That curiosity led me to study Software Engineering at USTHB in Algiers.",
    "Today, I build software from the ground up, taking projects from an initial idea to a production-ready product. I work across the entire stack, from database design and backend architecture to frontend development and deployment.",
    "Professionally, I build enterprise applications using Angular, ASP.NET Core, and SQL Server. Outside of work, I build freelance and personal projects with React, Next.js, Node.js, and PostgreSQL. I also take care of deployment and infrastructure, whether that's on Vercel or a VPS I configure and manage myself.",
  ],
  email: "sayoud.abdelhadii@gmail.com",
  github: "https://github.com/abdelhadisayoud",
  linkedin: "https://www.linkedin.com/in/abdelhadi-sayoud-239109249/",
  // Put your CV in /public with this exact name. The "Download CV" button
  // only shows up once the file exists.
  cvFile: "Abdelhadi-Sayoud-CV.pdf",
  // TODO(you): set this to the final domain once deployed, e.g. "https://abdelhadi.dev".
  // Used for link previews (Open Graph). Leave empty until then.
  url: "",
  // Shows the "Available for freelance work" badge in the hero. Set to false when you're fully booked.
  available: true,
  timeZone: "Africa/Algiers",
};

export type Role = {
  title: string;
  org: string;
  period: string;
  summary: string;
};

export const experience: Role[] = [
  {
    title: "Software Development Engineer",
    org: "Naftal",
    period: "Nov 2024 – present",
    summary: "Building internal enterprise web platforms with ASP.NET Core, Angular and SQL Server.",
  },
  {
    title: "Software Engineer Intern",
    org: "Naftal",
    period: "2024",
    summary: "Worked on a web and mobile app with React, PHP and Flutter.",
  },
  {
    title: "Software Engineer Intern",
    org: "CNAS",
    period: "2022",
    summary: "Built dashboards for monitoring IT infrastructure.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "C#", "Dart", "PHP"] },
  { group: "Frontend", items: ["Angular", "React", "Next.js", "Flutter", "Tailwind CSS"] },
  { group: "Backend", items: ["ASP.NET Core", "Node.js / Express", "Laravel"] },
  { group: "Data", items: ["SQL Server", "PostgreSQL", "MySQL", "MongoDB", "Drizzle ORM"] },
  { group: "Ops & tools", items: ["Git", "Linux VPS", "Coolify"] },
];

export const education = [
  { degree: "Master's in Software Engineering", school: "USTHB", year: "2024" },
  { degree: "Bachelor's in Software Engineering", school: "USTHB", year: "2022" },
];

export type Certification = {
  name: string;
  issuer: string;
  year: string;
  url?: string;
};

// The Certifications section stays hidden while this list is empty.
// Example: { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "2027", url: "https://..." }
export const certifications: Certification[] = [];
