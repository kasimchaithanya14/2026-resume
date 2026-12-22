import { useEffect, useRef } from "react";
import { journey } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Journey() {
  const list = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  // The red line grows down the timeline as the visitor scrolls through it.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = list.current;
      if (!el || !fill.current) return;
      const rect = el.getBoundingClientRect();
      const ratio = (window.innerHeight * 0.6 - rect.top) / rect.height;
      fill.current.style.transform = `scaleY(${Math.max(0, Math.min(1, ratio))})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Section id="journey" eyebrow="My Journey" title="How I got here, and where I'm heading.">
      <ol ref={list} className="relative ml-3 space-y-10 border-l border-border pl-8 sm:ml-4">
        <span
          ref={fill}
          aria-hidden="true"
          className="absolute -left-px top-0 h-full w-px origin-top scale-y-0 bg-primary-glow"
        />
        {journey.map((step, i) => (
          <li key={step.title} className="relative">
            <span className="absolute -left-[2.85rem] top-0 flex size-7 items-center justify-center rounded-full border border-primary bg-background font-mono text-[11px] text-primary-glow">
              {String(i + 1).padStart(2, "0")}
            </span>
            <Reveal variant="right">
              <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
