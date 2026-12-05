import { company } from "@/lib/data/company";

export default function StatsStrip() {
  return (
    <section className="border-b border-outline-variant bg-surface">
      <div className="container-page py-10">
        <div className="grid grid-cols-2 gap-gutter-xl lg:grid-cols-4">
          {company.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span
                className={`text-display-md-responsive tabular-nums ${
                  stat.accent ? "text-warning" : "text-on-surface"
                }`}
              >
                {stat.value}
              </span>
              <span className="font-body text-body-md text-on-surface-variant">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
