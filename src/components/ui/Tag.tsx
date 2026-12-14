export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-foreground">
      {children}
    </span>
  );
}