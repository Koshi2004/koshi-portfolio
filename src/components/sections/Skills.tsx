import { Brain, Code, Database, Server, Wrench } from "lucide-react";
import { skillGroups, type SkillGroup } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";

const icons: Record<SkillGroup["icon"], typeof Code> = {
  code: Code,
  brain: Brain,
  server: Server,
  database: Database,
  wrench: Wrench,
};

export function Skills() {
  return (
    <Section id="skills" index="02" title="Technical Skills">
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon];
          return (
            <li key={group.id}>
              <Reveal delay={i * 0.05} className="h-full">
                <article className="card-hover group h-full rounded-xl border border-border bg-surface p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-surface-2 text-accent transition-transform group-hover:scale-110">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-semibold">{group.title}</h3>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li key={skill}>
                        <Tag>{skill}</Tag>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}