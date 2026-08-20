import { GalleryGrid } from "@/components/GalleryGrid";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resortData } from "@/data/resortData";

export function Gallery() {
  const { gallery } = resortData;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="section-y bg-cream-50"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="gallery-heading"
            align="center"
            eyebrow={gallery.eyebrow}
            title={gallery.heading}
            description={gallery.description}
          />
        </Reveal>

        <Reveal delay={80} className="mt-14 md:mt-16">
          <GalleryGrid items={gallery.items} />
        </Reveal>
      </div>
    </section>
  );
}
