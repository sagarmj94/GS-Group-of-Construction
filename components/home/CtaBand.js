import Button from "@/components/ui/Button";

export default function CtaBand() {
  return (
    <section className="section-pad bg-surface">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-8 rounded-md border border-outline-variant bg-primary px-6 py-10 text-on-primary md:flex-row md:items-center md:px-10">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-lg text-balance">
              Ready to Break Ground on Your Next Project?
            </h2>
            <p className="mt-3 font-body text-body-lg text-surface-container-high">
              Request a preliminary cost estimate from our pre-construction team
              or download our 2026 corporate capability brochure.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/quote">Get a Quote</Button>
            <Button
              href="/contact"
              variant="outline"
              className="border-surface/40 text-on-primary hover:bg-primary/80"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
