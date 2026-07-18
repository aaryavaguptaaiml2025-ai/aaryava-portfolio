import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { skillGroups, currentlyLearning } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="border-b border-border py-28 sm:py-32">
      <Container>
        <SectionHeading
          index="02"
          label="Capability"
          title="What I can do"
          description="Tools I reach for when turning an idea into something real."
          className="mb-16"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Card key={group.id} delay={i * 0.06}>
              <div className="mb-4">
                <h3 className="text-sm font-medium text-text">{group.label}</h3>
                <p className="mt-0.5 font-mono text-xs text-text-faint">{group.note}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 rounded-card border border-dashed border-border p-6"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-wider text-text-faint">Actively learning</p>
          <div className="flex flex-wrap gap-2">
            {currentlyLearning.map((item) => (
              <Badge key={item} className="border-accent/20 text-accent-soft">
                {item}
              </Badge>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
