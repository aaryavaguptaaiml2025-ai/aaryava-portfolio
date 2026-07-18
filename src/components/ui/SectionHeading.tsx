import { motion } from "framer-motion";
import { Eyebrow } from "./Eyebrow";
import { cn } from "@/lib/utils";

type Props = {
  index: string;
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ index, label, title, description, align = "left", className }: Props) {
  return (
    <div className={cn("flex flex-col gap-5", align === "center" && "items-center text-center", className)}>
      <Eyebrow index={index} label={label} />
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-balance text-3xl font-semibold tracking-tight text-text sm:text-4xl md:text-[2.75rem]"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className={cn("max-w-xl text-balance text-base text-text-muted sm:text-lg", align === "center" && "mx-auto")}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
