import { activities } from "@/data/activities";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Activities() {
  return (
    <Section id="activities" index="06" title="Activities">
      <Reveal>
        <ul className="divide-y divide-border rounded-xl border border-border bg-surface">
          {activities.map((a) => (
            <li
              key={a.id}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-6 py-4 transition-colors hover:bg-surface-2"
            >
              <div>
                <p className="font-medium">{a.role}</p>
                <p className="text-sm text-muted">{a.organisation}</p>
              </div>
              {a.period && <p className="font-mono text-sm text-muted">{a.period}</p>}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}