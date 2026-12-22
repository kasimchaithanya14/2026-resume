import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-5 px-5 py-10 sm:flex-row sm:px-8">
        <p className="text-sm text-muted-foreground">Designed &amp; Built by Kasim Chaithanya</p>
        <SocialLinks withEmail />
      </div>
    </footer>
  );
}
