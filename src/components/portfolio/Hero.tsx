import { useEffect, useRef } from "react";
import { ArrowRight, ChevronDown, Download, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/portfolio";
import { SocialLinks } from "./SocialLinks";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const visual = useRef<HTMLDivElement>(null);

  // The visual tilts gently toward the pointer.
  useEffect(() => {
    const host = section.current;
    const el = visual.current;
    if (!host || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    };
    const onLeave = () => {
      el.style.transform = "";
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section id="top" ref={section} className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="animate-drift pointer-events-none absolute -left-32 top-24 size-96 rounded-full bg-primary/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid min-h-[min(100svh,56rem)] w-full max-w-6xl items-center gap-10 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p
            className="hero-rise inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
            style={delay(100)}
          >
            <MapPin className="size-3 text-primary-glow" />
            {site.location}
          </p>
          <h1 className="mt-6 text-[2.5rem] font-extrabold uppercase leading-[0.95] text-foreground sm:text-6xl xl:text-7xl">
            <span className="hero-rise block" style={delay(200)}>
              KASIM
            </span>
            <span className="hero-rise block text-primary-glow" style={delay(320)}>
              CHAITHANYA
            </span>
          </h1>
          <p
            className="hero-rise mt-6 max-w-xl font-display text-xl font-semibold text-foreground sm:text-2xl"
            style={delay(460)}
          >
            {site.tagline}
          </p>
          <p className="hero-rise mt-4 max-w-xl text-base leading-relaxed text-muted-foreground" style={delay(560)}>
            {site.heroText}
          </p>
          <p
            className="hero-rise mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground"
            style={delay(620)}
          >
            <span className="size-2 rounded-full bg-primary-glow" aria-hidden="true" />
            {site.availability}
          </p>

          <div className="hero-rise mt-8 flex flex-wrap items-center gap-3" style={delay(680)}>
            <Button asChild size="lg" className="btn-shine group h-11 rounded-full px-5 shadow-glow">
              <a href="#projects">
                Explore My Projects <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            {site.resumeUrl ? (
              <Button asChild size="lg" variant="outline" className="h-11 rounded-full bg-transparent px-5">
                <a href={site.resumeUrl} download="KASIM-CHAITHANYA-Resume.pdf" target="_blank" rel="noopener noreferrer">
                  <Download /> Download Resume
                </a>
              </Button>
            ) : (
              <Button
                size="lg"
                variant="outline"
                disabled
                title="Resume will be added soon"
                className="h-11 rounded-full bg-transparent px-5"
              >
                <Download /> Resume coming soon
              </Button>
            )}
            <Button asChild size="lg" variant="secondary" className="h-11 rounded-full px-5">
              <a href="#contact">
                <Mail /> Contact Me
              </a>
            </Button>
          </div>

          <div className="hero-rise" style={delay(800)}>
            <SocialLinks className="mt-8" />
          </div>
        </div>

        <div className="hero-scale relative mx-auto aspect-square w-full max-w-md lg:max-w-none" aria-hidden="true">
          <div className="animate-pulse-glow absolute inset-[18%] rounded-full bg-primary/40 blur-3xl" />
          <div className="animate-spin-slow absolute inset-[6%] rounded-full border border-dashed border-border">
            <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-primary-glow shadow-glow" />
          </div>
          <div className="animate-spin-reverse absolute inset-[16%] rounded-full border border-border">
            <span className="absolute -bottom-1 left-1/4 size-2 rounded-full bg-primary" />
          </div>
          <div ref={visual} className="relative size-full transition-transform duration-300 ease-out">
            <div className="hero-object absolute inset-0 flex items-center justify-center">
              <svg
                className="geometric-emblem"
                viewBox="0 0 320 320"
                role="img"
                aria-label="Geometric emblem"
              >
                <circle className="emblem-aura" cx="160" cy="160" r="142" />
                <circle className="emblem-ring" cx="160" cy="160" r="116" />
                <circle className="emblem-ring-outer" cx="160" cy="160" r="132" />
                <circle className="emblem-ring-inner" cx="160" cy="160" r="92" />
                <g className="emblem-rays">
                  <line x1="160" y1="28" x2="160" y2="48" />
                  <line x1="160" y1="272" x2="160" y2="292" />
                  <line x1="28" y1="160" x2="48" y2="160" />
                  <line x1="272" y1="160" x2="292" y2="160" />
                  <line x1="67" y1="67" x2="81" y2="81" />
                  <line x1="239" y1="239" x2="253" y2="253" />
                  <line x1="253" y1="67" x2="239" y2="81" />
                  <line x1="67" y1="253" x2="81" y2="239" />
                </g>
                <polygon
                  className="emblem-line"
                  points="160,46 259,217 61,217"
                />
                <polygon
                  className="emblem-line"
                  points="160,274 61,103 259,103"
                />
                <polygon
                  className="emblem-line"
                  points="160,88 223,222 97,222"
                />
                <polygon
                  className="emblem-core"
                  points="160,126 191,180 129,180"
                />
                <circle className="emblem-dot" cx="160" cy="160" r="10" />
                <circle className="emblem-node" cx="160" cy="46" r="6" />
                <circle className="emblem-node" cx="259" cy="217" r="6" />
                <circle className="emblem-node" cx="61" cy="217" r="6" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <a
        href="#about"
        aria-label="Scroll to About"
        className="hero-rise absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted-foreground hover:text-foreground md:block"
        style={delay(1100)}
      >
        <ChevronDown className="size-6 animate-bounce" />
      </a>
    </section>
  );
}
