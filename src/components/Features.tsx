import { IconCircle } from "@/components/ui/IconCircle";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resortData } from "@/data/resortData";

/** "Why choose us" — six calm reasons, one card each, on the light cream surface. */
export function Features() {
  const { features } = resortData;

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="section-y bg-cream-50"
    >
      <div className="container-x">
        <SectionHeading
          id="features-heading"
          align="center"
          eyebrow={features.eyebrow}
          title={features.heading}
          description={features.description}
        />

        <ul
          role="list"
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-16 lg:grid-cols-3"
        >
          {features.items.map((item, index) => (
            <Reveal
              key={item.title}
              as="li"
              delay={index * 80}
              className="flex"
            >
              <article className="group flex h-full w-full min-w-0 flex-col rounded-2xl border border-stone-200/70 bg-cream-50 p-8 shadow-soft transition duration-300 hover:border-gold-400/60 hover:shadow-lift motion-safe:hover:-translate-y-1">
                <IconCircle>
                  <item.icon
                    className="h-6 w-6"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </IconCircle>
                <h3 className="mt-6 font-display text-2xl text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-3 leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
