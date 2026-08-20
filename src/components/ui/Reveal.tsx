"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";

import { cn } from "@/lib/cn";

interface RevealProps {
  children: ReactNode;
  /** Wrapper element. Defaults to <div>. */
  as?: "div" | "section" | "article" | "li" | "figure" | "ul";
  className?: string;
  /** Stagger delay in ms. */
  delay?: number;
  id?: string;
}

/**
 * Two IntersectionObservers shared by every <Reveal> (no per-instance
 * observers, no synchronous layout reads during hydration):
 *
 *  - `entryObserver` answers "is any pixel of this element on screen right
 *    now?" once. Visible elements are left untouched; off-screen ones are
 *    hidden and handed to…
 *  - `revealObserver`, which reveals them once ≥10% is inside the top 92% of
 *    the viewport.
 */
let entryObserver: IntersectionObserver | null = null;
let revealObserver: IntersectionObserver | null = null;

function getObservers() {
  if (!entryObserver || !revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );
    const reveal = revealObserver;
    entryObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          observer.unobserve(entry.target);
          if (!entry.isIntersecting) {
            entry.target.classList.add("reveal-pending");
            reveal.observe(entry.target);
          }
        }
      },
      { threshold: 0 },
    );
  }
  return { entryObserver, revealObserver };
}

/**
 * Fades content up as it scrolls into view.
 *
 * Content is visible by default (server HTML is never hidden), so nothing is
 * blank before hydration on slow connections. Elements with any part on screen
 * when hydration happens are left untouched; the rest are hidden and revealed
 * as they enter. Reduced-motion users never see the effect.
 */
export function Reveal({
  children,
  as = "div",
  className,
  delay = 0,
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }
    const { entryObserver: entry, revealObserver: reveal } = getObservers();
    entry.observe(el);
    return () => {
      entry.unobserve(el);
      reveal.unobserve(el);
    };
  }, []);

  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;

  // All allowed tags share the HTMLElement API we use, so a single typed
  // element + ref cast keeps this polymorphic without `any`.
  const Component = as as "div";
  const elementRef = ref as RefObject<HTMLDivElement | null>;

  return (
    <Component
      ref={elementRef}
      id={id}
      className={cn("reveal", className)}
      style={style}
    >
      {children}
    </Component>
  );
}
