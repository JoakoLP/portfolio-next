"use client";

import { Briefcase, GraduationCap } from "lucide-react";
import { cn } from "cn";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { Badge } from "@/components/ui/badge";

export function ExperienceEducation() {
  const { content } = useLanguage();
  const { experienceEducation } = content;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="w-full scroll-mt-14 border-b border-border/80 bg-background"
    >
      <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        <header className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {experienceEducation.eyebrow}
          </p>
          <h2
            id="experience-heading"
            className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            {experienceEducation.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {experienceEducation.subtitle}
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-10">
          {/* Work Experience Column */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-7 items-center justify-center rounded-md border border-border/80 bg-muted/40 text-muted-foreground">
                <Briefcase className="size-3.5" aria-hidden="true" />
              </span>
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {experienceEducation.experienceHeading}
              </h3>
            </div>

            <ol className="mt-6 ml-2.5 space-y-8 border-l border-border/80 pl-5 sm:ml-3.5 sm:pl-6">
              {experienceEducation.experience.map((item, index) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-1.5 -left-[25px] size-2.5 rounded-full border sm:-left-[29px]",
                      index === 0
                        ? "border-foreground bg-foreground"
                        : "border-border bg-background"
                    )}
                  />

                  <p className="font-mono text-xs text-muted-foreground">
                    {item.period}
                  </p>

                  <h4 className="mt-1.5 text-base font-semibold tracking-tight text-foreground">
                    {item.role}
                  </h4>

                  <p className="mt-0.5 text-sm font-medium text-foreground/80">
                    {item.organization}
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>

                  <ul className="mt-3 space-y-1.5">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li key={tag}>
                        <Badge
                          variant="secondary"
                          className="rounded-md px-2 py-0.5 font-mono text-[11px] font-normal"
                        >
                          {tag}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          {/* Education Column */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-7 items-center justify-center rounded-md border border-border/80 bg-muted/40 text-muted-foreground">
                <GraduationCap className="size-3.5" aria-hidden="true" />
              </span>
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {experienceEducation.educationHeading}
              </h3>
            </div>

            <ol className="mt-6 ml-2.5 space-y-8 border-l border-border/80 pl-5 sm:ml-3.5 sm:pl-6">
              {experienceEducation.education.map((item, index) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-1.5 -left-[25px] size-2.5 rounded-full border sm:-left-[29px]",
                      index === 0
                        ? "border-foreground bg-foreground"
                        : "border-border bg-background"
                    )}
                  />

                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-mono text-xs text-muted-foreground">
                      {item.period}
                    </p>
                    {item.status && (
                      <Badge
                        variant="outline"
                        className="h-auto rounded-md border-border/80 bg-muted/35 px-2 py-0.5 font-mono text-[11px] font-normal text-muted-foreground"
                      >
                        {item.status}
                      </Badge>
                    )}
                  </div>

                  <h4 className="mt-1.5 text-base font-semibold tracking-tight text-foreground">
                    {item.institution}
                  </h4>

                  <p className="mt-0.5 text-sm font-medium text-foreground/80">
                    {item.program}
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {item.details}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
