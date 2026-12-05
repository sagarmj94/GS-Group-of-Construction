import QuoteForm from "@/components/quote/QuoteForm";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "Request a Quote",
  description:
    "Receive a preliminary scope and cost estimate within 48 hours from GS Group of Construction pre-construction team.",
  alternates: { canonical: "/quote" },
};

const nextSteps = [
  "Pre-construction engineer reviews your inquiry within one business day.",
  "We schedule a feasibility call and request site documents if needed.",
  "You receive a preliminary scope and budget range within 48 hours.",
];

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Pre-Construction"
        title="Request a Quote"
        description="Receive a preliminary scope & cost estimate within 48 hours."
      />

      <section className="section-pad bg-surface">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <QuoteForm />
          </div>

          <aside className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-md border border-outline-variant bg-primary p-6 text-on-primary">
              <div className="mb-3 flex items-center gap-3">
                <Icon name="picture_as_pdf" className="text-accent text-headline-sm" />
                <h3 className="font-headline text-headline-sm">
                  2026 Capability Profile
                </h3>
              </div>
              <p className="font-body text-body-md text-surface-container-high">
                Download our safety metrics, bonding capacity, and case studies.
              </p>
              <Button className="mt-4 w-full" href="/quote">
                <Icon name="download" className="text-title-lg" />
                Download PDF
              </Button>
            </div>

            <div className="rounded-md border border-outline-variant bg-surface-container-low p-6">
              <h3 className="font-title text-title-lg text-on-surface">
                What Happens Next
              </h3>
              <ul className="mt-4 space-y-4">
                {nextSteps.map((step) => (
                  <li key={step} className="flex items-start gap-3">
                    <Icon
                      name="check_circle"
                      className="mt-0.5 shrink-0 text-warning text-title-lg"
                    />
                    <span className="font-body text-body-md text-on-surface-variant">
                      {step}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
