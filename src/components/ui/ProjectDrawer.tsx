"use client";

import * as React from "react";
import Image from "next/image";
import { Dialog as LightboxPrimitive } from "@base-ui/react/dialog";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  Maximize2,
  X,
} from "lucide-react";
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
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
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
  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const lightboxRef = React.useRef<HTMLDivElement | null>(null);

  const images = React.useMemo(() => {
    if (!project) return [];
    if (project.gallery && project.gallery.length > 0) return project.gallery;
    return project.image ? [project.image] : [];
  }, [project]);

  const activeIndex =
    project &&
    slideState.projectId === project.id &&
    slideState.index < images.length
      ? slideState.index
      : 0;
  const activeImage = images[activeIndex];
  const hasGallery = images.length > 1;
  const isLightboxVisible = open && lightboxOpen && Boolean(activeImage);

  const setActiveIndex = React.useCallback(
    (nextIndex: number) => {
      if (!project || images.length === 0) return;
      setSlideState({
        projectId: project.id,
        index: (nextIndex + images.length) % images.length,
      });
    },
    [project, images.length]
  );

  const handleDrawerOpenChange = React.useCallback(
    (nextOpen: boolean) => {
      if (!nextOpen && isLightboxVisible) {
        return;
      }
      if (!nextOpen) {
        setLightboxOpen(false);
      }
      onOpenChange(nextOpen);
    },
    [isLightboxVisible, onOpenChange]
  );

  React.useEffect(() => {
    if (!isLightboxVisible) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setLightboxOpen(false);
        return;
      }

      if (!hasGallery) return;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        event.stopPropagation();
        setActiveIndex(activeIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        event.stopPropagation();
        setActiveIndex(activeIndex + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () =>
      window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [isLightboxVisible, hasGallery, activeIndex, setActiveIndex]);

  if (!project) {
    return null;
  }

  const liveLabel =
    project.liveLinkKind === "prototype"
      ? copy.livePrototypeLabel
      : copy.liveSiteLabel;

  return (
    <>
      <Sheet open={open} onOpenChange={handleDrawerOpenChange}>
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
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`${copy.drawer.expandImageAriaLabel}: ${activeImage.caption ?? activeImage.alt}`}
                  className="group/preview relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden rounded-lg border border-border/80 bg-muted/30 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Image
                    key={activeImage.src}
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 576px"
                    className={cn(
                      "object-center transition-transform duration-300 group-hover/preview:scale-[1.015]",
                      hasGallery ? "object-contain" : "object-cover"
                    )}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-md border border-border/80 bg-background/90 px-2 py-1 font-mono text-[11px] text-foreground opacity-90 shadow-xs backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover/preview:opacity-100 sm:group-focus-visible/preview:opacity-100"
                  >
                    <Maximize2 className="size-3" />
                    <span>{copy.drawer.expandImageLabel}</span>
                  </span>
                </button>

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
                        <Tooltip>
                          <TooltipTrigger
                            render={
                              <Button
                                type="button"
                                variant="outline"
                                size="icon-xs"
                                onClick={() => setActiveIndex(activeIndex - 1)}
                                aria-label={copy.drawer.previousImageAriaLabel}
                              >
                                <ChevronLeft
                                  className="size-3.5"
                                  aria-hidden="true"
                                />
                              </Button>
                            }
                          />
                          <TooltipContent side="top">
                            {copy.drawer.previousImageAriaLabel}
                          </TooltipContent>
                        </Tooltip>
                        <Tooltip>
                          <TooltipTrigger
                            render={
                              <Button
                                type="button"
                                variant="outline"
                                size="icon-xs"
                                onClick={() => setActiveIndex(activeIndex + 1)}
                                aria-label={copy.drawer.nextImageAriaLabel}
                              >
                                <ChevronRight
                                  className="size-3.5"
                                  aria-hidden="true"
                                />
                              </Button>
                            }
                          />
                          <TooltipContent side="top">
                            {copy.drawer.nextImageAriaLabel}
                          </TooltipContent>
                        </Tooltip>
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

      {/* Sibling Lightbox Modal (renders above Sheet with full backdrop blur & outside-click dismiss) */}
      {activeImage && (
        <LightboxPrimitive.Root
          open={isLightboxVisible}
          onOpenChange={setLightboxOpen}
        >
          <LightboxPrimitive.Portal>
            <LightboxPrimitive.Backdrop
              onClick={() => setLightboxOpen(false)}
              className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-md transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0"
            />
            <LightboxPrimitive.Popup
              ref={lightboxRef}
              tabIndex={-1}
              initialFocus={lightboxRef}
              data-slot="lightbox-content"
              className="fixed top-1/2 left-1/2 z-[60] flex max-h-[92vh] w-[min(94vw,1160px)] -translate-x-1/2 -translate-y-1/2 select-none flex-col overflow-hidden rounded-xl border border-border/80 bg-popover text-popover-foreground shadow-2xl outline-none transition duration-150 focus:outline-none focus-visible:outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between gap-3 border-b border-border/80 px-4 py-3 sm:px-5">
                <div className="min-w-0">
                  <LightboxPrimitive.Title className="truncate text-sm font-medium text-foreground">
                    {project.title}
                  </LightboxPrimitive.Title>
                  <LightboxPrimitive.Description className="truncate text-xs text-muted-foreground">
                    {activeImage.caption ?? activeImage.alt}
                  </LightboxPrimitive.Description>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {hasGallery && (
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs text-muted-foreground">
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(images.length).padStart(2, "0")}
                      </span>
                      <Tooltip>
                        <TooltipTrigger
                          render={
                            <Button
                              type="button"
                              variant="outline"
                              size="icon-sm"
                              tabIndex={-1}
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => setActiveIndex(activeIndex - 1)}
                              aria-label={copy.drawer.previousImageAriaLabel}
                              className="focus-visible:border-border focus-visible:ring-0"
                            >
                              <ChevronLeft
                                className="size-4"
                                aria-hidden="true"
                              />
                            </Button>
                          }
                        />
                        <TooltipContent side="bottom">
                          {copy.drawer.previousImageAriaLabel}
                        </TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger
                          render={
                            <Button
                              type="button"
                              variant="outline"
                              size="icon-sm"
                              tabIndex={-1}
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => setActiveIndex(activeIndex + 1)}
                              aria-label={copy.drawer.nextImageAriaLabel}
                              className="focus-visible:border-border focus-visible:ring-0"
                            >
                              <ChevronRight
                                className="size-4"
                                aria-hidden="true"
                              />
                            </Button>
                          }
                        />
                        <TooltipContent side="bottom">
                          {copy.drawer.nextImageAriaLabel}
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  )}

                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <LightboxPrimitive.Close
                          render={
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-sm"
                              tabIndex={-1}
                              onMouseDown={(e) => e.preventDefault()}
                              aria-label={copy.drawer.closeLightboxAriaLabel}
                              className="focus-visible:border-transparent focus-visible:ring-0"
                            />
                          }
                        >
                          <X className="size-4" aria-hidden="true" />
                        </LightboxPrimitive.Close>
                      }
                    />
                    <TooltipContent side="bottom">
                      {copy.drawer.closeLightboxAriaLabel}
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>

              {/* Enlarged Image Stage */}
              <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-muted/25 p-3 sm:p-5">
                <div className="relative aspect-[16/9] max-h-[68vh] w-full">
                  <Image
                    key={`lightbox-${activeImage.src}`}
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    sizes="(max-width: 768px) 94vw, 1120px"
                    className="object-contain object-center"
                  />
                </div>
              </div>

              {/* Lightbox Thumbnail Strip */}
              {hasGallery && (
                <div className="flex gap-2 overflow-x-auto border-t border-border/80 bg-popover px-4 py-3 sm:px-5">
                  {images.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={`lb-thumb-${item.src}`}
                        type="button"
                        tabIndex={-1}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`${copy.drawer.selectImageAriaPrefix} ${idx + 1}: ${item.caption ?? item.alt}`}
                        aria-pressed={isActive}
                        className={cn(
                          "relative aspect-[16/9] w-24 shrink-0 overflow-hidden rounded-md border bg-muted/30 outline-none transition-all",
                          isActive
                            ? "border-foreground ring-1 ring-foreground"
                            : "border-border/80 opacity-65 hover:opacity-100"
                        )}
                      >
                        <Image
                          src={item.src}
                          alt=""
                          fill
                          sizes="96px"
                          className="object-cover object-top"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </LightboxPrimitive.Popup>
          </LightboxPrimitive.Portal>
        </LightboxPrimitive.Root>
      )}
    </>
  );
}
