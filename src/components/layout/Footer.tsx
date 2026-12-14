import { cacheLife } from "next/cache";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { site } from "@/data/site";

const iconLink =
  "inline-flex size-10 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-accent hover:text-foreground";

// "use cache" lets Next.js compute this once and reuse it,
// so reading the current date is allowed during prerendering.
async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-8 sm:flex-row">
        <div className="text-center sm:text-left">
          <a href="#home" className="font-mono text-lg font-semibold tracking-tight">
            {site.initials}
            <span className="text-accent">.</span>
          </a>
          <p className="mt-1 text-sm text-muted">
            © {year} {site.name}
          </p>
        </div>

        <div className="flex gap-3">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className={iconLink}
          >
            <GithubIcon className="size-5" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className={iconLink}
          >
            <LinkedinIcon className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}