"use client";

import { MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface MapEmbedProps {
  src: string;
  title: string;
  /** Shown on the placeholder, e.g. the resort name. */
  heading: string;
  /** Shown under the heading, e.g. the full address. */
  caption: string;
  loadLabel: string;
  className?: string;
}

/**
 * Tap-to-load map facade. The Google Maps iframe is heavy enough to cause
 * scroll jank on phones even when lazy-loaded, so we render a lightweight
 * placeholder and only mount the iframe once the visitor asks for it.
 */
export function MapEmbed({
  src,
  title,
  heading,
  caption,
  loadLabel,
  className,
}: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // The "Show Map" button unmounts once tapped; keep keyboard/screen-reader
  // focus inside the map region instead of letting it fall back to <body>.
  useEffect(() => {
    if (loaded) wrapperRef.current?.focus({ preventScroll: true });
  }, [loaded]);

  return (
    <div
      ref={wrapperRef}
      tabIndex={-1}
      role={loaded ? "region" : undefined}
      aria-label={loaded ? title : undefined}
      className={cn("relative outline-none", className)}
    >
      {loaded ? (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--color-forest-100),var(--color-sand-100)_70%)]"
        />
      )}

      {!loaded ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full border border-gold-400/60 bg-cream-50 text-forest-700 shadow-soft">
            <MapPin className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-2xl text-charcoal">{heading}</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-stone-600">
              {caption}
            </p>
          </div>
          <Button
            type="button"
            variant="primary"
            onClick={() => setLoaded(true)}
          >
            <MapPin className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            {loadLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
