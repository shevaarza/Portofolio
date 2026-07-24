"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { profile } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed top-1 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <nav
        className={`mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between rounded-2xl transition-all duration-300 ${
          scrolled
            ? "bg-white/70 dark:bg-[#0B1B2E]/70 backdrop-blur-md shadow-[0_4px_30px_-10px_rgba(14,165,233,0.35)] border border-white/60 dark:border-white/10 py-2"
            : "py-2"
        }`}
      >
        <a
          href="#top"
          className="font-display font-semibold text-ink dark:text-cloud text-lg tracking-tight"
        >
          Sheva<span className="text-sky-deep">Arza</span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-ink/70 dark:text-cloud/70 hover:text-sky-deep dark:hover:text-sky-mid transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="text-sm font-medium px-4 py-2 rounded-full bg-sky-deep text-white hover:bg-ink transition-colors"
          >
            Let&apos;s Talk
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="w-9 h-9 flex items-center justify-center rounded-full border border-sky-mid/50 dark:border-sky-deep/40"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden mx-4 mt-2 rounded-2xl bg-white/95 dark:bg-[#0B1B2E]/95 backdrop-blur-md shadow-xl border border-white/60 dark:border-white/10 p-6 animate-fade-in">
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-base text-ink dark:text-cloud hover:text-sky-deep transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${profile.email}`}
            className="mt-5 inline-flex w-full justify-center text-sm font-medium px-4 py-2.5 rounded-full bg-sky-deep text-white"
          >
            Email me
          </a>
        </div>
      )}
    </header>
  );
}
