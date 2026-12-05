export default function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="border-b border-outline-variant bg-surface-container-low">
      <div className="container-page section-pad">
        <div className="flex max-w-3xl flex-col gap-gutter-md">
          {eyebrow && (
            <span className="font-label text-label-md uppercase tracking-wider text-warning">
              {eyebrow}
            </span>
          )}
          <h1 className="text-display-responsive text-balance text-on-surface">
            {title}
          </h1>
          {description && (
            <p className="max-w-2xl font-body text-body-lg text-pretty text-on-surface-variant">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
