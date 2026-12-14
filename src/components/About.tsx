"use client";

import { Award, Briefcase, ExternalLink, GraduationCap, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { useLocale } from "./LocaleContext";

export function About() {
  const { locale, t } = useLocale();

  const facts = [
    {
      label: t.about.locationLabel,
      value: profile.location[locale],
      icon: MapPin,
    },
    {
      label: t.about.roleLabel,
      value: profile.currentRole[locale],
      icon: Briefcase,
    },
    {
      label: t.about.educationLabel,
      value: profile.educationShort[locale],
      icon: GraduationCap,
    },
  ];

  return (
    <section
      id="about"
      className="border-t border-border bg-surface/50 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-sm bg-gold-accent" aria-hidden="true" />
          <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
            {t.about.heading}
          </h2>
        </div>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
          {t.about.summary}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {facts.map((fact) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.label}
                className="card-surface flex items-start gap-3 rounded-2xl border border-border bg-surface p-4"
              >
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/30 bg-brand-tint text-brand-tint-text">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-secondary">
                    {fact.label}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-text-primary">{fact.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Verified Duolingo English Test Credential */}
        <div className="card-surface mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-gold-border bg-gold-bg/60 p-4 sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-border bg-surface text-gold-text">
              <Award className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-text-primary">{t.about.englishBadgeTitle}</p>
              <p className="text-sm text-text-secondary">{t.about.englishBadgeSub}</p>
            </div>
          </div>

          <a
            href={profile.duolingoCertUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-sm font-bold text-brand underline decoration-1 underline-offset-4 hover:border-brand hover:text-brand-hover"
          >
            <span>{t.about.englishVerifyCta}</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
