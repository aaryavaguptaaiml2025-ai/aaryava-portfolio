import { cn } from "@/lib/utils";

type Props = {
  index: string;
  label: string;
  className?: string;
};

/**
 * Chapter marker for each section. The numbering is meaningful here —
 * it reflects the deliberate narrative order (who -> why -> what -> proof -> growth -> contact),
 * not decoration.
 */
export function Eyebrow({ index, label, className }: Props) {
  return (
    <div className={cn("flex items-center gap-3 font-mono text-xs tracking-wider text-text-faint", className)}>
      <span className="text-accent">{index}</span>
      <span className="h-px w-8 bg-border" aria-hidden="true" />
      <span className="uppercase">{label}</span>
    </div>
  );
}
