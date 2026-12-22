import { Check } from "lucide-react";
import profile from "@/assets/kasim-profile.webp.asset.json";
import { aboutHighlights, aboutParagraphs, site } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" eyebrow="About Me" title="Curious about AI. Focused on building things that work.">
      <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal variant="left">
          <div className="group relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-6 rounded-full bg-primary/25 blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-3xl p-[2px]">
              <div
                className="photo-ring animate-spin-slow absolute -inset-[60%]"
                style={{ animationDuration: "9s" }}
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[calc(var(--radius-3xl)-2px)] bg-card">
                <img
                  src={profile.url}
                  alt="Portrait of Kasim Chaithanya"
                  width={800}
                  height={800}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
            <div className="glass absolute -bottom-5 left-1/2 w-max max-w-[90%] -translate-x-1/2 rounded-full px-5 py-2 text-center">
              <p className="font-display text-sm font-semibold text-foreground">{site.name}</p>
              <p className="font-mono text-[11px] text-muted-foreground">CSE Student · AI Enthusiast</p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal variant="right" className="space-y-5 text-base leading-relaxed text-muted-foreground">
            {aboutParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {aboutHighlights.map((h, i) => (
              <li key={h}>
                <Reveal delay={i * 70}>
                  <div className="card-lift spotlight flex h-full items-start gap-3 rounded-xl border border-border bg-card p-4 text-sm text-foreground">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check className="size-3" />
                    </span>
                    {h}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
