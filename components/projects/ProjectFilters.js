"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  setCategoryFilter,
  setSearchQuery,
  setStatusFilter,
} from "@/lib/store/slices/projectsSlice";
import { useDebounce } from "@/lib/hooks/useDebounce";
import Icon from "@/components/ui/Icon";

const statusOptions = [
  { value: "all", label: "All Projects" },
  { value: "ongoing", label: "Ongoing" },
  { value: "completed", label: "Completed" },
];

const categoryOptions = [
  { value: "all", label: "All Types" },
  { value: "commercial", label: "Commercial" },
  { value: "residential", label: "Residential" },
  { value: "infrastructure", label: "Infrastructure" },
  { value: "industrial", label: "Industrial" },
];

export default function ProjectFilters({ showCategory = false, counts }) {
  const dispatch = useAppDispatch();
  const { statusFilter, categoryFilter, searchQuery } = useAppSelector(
    (state) => state.projects
  );
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const debouncedSearch = useDebounce(localSearch, 300);

  useEffect(() => {
    dispatch(setSearchQuery(debouncedSearch));
  }, [debouncedSearch, dispatch]);

  return (
    <div className="flex flex-col gap-gutter-md">
      <div className="relative max-w-md">
        <Icon
          name="search"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
        />
        <input
          type="search"
          value={localSearch}
          onChange={(event) => setLocalSearch(event.target.value)}
          placeholder="Search projects by name or city"
          aria-label="Search projects"
          className="w-full rounded border border-outline-variant bg-surface py-3 pl-11 pr-4 font-body text-body-md text-on-surface outline-none transition-shadow duration-120 focus:ring-2 focus:ring-accent"
        />
      </div>

      <div
        className="inline-flex flex-wrap items-center gap-2 self-start rounded border border-outline-variant bg-surface-container-low p-1"
        role="tablist"
        aria-label="Project status filter"
      >
        {statusOptions.map((option) => {
          const active = statusFilter === option.value;
          const count =
            option.value === "all"
              ? counts?.all
              : counts?.[option.value];

          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => dispatch(setStatusFilter(option.value))}
              className={`rounded px-4 py-2 font-label text-label-md transition-colors duration-120 ${
                active
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {option.label}
              {typeof count === "number" ? ` (${count})` : ""}
            </button>
          );
        })}
      </div>

      {showCategory && (
        <div className="flex flex-wrap gap-2" aria-label="Project category filter">
          {categoryOptions.map((option) => {
            const active = categoryFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => dispatch(setCategoryFilter(option.value))}
                className={`rounded-full px-4 py-2 font-label text-label-md transition-colors duration-120 ${
                  active
                    ? "bg-accent text-on-accent"
                    : "border border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
