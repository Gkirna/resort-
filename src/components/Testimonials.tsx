import { Quote } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resortData } from "@/data/resortData";

export function Testimonials() {
  const { testimonials } = resortData;
  const hasSample = testimonials.items.some((item) => item.isSample);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="section-y bg-cream-50"
    >
      <div className="container-x">
        <SectionHeading
          id="testimonials-heading"
          eyebrow={testimonials.eyebrow}
          title={testimonials.heading}
          description={testimonials.description}
          align="center"
        />

        <ul
          role="list"
          className="mt-14 grid grid-cols-1 gap-6 md:mt-16 lg:grid-cols-3"
        >
          {testimonials.items.map((item, index) => (
            <Reveal key={item.id} as="li" delay={index * 100} className="flex">
              <figure className="flex h-full w-full flex-col rounded-2xl border border-stone-200/70 bg-cream-100/70 p-8 shadow-soft">
                <Quote
                  className="h-6 w-6 text-gold-500"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <blockquote className="mt-5 flex-1 font-display-italic text-xl leading-snug text-charcoal italic sm:text-2xl">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-stone-200/70 pt-5">
                  <p className="text-sm font-semibold text-charcoal">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-600">
                    {item.context}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        {hasSample ? (
          <p className="mt-8 text-center text-xs text-stone-600">
            {testimonials.sampleNotice}
          </p>
        ) : null}
      </div>
    </section>
  );
}
