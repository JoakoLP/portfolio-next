"use client";

import * as React from "react";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectDrawer } from "@/components/ui/ProjectDrawer";
import { PROJECTS, type Project, type ProjectId } from "@/data/projects";

export function Projects() {
  const { locale, content } = useLanguage();
  const [selectedProjectId, setSelectedProjectId] =
    React.useState<ProjectId | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const projects = PROJECTS[locale];
  const { projects: copy } = content;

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

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              copy={copy}
              featured={index === 0}
              onSelect={handleSelectProject}
            />
          ))}
        </div>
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
