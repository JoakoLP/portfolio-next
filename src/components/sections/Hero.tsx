"use client";

import { ArrowDownRight, Download, Mail } from "lucide-react";
import { cn } from "cn";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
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

export function Hero() {
  const { locale, content } = useLanguage();
  const { hero } = content;
  const cv = SITE_INFO.cv[locale];

  return (
    <section
      aria-labelledby="hero-heading"
      className="w-full border-b border-border/80 bg-background"
    >
      <div className="mx-auto w-full max-w-5xl px-4 pt-12 pb-12 sm:px-6 sm:pt-20 sm:pb-18 lg:pt-24 lg:pb-20">
        {/* Availability status */}
        <Badge
          variant="outline"
          className="h-auto max-w-full items-start gap-2 rounded-lg border-border bg-muted/40 px-3 py-1.5 font-mono text-xs font-normal leading-snug whitespace-normal text-muted-foreground sm:items-center sm:rounded-full sm:py-1"
        >
          <span
            aria-hidden="true"
            className="mt-1 size-1.5 shrink-0 rounded-full bg-emerald-600 sm:mt-0 dark:bg-emerald-500"
          />
          <span>{hero.availability}</span>
        </Badge>

        {/* Identity & Headline */}
        <h1
          id="hero-heading"
          className="mt-5 text-[2rem] leading-[1.12] font-semibold tracking-tight text-foreground sm:mt-6 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
        >
          {SITE_INFO.name}
        </h1>

        <p className="mt-3 max-w-3xl text-base font-medium tracking-tight text-foreground/85 sm:text-xl">
          {hero.headline}
        </p>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:mt-5 sm:text-base">
          {hero.summary}
        </p>

        {/* Primary & Secondary CTAs + Direct Profile Links */}
        <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href="#projects"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-10 w-full justify-center gap-2 px-4 sm:h-9 sm:w-auto"
              )}
            >
              <span>{hero.primaryCta}</span>
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>

            <a
              href={cv.path}
              download={cv.fileName}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={hero.secondaryCtaAriaLabel}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-10 w-full justify-center gap-2 px-4 sm:h-9 sm:w-auto"
              )}
            >
              <Download className="size-4" aria-hidden="true" />
              <span>{hero.secondaryCta}</span>
            </a>
          </div>

          <div className="flex items-center justify-between gap-2 sm:justify-start">
            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "gap-2 px-3 text-muted-foreground hover:text-foreground"
              )}
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>{hero.contactCta}</span>
            </a>

            <Separator
              orientation="vertical"
              className="mx-1 hidden h-5 data-vertical:self-center sm:block"
            />

            <div className="flex items-center gap-1">
              <a
                href={SITE_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={hero.githubAriaLabel}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon-lg" }),
                  "text-muted-foreground hover:text-foreground"
                )}
              >
                <GitHubIcon className="size-4" />
              </a>
              <a
                href={SITE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={hero.linkedinAriaLabel}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon-lg" }),
                  "text-muted-foreground hover:text-foreground"
                )}
              >
                <LinkedInIcon className="size-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Technical Metadata Strip */}
        <dl className="mt-10 grid grid-cols-1 gap-5 border-t border-border/80 pt-7 sm:mt-14 sm:grid-cols-3 sm:gap-6 sm:pt-8">
          {hero.highlights.map((item) => (
            <div key={item.label} className="flex flex-col gap-1.5">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {item.label}
              </dt>
              <dd className="text-sm font-medium text-foreground">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
