import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 md:py-20">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary-glow">{eyebrow}</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
          {title}
        </h2>
        {intro ? <p className="mt-4 max-w-2xl text-base text-muted-foreground">{intro}</p> : null}
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}
