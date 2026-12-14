import { ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/types";
import { ProjectVisual } from "./ProjectVisual";

const MAX_TAGS = 5;

const iconLink =
  "inline-flex size-10 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-accent hover:text-foreground";

type Props = { project: Project; onOpen: (project: Project) => void };

export function ProjectCard({ project, onOpen }: Props) {
  const extra = project.tech.length - MAX_TAGS;

  return (
    <article
      onClick={() => onOpen(project)}
      className="card-hover group flex h-full cursor-pointer flex-col rounded-xl border border-border bg-surface p-5"
    >
      <div className="overflow-hidden rounded-lg [&>*]:transition-transform [&>*]:duration-500 group-hover:[&>*]:scale-105">
        <ProjectVisual project={project} />
      </div>

      <div className="mt-5">
        {project.label && (
          <p className="mb-1 font-mono text-xs text-muted">{project.label}</p>
        )}
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold leading-snug">{project.title}</h3>
          {project.status === "in-progress" && (
            <span className="shrink-0 rounded-full border border-accent/50 px-2.5 py-0.5 font-mono text-xs text-accent">
              In Progress
            </span>
          )}
        </div>
      </div>

      <p className="mt-2 line-clamp-3 text-sm text-muted">{project.description}</p>

      {project.tech.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.slice(0, MAX_TAGS).map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
          {extra > 0 && (
            <li>
              <Tag>{`+${extra} more`}</Tag>
            </li>
          )}
        </ul>
      )}

      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        {/* The click bubbles up to the card, so keyboard users get the same action */}
        <button
          type="button"
          aria-label={`View details: ${project.title}`}
          className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-accent hover:underline"
        >
          View details
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>

        <div className="flex gap-2">
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${project.title} on GitHub (opens in a new tab)`}
              className={iconLink}
            >
              <GithubIcon className="size-4" />
            </a>
          )}
          {project.links?.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${project.title} live demo (opens in a new tab)`}
              className={iconLink}
            >
              <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}