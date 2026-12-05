import GalleryGrid from "@/components/projects/GalleryGrid";
import PageHero from "@/components/ui/PageHero";
import { getGalleryItems } from "@/lib/data/projects";

export const metadata = {
  title: "Project Gallery",
  description:
    "Visual archive of commercial, residential, and civil construction photography from GS Group of Construction job sites.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  const items = getGalleryItems();

  return (
    <>
      <PageHero
        eyebrow="Visual Archive"
        title="Project Gallery"
        description="Browse site photography from active and completed commissions across our regional portfolio."
      />
      <section className="section-pad bg-surface">
        <div className="container-page">
          <GalleryGrid items={items} />
        </div>
      </section>
    </>
  );
}
