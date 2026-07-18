import { cn } from "@/lib/utils";

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-base-alt px-3 py-1 font-mono text-xs text-text-muted transition-colors duration-200 hover:border-accent/40 hover:text-text",
        className,
      )}
    >
      {children}
    </span>
  );
}
