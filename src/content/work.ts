// Work shown in "Selected work" without a case study (for example internal work
// that can't be shown). Projects with case studies live in projects.ts.

export type OtherWork = {
  label: string;
  title: string;
  blurb: string;
  stack: string[];
  note?: string;
};

export const otherWork: OtherWork[] = [
  {
    label: "Naftal · Nov 2024 – present",
    title: "Enterprise platforms",
    blurb: "Internal enterprise web platforms built with ASP.NET Core, Angular and SQL Server.",
    stack: ["ASP.NET Core", "Angular", "SQL Server"],
    note: "Internal work, not shown publicly",
  },
];
