import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/data/portfolio";
import { sendContactMessage } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const empty = { name: "", email: "", subject: "", message: "", trap: "" };
type Field = "name" | "email" | "subject" | "message";

export function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);
  const send = useServerFn(sendContactMessage);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
        setValues(empty);
      } else {
        toast.error("Your message could not be sent. Please try again or email me directly.");
      }
    },
    onError: () => {
      toast.error("Your message could not be sent. Please try again or email me directly.");
    },
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "subject" || key === "message") {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSent(false);
    mutation.mutate({ data: values });
  }

  const set = (key: keyof typeof empty) => (v: string) => setValues((prev) => ({ ...prev, [key]: v }));

  const links = [
    { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail },
    { label: "LinkedIn", value: "kasim-chaithanya", href: site.linkedin, icon: LinkedinIcon },
    { label: "GitHub", value: "kasimchaithanya14", href: site.github, icon: GithubIcon },
  ];

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's Connect & Build Something Innovative."
      intro="Have an idea, an opportunity or a question? Send me a message."
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal variant="left" className="space-y-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="card-lift spotlight grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-5"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary-glow">
                <l.icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {l.label}
                </span>
                <span className="block truncate text-sm text-foreground">{l.value}</span>
              </span>
            </a>
          ))}
        </Reveal>

        <Reveal delay={120} variant="right">
          <form onSubmit={onSubmit} noValidate className="glass space-y-5 rounded-2xl p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField id="name" label="Name" placeholder="Your name" value={values.name} onChange={set("name")} error={errors.name} autoComplete="name" />
              <TextField id="email" label="Email" placeholder="you@example.com" type="email" value={values.email} onChange={set("email")} error={errors.email} autoComplete="email" />
            </div>
            <TextField id="subject" label="Subject" placeholder="What is this about?" value={values.subject} onChange={set("subject")} error={errors.subject} />
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                rows={6}
                placeholder="Write your message here"
                maxLength={2000}
                value={values.message}
                onChange={(e) => set("message")(e.target.value)}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message ? <p className="text-xs text-destructive">{errors.message}</p> : null}
            </div>
            {/* Hidden field that people leave empty. */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={values.trap}
              onChange={(e) => set("trap")(e.target.value)}
              className="hidden"
            />
            <Button type="submit" size="lg" disabled={mutation.isPending} className="btn-shine h-12 w-full rounded-full sm:w-auto sm:px-8">
              {mutation.isPending ? <Loader2 className="animate-spin" /> : <Send />}
              {mutation.isPending ? "Sending…" : "Send Message"}
            </Button>
            {sent ? (
              <p role="status" className="flex items-center gap-2 text-sm text-foreground">
                <CheckCircle2 className="size-4 text-primary-glow" />
                Your message has been received. Thank you for reaching out.
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error: string | undefined;
  type?: string;
  autoComplete?: string;
  placeholder: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        value={value}
        maxLength={255}
        placeholder={placeholder}
        {...(autoComplete ? { autoComplete } : {})}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
      />
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
