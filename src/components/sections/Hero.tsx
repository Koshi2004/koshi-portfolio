import { ArrowRight, Download, Mail } from "lucide-react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { HeroVisual } from "./HeroVisual";

const socialLink =
  "inline-flex size-11 items-center justify-center rounded-lg border border-border bg-surface text-muted transition duration-300 hover:border-accent hover:text-foreground hover:shadow-lg motion-safe:hover:-translate-y-1";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative flex min-h-svh items-center overflow-hidden pb-16 pt-24"
    >
      {/* Decorative background: faint dot grid + soft glow */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-accent-solid/15 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="font-mono text-sm text-accent">{"// hello, I'm"}</p>
          <h1
            id="home-heading"
            className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {site.name}
          </h1>
          <p className="mt-4 text-lg font-medium sm:text-xl">{site.role}</p>
          <p className="mt-1 text-lg text-muted sm:text-xl">{site.focus}</p>
          <p className="mt-6 max-w-xl text-muted">{site.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#projects">
                Explore Projects <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />            </Button>
            <Button href="#contact" variant="secondary">
              <Mail className="size-4" aria-hidden="true" /> Contact Me
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className={socialLink}
            >
              <GithubIcon className="size-5" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className={socialLink}
            >
              <LinkedinIcon className="size-5" />
            </a>
            {site.cv && (
              <a
                href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${site.cv}`}
                download
                className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium transition duration-300 hover:border-accent hover:shadow-lg motion-safe:hover:-translate-y-1"
              >
              <Download className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" /> Download CV
              </a>
            )}
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}