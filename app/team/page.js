import Button from "@/components/ui/Button";
import OptimizedImage from "@/components/ui/OptimizedImage";
import PageHero from "@/components/ui/PageHero";
import { team } from "@/lib/data/team";

export const metadata = {
  title: "Our Team",
  description:
    "Meet the licensed engineers, architects, and site leaders behind every GS Group of Construction structure.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership & Engineering"
        title="The Engineers & Builders Behind Every Structure"
        description="Our senior leadership team combines licensed structural engineering, architectural design, and field supervision across every phase of construction."
      />

      <section className="section-pad bg-surface">
        <div className="container-page grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <article
              key={member.id}
              className="overflow-hidden rounded-md border border-outline-variant bg-surface shadow-sm"
            >
              <div className="relative aspect-square">
                <OptimizedImage
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-full w-full"
                />
              </div>
              <div className="p-6">
                <p className="font-label text-label-md uppercase tracking-wider text-warning">
                  {member.role}
                </p>
                <h2 className="mt-2 font-headline text-headline-sm text-on-surface">
                  {member.name}
                </h2>
                <p className="mt-3 font-body text-body-md text-on-surface-variant">
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad border-t border-outline-variant bg-surface-container-low">
        <div className="container-page flex flex-col items-start justify-between gap-6 rounded-md border border-outline-variant bg-primary p-8 text-on-primary md:flex-row md:items-center md:p-10">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-lg">
              Work Directly With Our Principal Engineers
            </h2>
            <p className="mt-3 font-body text-body-lg text-surface-container-high">
              Every project is assigned a dedicated principal engineer and site
              superintendent from pre-construction through handover.
            </p>
          </div>
          <Button href="/quote">Schedule Consultation</Button>
        </div>
      </section>
    </>
  );
}
