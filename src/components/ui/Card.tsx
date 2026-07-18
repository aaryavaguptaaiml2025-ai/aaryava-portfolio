import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  glass?: boolean;
  hoverLift?: boolean;
  delay?: number;
};

export function Card({ children, className, glass = false, hoverLift = true, delay = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={hoverLift ? { y: -4 } : undefined}
      className={cn(
        "rounded-card border border-border bg-surface p-6 shadow-[0_1px_0_0_rgba(255,255,255,0.03)_inset] transition-colors duration-300",
        glass && "bg-surface/60 backdrop-blur-xl",
        hoverLift && "hover:border-[#3a3a3a]",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
