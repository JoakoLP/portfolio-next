"use client";

import type { ComponentType } from "react";
import { Blocks, Code2, Database, Layout, Terminal } from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { Badge } from "@/components/ui/badge";
import type { TechStackCategoryId } from "@/data/content";

const CATEGORY_ICONS: Record<
  TechStackCategoryId,
  ComponentType<{ className?: string }>
> = {
  languages: Code2,
  frontend: Layout,
  backend: Database,
  engineering: Blocks,
  tools: Terminal,
};

export function TechStack() {
  const { content } = useLanguage();
  const { techStack } = content;

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="w-full scroll-mt-14 border-b border-border/80 bg-surface-alt"
    >
      <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        <header className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {techStack.eyebrow}
          </p>
          <h2
            id="stack-heading"
            className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            {techStack.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {techStack.subtitle}
          </p>
        </header>

        <div className="mt-10 overflow-hidden rounded-xl border border-border/80 bg-card divide-y divide-border/80">
          {techStack.categories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];

            return (
              <div
                key={category.id}
                className="grid grid-cols-1 gap-4 p-5 transition-colors hover:bg-muted/20 sm:p-6 md:grid-cols-12 md:items-start md:gap-8"
              >
                {/* Category Header */}
                <div className="flex flex-col gap-1.5 md:col-span-5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-border/80 bg-muted/40 text-muted-foreground">
                      <Icon className="size-3.5" aria-hidden="true" />
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-muted-foreground">
                        {category.index}
                      </span>
                      <h3 className="text-sm font-semibold tracking-tight text-foreground">
                        {category.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:pl-9">
                    {category.description}
                  </p>
                </div>

                {/* Skills List */}
                <ul
                  aria-label={category.name}
                  className="flex flex-wrap gap-2 sm:pl-9 md:col-span-7 md:pl-0"
                >
                  {category.items.map((skill) => (
                    <li key={skill} className="max-w-full">
                      <Badge
                        variant="outline"
                        className="h-auto max-w-full rounded-md border-border/80 bg-muted/35 px-2.5 py-1 font-mono text-xs font-normal whitespace-normal text-foreground transition-colors hover:border-foreground/25 hover:bg-muted/70"
                      >
                        {skill}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
