import { ExternalLink } from "lucide-react";
import { projects, type ProjectStatus } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { GithubIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const statusStyle: Record<ProjectStatus, string> = {
  "In Progress": "border-primary text-primary-glow",
  Completed: "border-foreground/40 text-foreground",
  Concept: "border-border text-muted-foreground",
  Exploring: "border-border text-muted-foreground",
};

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title="Ideas I'm turning into working projects."
      intro="Each card shows where the project stands today — completed, in progress, or still a concept."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 90} variant="zoom">
            <article className="group card-lift spotlight flex h-full flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-glow transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <p.icon className="size-6" />
                  </span>
                  <h3 className="min-w-0 text-xl font-semibold text-foreground">{p.title}</h3>
                </div>
                {p.status ? (
                  <span
                    className={cn(
                      "shrink-0 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider",
                      statusStyle[p.status],
                    )}
                  >
                    {p.status}
                  </span>
                ) : null}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{p.description}</p>

              <ul className="mt-5 grid gap-2 text-sm text-foreground/90">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>

              {p.stack.length > 0 ? (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <li key={t} className="rounded-md bg-secondary px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                      {t}
                    </li>
                  ))}
                </ul>
              ) : null}

              <p className="mt-6 border-l-2 border-primary pl-3 text-sm text-foreground/90">{p.focus}</p>

              <div className="mt-auto flex flex-wrap gap-3 pt-6 text-sm">
                {p.githubUrl ? (
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-foreground hover:border-primary"
                  >
                    <GithubIcon className="size-4" /> GitHub
                  </a>
                ) : null}
                {p.demoUrl ? (
                  <a
                    href={p.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-foreground hover:border-primary"
                  >
                    <ExternalLink className="size-4" /> Live Demo
                  </a>
                ) : null}
                {!p.githubUrl && !p.demoUrl ? (
                  <span className="text-xs text-muted-foreground">Links coming soon</span>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
