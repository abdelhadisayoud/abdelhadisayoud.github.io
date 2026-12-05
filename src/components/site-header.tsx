import Link from "next/link";
import { site } from "@/content/site";
import { publicFileExists } from "@/lib/public-file";
import { DownloadIcon } from "./icons";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#toolbox", label: "Toolbox" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const hasCv = publicFileExists(site.cvFile);
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/85 backdrop-blur-md dark:border-line-dark dark:bg-paper-dark/85">
      <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="font-display text-[18px] font-bold tracking-[-0.01em]">
          {site.name}
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="rounded-lg px-3 py-2 text-[15px] text-muted transition-colors hover:text-ink dark:text-muted-dark dark:hover:text-ink-dark"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          {hasCv && (
            <a
              href={`/${site.cvFile}`}
              download
              className="ml-1 hidden items-center gap-2 rounded-[10px] border border-line-strong px-3.5 py-2 text-sm font-semibold transition-colors hover:border-ink sm:inline-flex dark:border-line-strong-dark dark:hover:border-ink-dark"
            >
              <DownloadIcon /> Download CV
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
