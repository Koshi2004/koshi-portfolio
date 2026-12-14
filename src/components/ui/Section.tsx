import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  index: string; // "01", "02", ...
  title: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({ id, index, title, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("mx-auto w-full max-w-6xl px-6 py-20 sm:py-28", className)}
    >
      <header className="mb-10">
        <p className="font-mono text-sm text-accent">{`// ${index} ${id}`}</p>
        <h2
          id={`${id}-heading`}
          className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          {title}
        </h2>
      </header>
      {children}
    </section>
  );
}