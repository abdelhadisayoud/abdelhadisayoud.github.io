import Image from "next/image";
import Link from "next/link";
import { certifications, education, experience, site } from "@/content/site";
import { projects, type Project } from "@/content/projects";
import { otherWork } from "@/content/work";
import { Reveal } from "@/components/reveal";
import { Toolbox } from "@/components/toolbox";
import { ArrowIcon, ExternalIcon, MailIcon } from "@/components/icons";
import { publicFileExists } from "@/lib/public-file";
import { btnGhost, btnPrimary } from "@/lib/ui";

const textLink = "inline-flex items-center gap-1.5 text-[15px] font-semibold";
const muted = "text-muted dark:text-muted-dark";
const card = "overflow-hidden rounded-[18px] border border-line bg-card dark:border-line-dark dark:bg-card-dark";

// "Next.js (App Router, Server Actions)" → "Next.js"
const shortTag = (s: string) => s.replace(/\s*\(.*\)$/, "");

function SectionHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-9 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
      <h2 className="text-[32px] font-semibold tracking-[-0.03em] sm:text-4xl">{title}</h2>
      {intro && <p className={`text-[15px] ${muted}`}>{intro}</p>}
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="mt-[18px] flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className={`rounded-md border border-line px-2.5 py-1 text-[13px] dark:border-line-dark ${muted}`}>
          {t}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const shot = p.screenshots.find((s) => publicFileExists(s.src));
  const live = p.links[0];
  return (
    <article className={`${card} group flex flex-col`}>
      {shot && (
        <Link href={`/projects/${p.slug}/`} tabIndex={-1} aria-hidden className="block border-b border-line bg-shot px-[22px] pt-[22px] dark:border-line-dark dark:bg-shot-dark">
          <Image
            src={shot.src}
            alt=""
            width={1440}
            height={900}
            sizes="(min-width: 1024px) 540px, 100vw"
            className="aspect-[16/10] w-full rounded-t-[10px] border border-b-0 border-line object-cover object-left-top transition-transform duration-500 group-hover:-translate-y-1 dark:border-line-dark"
          />
        </Link>
      )}
      <div className="flex flex-1 flex-col px-[26px] pb-[26px] pt-6">
        <p className={`text-[13px] ${muted}`}>
          {p.kind} · {p.year}
        </p>
        <h3 className="mt-1.5 text-[26px] font-semibold tracking-[-0.02em]">
          <Link href={`/projects/${p.slug}/`}>{p.title}</Link>
        </h3>
        <p className={`mt-2.5 text-[15.5px] leading-relaxed ${muted}`}>{p.summary}</p>
        <Tags items={p.stack.map(shortTag).slice(0, 6)} />
        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-5">
          <Link href={`/projects/${p.slug}/`} className={textLink}>
            Read case study <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          {live && (
            <a href={live.href} target="_blank" rel="noopener" className={`${textLink} ${muted} hover:text-ink dark:hover:text-ink-dark`}>
              {live.href.replace(/^https?:\/\//, "").replace(/\/$/, "")} <ExternalIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

// Jobs, degrees and certifications in one list, newest first.
// Same year: jobs before degrees, the later-starting job first.
const year = (s: string) => Math.max(...(s.match(/\d{4}/g) ?? ["0"]).map(Number));
const path = [
  ...experience.map((r, i) => ({ key: `${r.org}-${r.period}`, when: r.period, what: r.title, where: r.org, detail: r.summary, url: undefined as string | undefined, sort: year(r.period) + (r.period.includes("present") ? 0.9 : 0.5) - i * 0.01 })),
  ...education.map((e) => ({ key: e.degree, when: e.year, what: e.degree, where: e.school, detail: "", url: undefined as string | undefined, sort: year(e.year) + 0.1 })),
  ...certifications.map((c) => ({ key: c.name, when: c.year, what: c.name, where: c.issuer, detail: "", url: c.url, sort: year(c.year) + 0.3 })),
].sort((a, b) => b.sort - a.sort);

const section = "border-t border-line py-20 sm:py-[84px] dark:border-line-dark";
const split = "grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-12";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="grid items-end gap-12 pb-20 pt-16 sm:pb-[88px] sm:pt-24 lg:grid-cols-[1fr_340px] lg:gap-16">
        <div>
          <p className={`mb-7 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm ${muted}`}>
            {site.available && (
              <>
                <span className="size-2 rounded-full bg-[#3fbf7f] shadow-[0_0_0_4px_rgba(63,191,127,0.18)]" />
                Available for freelance work <span aria-hidden>·</span>
              </>
            )}
            {site.location} (GMT+1)
          </p>
          <p className="eyebrow mb-3.5 text-accent dark:text-accent-dark">{site.role}</p>
          <h1 className="max-w-[860px] text-[40px] font-semibold leading-[1.06] tracking-[-0.035em] sm:text-[56px] lg:text-[64px]">{site.pitch}</h1>
          <p className={`mt-6 max-w-[680px] text-lg leading-relaxed sm:text-[19px] ${muted}`}>{site.lede}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className={btnPrimary}>
              View selected work <ArrowIcon />
            </a>
            <a href={`mailto:${site.email}`} className={btnGhost}>
              <MailIcon className="size-4" /> Email me
            </a>
            <a href={site.github} target="_blank" rel="me noopener" className={`${textLink} ml-2 ${muted} hover:text-ink dark:hover:text-ink-dark`}>
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="me noopener" className={`${textLink} ml-2 ${muted} hover:text-ink dark:hover:text-ink-dark`}>
              LinkedIn
            </a>
          </div>
        </div>

        <aside aria-label="At a glance" className={`${card} p-6`}>
          <p className="eyebrow mb-1.5 text-accent dark:text-accent-dark">At a glance</p>
          <dl>
            {site.glance.map((g) => (
              <div key={g.label} className="border-t border-line py-3.5 first:border-t-0 dark:border-line-dark">
                <dt className={`mb-1 text-[13px] ${muted}`}>{g.label}</dt>
                <dd className="text-[15px] font-semibold leading-snug">
                  {g.value}
                  {g.note && <span className={`block text-sm font-normal ${muted}`}>{g.note}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      {/* Selected work */}
      <section id="work" className={section}>
        <SectionHead title="Selected work" intro="Case studies with the problem, the solution, the process and the stack." />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <Reveal key={p.slug} className="flex">
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
        {otherWork.map((w) => (
          <Reveal key={w.title} className="mt-6">
            <article className={`${card} flex flex-col justify-between gap-4 p-[26px] sm:flex-row sm:items-end`}>
              <div>
                <p className={`text-[13px] ${muted}`}>{w.label}</p>
                <h3 className="mt-1.5 text-[26px] font-semibold tracking-[-0.02em]">{w.title}</h3>
                <p className={`mt-2.5 text-[15.5px] leading-relaxed ${muted}`}>{w.blurb}</p>
                <Tags items={w.stack} />
              </div>
              {w.note && <p className={`shrink-0 text-sm ${muted}`}>{w.note}</p>}
            </article>
          </Reveal>
        ))}
      </section>

      {/* Experience */}
      <section id="experience" className={`${section} ${split}`}>
        <div>
          <h2 className="text-[32px] font-semibold tracking-[-0.03em] sm:text-4xl">Experience</h2>
          <p className={`mt-2.5 text-[15px] ${muted}`}>Where I&apos;ve worked and studied.</p>
        </div>
        <Reveal>
          <ol>
            {path.map((row) => (
              <li key={row.key} className="grid gap-1 border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[170px_1fr] sm:gap-6 dark:border-line-dark">
                <span className={`pt-0.5 text-sm ${muted}`}>{row.when}</span>
                <div>
                  <p className="text-[17px] font-semibold">
                    {row.url ? (
                      <a href={row.url} target="_blank" rel="noopener" className="underline underline-offset-4">
                        {row.what}
                      </a>
                    ) : (
                      row.what
                    )}{" "}
                    <span className={`font-normal ${muted}`}>· {row.where}</span>
                  </p>
                  {row.detail && <p className={`mt-1.5 text-[15px] leading-relaxed ${muted}`}>{row.detail}</p>}
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* About */}
      <section id="about" className={`${section} ${split}`}>
        <h2 className="text-[32px] font-semibold tracking-[-0.03em] sm:text-4xl">About</h2>
        <Reveal className="grid max-w-[720px] gap-[18px]">
          {site.about.map((t) => (
            <p key={t.slice(0, 24)} className="text-[17px] leading-[1.7] text-ink-soft dark:text-ink-soft-dark">
              {t}
            </p>
          ))}
        </Reveal>
      </section>

      {/* Toolbox */}
      <section id="toolbox" className={section}>
        <SectionHead title="Toolbox" intro={site.toolboxIntro} />
        <Reveal>
          <Toolbox />
        </Reveal>
      </section>

      {/* Contact */}
      <section id="contact" className={`${section} flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between`}>
        <div>
          <h2 className="text-4xl font-semibold tracking-[-0.035em] sm:text-[44px]">Have a project in mind?</h2>
          <p className={`mt-3 max-w-[600px] text-[17px] leading-relaxed ${muted}`}>{site.contactIntro}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${site.email}`} className={`${btnPrimary} max-w-full break-all`}>
            <MailIcon className="size-4 shrink-0" /> {site.email}
          </a>
          <a href={site.linkedin} target="_blank" rel="me noopener" className={btnGhost}>
            LinkedIn
          </a>
        </div>
      </section>
    </>
  );
}
