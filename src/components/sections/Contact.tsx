"use client";

import * as React from "react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { cn } from "cn";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { SITE_INFO } from "@/data/content";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to execCommand below.
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  } finally {
    document.body.removeChild(textarea);
  }

  return copied;
}

export function Contact() {
  const { locale, content } = useLanguage();
  const { contact } = content;
  const cv = SITE_INFO.cv[locale];
  const [copied, setCopied] = React.useState(false);
  const timeoutRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = React.useCallback(async () => {
    const success = await copyTextToClipboard(SITE_INFO.email);
    if (!success) {
      return;
    }

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
      timeoutRef.current = null;
    }, 2200);
  }, []);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full scroll-mt-14 bg-background"
    >
      <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Summary + Quick Email Copy */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {contact.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              {contact.title}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
              {contact.subtitle}
            </p>

            <Badge
              variant="outline"
              className="mt-5 h-auto max-w-full items-start gap-2 rounded-lg border-border bg-muted/40 px-3 py-1.5 font-mono text-xs font-normal leading-snug whitespace-normal text-muted-foreground sm:items-center sm:rounded-full sm:py-1"
            >
              <span
                aria-hidden="true"
                className="mt-1 size-1.5 shrink-0 rounded-full bg-emerald-600 sm:mt-0 dark:bg-emerald-500"
              />
              <span>{contact.availability}</span>
            </Badge>

            {/* Quick Copy Email Card */}
            <div className="mt-8 rounded-xl border border-border/80 bg-card p-4 sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {contact.emailLabel}
              </p>
              <p className="mt-2 break-all font-mono text-sm font-medium text-foreground sm:text-lg">
                {SITE_INFO.email}
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  type="button"
                  variant="default"
                  size="default"
                  onClick={handleCopyEmail}
                  aria-label={contact.copyEmailAriaLabel}
                  className="h-9 w-full justify-center gap-2 px-3.5 sm:h-8 sm:w-auto"
                >
                  {copied ? (
                    <Check className="size-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="size-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copied ? contact.copiedEmailLabel : contact.copyEmailLabel}
                  </span>
                </Button>

                <a
                  href={`mailto:${SITE_INFO.email}`}
                  aria-label={contact.sendEmailAriaLabel}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "default" }),
                    "h-9 w-full justify-center gap-2 px-3.5 sm:h-8 sm:w-auto"
                  )}
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  <span>{contact.sendEmailLabel}</span>
                </a>
              </div>

              <span role="status" aria-live="polite" className="sr-only">
                {copied ? contact.copiedAnnouncement : ""}
              </span>
            </div>
          </div>

          {/* Right Column: Direct Professional Channels */}
          <div className="lg:col-span-5 lg:pt-8">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {contact.channelsHeading}
            </h3>

            <div className="mt-4 overflow-hidden rounded-xl border border-border/80 bg-card divide-y divide-border/80">
              <a
                href={SITE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={contact.linkedinAriaLabel}
                className="group flex items-center justify-between gap-4 p-4 transition-colors hover:bg-muted/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:p-5"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-border/80 bg-muted/40 text-foreground">
                    <LinkedInIcon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      LinkedIn
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {contact.linkedinDescription}
                    </p>
                    <p className="mt-1 truncate font-mono text-[11px] text-muted-foreground/80">
                      linkedin.com/in/joaquintakara
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                  aria-hidden="true"
                />
              </a>

              <a
                href={SITE_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={contact.githubAriaLabel}
                className="group flex items-center justify-between gap-4 p-4 transition-colors hover:bg-muted/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:p-5"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-border/80 bg-muted/40 text-foreground">
                    <GitHubIcon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      GitHub
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {contact.githubDescription}
                    </p>
                    <p className="mt-1 truncate font-mono text-[11px] text-muted-foreground/80">
                      github.com/JoakoLP
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                  aria-hidden="true"
                />
              </a>

              <a
                href={cv.path}
                download={cv.fileName}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={contact.cvAriaLabel}
                className="group flex items-center justify-between gap-4 p-4 transition-colors hover:bg-muted/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:p-5"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-border/80 bg-muted/40 text-foreground">
                    <Download className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      {contact.cvLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {contact.cvDescription}
                    </p>
                    <p className="mt-1 truncate font-mono text-[11px] text-muted-foreground/80">
                      {cv.fileName}
                    </p>
                  </div>
                </div>
                <Download
                  className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
