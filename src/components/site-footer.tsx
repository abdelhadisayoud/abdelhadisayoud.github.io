import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="wrap">
      <div className="sitefoot">
        <span>
          © {new Date().getFullYear()} {site.name} · {site.location}
        </span>
        <span>Built with Next.js</span>
      </div>
    </footer>
  );
}
