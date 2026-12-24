import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { certifications, education, experience, services, site, tools } from "@/content/site";
import { projects } from "@/content/projects";
import { otherWork } from "@/content/work";
import { Reveal } from "@/components/reveal";
import { ToolLogo, toolLabel } from "@/components/tool-logo";
import { BriefcaseIcon, CapIcon, GitHubIcon, LinkedInIcon, LockIcon, MailIcon, ServiceIcon } from "@/components/icons";
import { publicFileExists } from "@/lib/public-file";

// "Next.js (App Router, Server Actions)" → "Next.js"
const shortTag = (s: string) => s.replace(/\s*\(.*\)$/, "");

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="swoosh" aria-hidden>
        <svg viewBox="0 0 1440 330" preserveAspectRatio="none">
          <path d="M0 250 C240 300 420 150 700 170 C980 190 1160 60 1440 20 L1440 120 C1180 160 1000 280 720 270 C440 260 260 330 0 330Z" style={{ fill: "var(--swoosh)" }} />
          <path d="M0 230 C260 270 430 140 700 150 C960 160 1150 40 1440 0" fill="none" style={{ stroke: "var(--acc2)" }} strokeWidth="10" opacity=".7" />
        </svg>
      </div>
      <div className="wrap">
        <div>
          <p className="kick">{site.role}</p>
          <h1>
            {site.pitch.text}{" "}
            <span className="script">
              {site.pitch.handwritten}
              <svg viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden>
                <path d="M2 9 Q50 1 98 7" style={{ stroke: "var(--script)" }} strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="lede">{site.lede}</p>
          <div className="btns">
            <a className="btn btn-acc" href="#portfolio">
              <span className="play" aria-hidden />
              See my work
            </a>
            <a className="btn" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
        <div className="art">
          <svg className="lines" viewBox="0 0 70 60" aria-hidden>
            <path d="M20 30 10 10" />
            <path d="M34 26 44 4" />
            <path d="M46 38 64 28" />
          </svg>
          <div className="me">
            <Image src={site.photo.src} alt={site.photo.alt} width={600} height={600} priority sizes="(max-width: 600px) 200px, 330px" />
          </div>
          <svg className="puff" viewBox="0 0 90 50" aria-hidden>
            <g strokeWidth="2">
              <circle cx="22" cy="30" r="16" />
              <circle cx="44" cy="22" r="18" />
              <circle cx="66" cy="32" r="14" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}

