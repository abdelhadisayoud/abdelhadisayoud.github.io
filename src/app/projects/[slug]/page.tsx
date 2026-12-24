import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { addressOf, getProject, projects } from "@/content/projects";
import { BrowserFrame } from "@/components/browser-frame";
import { Reveal } from "@/components/reveal";
import { ArrowIcon, ExternalIcon } from "@/components/icons";
import { publicFileExists } from "@/lib/public-file";
import { btnGhost, btnPrimary } from "@/lib/ui";
import { embedUrl } from "@/lib/video";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: `${p.title}: case study`, description: p.summary, openGraph: { title: p.title, description: p.summary } };
}

const muted = "text-muted dark:text-muted-dark";
const prose = "max-w-[720px] text-[17px] leading-[1.7] text-ink-soft dark:text-ink-soft-dark";

function Part({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-line py-16 lg:grid-cols-[300px_1fr] lg:gap-12 dark:border-line-dark">
      <h2 className="flex items-baseline gap-3 lg:flex-col lg:gap-1.5">
        <span className="eyebrow text-accent dark:text-accent-dark">{n}</span>
        <span className="text-[28px] font-extrabold tracking-[-0.03em] sm:text-[32px]">{title}</span>
      </h2>
      <Reveal className="min-w-0">{children}</Reveal>
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const shots = p.screenshots.filter((s) => publicFileExists(s.src));
  const video = p.video ? embedUrl(p.video) : null;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <article className="mx-auto w-full max-w-[1180px] px-5 sm:px-9">
      <header className="pb-12 pt-12 sm:pt-16">
        <Link href="/#portfolio" className={`text-[15px] font-semibold hover:text-ink dark:hover:text-ink-dark ${muted}`}>
          ← All work
        </Link>
        <p className="eyebrow mt-10 text-accent dark:text-accent-dark">
          Case study · {p.kind} · {p.year}
        </p>
        <h1 className="mt-3 text-[44px] font-extrabold leading-[1.04] tracking-[-0.04em] sm:text-[64px]">{p.title}</h1>
        <p className={`mt-5 max-w-[720px] text-lg leading-relaxed sm:text-[19px] ${muted}`}>{p.summary}</p>
        {p.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {p.links.map((l, i) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener" className={i === 0 ? btnPrimary : btnGhost}>
                {l.label} <ExternalIcon />
              </a>
            ))}
          </div>
        )}
      </header>

      {shots[0] && (
        <figure className="mb-14">
          <BrowserFrame address={addressOf(p)}>
            <Image src={shots[0].src} alt={shots[0].alt} width={1440} height={900} priority sizes="(min-width: 1180px) 1116px, 100vw" className="h-auto w-full" />
          </BrowserFrame>
          {shots[0].caption && <figcaption className={`mt-3 text-sm ${muted}`}>{shots[0].caption}</figcaption>}
        </figure>
      )}

      <Part n="01" title="The problem">
        <div className="grid gap-4">
          {p.problem.map((t) => (
            <p key={t.slice(0, 24)} className={prose}>
              {t}
            </p>
          ))}
        </div>
      </Part>

      <Part n="02" title="The solution">
        <p className={prose}>{p.solution.intro}</p>
        <ul className="mt-6 grid max-w-[720px] gap-3">
          {p.solution.features.map((f) => (
            <li key={f} className="flex gap-3 text-[16px] leading-relaxed">
              <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent dark:bg-accent-dark" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </Part>

      <Part n="03" title="The process">
        <ol className="max-w-[760px]">
          {p.process.map((s, k) => (
            <li key={s.title} className="grid gap-1 border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[48px_1fr] sm:gap-4 dark:border-line-dark">
              <span className={`pt-0.5 text-sm font-semibold ${muted}`}>{String(k + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[19px] font-bold tracking-[-0.015em]">{s.title}</h3>
                <p className={`mt-1.5 text-[15.5px] leading-[1.65] ${muted}`}>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Part>

      <Part n="04" title="Stack, screens & links">
        <ul className="flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <li key={s} className={`rounded-full border border-line bg-card px-3 py-1 text-[13.5px] dark:border-line-dark dark:bg-card-dark ${muted}`}>
              {s}
            </li>
          ))}
        </ul>
        {shots.length > 1 ? (
          <div className="mt-8 grid gap-8">
            {shots.slice(1).map((s) => (
              <figure key={s.src}>
                <BrowserFrame address={addressOf(p)}>
                  <Image src={s.src} alt={s.alt} width={1440} height={900} sizes="(min-width: 1024px) 800px, 100vw" className="h-auto w-full" />
                </BrowserFrame>
                {s.caption && <figcaption className={`mt-3 text-sm ${muted}`}>{s.caption}</figcaption>}
              </figure>
            ))}
          </div>
        ) : (
          shots.length === 0 && <p className={`mt-6 text-sm ${muted}`}>Screenshots coming soon.</p>
        )}
        {p.links.length > 0 && (
          <ul className="mt-8 grid gap-2">
            {p.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 font-semibold underline decoration-line-strong underline-offset-4 hover:decoration-ink dark:decoration-line-strong-dark dark:hover:decoration-ink-dark">
                  {l.label}: {l.href.replace(/^https?:\/\//, "")}
                </a>
              </li>
            ))}
          </ul>
        )}
      </Part>

      <Part n="05" title="Walkthrough">
        {video ? (
          <div className="aspect-video overflow-hidden rounded-[14px] border border-line bg-black dark:border-line-dark">
            <iframe
              src={video}
              title={`${p.title} walkthrough`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              className="size-full"
            />
          </div>
        ) : (
          <div className="grid aspect-video place-items-center rounded-[14px] border border-dashed border-line-strong text-center dark:border-line-strong-dark">
            <p className={`px-6 ${muted}`}>A short video walkthrough is on its way.</p>
          </div>
        )}
      </Part>

      {next && next.slug !== p.slug && (
        <Link
          href={`/projects/${next.slug}/`}
          className="group mb-6 flex items-center justify-between gap-6 rounded-[26px] border border-line bg-card px-7 py-8 transition-colors hover:border-line-strong sm:px-9 dark:border-line-dark dark:bg-card-dark dark:hover:border-line-strong-dark"
        >
          <span>
            <span className={`block text-[13px] ${muted}`}>Next case study</span>
            <span className="mt-1.5 block font-display text-[28px] font-extrabold tracking-[-0.03em] sm:text-[32px]">{next.title}</span>
          </span>
          <ArrowIcon className="size-6 shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </article>
  );
}
