"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useLocale } from "./LocaleContext";

const STORAGE_KEY = "color-scheme";

function applySchemeMeta(value: string | null) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) return;
  meta.content = value === "light" || value === "dark" ? value : "light dark";
}

function getSystemScheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getRenderedScheme(): "light" | "dark" {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta?.content === "light" || meta?.content === "dark") {
    return meta.content;
  }
  return getSystemScheme();
}

export function ThemeToggle() {
  const { t } = useLocale();

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        applySchemeMeta(event.newValue);
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const handleToggle = () => {
    const rendered = getRenderedScheme();
    const target: "light" | "dark" = rendered === "dark" ? "light" : "dark";
    const system = getSystemScheme();

    if (target === system) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      applySchemeMeta(null);
    } else {
      try {
        window.localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage errors
      }
      applySchemeMeta(target);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-border-strong bg-surface px-2.5 text-text-primary transition-colors hover:bg-surface-subtle cursor-pointer"
    >
      <span className="theme-icon-light items-center gap-1.5">
        <Sun className="h-4 w-4 text-gold-accent" aria-hidden="true" />
        <span className="visually-hidden">{t.theme.switchToLight}</span>
      </span>
      <span className="theme-icon-dark items-center gap-1.5">
        <Moon className="h-4 w-4 text-brand" aria-hidden="true" />
        <span className="visually-hidden">{t.theme.switchToDark}</span>
      </span>
    </button>
  );
}
