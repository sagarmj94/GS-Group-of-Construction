import Link from "next/link";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import OptimizedImage from "@/components/ui/OptimizedImage";
import PageHero from "@/components/ui/PageHero";
import { deliveryPhases, services } from "@/lib/data/services";

export const metadata = {
  title: "Our Services",
  description:
    "End-to-end engineering and construction services spanning commercial, residential, civil infrastructure, industrial, design-build, and renovation.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Construction Capabilities"
        title="End-to-End Engineering & Construction Services"
        description="From pre-construction feasibility and structural design-build to turnkey general contracting and civil infrastructure, every discipline is led by licensed engineers."
      />

      <section className="section-pad bg-surface">
        <div className="container-page grid grid-cols-1 gap-gutter-lg md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="flex h-full flex-col overflow-hidden rounded-md border border-outline-variant bg-surface shadow-sm scroll-mt-28"
            >
              <div className="relative h-52">
                <OptimizedImage
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-full w-full"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <div className="flex items-center gap-2 text-warning">
                  <Icon name={service.icon} className="text-headline-sm" />
                  <span className="font-label text-label-md uppercase tracking-wider">
                    {service.label}
                  </span>
                </div>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  {service.title}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  {service.summary}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Icon
                        name="check_circle"
                        className="mt-0.5 shrink-0 text-warning text-title-lg"
                      />
                      <span className="font-body text-body-md text-on-surface-variant">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-2">
                  <Button href="/quote" variant="secondary" className="w-full">
                    {service.cta}
                    <Icon name="arrow_forward" className="text-title-lg" />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad border-t border-outline-variant bg-surface-container-low">
        <div className="container-page">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-headline text-headline-lg text-on-surface">
              Four-Phase Project Delivery
            </h2>
            <p className="mt-3 font-body text-body-md text-on-surface-variant">
              Predictable milestones from site feasibility through warranty
              handover.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2 lg:grid-cols-4">
            {deliveryPhases.map((phase) => (
              <div
                key={phase.step}
                className="rounded-md border border-outline-variant bg-surface p-6"
              >
                <p className="font-mono text-mono-md text-accent">{phase.step}</p>
                <h3 className="mt-3 font-headline text-headline-sm text-on-surface">
                  {phase.title}
                </h3>
                <p className="mt-2 font-body text-body-md text-on-surface-variant">
                  {phase.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 font-label text-label-lg text-on-surface hover:text-accent"
            >
              Book Design Consultation
              <Icon name="arrow_forward" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
