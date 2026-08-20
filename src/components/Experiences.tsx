import Image from "next/image";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resortData } from "@/data/resortData";

export function Experiences() {
  const { experiences } = resortData;

  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="section-y bg-forest-900 text-cream-50"
    >
      <div className="container-x">
        <SectionHeading
          id="experiences-heading"
          eyebrow={experiences.eyebrow}
          title={experiences.heading}
          description={experiences.description}
          align="center"
          onDark
        />

        <ul
          role="list"
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-3"
        >
          {experiences.items.map((item, index) => (
            <Reveal key={item.id} as="li" delay={index * 80}>
              <article className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out-expo motion-safe:group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-forest-900/90 via-forest-900/30 to-forest-900/5"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span
                    aria-hidden="true"
                    className="mb-3 block h-px w-10 bg-gold-400"
                  />
                  <h3 className="font-display text-2xl text-cream-50">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-sand-200">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
