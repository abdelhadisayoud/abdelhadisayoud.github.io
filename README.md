# Portfolio

My personal site: my path, services, projects as case studies, and contact.

Built with Next.js and Tailwind CSS, exported as plain static files. No server, no database.

## Edit the content

All text lives in three files:

- `src/content/site.ts`: name, headline, photo, colour palette, links, work, studies (with thesis projects), certifications, services, tools
- `src/content/projects.ts`: the case studies (each one also gets a folder under "Selected Work")
- `src/content/work.ts`: work shown without a case study, such as internal projects

Other things to know:

- **Colours:** change `palette` in `site.ts`. The options (blue + slate with amber handwriting, blue + amber, indigo + amber, teal + coral, and more) are defined at the top of `src/app/globals.css`.
- **Certifications:** add items to `certifications` in `site.ts`. They appear under Studies; nothing shows while the list is empty.
- **Walkthrough videos:** set `video` on a project to a YouTube or Loom link. Until then the page shows a placeholder.
- **Screenshots:** go in `public/screenshots/<project>/` (1440×900, WebP). A screenshot listed in `projects.ts` whose file is missing is skipped.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Deploy

### GitHub Pages (current)

The site is published at https://abdelhadisayoud.github.io. Every push to `main` builds it and publishes it with the workflow in `.github/workflows/deploy.yml`.

One-time setup on github.com: the repo is named `abdelhadisayoud.github.io`, and under **Settings → Pages → Source** "GitHub Actions" is selected.

To use your own domain later: add it under **Settings → Pages → Custom domain**, point the domain's DNS at GitHub, then update `url` in `src/content/site.ts`.

### Other option: a VPS with Coolify

1. Push this repo to GitHub.
2. In Coolify: **+ New → Application → (private) GitHub repository**, pick `portfolio`, branch `main`.
3. Build pack: **Dockerfile**. Port: **80**.
4. Domain: set it (e.g. `https://yourdomain.com`). Point the domain's A record at the VPS IP.
5. Deploy. Every push to `main` rebuilds the site.

The Dockerfile builds the site with Node, then serves the `out/` folder with nginx.

### Other option: Vercel (free tier)

1. Import the GitHub repo on vercel.com.
2. Keep the detected Next.js settings and deploy.
3. Add the domain under **Settings → Domains**.

If you move hosts, set `url` in `src/content/site.ts` to the new address so link previews work.
