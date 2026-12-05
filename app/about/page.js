import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import OptimizedImage from "@/components/ui/OptimizedImage";
import PageHero from "@/components/ui/PageHero";
import { company } from "@/lib/data/company";
import { founder } from "@/lib/data/team";

export const metadata = {
  title: "About Us",
  description:
    "Built on structural integrity since 2002. Learn about GS Group of Construction's history, vision, mission, and credentials.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About GS Group of Construction"
        title="Built on Structural Integrity Since 2002"
        description="GS Group of Construction is a licensed general contracting, architecture, and civil infrastructure firm headquartered in Austin, Texas."
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Button href="/team">Meet Our Leadership</Button>
          <Button href="/quote" variant="secondary">
            View Credentials
          </Button>
        </div>
      </PageHero>

      <section className="section-pad bg-surface">
        <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative h-96 overflow-hidden rounded-md border border-outline-variant shadow-sm">
              <OptimizedImage
                src={founder.image}
                alt={founder.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="h-full w-full"
                priority
              />
            </div>
          </div>
          <div className="flex flex-col gap-gutter-lg lg:col-span-7">
            <p className="font-body text-body-lg text-pretty text-on-surface-variant">
              What began as a boutique structural engineering practice in Austin
              has grown into a full-service construction enterprise operating
              across Texas, Colorado, and the Pacific Northwest.
            </p>
            <div>
              <span className="font-label text-label-md uppercase tracking-wider text-warning">
                Founder & Managing Director
              </span>
              <h2 className="mt-2 font-headline text-headline-md text-on-surface">
                {founder.name}
              </h2>
              <p className="mt-1 font-mono text-mono-md text-on-surface-variant">
                {founder.credentials}
              </p>
              <p className="mt-4 font-body text-body-md text-pretty text-on-surface-variant">
                {founder.bio}
              </p>
              <blockquote className="mt-6 border-l-4 border-accent pl-4 font-body text-body-lg text-on-surface">
                “{founder.quote}”
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-outline-variant bg-surface-container-low">
        <div className="container-page">
          <div className="mb-10 max-w-2xl">
            <span className="font-label text-label-md uppercase tracking-wider text-warning">
              History & Experience
            </span>
            <h2 className="mt-2 font-headline text-headline-lg text-on-surface">
              24+ Years of Disciplined Growth
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
            {company.timeline.map((item) => (
              <article
                key={item.year}
                className="rounded-md border border-outline-variant bg-surface p-6 shadow-sm"
              >
                <p className="font-mono text-mono-md text-warning">{item.year}</p>
                <h3 className="mt-2 font-headline text-headline-sm text-on-surface">
                  {item.title}
                </h3>
                <p className="mt-2 font-body text-body-md text-on-surface-variant">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="rounded-md border border-outline-variant bg-surface-container-low p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded bg-accent-subtle text-accent">
              <Icon name="visibility" className="text-headline-sm" />
            </div>
            <h2 className="font-headline text-headline-md text-on-surface">Our Vision</h2>
            <p className="mt-3 font-body text-body-lg text-on-surface-variant">
              {company.vision}
            </p>
          </div>
          <div className="rounded-md border border-outline-variant bg-surface-container-low p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded bg-accent-subtle text-accent">
              <Icon name="flag" className="text-headline-sm" />
            </div>
            <h2 className="font-headline text-headline-md text-on-surface">Our Mission</h2>
            <p className="mt-3 font-body text-body-lg text-on-surface-variant">
              {company.mission}
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-outline-variant bg-surface-container-low">
        <div className="container-page">
          <div className="mb-10">
            <span className="font-label text-label-md uppercase tracking-wider text-warning">
              Credentials & Milestones
            </span>
            <h2 className="mt-2 font-headline text-headline-lg text-on-surface">
              Company Achievements
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
            {company.achievements.map((item) => (
              <div
                key={item.label}
                className="rounded-md border border-outline-variant bg-surface p-6"
              >
                <p className="font-display text-display-md tabular-nums text-on-surface">
                  {item.value}
                </p>
                <p className="mt-2 font-label text-label-lg text-on-surface">
                  {item.label}
                </p>
                <p className="mt-2 font-body text-body-sm text-on-surface-variant">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page">
          <div className="mb-10 max-w-2xl">
            <span className="font-label text-label-md uppercase tracking-wider text-warning">
              Why Choose GS Group
            </span>
            <h2 className="mt-2 font-headline text-headline-lg text-on-surface">
              Accountability Built Into Every Contract
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
            {company.whyUs.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-md border border-outline-variant bg-surface-container-low p-6"
              >
                <Icon name={item.icon} className="shrink-0 text-accent text-headline-sm" />
                <div>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-body text-body-md text-on-surface-variant">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
