import GalleryGrid from "@/components/projects/GalleryGrid";
import PageHero from "@/components/ui/PageHero";
import { pageHeroes } from "@/lib/data/pageHeroes";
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
      <PageHero {...pageHeroes.gallery} />
      <section className="section-pad bg-surface">
        <div className="container-page">
          <GalleryGrid items={items} />
        </div>
      </section>
    </>
  );
}
