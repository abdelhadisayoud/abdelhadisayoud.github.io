"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { MenuIcon } from "./icons";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

export function SiteHeader() {
  const home = usePathname() === "/";
  const [active, setActive] = useState(home ? "top" : "portfolio");
  const [open, setOpen] = useState(false);

  // Highlights the section currently in the middle of the screen.
  useEffect(() => {
    if (!home) return;
    const sections = nav.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [home]);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const href = (id: string) => (id === "top" ? "/" : `/#${id}`);
  const links = nav.map((n) => (
    <Link key={n.id} href={href(n.id)} aria-current={active === n.id ? "true" : undefined} onClick={() => setOpen(false)}>
      {n.label}
    </Link>
  ));

  return (
    <header className="wrap">
      <div className="topnav">
        <Link href="/" className="logo" aria-label={`${site.name}, home`}>
          {site.shortName}
          <span>.</span>
        </Link>
        <nav aria-label="Main" className="pills">
          {links}
        </nav>
        <div className="navr">
          <ThemeToggle />
          <Link className="btn btn-ink" href="/#contact">
            <span className="play" aria-hidden />
            Contact me
          </Link>
          <button
            type="button"
            className="iconbtn menubtn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
        <nav id="mobile-menu" aria-label="Main, mobile" className="mobilemenu" data-open={open}>
          {links}
          <Link className="btn btn-ink" href="/#contact" onClick={() => setOpen(false)}>
            <span className="play" aria-hidden />
            Contact me
          </Link>
        </nav>
      </div>
    </header>
  );
}
