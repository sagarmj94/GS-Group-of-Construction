import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-on-primary">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,#3a4550_0%,#252525_55%,#1b1c1c_100%)]" />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[linear-gradient(90deg,transparent_0%,rgba(0,120,212,0.18)_100%)]" />
        <div className="absolute inset-0 bg-primary/55" />
      </div>

      <div className="relative container-page py-section-lg lg:py-28">
        <div className="flex max-w-2xl flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-surface/20 bg-surface/10 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="font-label text-label-md text-on-primary">
              Licensed General Contractors & Structural Engineers
            </span>
          </div>

          <h1 className="font-display text-[32px] font-bold leading-[1.15] tracking-[-0.5px] text-balance text-on-primary md:text-display-lg md:leading-[58px] md:tracking-[-1px]">
            <span className="block">Engineering Structures</span>
            <span className="block">Built to Endure</span>
          </h1>

          <p className="max-w-prose font-body text-body-lg text-pretty text-surface-container-high">
            GS Group of Construction delivers commercial towers, custom residential
            estates, and municipal infrastructure across North America with
            fixed-schedule discipline and uncompromising safety.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-2">
            <Button href="/quote">Get a Quote</Button>
            <Button href="/projects" variant="outlineDark">
              Explore Projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
