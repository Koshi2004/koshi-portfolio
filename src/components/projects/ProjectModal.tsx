"use client";

import { useEffect, useRef } from "react";
import { Check, ExternalLink, Minus, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/types";
import { ProjectVisual } from "./ProjectVisual";

type Props = { project: Project; onClose: () => void };

function Heading({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-3 font-mono text-sm text-accent">{`// ${children}`}</h3>;
}

export function ProjectModal({ project, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = `project-title-${project.slug}`;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();

    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, []);

  const { links } = project;
  const hasLinks = Boolean(links?.github || links?.demo);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="m-auto max-h-[88svh] w-[min(44rem,calc(100%-2rem))] overflow-y-auto rounded-2xl border border-border bg-surface p-0 text-foreground backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div>
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-surface p-6">
          <div>
            {project.label && (
              <p className="mb-1 font-mono text-xs text-muted">{project.label}</p>
            )}
            <h2 id={titleId} className="text-xl font-semibold leading-snug">
              {project.title}
            </h2>
            {project.status === "in-progress" && (
              <p className="mt-1 font-mono text-xs text-accent">In Progress</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close project details"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:text-foreground"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-8 p-6">
          <ProjectVisual project={project} />

          <section>
            <Heading>overview</Heading>
            <p className="text-muted">{project.description}</p>
          </section>

          {project.contributions && (
            <section>
              <Heading>my contribution</Heading>
              <ul className="list-disc space-y-2 pl-5 text-muted marker:text-accent">
                {project.contributions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </section>
          )}

          {(project.completed || project.notCompleted) && (
            <section>
              <Heading>scope</Heading>
              <div className="grid gap-6 sm:grid-cols-2">
                {project.completed && (
                  <div>
                    <p className="mb-2 text-sm font-medium">Completed</p>
                    <ul className="space-y-1.5 text-sm text-muted">
                      {project.completed.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {project.notCompleted && (
                  <div>
                    <p className="mb-2 text-sm font-medium">Not completed</p>
                    <ul className="space-y-1.5 text-sm text-muted">
                      {project.notCompleted.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Minus className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {project.tech.length > 0 && (
            <section>
              <Heading>technologies</Heading>
              <ul className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <Heading>links</Heading>
            {hasLinks ? (
              <div className="flex flex-wrap gap-3">
                {links?.demo && (
                  <Button href={links.demo} external>
                    <ExternalLink className="size-4" aria-hidden="true" /> Live demo
                  </Button>
                )}
                {links?.github && (
                  <Button href={links.github} external variant="secondary">
                    <GithubIcon className="size-4" /> View on GitHub
                  </Button>
                )}
              </div>
            ) : (
              <p className="text-sm text-muted">No public links available yet.</p>
            )}
          </section>
        </div>
      </div>
    </dialog>
  );
}