import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-[1180px] px-5 pb-10 sm:px-8">
      <div className="flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:justify-between dark:border-line-dark dark:text-muted-dark">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <div className="flex gap-5">
          <a href={site.github} target="_blank" rel="me noopener" className="hover:text-ink dark:hover:text-ink-dark">GitHub</a>
          <a href={site.linkedin} target="_blank" rel="me noopener" className="hover:text-ink dark:hover:text-ink-dark">LinkedIn</a>
          <a href={`mailto:${site.email}`} className="hover:text-ink dark:hover:text-ink-dark">Email</a>
        </div>
      </div>
    </footer>
  );
}
