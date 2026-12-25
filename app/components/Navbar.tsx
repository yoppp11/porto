"use client";

import { useEffect, useRef, useState } from "react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/20 bg-paper">
      <div className="relative mx-auto flex h-16 w-full max-w-[86rem] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center font-display text-xl font-semibold tracking-tight"
        >
          Yofi Nurkolifah
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-sm text-ink-soft underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-accent"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-end text-sm font-medium md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className={`absolute inset-x-0 top-full border-y border-ink/20 bg-paper md:hidden ${
            menuOpen ? "block" : "hidden"
          }`}
        >
          <ul className="mx-auto w-full max-w-[86rem] px-5 sm:px-8">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-ink/10 last:border-b-0">
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-14 items-center font-display text-2xl"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
