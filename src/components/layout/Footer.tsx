import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="font-mono text-xs text-text-faint">
          © {new Date().getFullYear()} {profile.name}. Built with React, Vite &amp; Tailwind.
        </p>
        <div className="flex gap-6 font-mono text-xs text-text-faint">
          <a href={profile.contact.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-text">
            GitHub
          </a>
          <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-text">
            LinkedIn
          </a>
          <a href={`mailto:${profile.contact.email}`} className="transition-colors hover:text-text">
            Email
          </a>
        </div>
      </Container>
    </footer>
  );
}
