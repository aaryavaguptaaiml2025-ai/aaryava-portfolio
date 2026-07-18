import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { projects } from "@/data/projects";

const tabs = ["Overview", "Stack", "Challenges", "What I learned", "Roadmap"] as const;
type Tab = (typeof tabs)[number];

export function Projects() {
  const project = projects[0];
  const [tab, setTab] = useState<Tab>("Overview");
  const [activeShot, setActiveShot] = useState(0);

  return (
    <section id="projects" className="border-b border-border py-28 sm:py-32">
      <Container>
        <SectionHeading
          index="03"
          label="Proof of work"
          title="Can I solve real problems?"
          description="One project, built end-to-end, independently — rather than several shallow ones."
          className="mb-16"
        />

        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          {/* header */}
          <div className="flex flex-col gap-6 border-b border-border p-6 sm:p-8 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-soft">
                  Flagship
                </span>
              </div>
              <h3 className="text-2xl font-semibold text-text sm:text-3xl">{project.name}</h3>
              <p className="mt-2 max-w-lg text-text-muted">{project.tagline}</p>
            </div>
            <div className="flex flex-shrink-0 gap-3">
              <Button href={project.github} variant="secondary" target="_blank" rel="noopener noreferrer">
                <GithubIcon width={16} height={16} /> Code
              </Button>
              <Button href={project.demo} variant="primary" target="_blank" rel="noopener noreferrer">
                Live demo <ExternalLink size={14} />
              </Button>
            </div>
          </div>

          {/* screenshot gallery */}
          <div className="border-b border-border bg-base-alt p-6 sm:p-8">
            <motion.div
              key={activeShot}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden rounded-sm border border-border"
            >
              <img
                src={project.screenshots[activeShot].src}
                alt={project.screenshots[activeShot].alt}
                className="w-full"
                loading="lazy"
              />
            </motion.div>
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {project.screenshots.map((shot, i) => (
                <button
                  key={shot.src}
                  onClick={() => setActiveShot(i)}
                  className={`h-14 w-24 flex-shrink-0 overflow-hidden rounded-sm border transition-all duration-200 ${
                    activeShot === i ? "border-accent opacity-100" : "border-border opacity-50 hover:opacity-80"
                  }`}
                  aria-label={`Show screenshot ${i + 1}`}
                >
                  <img src={shot.src} alt="" className="h-full w-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          {/* tabs */}
          <div className="flex gap-1 overflow-x-auto border-b border-border px-4 sm:px-8">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`relative flex-shrink-0 px-4 py-4 text-sm transition-colors duration-200 ${
                  tab === t ? "text-text" : "text-text-faint hover:text-text-muted"
                }`}
              >
                {t}
                {tab === t && (
                  <motion.span layoutId="project-tab-underline" className="absolute bottom-0 left-0 right-0 h-px bg-accent" />
                )}
              </button>
            ))}
          </div>

          {/* tab content */}
          <div className="p-6 sm:p-8">
            <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
              {tab === "Overview" && (
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <p className="mb-2 font-mono text-xs uppercase tracking-wider text-text-faint">What it is</p>
                    <p className="text-text-muted leading-relaxed">{project.description}</p>
                  </div>
                  <div>
                    <p className="mb-2 font-mono text-xs uppercase tracking-wider text-text-faint">Why I built it</p>
                    <p className="text-text-muted leading-relaxed">{project.why}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="mb-2 font-mono text-xs uppercase tracking-wider text-text-faint">My contribution</p>
                    <p className="text-text-muted leading-relaxed">{project.contribution}</p>
                  </div>
                </div>
              )}

              {tab === "Stack" && (
                <div className="grid gap-6 sm:grid-cols-2">
                  {project.stack.map((s) => (
                    <div key={s.group}>
                      <p className="mb-3 font-mono text-xs uppercase tracking-wider text-text-faint">{s.group}</p>
                      <div className="flex flex-wrap gap-2">
                        {s.items.map((item) => (
                          <Badge key={item}>{item}</Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tab === "Challenges" && (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.challenges.map((c) => (
                    <li key={c} className="flex gap-2.5 text-sm text-text-muted">
                      <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                      {c}
                    </li>
                  ))}
                </ul>
              )}

              {tab === "What I learned" && (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.learned.map((l) => (
                    <li key={l} className="flex gap-2.5 text-sm text-text-muted">
                      <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                      {l}
                    </li>
                  ))}
                </ul>
              )}

              {tab === "Roadmap" && (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.roadmap.map((r) => (
                    <li key={r} className="flex gap-2.5 text-sm text-text-muted">
                      <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                      {r}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
