import type { ReactNode, ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type BaseProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  icon?: ReactNode;
};

type AnchorProps = BaseProps & ComponentPropsWithoutRef<"a"> & { href: string };
type ButtonElProps = BaseProps & ComponentPropsWithoutRef<"button"> & { href?: undefined };

type Props = AnchorProps | ButtonElProps;

export function Button({ children, variant = "primary", className, icon, ...props }: Props) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ease-out";

  const variants = {
    primary: "bg-text text-base hover:bg-accent hover:text-white hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_rgba(59,130,246,0.5)]",
    secondary: "border border-border bg-surface text-text hover:border-accent/50 hover:-translate-y-0.5 hover:bg-surface-high",
    ghost: "text-text-muted hover:text-text",
  };

  const classes = cn(base, variants[variant], className);

  if ("href" in props && props.href) {
    return (
      <a className={classes} {...(props as AnchorProps)}>
        {children}
        {icon && <span className="transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>}
      </a>
    );
  }

  return (
    <button className={classes} {...(props as ButtonElProps)}>
      {children}
      {icon && <span className="transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>}
    </button>
  );
}
