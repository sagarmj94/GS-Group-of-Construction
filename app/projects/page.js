import ProjectFilters from "@/components/projects/ProjectFilters";
import ProjectGrid from "@/components/projects/ProjectGrid";
import PageHero from "@/components/ui/PageHero";
import { projects } from "@/lib/data/projects";

export const metadata = {
  title: "Projects",
  description:
    "Selected commercial, residential, and civil works across Texas, Colorado, and the Pacific Northwest.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const counts = {
    all: projects.length,
    ongoing: projects.filter((project) => project.status === "ongoing").length,
    completed: projects.filter((project) => project.status === "completed").length,
  };

  return (
    <>
      <PageHero
        eyebrow="Project Portfolio"
        title="Selected Commercial, Residential & Civil Works"
        description="Explore our active job sites and completed structural commissions across Texas, Colorado, and the Pacific Northwest."
      />

      <section className="section-pad bg-surface">
        <div className="container-page flex flex-col gap-10">
          <ProjectFilters showCategory counts={counts} />
          <ProjectGrid projects={projects} />
        </div>
      </section>
    </>
  );
}
