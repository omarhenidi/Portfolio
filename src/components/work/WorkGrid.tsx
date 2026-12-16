"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/ui/ProjectCard";
import type { WorkFilter } from "@/lib/constants";
import { WORK_FILTERS } from "@/lib/constants";
import { projectMatchesFilter, projects, type Project } from "@/lib/projects";

export default function WorkGrid() {
  const [activeFilter, setActiveFilter] = useState<WorkFilter>("All Projects");

  const filtered = useMemo(
    () => projects.filter((project) => projectMatchesFilter(project, activeFilter)),
    [activeFilter],
  );

  return (
    <>
      <section
        className="mb-stack-lg px-6 md:mb-stack-xl md:px-margin-desktop"
        aria-label="Project filters"
      >
        <div className="mb-stack-md flex items-end justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-on-surface-variant/70">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}
            {activeFilter !== "All Projects" ? ` · ${activeFilter}` : ""}
          </p>
        </div>
        <div
          className="no-scrollbar -mx-6 flex gap-stack-lg overflow-x-auto whitespace-nowrap border-b border-outline-variant/50 px-6 pb-stack-md md:mx-0 md:px-0"
          role="tablist"
        >
          {WORK_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`font-ui text-ui-label uppercase tracking-[0.14em] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-container ${
                  active
                    ? "-mb-stack-md border-b-2 border-primary-container pb-stack-md text-primary"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </section>

      <section
        className="grid grid-cols-1 gap-gutter px-6 pb-section-padding-mobile md:grid-cols-2 md:px-margin-desktop md:pb-section-padding-desktop"
        aria-live="polite"
        aria-label="Filtered projects"
      >
        {filtered.length > 0 ? (
          filtered.map((project: Project) => (
            <ProjectCard key={project.slug} project={project} />
          ))
        ) : (
          <p className="col-span-full surface-card p-stack-lg font-body text-body-md text-on-surface-variant">
            No projects match this category yet.
          </p>
        )}
      </section>
    </>
  );
}
