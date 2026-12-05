import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import OptimizedImage from "@/components/ui/OptimizedImage";
import PageHero from "@/components/ui/PageHero";
import { testimonials } from "@/lib/data/testimonials";

export const metadata = {
  title: "Client Testimonials",
  description:
    "Verified feedback from commercial developers, municipal agencies, and residential homeowners who built with GS Group.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Client Reviews"
        title="Verified Feedback From Our Clients"
        description="Real outcomes from commercial developers, municipal agencies, and residential homeowners who built with GS Group."
      >
        <p className="font-label text-label-md text-on-surface-variant">
          Based on 140+ project audits
        </p>
      </PageHero>

      <section className="section-pad bg-surface">
        <div className="container-page grid grid-cols-1 gap-gutter-lg lg:grid-cols-2">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="rounded-md border border-outline-variant bg-surface p-6 shadow-sm md:p-8"
            >
              <p className="mb-3 font-label text-label-md uppercase tracking-wider text-warning">
                {item.project}
              </p>
              <div className="mb-4 flex gap-1 text-accent">
                {Array.from({ length: item.rating }).map((_, index) => (
                  <Icon key={index} name="star" filled className="text-title-lg" />
                ))}
              </div>
              <p className="font-body text-body-lg text-pretty text-on-surface">
                “{item.quote}”
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-full">
                  <OptimizedImage
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="56px"
                    className="h-full w-full"
                  />
                </div>
                <div>
                  <p className="font-title text-title-lg text-on-surface">
                    {item.name}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {item.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad border-t border-outline-variant bg-surface-container-low">
        <div className="container-page flex flex-col items-start justify-between gap-6 rounded-md border border-outline-variant bg-primary p-8 text-on-primary md:flex-row md:items-center md:p-10">
          <div>
            <p className="font-label text-label-md uppercase tracking-wider text-accent">
              Start Your Build
            </p>
            <h2 className="mt-2 font-headline text-headline-lg">
              Ready to Experience Predictable Delivery?
            </h2>
          </div>
          <Button href="/quote">Get a Quote</Button>
        </div>
      </section>
    </>
  );
}
