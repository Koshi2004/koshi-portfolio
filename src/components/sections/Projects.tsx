import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { Section } from "@/components/ui/Section";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <Section id="projects" index="03" title="Projects">
      <ProjectsExplorer projects={projects} />
    </Section>
  );
}