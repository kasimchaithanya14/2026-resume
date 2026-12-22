import { GraduationCap } from "lucide-react";
import { education, focusAreas } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background.">
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.institution} delay={i * 90} variant="zoom" className={cn(e.current && "md:col-span-2")}>
            <article
              className={cn(
                "card-lift spotlight flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-start",
                e.current && "sm:p-8",
              )}
            >
              <span
                className={cn(
                  "flex size-12 shrink-0 items-center justify-center rounded-xl",
                  e.current ? "bg-primary text-primary-foreground" : "bg-accent text-primary-glow",
                )}
              >
                <GraduationCap className="size-6" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[11px] uppercase tracking-wider text-primary-glow">{e.period}</p>
                <h3 className={cn("mt-2 font-semibold text-foreground", e.current ? "text-xl sm:text-2xl" : "text-lg")}>
                  {e.institution}
                </h3>
                {e.detail ? <p className="mt-1 text-sm text-foreground/90">{e.detail}</p> : null}
                {e.campus ? <p className="mt-1 text-sm text-muted-foreground">{e.campus}</p> : null}
                {e.current ? (
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-xs text-muted-foreground">Focus areas</span>
                    {focusAreas.map((f) => (
                      <span key={f} className="rounded-full border border-border px-3 py-1 text-xs text-foreground">
                        {f}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
