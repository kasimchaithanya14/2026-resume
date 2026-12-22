import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/portfolio";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const s of sections) observer.observe(s);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="hero-rise fixed inset-x-0 top-0 z-50">
      <div className="nav-surface mx-auto mt-3 flex w-[calc(100%-1.5rem)] max-w-6xl items-center justify-between rounded-2xl px-4 py-3 sm:px-7 lg:px-8 lg:py-3.5">
        <a href="#top" className="flex items-center gap-3 font-display text-[15px] font-bold tracking-wide text-foreground sm:text-base">
          <img
            src="/kasim-profile.png"
            alt=""
            width={36}
            height={36}
            className="size-10 rounded-full border border-primary object-cover sm:size-11"
          />
          <span className="hidden sm:inline">KASIM CHAITHANYA</span>
        </a>
        <nav className="hidden items-center gap-7 xl:gap-8 lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-active={active === l.href}
              className="nav-link text-[15px] text-muted-foreground transition-colors hover:text-foreground data-[active=true]:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open ? (
        <nav
          className="nav-surface hero-rise mx-auto mt-2 flex w-[calc(100%-1.5rem)] max-w-6xl flex-col rounded-2xl p-2 lg:hidden"
          aria-label="Mobile"
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
