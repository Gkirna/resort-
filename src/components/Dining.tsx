import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resortData } from "@/data/resortData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Dining() {
  const { dining } = resortData;

  return (
    <section
      id="dining"
      aria-labelledby="dining-heading"
      className="section-y bg-cream-100"
    >
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="min-w-0">
            <div className="relative isolate sm:mr-4 sm:mb-4">
              {/* Offset gold hairline frame behind the image */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 hidden translate-x-4 translate-y-4 rounded-2xl border border-gold-400/40 sm:block"
              />
              <div className="relative aspect-[6/5] overflow-hidden rounded-2xl shadow-soft">
                <Image
                  src={dining.image.src}
                  alt={dining.image.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="min-w-0">
            <SectionHeading
              id="dining-heading"
              eyebrow={dining.eyebrow}
              title={dining.heading}
              description={dining.description}
            />

            <ul
              role="list"
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {dining.highlights.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-stone-200/70 bg-cream-50 px-4 py-3"
                >
                  <Icon
                    className="h-5 w-5 shrink-0 text-forest-700"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 text-sm font-medium text-charcoal">
                    {label}
                  </span>
                </li>
              ))}
            </ul>

            <Button
              href={buildWhatsAppUrl(dining.cta.whatsappMessage)}
              external
              variant="primary"
              className="mt-10"
            >
              {dining.cta.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
