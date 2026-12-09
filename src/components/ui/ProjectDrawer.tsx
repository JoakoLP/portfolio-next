"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Lock } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { ProjectsContent } from "@/data/content";
import type { Project, ProjectId } from "@/data/projects";

export interface ProjectDrawerProps {
  project: Project | null;
  copy: ProjectsContent;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDrawer({
  project,
  copy,
  open,
  onOpenChange,
}: ProjectDrawerProps) {
  const [slideState, setSlideState] = React.useState<{
    projectId: ProjectId | null;
    index: number;
  }>({ projectId: null, index: 0 });

  if (!project) {
    return null;
  }

  const images =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.image
        ? [project.image]
        : [];

  const activeIndex =
    slideState.projectId === project.id && slideState.index < images.length
      ? slideState.index
      : 0;
  const activeImage = images[activeIndex];
  const hasGallery = images.length > 1;

  const setActiveIndex = (nextIndex: number) => {
    setSlideState({
      projectId: project.id,
      index: (nextIndex + images.length) % images.length,
    });
  };

  const liveLabel =
    project.liveLinkKind === "prototype"
      ? copy.livePrototypeLabel
      : copy.liveSiteLabel;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex flex-col gap-0 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-xl"
      >
        <SheetHeader className="border-b border-border/80 px-4 py-4 pr-12 sm:px-6 sm:py-5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
            <span>{project.index}</span>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <span>{project.context}</span>
            {project.isPrivateCodebase && (
              <>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <span className="inline-flex items-center gap-1">
                  <Lock className="size-3" aria-hidden="true" />
                  {copy.privateCodebaseLabel}
                </span>
              </>
            )}
          </div>
          <SheetTitle className="mt-1.5 text-xl font-semibold tracking-tight text-foreground">
            {project.title}
          </SheetTitle>
          <SheetDescription className="text-sm text-muted-foreground">
            {project.subtitle}
          </SheetDescription>
        </SheetHeader>

        {/* Scrollable Case Study Content */}
        <div className="flex-1 space-y-6 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
          {activeImage && (
            <div className="space-y-2.5">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-border/80 bg-muted/30">
                <Image
                  key={activeImage.src}
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 576px"
                  className={cn(
                    "object-center",
                    hasGallery ? "object-contain" : "object-cover"
                  )}
                />
              </div>

              {hasGallery && (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <p className="min-w-0 truncate text-xs text-muted-foreground">
                      {activeImage.caption ?? activeImage.alt}
                    </p>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(images.length).padStart(2, "0")}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-xs"
                        onClick={() => setActiveIndex(activeIndex - 1)}
                        aria-label={copy.drawer.previousImageAriaLabel}
                      >
                        <ChevronLeft className="size-3.5" aria-hidden="true" />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-xs"
                        onClick={() => setActiveIndex(activeIndex + 1)}
                        aria-label={copy.drawer.nextImageAriaLabel}
                      >
                        <ChevronRight className="size-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {images.map((item, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`${copy.drawer.selectImageAriaPrefix} ${idx + 1}: ${item.caption ?? item.alt}`}
                          aria-pressed={isActive}
                          className={cn(
                            "relative aspect-[16/9] w-20 shrink-0 overflow-hidden rounded-md border bg-muted/30 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            isActive
                              ? "border-foreground ring-1 ring-foreground"
                              : "border-border/80 opacity-70 hover:opacity-100"
                          )}
                        >
                          <Image
                            src={item.src}
                            alt=""
                            fill
                            sizes="80px"
                            className="object-cover object-top"
                          />
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Role & Context */}
          <dl className="grid grid-cols-1 gap-4 rounded-lg border border-border/80 bg-muted/25 p-4 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {copy.drawer.contextLabel}
              </dt>
              <dd className="mt-1 text-sm font-medium text-foreground">
                {project.context}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {copy.drawer.roleLabel}
              </dt>
              <dd className="mt-1 text-sm font-medium text-foreground">
                {project.role}
              </dd>
            </div>
          </dl>

          {/* Overview */}
          <section className="space-y-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {copy.drawer.overviewHeading}
            </h3>
            <p className="text-sm leading-relaxed text-foreground/90">
              {project.overview}
            </p>
          </section>

          <Separator />

          {/* Architecture */}
          <section className="space-y-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {copy.drawer.architectureHeading}
            </h3>
            <ul className="space-y-2.5">
              {project.architecture.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/60"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <Separator />

          {/* Technical Decisions */}
          <section className="space-y-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {copy.drawer.decisionsHeading}
            </h3>
            <ul className="space-y-2.5">
              {project.decisions.map((decision) => (
                <li
                  key={decision}
                  className="rounded-lg border border-border/80 bg-muted/20 px-3.5 py-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  {decision}
                </li>
              ))}
            </ul>
          </section>

          <Separator />

          {/* Full Tech Stack */}
          <section className="space-y-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {copy.drawer.stackHeading}
            </h3>
            <ul className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li key={tech}>
                  <Badge
                    variant="secondary"
                    className="rounded-md px-2.5 py-1 font-mono text-xs font-normal"
                  >
                    {tech}
                  </Badge>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Drawer Footer */}
        <SheetFooter className="flex-row flex-wrap items-center justify-between gap-3 border-t border-border/80 px-4 py-3.5 sm:px-6 sm:py-4">
          {project.isPrivateCodebase ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <Lock className="size-3.5" aria-hidden="true" />
              <span>{copy.privateCodebaseLabel}</span>
            </span>
          ) : (
            <span className="font-mono text-xs text-muted-foreground">
              {project.liveUrl ? liveLabel : copy.academicPrototypeLabel}
            </span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${copy.drawer.openExternalAriaPrefix} ${project.title}`}
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "gap-1.5"
              )}
            >
              <span>{liveLabel}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
