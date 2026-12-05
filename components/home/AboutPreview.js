import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { images } from "@/lib/data/images";

export default function AboutPreview() {
  return (
    <section id="about" className="section-pad bg-surface">
      <div className="container-page">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-md border border-outline-variant shadow-sm">
              <div className="relative h-80 md:h-96">
                <OptimizedImage
                  src={images.about}
                  alt="Civil engineers reviewing structural blueprints on site"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-lg lg:col-span-6">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase tracking-wider text-warning">
                About GS Group of Construction
              </span>
              <h2 className="font-headline text-headline-lg text-balance text-on-surface">
                Precision Execution From Groundbreaking to Handover
              </h2>
            </div>

            <p className="font-body text-body-lg text-pretty text-on-surface-variant">
              Founded in 2002, GS Group of Construction pairs in-house structural
              engineering with disciplined field management. Every site is
              overseen by senior project directors who maintain transparent
              weekly cost tracking and strict OSHA safety compliance.
            </p>

            <div className="grid grid-cols-1 gap-gutter-md pt-2 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded border border-outline-variant bg-surface-container-low p-4">
                <Icon name="verified" className="text-accent text-headline-sm" />
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-lg text-on-surface">
                    ISO 9001 Certified
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Audited quality control across all structural phases
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded border border-outline-variant bg-surface-container-low p-4">
                <Icon name="engineering" className="text-accent text-headline-sm" />
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-lg text-on-surface">
                    In-House Engineering
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    45+ licensed civil & MEP specialists on staff
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Button href="/about" variant="secondary">
                Read Our Story
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
