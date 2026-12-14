"use client";

import { Briefcase, GraduationCap } from "lucide-react";
import { educationEntries, workExperience, type TimelineEntry } from "@/data/experience";
import { useLocale } from "./LocaleContext";

function TimelineList({ entries }: { entries: TimelineEntry[] }) {
  const { locale } = useLocale();

  return (
    <ol role="list" className="relative space-y-6 border-l-2 border-border-strong pl-6">
      {entries.map((entry) => (
        <li key={entry.id} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-brand bg-bg"
          />
          <div className="card-surface rounded-2xl border border-border bg-surface p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-base font-bold text-text-primary">{entry.role[locale]}</h4>
              <span className="font-mono text-xs font-semibold text-text-secondary">
                {entry.period[locale]}
              </span>
            </div>
            <p className="mt-1 text-sm font-semibold text-brand">
              {entry.organization[locale]} ·{" "}
              <span className="font-normal text-text-secondary">{entry.location[locale]}</span>
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-text-secondary">
              {entry.highlights.map((highlight, idx) => (
                <li key={idx}>{highlight[locale]}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  const { t } = useLocale();

  return (
    <section id="experience" className="border-t border-border bg-surface/50 py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-sm bg-emerald-accent" aria-hidden="true" />
          <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
            {t.experience.heading}
          </h2>
        </div>
        <p className="mt-2 text-base text-text-secondary">{t.experience.subtitle}</p>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-text-primary">
              <Briefcase className="h-5 w-5 text-brand" aria-hidden="true" />
              <span>{t.experience.workHeading}</span>
            </h3>
            <TimelineList entries={workExperience} />
          </div>

          <div>
            <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-text-primary">
              <GraduationCap className="h-5 w-5 text-gold-accent" aria-hidden="true" />
              <span>{t.experience.educationHeading}</span>
            </h3>
            <TimelineList entries={educationEntries} />
          </div>
        </div>
      </div>
    </section>
  );
}
