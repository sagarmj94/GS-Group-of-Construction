"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { projects } from "@/lib/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import Icon from "@/components/ui/Icon";

export default function ProjectsPreview() {
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    const list =
      filter === "all"
        ? projects
        : projects.filter((project) => project.status === filter);
    return list.slice(0, 3);
  }, [filter]);

  return (
    <section id="projects" className="section-pad bg-surface">
      <div className="container-page flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-gutter-lg md:flex-row md:items-end">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase tracking-wider text-warning">
              Portfolio
            </span>
            <h2 className="font-headline text-headline-lg text-balance text-on-surface">
              Ongoing & Completed Projects
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-2 self-start rounded border border-outline-variant bg-surface-container-low p-1"
            role="tablist"
            aria-label="Project status filter"
          >
            {[
              { value: "all", label: "All Projects" },
              { value: "ongoing", label: "Ongoing" },
              { value: "completed", label: "Completed" },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={filter === option.value}
                onClick={() => setFilter(option.value)}
                className={`rounded px-4 py-2 font-label text-label-md transition-colors duration-120 ${
                  filter === option.value
                    ? "bg-primary text-on-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="flex justify-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface transition-colors duration-120 hover:text-accent"
          >
            View Full Portfolio
            <Icon name="arrow_forward" className="text-title-lg" />
          </Link>
        </div>
      </div>
    </section>
  );
}
