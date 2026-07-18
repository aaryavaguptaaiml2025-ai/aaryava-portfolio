import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BlueprintCanvas } from "@/components/effects/BlueprintCanvas";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const reveal: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, delay: 0.15 + i * 0.09, ease: EASE_OUT_EXPO },
  }),
};

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden border-b border-border">
      <div className="absolute inset-0">
        <BlueprintCanvas />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base" />
      </div>

      {/* corner coordinate readouts — technical-drawing detail */}
      <div className="pointer-events-none absolute inset-6 hidden font-mono text-[11px] text-text-faint sm:block">
        <span className="absolute left-0 top-0">SHARDA UNIVERSITY / AI &amp; ML</span>
        <span className="absolute right-0 top-0">STATUS: OPEN TO INTERNSHIPS</span>
        <span className="absolute bottom-0 left-0">EST. 2025</span>
        <span className="absolute bottom-0 right-0">LUCKNOW, IN</span>
      </div>

      <Container className="relative z-10">
        <motion.p
          custom={0}
          initial="hidden"
          animate="show"
          variants={reveal}
          className="mb-6 font-mono text-sm text-accent-soft"
        >
          Hi, I&apos;m
        </motion.p>

        <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-text sm:text-6xl md:text-7xl">
          {"Aaryava Gupta".split(" ").map((word, i) => (
            <motion.span key={word} custom={i + 1} initial="hidden" animate="show" variants={reveal} className="inline-block mr-4">
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          custom={3}
          initial="hidden"
          animate="show"
          variants={reveal}
          className="mt-6 max-w-xl text-balance text-lg text-text-muted sm:text-xl"
        >
          {profile.title}. I turn ideas into real products — one deliberate line of code at a time.
        </motion.p>

        <motion.div custom={4} initial="hidden" animate="show" variants={reveal} className="mt-10 flex flex-wrap items-center gap-4">
          <Button href="#projects" variant="primary" icon={<ArrowUpRight size={16} />}>
            View my work
          </Button>
          <Button href={`mailto:${profile.contact.email}`} variant="secondary">
            Say hello
          </Button>
        </motion.div>
      </Container>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-text-faint transition-colors hover:text-text-muted"
        aria-label="Scroll to About section"
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  );
}
