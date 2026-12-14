"use client";

import { useState, type ComponentType, type SVGProps } from "react";
import {
  Award,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  FileDown,
  Mail,
} from "lucide-react";
import { profile, type SocialLink } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { useLocale } from "./LocaleContext";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const linkIcons: Record<SocialLink["id"], IconComponent> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  duolingo: Award,
  orcid: BookOpen,
};

export function Footer() {
  const { locale, t } = useLocale();
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 3000);
    } catch {
      setCopyStatus("failed");
      window.setTimeout(() => setCopyStatus("idle"), 5000);
    }
  };

  return (
    <footer id="contact" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-sm bg-brand" aria-hidden="true" />
              <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                {t.footer.heading}
              </h2>
            </div>
            <p className="mt-3 max-w-lg text-base text-text-secondary">{t.footer.subtitle}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-brand-on transition-colors hover:bg-brand-hover cursor-pointer"
              >
                {copyStatus === "copied" ? (
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {copyStatus === "copied" ? t.footer.emailCopied : t.footer.copyEmail}
                </span>
              </button>

              <a
                href={profile.cvPath}
                download
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-border-strong bg-bg px-5 py-2.5 text-sm font-bold text-text-primary transition-colors hover:border-brand hover:text-brand"
              >
                <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.footer.downloadCv}</span>
              </a>
            </div>

            <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary">
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{profile.email}</span>
            </p>

            <div role="status" aria-live="polite" className="mt-2 min-h-5 text-xs font-semibold">
              {copyStatus === "copied" && (
                <span className="text-emerald-text">{t.footer.emailCopied}</span>
              )}
              {copyStatus === "failed" && (
                <span className="text-gold-text">{t.footer.emailCopyFailed}</span>
              )}
            </div>
          </div>

          <nav aria-label={t.footer.linksAriaLabel}>
            <ul role="list" className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-1">
              {profile.links.map((item) => {
                const Icon = linkIcons[item.id];
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-surface flex min-h-12 items-center justify-between gap-3 rounded-xl border border-border bg-bg px-4 py-3 transition-colors hover:border-brand"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                        <span>
                          <span className="block text-sm font-bold text-text-primary underline decoration-1 underline-offset-4">
                            {item.label}
                          </span>
                          <span className="block text-xs text-text-secondary">
                            {item.description[locale]}
                          </span>
                        </span>
                      </span>
                      <ExternalLink className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-text-secondary sm:flex-row sm:items-end">
          <div className="space-y-1">
            <p>{t.footer.builtIn}</p>
            <p className="font-medium text-text-primary">{t.footer.aiAttribution}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono">
            <a
              href={profile.humansPath}
              className="text-brand underline decoration-1 underline-offset-4 hover:text-brand-hover hover:decoration-2"
            >
              humans.txt
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={profile.agentsPath}
              className="text-brand underline decoration-1 underline-offset-4 hover:text-brand-hover hover:decoration-2"
            >
              agents.txt
            </a>
            <span aria-hidden="true">·</span>
            <span>© 2026 {t.footer.rights}</span>
          </div>
        </div>
      </div>

      <div className="br-accent-bar h-1 w-full" aria-hidden="true" />
    </footer>
  );
}
