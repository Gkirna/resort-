import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { resortData } from "@/data/resortData";
import { telHref } from "@/lib/links";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FinalCTA() {
  const { finalCta, contact } = resortData;

  return (
    <section
      id="book"
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-forest-900 text-cream-50"
    >
      <Image
        src={finalCta.image.src}
        alt={finalCta.image.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      {/* Readability overlay + a soft settle into the footer below */}
      <div aria-hidden="true" className="absolute inset-0 bg-forest-900/70" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-forest-900/80 to-transparent"
      />

      <div className="container-x relative z-10 py-28 md:py-36 lg:py-44">
        <Reveal className="flex flex-col items-center text-center">
          <span aria-hidden="true" className="flex items-center gap-3">
            <span className="h-px w-10 bg-gold-400" />
            <span className="h-1.5 w-1.5 rotate-45 border border-gold-400" />
            <span className="h-px w-10 bg-gold-400" />
          </span>

          <h2
            id="final-cta-heading"
            className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl"
          >
            {finalCta.heading}
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-sand-200 sm:text-lg">
            {finalCta.description}
          </p>

          <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <Button
              href={buildWhatsAppUrl(finalCta.primaryCta.whatsappMessage)}
              external
              variant="light"
              size="lg"
              className="w-full sm:w-auto"
            >
              {finalCta.primaryCta.label}
            </Button>
            <Button
              href={telHref(contact.phone.e164)}
              variant="outline-light"
              size="lg"
              className="w-full sm:w-auto"
            >
              {finalCta.callCtaLabel}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
