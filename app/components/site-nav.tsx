"use client";

import { useEffect, useState } from "react";

const items = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "twin", label: "Ask AI" },
  { id: "contact", label: "Contact" },
];

export default function SiteNav() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="nav-bar">
        <a className="nav-mark" href="#top" aria-label="Amitoz Jatana — back to top" onClick={() => setOpen(false)}>
          <span className="nav-monogram">AJ</span>
          <span className="nav-name">Amitoz Jatana</span>
        </a>
        <nav aria-label="Primary" className="nav-links">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "is-active" : undefined}
              aria-current={active === item.id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="/amitoz_resume.pdf" target="_blank" rel="noreferrer">
          Résumé <span aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span /><span />
        </button>
      </div>
      <nav id="mobile-menu" className="nav-sheet" aria-label="Mobile" hidden={!open}>
        {items.map((item, i) => (
          <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)} style={{ "--i": i } as React.CSSProperties}>
            <span>0{i + 1}</span>{item.label}
          </a>
        ))}
        <a href="/amitoz_resume.pdf" target="_blank" rel="noreferrer" style={{ "--i": items.length } as React.CSSProperties}>
          <span>↗</span>Résumé
        </a>
      </nav>
    </header>
  );
}
