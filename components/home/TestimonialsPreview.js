import { homeTestimonials } from "@/lib/data/testimonials";
import Icon from "@/components/ui/Icon";
import OptimizedImage from "@/components/ui/OptimizedImage";
import Button from "@/components/ui/Button";

export default function TestimonialsPreview() {
  return (
    <section
      id="testimonials"
      className="section-pad border-y border-outline-variant bg-surface-container-low"
    >
      <div className="container-page flex flex-col gap-10">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase tracking-wider text-warning">
            Client Reviews
          </span>
          <h2 className="font-headline text-headline-lg text-balance text-on-surface">
            Verified Feedback From Our Clients
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-2">
          {homeTestimonials.map((item) => (
            <article
              key={item.id}
              className="rounded-md border border-outline-variant bg-surface p-6 shadow-sm md:p-8"
            >
              <div className="mb-4 flex gap-1 text-accent">
                {Array.from({ length: item.rating }).map((_, index) => (
                  <Icon key={index} name="star" filled className="text-title-lg" />
                ))}
              </div>
              <p className="font-body text-body-lg text-pretty text-on-surface">
                “{item.quote}”
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <OptimizedImage
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="48px"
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

        <div>
          <Button href="/testimonials" variant="secondary">
            Read All Testimonials
          </Button>
        </div>
      </div>
    </section>
  );
}
