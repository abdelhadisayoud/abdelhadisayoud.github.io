// Work shown in the Portfolio without a case study: internal tools that can't
// be shown publicly. Projects with case studies live in projects.ts.

export type OtherWork = {
  label: string;
  title: string;
  blurb: string;
  stack: string[];
  note: string;
};

export const otherWork: OtherWork[] = [
  {
    label: "Naftal · Nov 2024 – present",
    title: "SiyanaTech",
    blurb: "A maintenance management platform for equipment and vehicles, used by about 1,000 users across Naftal's districts.",
    stack: ["ASP.NET Core", "Angular", "SQL Server"],
    note: "Internal tool, screenshots not public",
  },
  {
    label: "Naftal · Internal tool",
    title: "Project Manager",
    blurb: "An internal tool my department uses to manage projects, sprints, features, tasks and tickets.",
    stack: ["Express.js", "React"],
    note: "Internal tool, screenshots not public",
  },
];
