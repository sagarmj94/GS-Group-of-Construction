import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Icon from "@/components/ui/Icon";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { getProjectBySlug, projects } from "@/lib/data/projects";
import { siteUrl } from "@/lib/data/company";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `${siteUrl}/projects/${project.slug}`,
      images: [{ url: project.image, alt: project.title }],
    },
  };
}

export default async function ProjectDetailsPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const gallery =
    project.gallery?.length > 0
      ? project.gallery
      : [{ src: project.image, alt: project.title, title: project.title }];

  return (
    <>
      <section className="border-b border-outline-variant bg-surface">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 py-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-label text-label-lg text-on-surface transition-colors duration-120 hover:text-warning"
          >
            <Icon name="arrow_back" className="text-title-lg" />
            <span>Back to Projects</span>
          </Link>
          <Button href="/quote">Get a Quote</Button>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative h-[280px] overflow-hidden rounded-md border border-outline-variant shadow-sm sm:h-[420px]">
              <OptimizedImage
                src={project.image}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="h-full w-full"
              />
            </div>
          </div>

          <div className="flex flex-col gap-gutter-lg lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-mono-md text-on-surface-variant">
                {project.code}
              </span>
              <Badge tone={project.status === "completed" ? "success" : "accent"}>
                {project.status === "completed" ? "Completed" : "Ongoing"}
              </Badge>
            </div>
            <h1 className="font-display text-[32px] font-bold leading-[1.45] tracking-[-0.5px] text-balance text-on-surface md:text-[48px] md:leading-[1.5] md:tracking-[-1px] lg:text-[52px]">
              {project.title}
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant">
              {project.locationDetail}
            </p>
            <p className="font-label text-label-lg text-on-surface">
              Client: {project.client}
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded border border-outline-variant bg-surface-container-low p-4"
                >
                  <p className="font-label text-label-md text-on-surface-variant">
                    {metric.label}
                  </p>
                  <p className="mt-1 font-headline text-headline-sm tabular-nums text-on-surface">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-outline-variant bg-surface-container-low">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-headline text-headline-md text-on-surface">
              Architectural & Structural Overview
            </h2>
            <p className="mt-4 font-body text-body-lg text-pretty text-on-surface-variant">
              {project.overview}
            </p>
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-headline text-headline-md text-on-surface">
              Delivered Scope
            </h2>
            <ul className="mt-4 space-y-3">
              {project.scope.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Icon
                    name="check_circle"
                    className="mt-0.5 shrink-0 text-warning text-title-lg"
                  />
                  <span className="font-body text-body-md text-on-surface-variant">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <span className="font-label text-label-md uppercase tracking-wider text-warning">
                Site Documentation
              </span>
              <h2 className="mt-2 font-headline text-headline-lg text-on-surface">
                Project Gallery
              </h2>
            </div>
            <Link
              href="/gallery"
              className="font-label text-label-lg text-on-surface hover:text-accent"
            >
              Open Full Gallery
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((item, index) => (
              <div
                key={`${project.slug}-gallery-${index}`}
                className="relative aspect-[4/3] overflow-hidden rounded-md border border-outline-variant"
              >
                <OptimizedImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="h-full w-full"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
