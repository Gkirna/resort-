import { ChevronDown } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { resortData } from "@/data/resortData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Hero() {
  const { hero } = resortData;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh items-center overflow-hidden bg-forest-900 text-cream-50"
    >
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        priority
        fetchPriority="high"
        sizes="(orientation: portrait) 200vw, 100vw"
        quality={85}
        className="object-cover"
      />
      {/* Readability overlay — darker at the edges, lighter in the middle */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-forest-900/85 via-forest-900/60 to-forest-900/85"
      />

      <div className="container-x relative z-10 flex flex-col items-center pt-36 pb-32 text-center [text-shadow:0_1px_2px_rgb(19_38_25/0.5)] short:pt-24 short:pb-12 sm:pt-40 sm:short:pt-24">
        <p className="eyebrow flex items-center gap-3 text-gold-300">
          <span aria-hidden="true" className="h-px w-8 bg-gold-400" />
          {hero.eyebrow}
          <span aria-hidden="true" className="h-px w-8 bg-gold-400" />
        </p>

        <h1
          id="hero-heading"
          className="mt-6 max-w-4xl font-display text-5xl leading-[1.02] font-medium sm:text-6xl sm:short:text-5xl lg:text-7xl xl:text-[5.5rem]"
        >
          {hero.heading}
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-cream-100/90 short:hidden sm:text-lg">
          {hero.description}
        </p>

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 short:mt-6 sm:w-auto sm:flex-row">
          <Button
            href={buildWhatsAppUrl(hero.primaryCta.whatsappMessage)}
            external
            variant="light"
            size="lg"
            className="w-full sm:w-auto"
          >
            {hero.primaryCta.label}
          </Button>
          <Button
            href={hero.secondaryCta.href}
            variant="outline-light"
            size="lg"
            className="w-full sm:w-auto"
          >
            {hero.secondaryCta.label}
          </Button>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to the About section"
        className="absolute bottom-[calc(1.5rem+env(safe-area-inset-bottom))] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 rounded-full px-3 py-2 short:hidden text-[0.65rem] font-semibold tracking-[0.3em] text-cream-100/80 uppercase transition-colors duration-200 hover:text-cream-50"
      >
        <span>Scroll</span>
        <ChevronDown
          className="h-5 w-5 motion-safe:animate-float"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </a>
    </section>
  );
}
