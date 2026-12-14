import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";

const channels = [
  {
    id: "email",
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    external: false,
    Icon: Mail,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "Koshika Rakumar",
    href: site.linkedin,
    external: true,
    Icon: LinkedinIcon,
  },
  {
    id: "github",
    label: "GitHub",
    value: "Koshi2004",
    href: site.github,
    external: true,
    Icon: GithubIcon,
  },
];

export function Contact() {
  return (
    <Section id="contact" index="08" title="Contact">
      <Reveal>
        <p className="max-w-prose text-lg text-muted">
          I'm always happy to talk about projects, ideas, or opportunities to learn and
          build. The best way to reach me is by email or LinkedIn.
        </p>
      </Reveal>

      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {channels.map(({ id, label, value, href, external, Icon }, i) => (
          <li key={id}>
            <Reveal delay={i * 0.05} className="h-full">
              <a
                href={href}
                {...(external
                  ? {
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": `${label}: ${value} (opens in a new tab)`,
                    }
                  : { "aria-label": `${label}: ${value}` })}
                className="group flex h-full items-center gap-4 rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-accent">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-xs text-muted">{label}</span>
                  <span className="mt-0.5 block truncate font-medium">{value}</span>
                </span>
                <ArrowUpRight
                  className="size-4 shrink-0 text-muted transition-colors group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    <Reveal className="mt-10">
        <ContactForm />
        </Reveal>
    </Section>
  );
}