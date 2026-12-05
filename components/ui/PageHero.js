import Button from "@/components/ui/Button";

/**
 * Shared page hero used across About, Services, Projects, Team, Testimonials, etc.
 * Pass page-specific eyebrow/title/description/actions — layout stays consistent.
 */
export default function PageHero({
  eyebrow,
  title,
  description,
  actions = [],
  children,
}) {
  return (
    <section className="border-b border-outline-variant bg-surface-container-low">
      <div className="container-page section-pad">
        <div className="flex max-w-3xl flex-col gap-5 md:gap-6">
          {eyebrow ? (
            <span className="font-label text-label-md uppercase tracking-wider text-accent">
              {eyebrow}
            </span>
          ) : null}

          <h1 className="font-display text-[32px] font-bold leading-[1.45] tracking-[-0.5px] text-balance text-on-surface md:text-[48px] md:leading-[1.5] md:tracking-[-1px] lg:text-[52px]">
            {title}
          </h1>

          {description ? (
            <p className="max-w-2xl font-body text-body-lg text-pretty text-on-surface-variant">
              {description}
            </p>
          ) : null}

          {actions.length > 0 ? (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {actions.map((action) => (
                <Button
                  key={action.href + action.label}
                  href={action.href}
                  variant={action.variant || "primary"}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          ) : null}

          {children}
        </div>
      </div>
    </section>
  );
}
