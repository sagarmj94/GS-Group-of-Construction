import Link from "next/link";
import { featuredServices } from "@/lib/data/services";
import Icon from "@/components/ui/Icon";
import OptimizedImage from "@/components/ui/OptimizedImage";

export default function ServicesPreview() {
  return (
    <section
      id="services"
      className="section-pad border-y border-outline-variant bg-surface-container-low"
    >
      <div className="container-page flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-gutter-lg md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase tracking-wider text-warning">
              Our Capabilities
            </span>
            <h2 className="font-headline text-headline-lg text-balance text-on-surface">
              Featured Construction Services
            </h2>
            <p className="font-body text-body-md text-pretty text-on-surface-variant">
              Comprehensive design-build, general contracting, and civil
              engineering tailored to commercial, residential, and public sector
              clients.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 font-label text-label-lg text-on-surface transition-colors duration-120 hover:text-accent"
          >
            View All Services
            <Icon name="arrow_forward" className="text-title-lg" />
          </Link>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
          {featuredServices.map((service) => (
            <article
              key={service.id}
              className="flex h-full flex-col justify-between overflow-hidden rounded-md border border-outline-variant bg-surface shadow-sm"
            >
              <div>
                <div className="relative h-52">
                  <OptimizedImage
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-col gap-3 p-6">
                  <div className="flex items-center gap-2 text-warning">
                    <Icon name={service.icon} className="text-headline-sm" />
                    <span className="font-label text-label-md uppercase tracking-wider">
                      {service.label}
                    </span>
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface">
                    {service.title}
                  </h3>
                  <p className="font-body text-body-md text-pretty text-on-surface-variant">
                    {service.summary}
                  </p>
                </div>
              </div>
              <footer className="border-t border-outline-variant bg-surface px-6 py-4">
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface transition-colors duration-120 hover:text-accent"
                >
                  Request Quote
                  <Icon name="arrow_forward" className="text-title-lg" />
                </Link>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
