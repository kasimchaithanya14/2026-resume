import { site } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg font-bold text-foreground">KASIM CHAITHANYA</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              AI &amp; Full-Stack Developer
              <br />
              Open to internships, job roles, freelance work, and collaborations.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary-glow">
              <span className="size-2 rounded-full bg-primary-glow" aria-hidden="true" />
              Available for internships, projects &amp; job roles
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-bold text-foreground">Contact</p>
            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
              <a href={`mailto:${site.email}`} className="flex items-start gap-2 hover:text-foreground">
                <Mail className="mt-0.5 size-4 shrink-0" />
                {site.email}
              </a>
              <a href={`tel:+91${site.phone}`} className="flex items-start gap-2 hover:text-foreground">
                <Phone className="mt-0.5 size-4 shrink-0" />
                {site.phone}
              </a>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                Vijayawada, Andhra Pradesh
              </p>
            </div>
          </div>

          <div>
            <p className="font-display text-sm font-bold text-foreground">Quick Links</p>
            <nav className="mt-4 grid gap-2.5 text-sm text-muted-foreground" aria-label="Footer navigation">
              <a href="#top" className="hover:text-foreground">Home</a>
              <a href="#projects" className="hover:text-foreground">Projects</a>
              <a href="#skills" className="hover:text-foreground">Skills</a>
              <a href="#contact" className="hover:text-foreground">Contact</a>
              {site.resumeUrl ? (
                <a href={site.resumeUrl} download="KASIM-CHAITHANYA-Resume.pdf" className="hover:text-foreground">
                  Download Resume (PDF)
                </a>
              ) : null}
            </nav>
            <div className="mt-5 flex gap-2">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-foreground"
              >
                <LinkedinIcon className="size-4" />
              </a>
              <a
                href={site.githubRepositories}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repositories"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-foreground"
              >
                <GithubIcon className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-5 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
          <p>&copy; 2026 KASIM CHAITHANYA. All Rights Reserved.</p>
          <p>Built with React &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
