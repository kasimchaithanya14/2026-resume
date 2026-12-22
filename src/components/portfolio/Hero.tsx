import { useEffect, useRef } from "react";
import { ArrowRight, ChevronDown, Download, Mail, MapPin } from "lucide-react";
import heroCore from "@/assets/hero-core.png.asset.json";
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
              Kasim
            </span>
            <span className="hero-rise block text-primary-glow" style={delay(320)}>
              Chaithanya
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
                <a href={site.resumeUrl} download="Kasim-Chaithanya-Resume.pdf" target="_blank" rel="noopener noreferrer">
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
            <img
              src={heroCore.url}
              alt=""
              width={1254}
              height={1254}
              fetchPriority="high"
              decoding="async"
              className="hero-visual animate-float-slow size-full object-contain"
            />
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
