import { Mail } from "lucide-react";
import { site } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export function SocialLinks({ withEmail = false, className }: { withEmail?: boolean; className?: string }) {
  const item =
    "inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground";
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={item}>
        <LinkedinIcon className="size-4" />
      </a>
      <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={item}>
        <GithubIcon className="size-4" />
      </a>
      {withEmail ? (
        <a href={`mailto:${site.email}`} aria-label="Email" className={item}>
          <Mail className="size-4" />
        </a>
      ) : null}
    </div>
  );
}
