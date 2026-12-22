import { Award, ExternalLink } from "lucide-react";
import { certificates } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications & Learning"
      title="Training that shaped my AI foundations."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {certificates.map((c, i) => (
          <Reveal key={c.title} delay={i * 80} variant="zoom">
            <article className="card-lift spotlight flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
              {c.imageUrl ? (
                <img
                  src={c.imageUrl}
                  alt={`${c.title} certificate`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : null}
              <div className="flex flex-1 gap-4 p-6">
                {c.imageUrl ? null : (
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-glow">
                    <Award className="size-6" />
                  </span>
                )}
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary-glow">{c.label}</p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">{c.title}</h3>
                  <p className="mt-1 text-sm text-foreground/90">{c.issuer}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{c.note}</p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-xs text-muted-foreground">
                    <span>{c.date ?? "Date to be added"}</span>
                    {c.verifyUrl ? (
                      <a
                        href={c.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-foreground hover:text-primary-glow"
                      >
                        Verify <ExternalLink className="size-3" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
