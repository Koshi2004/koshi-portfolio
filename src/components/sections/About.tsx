import { about } from "@/data/about";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";

export function About() {
  return (
    <Section id="about" index="01" title="About Me">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <p className="max-w-prose text-lg leading-relaxed text-muted">{about.paragraph}</p>

          <h3 className="mt-8 font-mono text-sm text-accent">{"// currently interested in"}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {about.interests.map((interest) => (
              <li
                key={interest}
                className="transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none"
              >
                <Tag>{interest}</Tag>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="card-hover rounded-xl border border-border bg-surface p-6">
            {about.facts.map((fact, i) => (
              <div
                key={fact.label}
                className={`transition-transform duration-300 hover:translate-x-1 motion-reduce:transform-none ${
                  i > 0 ? "mt-4 border-t border-border pt-4" : ""
                }`}
              >
                <dt className="font-mono text-xs text-muted">{fact.label}</dt>
                <dd className="mt-1 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}