// Everything personal on the site lives in this file, in projects.ts and in work.ts.
// Edit here, rebuild, redeploy.

// The colour palette. All the options are defined in globals.css:
// "slateamber" (blue + slate, amber handwriting), "blueamber", "blue", "indigo",
// "teal", "green" (dark), "mono" and "yellow". Change this one word to switch.
export type Palette = "slateamber" | "blueamber" | "blue" | "indigo" | "teal" | "green" | "mono" | "yellow";

export const site = {
  name: "Abdelhadi Sayoud",
  shortName: "Abdelhadi",
  role: "Full-Stack Software Engineer",
  location: "Algiers, Algeria",
  palette: "slateamber" as Palette,
  // The headline. The last word is written by hand (in the accent colour).
  pitch: { text: "I turn slow, manual work into apps people", handwritten: "use!" },
  // The line under the headline.
  lede: "I take projects from an initial idea to a production-ready product, across the entire stack: database design, backend architecture, frontend development and deployment.",
  photo: { src: "/me.webp", alt: "Abdelhadi Sayoud" },
  aboutIntro: "I've always been curious about how software is built. That curiosity led me to study Software Engineering at USTHB in Algiers.",
  servicesIntro: "From the database to the screen, then deployed and running.",
  portfolioIntro: "Case studies with the problem, the solution, the process and the stack.",
  contactIntro: "A web or mobile app, a store, a dashboard, or a tool that replaces a manual process. Tell me what it should do and I'll come back with questions and a plan.",
  email: "sayoud.abdelhadii@gmail.com",
  github: "https://github.com/abdelhadisayoud",
  linkedin: "https://www.linkedin.com/in/abdelhadi-sayoud-239109249/",
  // The site's address, used for link previews (Open Graph).
  url: "https://abdelhadisayoud.github.io",
};

export type Role = { title: string; org: string; period: string; current?: boolean };

export const experience: Role[] = [
  { title: "Software Development Engineer", org: "Naftal", period: "Nov 2024 – now", current: true },
  { title: "Software Engineer Intern", org: "Naftal", period: "2024" },
  { title: "Software Engineer Intern", org: "CNAS", period: "2022" },
];

export type Degree = { degree: string; school: string; period: string; thesis?: string };

export const education: Degree[] = [
  {
    degree: "Master's in Software Engineering",
    school: "USTHB, Algiers",
    period: "2022 – 2024",
    thesis: "An HSE (health, safety and environment) management solution at Naftal: a web platform (React, PHP API) and a Flutter mobile app for field staff.",
  },
  {
    degree: "Bachelor's in Information Systems and Software Engineering",
    school: "USTHB, Algiers",
    period: "2019 – 2022",
    thesis: "A monitoring tool for IT infrastructure at CNAS: real-time performance dashboards, incident reports and automatic alerts.",
  },
];

export type Certification = { name: string; issuer: string; year: string; url?: string };

// Certifications show up under Studies once this list has something in it.
// Example: { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "2027", url: "https://..." }
export const certifications: Certification[] = [];

export type Service = {
  title: string;
  body: string;
  icon: "web" | "mobile" | "store" | "chat";
  tools: string[]; // names from tool-icons.ts
};

// The first one gets the big card.
export const services: Service[] = [
  {
    title: "Web applications",
    body: "Dashboards and internal tools that replace spreadsheets and manual steps, from the database to deployment.",
    icon: "web",
    tools: ["Angular", "React", "ASP.NET Core", "Node.js / Express", "SQL Server"],
  },
  {
    title: "Mobile apps",
    body: "Apps for Android and iOS from one codebase, connected to your backend.",
    icon: "mobile",
    tools: ["Flutter"],
  },
  {
    title: "Online stores",
    body: "A store of your own with cash on delivery, delivery prices by wilaya and stock that stays right.",
    icon: "store",
    tools: ["Next.js", "PostgreSQL"],
  },
  {
    title: "Automation",
    body: "Automatic replies and messages for the questions you answer every day, within each platform's limits.",
    icon: "chat",
    tools: ["Node.js / Express", "PostgreSQL"],
  },
];

// The scrolling row of tools under Services.
export const tools: string[] = [
  "TypeScript", "JavaScript", "C#", "Dart", "PHP",
  "Angular", "React", "Next.js", "Flutter", "Tailwind CSS",
  "ASP.NET Core", "Node.js / Express", "Laravel",
  "SQL Server", "PostgreSQL", "MySQL", "MongoDB", "Drizzle ORM",
  "Git", "Linux VPS", "Coolify",
];
