"use client";

import { useState } from "react";
import { Menu, Terminal, X } from "lucide-react";
import { profile } from "@/data/profile";
import { useLocale } from "./LocaleContext";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const { t } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#projects", label: t.nav.projects },
    { href: "#experience", label: t.nav.experience },
    { href: "#stack", label: t.nav.stack },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-brand-on shadow-md"
      >
        {t.skipToContent}
      </a>

      {/* Subtle Brazilian tricolor identity stripe */}
      <div className="br-accent-bar h-1 w-full" aria-hidden="true" />

      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="inline-flex min-h-10 items-center gap-2 font-mono text-base font-bold tracking-tight text-text-primary hover:text-brand"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-brand bg-brand-tint text-brand-tint-text">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>{profile.handle}</span>
        </a>

        <nav aria-label={t.nav.ariaLabel} className="hidden items-center gap-6 md:flex">
          <ul role="list" className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-10 items-center text-sm font-semibold text-text-secondary underline-offset-4 hover:text-brand hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-border-strong bg-surface text-text-primary hover:bg-surface-subtle md:hidden cursor-pointer"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label={t.nav.ariaLabel}
          className="border-t border-border bg-surface px-4 py-3 md:hidden"
        >
          <ul role="list" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center rounded-lg px-3 text-base font-semibold text-text-primary underline-offset-4 hover:bg-surface-subtle hover:text-brand hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
