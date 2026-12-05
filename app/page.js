import dynamic from "next/dynamic";
import Hero from "@/components/home/Hero";
import StatsStrip from "@/components/home/StatsStrip";
import AboutPreview from "@/components/home/AboutPreview";
import LazySection from "@/components/ui/LazySection";
import { CardSkeleton, ProjectGridSkeleton } from "@/components/ui/Skeleton";

const ServicesPreview = dynamic(() => import("@/components/home/ServicesPreview"), {
  loading: () => (
    <div className="container-page section-pad">
      <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </div>
  ),
});

const ProjectsPreview = dynamic(() => import("@/components/home/ProjectsPreview"), {
  loading: () => (
    <div className="container-page section-pad">
      <ProjectGridSkeleton count={3} />
    </div>
  ),
});

const TestimonialsPreview = dynamic(
  () => import("@/components/home/TestimonialsPreview"),
  {
    loading: () => (
      <div className="container-page section-pad">
        <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-2">
          <CardSkeleton />
          <CardSkeleton />
        </div>
      </div>
    ),
  }
);

const CtaBand = dynamic(() => import("@/components/home/CtaBand"));

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <AboutPreview />
      <LazySection
        fallback={
          <div className="container-page section-pad">
            <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
            </div>
          </div>
        }
      >
        <ServicesPreview />
      </LazySection>
      <LazySection
        fallback={
          <div className="container-page section-pad">
            <ProjectGridSkeleton count={3} />
          </div>
        }
      >
        <ProjectsPreview />
      </LazySection>
      <LazySection
        fallback={
          <div className="container-page section-pad">
            <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-2">
              <CardSkeleton />
              <CardSkeleton />
            </div>
          </div>
        }
      >
        <TestimonialsPreview />
      </LazySection>
      <LazySection>
        <CtaBand />
      </LazySection>
    </>
  );
}
