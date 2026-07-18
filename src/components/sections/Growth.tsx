import { motion } from "framer-motion";
import { Star, Users, CalendarDays } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { useGithubStats } from "@/hooks/useGithubStats";
import { profile } from "@/data/profile";
import { growth } from "@/data/journey";

function StatBlock({ label, value, icon }: { label: string; value: string | number; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-muted">{icon}</div>
      <div>
        <p className="font-feature-tabular text-xl font-semibold text-text">{value}</p>
        <p className="font-mono text-[11px] uppercase tracking-wider text-text-faint">{label}</p>
      </div>
    </div>
  );
}

export function Growth() {
  const stats = useGithubStats(profile.githubUsername);

  return (
    <section id="growth" className="border-b border-border py-28 sm:py-32">
      <Container>
        <SectionHeading
          index="05"
          label="Growth & learning"
          title="Building the record, one commit at a time"
          description="No filler badges here — just what's actually true right now, plus real activity from GitHub."
          className="mb-16"
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Card hoverLift={false} className="flex flex-col justify-between">
            <div className="mb-6 flex items-center gap-2 text-text-muted">
              <GithubIcon width={18} height={18} />
              <span className="font-mono text-xs uppercase tracking-wider">Live from GitHub</span>
            </div>

            {stats.loading ? (
              <div className="grid grid-cols-3 gap-4">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-12 animate-pulse rounded-sm bg-base-alt" />
                ))}
              </div>
            ) : stats.error ? (
              <p className="text-sm text-text-faint">GitHub activity is temporarily unavailable — check back shortly.</p>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                <StatBlock label="Repositories" value={stats.publicRepos} icon={<Star size={15} />} />
                <StatBlock label="Followers" value={stats.followers} icon={<Users size={15} />} />
                <StatBlock label="On GitHub since" value={stats.memberSince} icon={<CalendarDays size={15} />} />
              </div>
            )}

            {!stats.loading && !stats.error && stats.topRepos.length > 0 && (
              <div className="mt-6 space-y-2 border-t border-border pt-6">
                {stats.topRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-sm px-2 py-2 text-sm transition-colors hover:bg-base-alt"
                  >
                    <span className="text-text-muted">{repo.name}</span>
                    {repo.language && <span className="font-mono text-xs text-text-faint">{repo.language}</span>}
                  </a>
                ))}
              </div>
            )}
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            {growth.map((g, i) => (
              <motion.div
                key={g.text}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-start gap-3 rounded-card border border-border bg-surface p-5"
              >
                <span className="text-lg leading-none">{g.emoji}</span>
                <p className="text-sm text-text-muted">{g.text}</p>
              </motion.div>
            ))}

            <div className="rounded-card border border-dashed border-border p-5 sm:col-span-2">
              <p className="text-sm text-text-faint">
                This section grows as I do — certifications, hackathons, and open-source contributions will land here as they happen.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
