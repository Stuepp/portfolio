"use client";

import { Cpu, Globe, Wrench } from "lucide-react";
import { profile } from "@/data/profile";
import { useLocale } from "./LocaleContext";

const groupIcons: Record<string, typeof Globe> = {
  web: Globe,
  "data-ai": Cpu,
  tools: Wrench,
};

export function Stack() {
  const { locale, t } = useLocale();

  return (
    <section id="stack" className="border-t border-border py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-sm bg-gold-accent" aria-hidden="true" />
          <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
            {t.stack.heading}
          </h2>
        </div>
        <p className="mt-2 text-base text-text-secondary">{t.stack.subtitle}</p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {profile.stackGroups.map((group) => {
            const Icon = groupIcons[group.id] ?? Globe;
            return (
              <div
                key={group.id}
                className="card-surface rounded-2xl border border-border bg-surface p-5"
              >
                <h3 className="flex items-center gap-2 text-base font-bold text-text-primary">
                  <Icon className="h-4 w-4 text-brand" aria-hidden="true" />
                  <span>{group.title[locale]}</span>
                </h3>
                <ul role="list" className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-border bg-surface-subtle px-3 py-1.5 font-mono text-xs font-semibold text-text-primary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
