import { Award } from "lucide-react";
import { certifications } from "@/data/certifications";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Certifications() {
  return (
    <Section id="certifications" index="07" title="Certifications">
      <ul className="grid gap-5 sm:grid-cols-2">
        {certifications.map((c, i) => (
          <li key={c.id}>
            <Reveal delay={i * 0.05} className="h-full">
              <article className="flex h-full items-start gap-4 rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-accent">
                  <Award className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}