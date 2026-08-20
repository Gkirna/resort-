import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { IconCircle } from "@/components/ui/IconCircle";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resortData } from "@/data/resortData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Events() {
  const { events } = resortData;

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="section-y bg-sand-100"
    >
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              id="events-heading"
              eyebrow={events.eyebrow}
              title={events.heading}
              description={events.description}
            />

            <ul
              role="list"
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {events.categories.map(({ icon: Icon, title, description }) => (
                <li
                  key={title}
                  className="rounded-2xl border border-stone-200/70 bg-cream-50 p-5"
                >
                  <IconCircle size="sm" className="bg-cream-100">
                    <Icon
                      className="h-6 w-6"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </IconCircle>
                  <h3 className="mt-4 font-display text-xl text-charcoal">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm text-stone-600">{description}</p>
                </li>
              ))}
            </ul>

            <Button
              href={buildWhatsAppUrl(events.cta.whatsappMessage)}
              external
              variant="primary"
              className="mt-10"
            >
              {events.cta.label}
            </Button>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-soft sm:aspect-[4/3] lg:aspect-[4/5]">
              <Image
                src={events.image.src}
                alt={events.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
