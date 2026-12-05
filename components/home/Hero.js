import Button from "@/components/ui/Button";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { images } from "@/lib/data/images";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-on-primary">
      <div className="absolute inset-0">
        <OptimizedImage
          src={images.hero}
          alt="Modern steel and glass commercial building under construction at golden hour"
          fill
          priority
          sizes="100vw"
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-primary/75" />
      </div>

      <div className="relative container-page py-section-lg lg:py-28">
        <div className="flex max-w-2xl flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-surface/20 bg-surface/10 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="font-label text-label-md text-on-primary">
              Licensed General Contractors & Structural Engineers
            </span>
          </div>

          <h1 className="text-display-responsive text-balance text-on-primary">
            Engineering Structures Built to Endure
          </h1>

          <p className="max-w-prose font-body text-body-lg text-pretty text-surface-container-high">
            GS Group of Construction delivers commercial towers, custom residential
            estates, and municipal infrastructure across North America with
            fixed-schedule discipline and uncompromising safety.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-2">
            <Button href="/quote">Get a Quote</Button>
            <Button
              href="/projects"
              variant="outline"
              className="border-surface/40 bg-primary/60 text-on-primary hover:bg-primary/80"
            >
              Explore Projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
