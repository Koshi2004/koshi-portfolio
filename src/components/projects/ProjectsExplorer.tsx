"use client";

import { useMemo, useState } from "react";
import { categoryLabels, categoryOrder } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { Category, Project } from "@/types";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

type Filter = "all" | Category;

const chip =
  "inline-flex min-h-10 items-center rounded-full border px-4 text-sm transition-colors";

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const available = useMemo(
    () => categoryOrder.filter((c) => projects.some((p) => p.categories.includes(c))),
    [projects],
  );

  const visible =
    filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
          className={cn(
            chip,
            filter === "all"
              ? "border-accent-solid bg-accent-solid text-on-accent"
              : "border-border bg-surface text-muted hover:text-foreground",
          )}
        >
          All
        </button>
        {available.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={cn(
              chip,
              filter === c
                ? "border-accent-solid bg-accent-solid text-on-accent"
                : "border-border bg-surface text-muted hover:text-foreground",
            )}
          >
            {categoryLabels[c]}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {`Showing ${visible.length} ${visible.length === 1 ? "project" : "projects"}`}
      </p>

      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} onOpen={setSelected} />
          </li>
        ))}
      </ul>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}