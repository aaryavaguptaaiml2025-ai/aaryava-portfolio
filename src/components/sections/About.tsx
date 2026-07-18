import { motion } from "framer-motion";
import { GraduationCap, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="border-b border-border py-28 sm:py-32">
      <Container>
        <SectionHeading index="01" label="Who I am" title="Why I build" className="mb-16" />

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5">
            {profile.longBio.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="text-balance text-base leading-relaxed text-text-muted sm:text-lg"
              >
                {para}
              </motion.p>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <Card delay={0.1}>
              <div className="mb-3 flex items-center gap-2 text-accent-soft">
                <GraduationCap size={18} />
                <span className="font-mono text-xs uppercase tracking-wider">Education</span>
              </div>
              <p className="text-sm font-medium text-text">{profile.education.university}</p>
              <p className="mt-1 text-sm text-text-muted">{profile.education.degree}</p>
              <p className="mt-3 font-mono text-xs text-text-faint">
                {profile.education.year} · Expected {profile.education.graduation}
              </p>
            </Card>

            <Card delay={0.18}>
              <div className="mb-3 flex items-center gap-2 text-accent-soft">
                <Sparkles size={18} />
                <span className="font-mono text-xs uppercase tracking-wider">Currently</span>
              </div>
              <ul className="space-y-3">
                {profile.currently.map((c) => (
                  <li key={c.label} className="flex gap-2.5 text-sm">
                    <span aria-hidden="true">{c.emoji}</span>
                    <span className="text-text-muted">
                      <span className="text-text">{c.label}:</span> {c.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
