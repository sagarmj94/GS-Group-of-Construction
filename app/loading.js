import { Skeleton } from "@/components/ui/Skeleton";

/** Instant route fallback so nav clicks swap UI immediately. */
export default function Loading() {
  return (
    <section className="border-b border-outline-variant bg-surface-container-low">
      <div className="container-page section-pad">
        <div className="flex max-w-3xl flex-col gap-5 md:gap-6">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-12 w-full max-w-2xl md:h-14" />
          <Skeleton className="h-12 w-4/5 max-w-xl md:h-14" />
          <Skeleton className="h-5 w-full max-w-2xl" />
          <Skeleton className="h-5 w-3/4 max-w-xl" />
          <div className="flex gap-3 pt-1">
            <Skeleton className="h-12 w-40 rounded" />
            <Skeleton className="h-12 w-36 rounded" />
          </div>
        </div>
      </div>
    </section>
  );
}
