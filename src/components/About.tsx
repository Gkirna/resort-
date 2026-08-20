import { Leaf } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resortData } from "@/data/resortData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function About() {
  const { about } = resortData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-y overflow-hidden bg-cream-100"
    >
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Text — first on mobile, right column on desktop */}
          <Reveal className="order-1 min-w-0 lg:order-2 lg:col-span-6">
            <SectionHeading
              id="about-heading"
              eyebrow={about.eyebrow}
              title={about.heading}
            />

            <div className="mt-6 space-y-5 text-base leading-relaxed text-stone-600 sm:text-lg">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={about.secondaryCta.href} variant="secondary">
                {about.secondaryCta.label}
              </Button>
              <Button
                href={buildWhatsAppUrl(about.primaryCta.whatsappMessage)}
                external
                variant="primary"
              >
                {about.primaryCta.label}
              </Button>
            </div>
          </Reveal>

          {/* Image composition — second on mobile, left column on desktop */}
          <Reveal
            delay={120}
            className="order-2 min-w-0 lg:order-1 lg:col-span-6"
          >
            <div className="relative pr-10 pb-12 sm:pr-16 sm:pb-16">
              <div className="relative isolate">
                {/* Offset gold hairline frame behind the main image */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 hidden translate-x-4 translate-y-4 rounded-2xl border border-gold-400/40 sm:block"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-soft">
                  <Image
                    src={about.mainImage.src}
                    alt={about.mainImage.alt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="absolute right-0 bottom-0 aspect-[9/11] w-[48%] overflow-hidden rounded-2xl border-[6px] border-cream-100 shadow-lift">
                <Image
                  src={about.detailImage.src}
                  alt={about.detailImage.alt}
                  fill
                  sizes="(min-width: 1024px) 22vw, 48vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute top-6 left-4 max-w-[14rem] rounded-2xl border border-stone-200/70 bg-cream-50/95 p-4 shadow-lift backdrop-blur sm:top-10 sm:-left-2 sm:p-5">
                <Leaf
                  className="h-5 w-5 text-gold-500"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p className="mt-3 font-display text-lg leading-tight text-charcoal sm:text-xl">
                  {about.highlightCard.title}
                </p>
                <p className="mt-1 hidden text-xs text-stone-600 sm:block">
                  {about.highlightCard.subtitle}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