function Path() {
  return (
    <section id="about" className="sec">
      <div className="wrap">
        <Reveal className="sh">
          <p className="kick">About me</p>
          <h2>
            My <span className="script">path</span>
          </h2>
          <p>{site.aboutIntro}</p>
        </Reveal>
        <Reveal className="cols">
          <div>
            <h3 className="ch">
              <i>
                <BriefcaseIcon />
              </i>
              Work
            </h3>
            {experience.map((r) => (
              <div key={`${r.org}-${r.period}`} className="ln">
                <span className="yr">{r.period}</span>
                <div>
                  <b>{r.title}</b>
                  <span className="org">{r.org}</span>
                </div>
                {r.current && <em className="badge">Current</em>}
              </div>
            ))}
          </div>
          <div>
            <h3 className="ch studies">
              <i>
                <CapIcon />
              </i>
              Studies
            </h3>
            {education.map((e) => (
              <div key={e.degree} className="ln">
                <span className="yr">{e.period}</span>
                <div>
                  <b>{e.degree}</b>
                  <span className="org">{e.school}</span>
                  {e.thesis && (
                    <p className="thesis">
                      <i>Thesis project</i>
                      {e.thesis}
                    </p>
                  )}
                </div>
              </div>
            ))}
            {certifications.map((c) => (
              <div key={c.name} className="ln">
                <span className="yr">{c.year}</span>
                <div>
                  <b>
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noopener" className="underline underline-offset-4">
                        {c.name}
                      </a>
                    ) : (
                      c.name
                    )}
                  </b>
                  <span className="org">{c.issuer}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="sec">
      <div className="wrap">
        <Reveal className="sh">
          <p className="kick">Services</p>
          <h2>
            What I can <span className="script">build</span>
          </h2>
          <p>{site.servicesIntro}</p>
        </Reveal>
        <div className="bento">
          {services.map((s, i) => (
            <Reveal key={s.title} className={`bc${i === 0 ? " big" : ""}`}>
              <span className="bic">
                <ServiceIcon name={s.icon} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <ul className="blg" aria-label="Tools">
                {s.tools.map((t) => (
                  <li key={t} className="lg" title={toolLabel(t)}>
                    <ToolLogo name={t} />
                    <span className="sr-only">{toolLabel(t)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal className="wrap">
        <div className="marq">
          <ul className="mt" aria-label="Tools I use">
            {/* The list twice, so the scroll loops without a gap. The copy is hidden from screen readers. */}
            {[0, 1].map((copy) =>
              tools.map((t) => (
                <li key={`${copy}-${t}`} className="mi" aria-hidden={copy === 1 ? "true" : undefined}>
                  <ToolLogo name={t} />
                  {toolLabel(t)}
                </li>
              )),
            )}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

type Folder = {
  key: string;
  label: string;
  title: string;
  blurb: string;
  stack: string[];
  href: string | null;
  cover: string | null;
  note: string | null;
};

function Portfolio() {
  const folders: Folder[] = [
    ...projects.map((p) => ({
      key: p.slug,
      label: `${p.kind} · ${p.year}`,
      title: p.title,
      blurb: p.summary,
      stack: [...new Set(p.stack.map(shortTag))].slice(0, 5),
      href: `/projects/${p.slug}/`,
      cover: publicFileExists(p.cover) ? p.cover : null,
      note: null,
    })),
    ...otherWork.map((w) => ({ key: w.title, label: w.label, title: w.title, blurb: w.blurb, stack: w.stack, href: null, cover: null, note: w.note })),
  ];

  return (
    <section id="portfolio" className="sec">
      <div className="wrap">
        <Reveal className="sh left">
          <p className="kick">Portfolio</p>
          <h2>
            Selected <span className="script">Work</span>
          </h2>
          <p>{site.portfolioIntro}</p>
        </Reveal>
        <div className="folders">
          {folders.map((f, i) => (
            // Colours go dark, light, accent, then around again.
            <article key={f.key} className={`folder c${i % 3}`} style={{ "--i": i } as CSSProperties}>
              <div className="ftab" aria-hidden>
                ✦ Project {String(i + 1).padStart(2, "0")}
              </div>
              <div className="fbody">
                <div>
                  <p className="date">{f.label}</p>
                  <h3>{f.href ? <Link href={f.href}>{f.title}</Link> : f.title}</h3>
                  <p>{f.blurb}</p>
                  <ul className="chips2" aria-label="Stack">
                    {f.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  {f.href && (
                    <Link className="vp" href={f.href}>
                      Read the case study →
                    </Link>
                  )}
                </div>
                {f.href && f.cover ? (
                  <Link href={f.href} className="shotwrap" style={{ "--tilt": i % 2 ? "-1.5deg" : "1.5deg" } as CSSProperties} tabIndex={-1} aria-hidden>
                    <span className="tape" />
                    <span className="tape r" />
                    <Image src={f.cover} alt="" width={1440} height={900} sizes="(max-width: 900px) 90vw, 560px" />
                  </Link>
                ) : (
                  <div className="lockart">
                    <LockIcon />
                    {f.note ?? "Screenshots coming soon"}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <div className="wrap">
      <Reveal>
        <section id="contact" className="contact">
          <div>
            <h2>
              Have a project <span className="script">in mind?</span>
            </h2>
            <p>{site.contactIntro}</p>
          </div>
          <div className="cl">
            <a className="mail" href={`mailto:${site.email}`}>
              <span>
                <MailIcon className="size-[18px] shrink-0" /> {site.email}
              </span>
              <span aria-hidden>→</span>
            </a>
            <a href={site.github} target="_blank" rel="me noopener">
              <span>
                <GitHubIcon /> GitHub
              </span>
              <span aria-hidden>↗</span>
            </a>
            <a href={site.linkedin} target="_blank" rel="me noopener">
              <span>
                <LinkedInIcon /> LinkedIn
              </span>
              <span aria-hidden>↗</span>
            </a>
          </div>
        </section>
      </Reveal>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Path />
      <Services />
      <Portfolio />
      <Contact />
    </>
  );
}
