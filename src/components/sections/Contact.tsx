import { motion } from "framer-motion";
import { Mail, ArrowUpRight, FileText } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

const links = [
  { label: "Email", value: profile.contact.email, href: `mailto:${profile.contact.email}`, icon: Mail },
  { label: "GitHub", value: "@" + profile.githubUsername, href: profile.contact.github, icon: GithubIcon },
  { label: "LinkedIn", value: "Aaryava Gupta", href: profile.contact.linkedin, icon: LinkedinIcon },
  { label: "Instagram", value: "@aaryava.dgaf", href: profile.contact.instagram, icon: InstagramIcon },
];

export function Contact() {
  return (
    <section id="contact" className="py-28 sm:py-32">
      <Container>
        <SectionHeading
          index="06"
          label="Let's talk"
          title="Would you want to work with me?"
          description="I'm open to software engineering internships and collaborations. The best way to reach me is email."
          className="mb-16"
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-lg border border-border bg-gradient-to-br from-surface to-base-alt p-8 sm:p-10"
          >
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-accent-soft">Open to internships</p>
              <h3 className="text-balance text-2xl font-semibold text-text sm:text-3xl">
                Have something worth building? I&apos;d like to hear about it.
              </h3>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={`mailto:${profile.contact.email}`} variant="primary" icon={<ArrowUpRight size={16} />}>
                Email me
              </Button>
              <Button
                href={profile.resumeUrl || "#"}
                variant="secondary"
                icon={<FileText size={16} />}
                aria-disabled={!profile.resumeUrl}
                title={profile.resumeUrl ? "Download resume" : "Resume coming soon"}
              >
                {profile.resumeUrl ? "Download resume" : "Resume — coming soon"}
              </Button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                className="group flex flex-col justify-between rounded-card border border-border bg-surface p-5 transition-colors hover:border-accent/40"
              >
                <div className="mb-6 flex items-center justify-between">
                  <link.icon size={18} className="text-text-muted" />
                  <ArrowUpRight
                    size={14}
                    className="text-text-faint opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-text-faint">{link.label}</p>
                  <p className="mt-1 truncate text-sm text-text">{link.value}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
