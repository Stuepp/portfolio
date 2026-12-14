"use client";

import { Code2, ExternalLink, FlaskConical, Rocket } from "lucide-react";
import { projects, type ProjectCategory } from "@/data/projects";
import { GitHubIcon } from "./BrandIcons";
import { useLocale } from "./LocaleContext";

function CategoryBadge({ category }: { category: ProjectCategory }) {
  const { t } = useLocale();

  if (category === "production") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-border bg-emerald-bg px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-text">
        <Rocket className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{t.projects.caseStudyBadge}</span>
      </span>
    );
  }

  if (category === "research") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-border bg-gold-bg px-2.5 py-0.5 font-mono text-xs font-semibold text-gold-text">
        <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{t.projects.researchBadge}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand bg-brand-tint px-2.5 py-0.5 font-mono text-xs font-semibold text-brand-tint-text">
      <Code2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{t.projects.openSourceBadge}</span>
    </span>
  );
}

export function Projects() {
  const { locale, t } = useLocale();

  return (
    <section id="projects" className="border-t border-border py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-sm bg-brand" aria-hidden="true" />
          <h2 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
            {t.projects.heading}
          </h2>
        </div>
        <p className="mt-2 text-base text-text-secondary">{t.projects.subtitle}</p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => {
            const title = project.title[locale];
            return (
              <article
                key={project.id}
                className="card-surface flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CategoryBadge category={project.category} />
                    <span className="font-mono text-xs font-semibold text-text-secondary">
                      {project.period[locale]}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-text-primary">
                    {title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {project.summary[locale]}
                  </p>

                  <p className="mt-3 border-l-2 border-gold-accent pl-3 text-sm font-medium text-text-primary">
                    {project.impact[locale]}
                  </p>
                </div>

                <div className="mt-6">
                  <ul role="list" className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-border bg-surface-subtle px-2.5 py-1 font-mono text-xs font-medium text-text-primary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {(project.liveUrl || project.repoUrl) && (
                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1.5 text-sm font-bold text-brand underline decoration-1 underline-offset-4 hover:text-brand-hover hover:decoration-2"
                        >
                          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            {project.liveLabel ? project.liveLabel[locale] : t.projects.liveDemo}
                            <span className="visually-hidden"> — {title}</span>
                          </span>
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1.5 text-sm font-bold text-brand underline decoration-1 underline-offset-4 hover:text-brand-hover hover:decoration-2"
                        >
                          <GitHubIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            {t.projects.sourceCode}
                            <span className="visually-hidden"> — {title}</span>
                          </span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
