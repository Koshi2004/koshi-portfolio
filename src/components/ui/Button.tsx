import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
  children: React.ReactNode;
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition-colors";

const variants = {
  primary: "bg-accent-solid text-on-accent hover:brightness-110",
  secondary: "border border-border bg-surface text-foreground hover:border-accent",
};

export function Button({
  href,
  variant = "primary",
  external = false,
  className,
  children,
}: ButtonProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(base, variants[variant], className)}
    >
      {children}
    </a>
  );
}