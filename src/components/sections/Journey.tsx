import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { journey } from "@/data/journey";

export function Journey() {
  return (
    <section id="journey" className="border-b border-border py-28 sm:py-32">
      <Container>
        <SectionHeading
          index="04"
          label="Trajectory"
          title="Am I growing?"
          description="A real sequence, not a highlight reel — this is where I actually am."
          className="mb-16"
        />

        <div className="relative">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border sm:left-[9px]" aria-hidden="true" />

          <div className="flex flex-col gap-10">
            {journey.map((entry, i) => (
              <motion.div
                key={entry.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex gap-6 pl-8 sm:pl-10"
              >
                <span
                  className={`absolute left-0 top-1 h-4 w-4 rounded-full border-2 sm:h-[18px] sm:w-[18px] ${
                    entry.current ? "border-accent bg-accent/20" : "border-border bg-base"
                  }`}
                  aria-hidden="true"
                >
                  {entry.current && (
                    <motion.span
                      className="absolute inset-0 rounded-full bg-accent/40"
                      animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                </span>

                <div>
                  <span className="font-mono text-xs text-accent-soft">{entry.year}</span>
                  <h3 className="mt-1 text-lg font-medium text-text">{entry.title}</h3>
                  <p className="mt-1 max-w-lg text-sm text-text-muted">{entry.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
