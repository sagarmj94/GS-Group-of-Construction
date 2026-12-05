"use client";

import { useMemo, useState, useEffect } from "react";
import { useAppSelector } from "@/lib/store/hooks";
import ProjectCard from "./ProjectCard";
import { ProjectGridSkeleton } from "@/components/ui/Skeleton";

export default function ProjectGrid({ projects }) {
  const { statusFilter, categoryFilter, searchQuery } = useAppSelector(
    (state) => state.projects
  );
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 180);
    return () => clearTimeout(timer);
  }, [statusFilter, categoryFilter, searchQuery]);

  useEffect(() => {
    setReady(false);
  }, [statusFilter, categoryFilter, searchQuery]);

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const statusMatch =
        statusFilter === "all" || project.status === statusFilter;
      const categoryMatch =
        categoryFilter === "all" || project.category === categoryFilter;
      const searchMatch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.location.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query);
      return statusMatch && categoryMatch && searchMatch;
    });
  }, [projects, statusFilter, categoryFilter, searchQuery]);

  if (!ready) {
    return <ProjectGridSkeleton count={Math.min(projects.length, 6)} />;
  }

  if (!filtered.length) {
    return (
      <div className="rounded-md border border-outline-variant bg-surface-container-low px-6 py-16 text-center">
        <p className="font-headline text-headline-sm text-on-surface">
          No projects match your filters
        </p>
        <p className="mt-2 font-body text-body-md text-on-surface-variant">
          Try another status, category, or search term.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
      {filtered.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
