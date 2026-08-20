"use client";

import { useEffect, useState } from "react";

import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { cn } from "@/lib/cn";

interface FloatingWhatsAppButtonProps {
  href: string;
  label: string;
  tooltip: string;
}

/**
 * Regions that already offer their own WhatsApp path; the floating button
 * stays out of the way while any of them is on screen.
 *  - the hero (its primary CTA)            → hidden while > 35% visible
 *  - the enquiry form (its submit button) → hidden while any of it is visible,
 *    so it never sits over the fields being filled in
 */
const COVERED_REGIONS: Array<{ selector: string; threshold: number }> = [
  { selector: "#home", threshold: 0.35 },
  { selector: "#enquire form", threshold: 0 },
];

/**
 * The floating WhatsApp pill. Hidden (and inert, so neither tappable nor
 * focusable) while a covered region is on screen, then slides in. While the
 * mobile menu is open, body[data-menu-open] makes it invisible.
 *
 * Brand-colour exception: #25D366 is WhatsApp's official green (and #1ebe5b
 * its slightly deeper hover shade). These are the only raw hex values allowed
 * in a component; everything else uses the design tokens.
 */
export function FloatingWhatsAppButton({
  href,
  label,
  tooltip,
}: FloatingWhatsAppButtonProps) {
  // Which covered regions are currently on screen (hidden while non-empty).
  // Starts as "hero visible" so the server markup renders it hidden.
  const [covering, setCovering] = useState<string[]>(["#home"]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      const id = requestAnimationFrame(() => setCovering([]));
      return () => cancelAnimationFrame(id);
    }
    const observers = COVERED_REGIONS.flatMap(({ selector, threshold }) => {
      const el = document.querySelector(selector);
      if (!el) return [];
      const observer = new IntersectionObserver(
        ([entry]) => {
          const visible =
            entry.isIntersecting && entry.intersectionRatio > threshold;
          setCovering((prev) =>
            visible
              ? prev.includes(selector)
                ? prev
                : [...prev, selector]
              : prev.filter((s) => s !== selector),
          );
        },
        { threshold: [0, threshold, Math.min(threshold + 0.01, 1), 1] },
      );
      observer.observe(el);
      return [observer];
    });
    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-fab=""
      inert={covering.length > 0}
      className={cn(
        "group fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift ring-4 ring-cream-100/80 transition-[opacity,transform,background-color] duration-300 ease-out-expo hover:bg-[#1ebe5b] active:bg-[#1ebe5b] motion-safe:hover:scale-105 motion-safe:active:scale-95 sm:right-[max(1.5rem,env(safe-area-inset-right))]",
        // Hidden while a covered region is in view (inert) and while the mobile menu is open.
        "[&[inert]]:pointer-events-none [&[inert]]:translate-y-3 [&[inert]]:opacity-0",
        "[body[data-menu-open]_&]:invisible",
      )}
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full mr-3 hidden rounded-full bg-forest-900 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-cream-50 opacity-0 shadow-soft transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
      >
        {tooltip}
      </span>
    </a>
  );
}
