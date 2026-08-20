"use client";

import { useEffect } from "react";

/**
 * Smooth-scrolls same-page anchor links (nav, hero, footer…) without using
 * `html { scroll-behavior: smooth }`, which would also animate Back/Forward
 * history restoration through the whole page on phones.
 *
 * - Respects prefers-reduced-motion (instant jump).
 * - Pushes the hash first, then scrolls — the same order as a native fragment
 *   navigation, so the Back button restores the previous position correctly.
 * - Honours `scroll-padding-top` (the fixed header) via scrollIntoView.
 * - Leaves the skip link and already-handled clicks (e.g. the mobile menu)
 *   alone.
 */
/**
 * Scroll to an in-page target the way a native fragment navigation would:
 * history entry first (skipped when already there), then scroll, then move
 * keyboard/screen-reader focus to the section so Tab continues from it.
 */
export function navigateToAnchor(target: HTMLElement, href: string) {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (window.location.hash !== href) {
    window.history.pushState(null, "", href);
  }
  target.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

export function SmoothAnchors() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = (
        event.target as Element | null
      )?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#" || href === "#main") return;

      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      event.preventDefault();
      navigateToAnchor(target, href);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
