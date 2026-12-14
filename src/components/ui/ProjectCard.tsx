"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Images, Lock } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import type { ProjectsContent } from "@/data/content";
import type { Project, ProjectId } from "@/data/projects";

interface ProjectSchematicPreviewProps {
  projectId: ProjectId;
}

function ProjectSchematicPreview({ projectId }: ProjectSchematicPreviewProps) {
  if (projectId === "matchlibrary") {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col justify-between gap-2.5 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px] p-3 sm:p-4"
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
          <span className="rounded border border-border/80 bg-background/90 px-2 py-0.5">
            client-side · indexeddb
          </span>
          <span className="rounded border border-border/80 bg-background/90 px-2 py-0.5">
            auth.js
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-md border border-border/80 bg-background/95 p-2.5">
            <div className="font-mono text-[10px] text-muted-foreground">
              USER A
            </div>
            <div className="mt-1.5 space-y-1">
              <div className="h-1.5 w-4/5 rounded-xs bg-foreground/20" />
              <div className="h-1.5 w-3/5 rounded-xs bg-foreground/10" />
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-md border border-foreground/25 bg-background/95 p-2.5 text-center">
            <span className="font-mono text-[10px] font-semibold text-foreground">
              MATCH ∩
            </span>
            <span className="mt-1 font-mono text-[9px] text-muted-foreground">
              Family Share
            </span>
          </div>

          <div className="rounded-md border border-border/80 bg-background/95 p-2.5">
            <div className="font-mono text-[10px] text-muted-foreground">
              USER B
            </div>
            <div className="mt-1.5 space-y-1">
              <div className="h-1.5 w-3/4 rounded-xs bg-foreground/20" />
              <div className="h-1.5 w-2/3 rounded-xs bg-foreground/10" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border/60 pt-2 font-mono text-[10px] text-muted-foreground">
          <span>0 server DB queries</span>
          <span>real-time filter</span>
        </div>
      </div>
    );
  }

  if (projectId === "sigri") {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col justify-between gap-2.5 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:24px_24px] p-3 sm:p-4"
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
          <span className="rounded border border-border/80 bg-background/90 px-2 py-0.5">
            gis · layers
          </span>
          <span className="rounded border border-border/80 bg-background/90 px-2 py-0.5">
            dashboard
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2">
          <div className="col-span-8 flex flex-col justify-between rounded-md border border-border/80 bg-background/95 p-2.5">
            <div className="flex items-center justify-between font-mono text-[9px] text-muted-foreground">
              <span>SECTOR_GRID</span>
              <span>-31.42 / -64.18</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="size-2 rounded-full bg-foreground/70" />
              <div className="h-px flex-1 bg-border" />
              <span className="size-2 rounded-full border border-foreground/60" />
              <div className="h-px flex-1 bg-border" />
              <span className="size-2 rounded-full bg-foreground/30" />
            </div>
          </div>
          <div className="col-span-4 space-y-1.5 rounded-md border border-border/80 bg-background/95 p-2.5">
            <div className="font-mono text-[9px] text-muted-foreground">
              STATUS
            </div>
            <div className="h-1.5 w-full rounded-xs bg-foreground/20" />
            <div className="h-1.5 w-2/3 rounded-xs bg-foreground/10" />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border/60 pt-2 font-mono text-[10px] text-muted-foreground">
          <span>low / mid / high fidelity</span>
          <span>utn</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between gap-2.5 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px] p-3 sm:p-4"
    >
      <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
        <span className="rounded border border-border/80 bg-background/90 px-2 py-0.5">
          supabase · postgresql
        </span>
        <span className="rounded border border-border/80 bg-background/90 px-2 py-0.5">
          app router
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-md border border-border/80 bg-background/95 p-2.5">
          <div className="font-mono text-[9px] font-medium text-foreground">
            SCHEMA_RELATIONAL
          </div>
          <div className="mt-1.5 space-y-1 font-mono text-[9px] text-muted-foreground">
            <div className="flex justify-between">
              <span>PK id</span>
              <span>uuid</span>
            </div>
            <div className="flex justify-between">
              <span>FK entity_id</span>
              <span>rel</span>
            </div>
          </div>
        </div>

        <div className="rounded-md border border-border/80 bg-background/95 p-2.5">
          <div className="font-mono text-[9px] font-medium text-foreground">
            FRONTEND_MODULES
          </div>
          <div className="mt-1.5 space-y-1">
            <div className="h-1.5 w-5/6 rounded-xs bg-foreground/20" />
            <div className="h-1.5 w-3/4 rounded-xs bg-foreground/15" />
            <div className="h-1.5 w-1/2 rounded-xs bg-foreground/10" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border/60 pt-2 font-mono text-[10px] text-muted-foreground">
        <span>relational modeling</span>
        <span>functional prototype</span>
      </div>
    </div>
  );
}

export interface ProjectCardProps {
  project: Project;
  copy: ProjectsContent;
  featured?: boolean;
  onSelect: (project: Project) => void;
}

export function ProjectCard({
  project,
  copy,
  featured = false,
  onSelect,
}: ProjectCardProps) {
  const liveLabel =
    project.liveLinkKind === "prototype"
      ? copy.livePrototypeLabel
      : copy.liveSiteLabel;
  const galleryCount = project.gallery?.length ?? 0;

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border border-border/80 bg-card transition-colors hover:border-foreground/25",
        featured && "lg:col-span-2 lg:grid lg:grid-cols-12"
      )}
    >
      {/* Visual Preview */}
      <div
        className={cn(
          "relative w-full overflow-hidden border-b border-border/80 bg-muted/25",
          project.image
            ? "aspect-[16/9]"
            : "min-h-[196px] sm:aspect-[16/9] sm:min-h-0",
          featured &&
            "lg:col-span-6 lg:aspect-auto lg:min-h-[260px] lg:border-r lg:border-b-0"
        )}
      >
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes={
              featured
                ? "(max-width: 1024px) 100vw, 488px"
                : "(max-width: 768px) 100vw, 480px"
            }
            className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <ProjectSchematicPreview projectId={project.id} />
        )}
      </div>

      {/* Card Body */}
      <div
        className={cn(
          "flex flex-1 flex-col p-5 sm:p-6",
          featured && "lg:col-span-6"
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span>{project.index}</span>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <span>{project.context}</span>
          </div>

          {project.isPrivateCodebase && (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
              <Lock className="size-3" aria-hidden="true" />
              <span>{copy.privateCodebaseLabel}</span>
            </span>
          )}
        </div>

        <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>

        {/* Tech Stack Badges */}
        <ul
          aria-label={copy.drawer.stackHeading}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {project.stack.map((tech) => (
            <li key={tech}>
              <Badge
                variant="secondary"
                className="rounded-md px-2 py-0.5 font-mono text-[11px] font-normal"
              >
                {tech}
              </Badge>
            </li>
          ))}
        </ul>

        {/* Footer Actions */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onSelect(project)}
            className="gap-1.5"
          >
            <span>{copy.detailsAction}</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Button>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${copy.drawer.openExternalAriaPrefix} ${project.title}`}
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "gap-1 font-mono text-xs text-muted-foreground hover:text-foreground"
              )}
            >
              <span>{liveLabel}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ) : galleryCount > 1 ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
              <Images className="size-3.5" aria-hidden="true" />
              <span>
                {galleryCount} {copy.screensCountLabel}
              </span>
            </span>
          ) : !project.isPrivateCodebase ? (
            <span className="font-mono text-[11px] text-muted-foreground">
              {copy.academicPrototypeLabel}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
