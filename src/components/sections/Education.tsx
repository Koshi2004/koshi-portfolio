import { education } from "@/data/education";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Education() {
  return (
    <Section id="education" index="04" title="Education">
      <ol className="relative ml-2 border-l border-border">
        {education.map((entry, i) => (
          <li key={entry.id} className="relative pb-10 pl-8 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute -left-[5.5px] top-2 size-2.5 rounded-full bg-accent-solid ring-4 ring-background"
            />
            <Reveal delay={i * 0.05}>
              <article className="card-hover rounded-xl border border-border bg-surface p-6">
                {entry.period && (
                  <p className="font-mono text-xs text-accent">{entry.period}</p>
                )}
                <h3 className="mt-1 font-semibold leading-snug">{entry.title}</h3>
                {entry.institution && (
                  <p className="mt-1 text-sm text-muted">{entry.institution}</p>
                )}
                {entry.details.length > 0 && (
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-accent">
                    {entry.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}