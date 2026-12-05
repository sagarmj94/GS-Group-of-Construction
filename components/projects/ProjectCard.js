import Link from "next/link";
import Badge from "@/components/ui/Badge";
import OptimizedImage from "@/components/ui/OptimizedImage";
import Icon from "@/components/ui/Icon";

export default function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-outline-variant bg-surface shadow-sm transition-shadow duration-120 hover:shadow-md">
      <Link href={`/projects/${project.slug}`} className="relative block h-56 overflow-hidden">
        <OptimizedImage
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="h-full w-full"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-label text-label-md uppercase tracking-wider text-warning">
            {project.location}
          </span>
          <Badge tone={project.status === "completed" ? "success" : "accent"}>
            {project.status === "completed" ? "Completed" : "Ongoing"}
          </Badge>
        </div>
        <h3 className="font-headline text-headline-sm text-on-surface">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors duration-120 hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p className="font-body text-body-md text-pretty text-on-surface-variant">
          {project.summary}
        </p>
        <Link
          href={`/projects/${project.slug}`}
          className="mt-auto inline-flex items-center gap-1.5 pt-2 font-label text-label-lg text-on-surface transition-colors duration-120 hover:text-accent"
        >
          View Details
          <Icon name="arrow_forward" className="text-title-lg" />
        </Link>
      </div>
    </article>
  );
}
