"use client";

import * as React from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Images,
  Lock,
} from "lucide-react";
import { cn } from "cn";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectDrawer } from "@/components/ui/ProjectDrawer";
import { PROJECTS, type Project, type ProjectId } from "@/data/projects";

const INITIAL_ADDITIONAL_VISIBLE = 3;

export function Projects() {
  const { locale, content } = useLanguage();
  const [selectedProjectId, setSelectedProjectId] =
    React.useState<ProjectId | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [showAllAdditional, setShowAllAdditional] = React.useState(false);

  const projects = PROJECTS[locale];
  const { projects: copy } = content;

  const featuredProjects = React.useMemo(
    () => projects.filter((item) => item.featured),
    [projects]
  );

  const additionalProjects = React.useMemo(
    () => projects.filter((item) => !item.featured),
    [projects]
  );

  const visibleAdditionalProjects = showAllAdditional
    ? additionalProjects
    : additionalProjects.slice(0, INITIAL_ADDITIONAL_VISIBLE);
  const hiddenCount = Math.max(
    0,
    additionalProjects.length - INITIAL_ADDITIONAL_VISIBLE
  );

  const selectedProject = React.useMemo(
    () => projects.find((item) => item.id === selectedProjectId) ?? null,
    [projects, selectedProjectId]
  );

  const handleSelectProject = React.useCallback((project: Project) => {
    setSelectedProjectId(project.id);
    setDrawerOpen(true);
  }, []);

  const handleOpenChange = React.useCallback((open: boolean) => {
    setDrawerOpen(open);
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full scroll-mt-14 border-b border-border/80 bg-surface-alt"
    >
      <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        <header className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {copy.eyebrow}
          </p>
          <h2
            id="projects-heading"
            className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            {copy.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {copy.subtitle}
          </p>
        </header>

        {/* Featured Projects Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              copy={copy}
              featured={Boolean(project.wide)}
              onSelect={handleSelectProject}
            />
          ))}
        </div>

        {/* Additional Projects Compact Archive */}
        {additionalProjects.length > 0 && (
          <div className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {copy.moreProjectsHeading}
                  </h3>
                  <Badge
                    variant="outline"
                    className="h-auto rounded-md border-border/80 bg-card px-1.5 py-0.5 font-mono text-[11px] font-normal text-muted-foreground"
                  >
                    {String(additionalProjects.length).padStart(2, "0")}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {copy.moreProjectsSubtitle}
                </p>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-border/80 bg-card divide-y divide-border/80">
              {visibleAdditionalProjects.map((project) => {
                const liveLabel =
                  project.liveLinkKind === "prototype"
                    ? copy.livePrototypeLabel
                    : copy.liveSiteLabel;
                const galleryCount = project.gallery?.length ?? 0;

                return (
                  <article
                    key={project.id}
                    className="group flex flex-col gap-4 p-4 transition-colors hover:bg-muted/20 sm:flex-row sm:items-start sm:gap-5 sm:p-5"
                  >
                    {project.image && (
                      <button
                        type="button"
                        onClick={() => handleSelectProject(project)}
                        aria-label={`${copy.detailsAction}: ${project.title}`}
                        className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-lg border border-border/80 bg-muted/25 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-44"
                      >
                        <Image
                          src={project.image.src}
                          alt={project.image.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, 176px"
                          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </button>
                    )}

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted-foreground">
                        <span>{project.index}</span>
                        <span aria-hidden="true" className="text-border">
                          /
                        </span>
                        <span>{project.context}</span>
                        {project.isPrivateCodebase && (
                          <span className="inline-flex items-center gap-1 text-[11px]">
                            <Lock className="size-3" aria-hidden="true" />
                            <span>{copy.privateCodebaseLabel}</span>
                          </span>
                        )}
                        {galleryCount > 1 && (
                          <span className="inline-flex items-center gap-1 text-[11px]">
                            <Images className="size-3" aria-hidden="true" />
                            <span>
                              {galleryCount} {copy.screensCountLabel}
                            </span>
                          </span>
                        )}
                      </div>

                      <h4 className="mt-1.5 text-base font-semibold tracking-tight text-foreground">
                        {project.title}
                      </h4>

                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {project.summary}
                      </p>

                      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                        <ul
                          aria-label={copy.drawer.stackHeading}
                          className="flex flex-wrap gap-1.5"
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

                        <div className="flex flex-wrap items-center gap-2">
                          {project.liveUrl && (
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
                              <ArrowUpRight
                                className="size-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          )}

                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => handleSelectProject(project)}
                            className="gap-1.5"
                          >
                            <span>{copy.detailsAction}</span>
                            <ArrowRight
                              className="size-3.5"
                              aria-hidden="true"
                            />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {hiddenCount > 0 && (
              <div className="mt-4 flex justify-center">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAllAdditional((prev) => !prev)}
                  className="gap-1.5 font-mono text-xs"
                >
                  {showAllAdditional ? (
                    <>
                      <span>{copy.showLessAction}</span>
                      <ChevronUp className="size-3.5" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>
                        {copy.showMoreAction} (+{hiddenCount})
                      </span>
                      <ChevronDown className="size-3.5" aria-hidden="true" />
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      <ProjectDrawer
        project={selectedProject}
        copy={copy}
        open={drawerOpen}
        onOpenChange={handleOpenChange}
      />
    </section>
  );
}
