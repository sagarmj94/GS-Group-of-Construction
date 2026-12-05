"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setCategoryFilter } from "@/lib/store/slices/projectsSlice";
import { useDebounce } from "@/lib/hooks/useDebounce";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { GallerySkeleton } from "@/components/ui/Skeleton";
import Icon from "@/components/ui/Icon";

const categories = [
  { value: "all", label: "All" },
  { value: "commercial", label: "Commercial" },
  { value: "residential", label: "Residential" },
  { value: "infrastructure", label: "Infrastructure" },
  { value: "industrial", label: "Industrial" },
];

export default function GalleryGrid({ items }) {
  const dispatch = useAppDispatch();
  const categoryFilter = useAppSelector((state) => state.projects.categoryFilter);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    setReady(false);
    const timer = setTimeout(() => setReady(true), 160);
    return () => clearTimeout(timer);
  }, [categoryFilter, debouncedQuery]);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return items.filter((item) => {
      const categoryMatch =
        categoryFilter === "all" || item.category === categoryFilter;
      const searchMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.alt.toLowerCase().includes(q);
      return categoryMatch && searchMatch;
    });
  }, [items, categoryFilter, debouncedQuery]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-gutter-md">
        <div className="relative max-w-md">
          <Icon
            name="search"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search gallery"
            aria-label="Search gallery"
            className="w-full rounded border border-outline-variant bg-surface py-3 pl-11 pr-4 font-body text-body-md outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              onClick={() => dispatch(setCategoryFilter(category.value))}
              className={`rounded-full px-4 py-2 font-label text-label-md transition-colors duration-120 ${
                categoryFilter === category.value
                  ? "bg-accent text-on-accent"
                  : "border border-outline-variant text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {!ready ? (
        <GallerySkeleton />
      ) : filtered.length === 0 ? (
        <p className="rounded-md border border-outline-variant bg-surface-container-low px-6 py-12 text-center font-body text-body-md text-on-surface-variant">
          No gallery images match your search.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item)}
              className="group relative aspect-[4/3] overflow-hidden rounded-md border border-outline-variant text-left shadow-sm transition-shadow duration-120 hover:shadow-md"
            >
              <OptimizedImage
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="h-full w-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/80 to-transparent p-4">
                <p className="font-label text-label-lg text-on-primary">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image Preview"
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-md bg-surface"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full">
              <OptimizedImage
                src={active.src}
                alt={active.alt}
                fill
                priority
                sizes="100vw"
                className="h-full w-full"
              />
            </div>
            <div className="flex items-center justify-between gap-4 p-4">
              <div>
                <p className="font-headline text-headline-sm">{active.title}</p>
                <Link
                  href={`/projects/${active.projectSlug}`}
                  className="font-label text-label-md text-accent"
                >
                  View Project
                </Link>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded border border-outline-variant"
                aria-label="Close preview"
              >
                <Icon name="close" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
