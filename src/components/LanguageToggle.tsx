"use client";

import { useLocale } from "./LocaleContext";

export function LanguageToggle() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      role="group"
      aria-label={t.language.groupLabel}
      className="inline-flex items-center rounded-lg border border-border-strong bg-surface p-0.5 font-mono text-xs"
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        aria-label={t.language.switchToEn}
        className={`min-h-8 rounded-md px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
          locale === "en"
            ? "bg-brand text-brand-on underline decoration-2 underline-offset-4"
            : "text-text-secondary hover:bg-surface-subtle hover:text-text-primary"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("pt-BR")}
        aria-pressed={locale === "pt-BR"}
        aria-label={t.language.switchToPt}
        className={`min-h-8 rounded-md px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
          locale === "pt-BR"
            ? "bg-brand text-brand-on underline decoration-2 underline-offset-4"
            : "text-text-secondary hover:bg-surface-subtle hover:text-text-primary"
        }`}
      >
        PT-BR
      </button>
    </div>
  );
}
