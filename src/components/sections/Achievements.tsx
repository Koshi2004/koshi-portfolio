import { Award, Calculator, GraduationCap, Rocket } from "lucide-react";
import { achievements, type AchievementIcon } from "@/data/achievements";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const icons: Record<AchievementIcon, typeof Award> = {
  award: Award,
  graduation: GraduationCap,
  calculator: Calculator,
  rocket: Rocket,
};

export function Achievements() {
  return (
    <Section id="achievements" index="05" title="Achievements">
      <ul className="grid gap-5 md:grid-cols-2">
        {achievements.map((item, i) => {
          const Icon = icons[item.icon];
          return (
            <li key={item.id}>
              <Reveal delay={i * 0.05} className="h-full">
                <article className="card-hover group flex h-full gap-4 rounded-xl border border-border bg-surface p-6">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-accent transition-transform group-hover:scale-110">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold leading-snug">{item.title}</h3>
                    {item.meta && (
                      <p className="mt-1 font-mono text-xs text-accent">{item.meta}</p>
                    )}
                    {item.description && (
                      <p className="mt-2 text-sm text-muted">{item.description}</p>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}