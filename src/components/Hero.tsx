"use client";

import { ArrowDownRight, Award, ExternalLink, FileDown, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { useLocale } from "./LocaleContext";
import { Avatar3D } from "./Avatar3D";

export function Hero() {
  const { t } = useLocale();

  const quickLinks = [
    {
      href: "https://github.com/Stuepp",
      label: "GitHub",
      icon: GitHubIcon,
    },
    {
      href: "https://www.linkedin.com/in/arthur-henrique-cavalcanti/",
      label: "LinkedIn",
      icon: LinkedInIcon,
    },
    {
      href: profile.duolingoCertUrl,
      label: "Duolingo English Test",
      icon: Award,
    },
  ];

  return (
    <section id="top" className="mx-auto max-w-5xl px-4 pt-12 pb-14 sm:px-6 md:pt-16 md:pb-20">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.85fr] lg:gap-12">
        <div className="flex flex-col items-start gap-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-border bg-emerald-bg px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-text">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.hero.availabilityBadge}</span>
          </p>

          <h1
            id="main-content"
            tabIndex={-1}
            className="text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl md:text-5xl focus:outline-none"
          >
            {t.hero.greeting}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {t.hero.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-brand-on transition-colors hover:bg-brand-hover"
            >
              <span>{t.hero.ctaProjects}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={profile.cvPath}
              download
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-border-strong bg-surface px-5 py-2.5 text-sm font-bold text-text-primary transition-colors hover:border-brand hover:bg-surface-subtle hover:text-brand"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>{t.hero.ctaCv}</span>
            </a>
          </div>

          <ul role="list" className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-brand underline decoration-1 underline-offset-4 hover:text-brand-hover hover:decoration-2"
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex justify-center lg:justify-end">
          <Avatar3D />
        </div>
      </div>
    </section>
  );
}
