"use client";

import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";

import { cn } from "@/lib/cn";
import { useScrollLock } from "@/lib/useScrollLock";
import type { GalleryImage, Orientation } from "@/types/resort";

/** Minimum horizontal travel (px) for a swipe to change image. */
const SWIPE_THRESHOLD = 48;

interface GalleryGridProps {
  items: GalleryImage[];
}

/**
 * Grid spans + responsive `sizes` per orientation (wide tiles span two
 * columns, so they need twice the image width). DOM order = data order.
 */
const layoutByOrientation: Record<
  Orientation,
  { span: string; sizes: string }
> = {
  portrait: { span: "row-span-2", sizes: "(min-width: 1024px) 25vw, 50vw" },
  landscape: { span: "", sizes: "(min-width: 1024px) 25vw, 50vw" },
  wide: { span: "col-span-2", sizes: "(min-width: 1024px) 50vw, 100vw" },
};

const controlButtonClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 backdrop-blur transition hover:bg-cream-50/20 sm:h-12 sm:w-12";

/**
 * Masonry-style gallery with a native <dialog> lightbox.
 * Escape closes via the dialog's own cancel -> close flow; focus returns to
 * the thumbnail that opened the viewer once the dialog closes.
 */
export function GalleryGrid({ items }: GalleryGridProps) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const total = items.length;
  const isOpen = index !== null;
  const current = index === null ? null : items[index];

  const close = useCallback(() => setIndex(null), []);

  const showPrevious = useCallback(() => {
    setIndex((i) => (i === null ? null : (i + total - 1) % total));
  }, [total]);

  const showNext = useCallback(() => {
    setIndex((i) => (i === null ? null : (i + 1) % total));
  }, [total]);

  // Keep the native dialog in sync with state and move focus to "Close".
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Lock page scroll while the viewer is open (iOS-safe, shared with the menu).
  useScrollLock(isOpen);

  // Touch: swipe left/right to move between images.
  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") return;
    swipeStart.current = { x: event.clientX, y: event.clientY };
  };
  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) showNext();
    else showPrevious();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    }
  };

  // Clicking the dark area (not the image or a control) closes the viewer.
  const handleBackdropClick = (event: MouseEvent<HTMLElement>) => {
    if (event.target === event.currentTarget) close();
  };

  return (
    <>
      <ul
        role="list"
        className="grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[190px] sm:gap-4 lg:auto-rows-[230px] lg:grid-cols-4"
      >
        {items.map((item, itemIndex) => (
          <li
            key={item.id}
            className={cn(
              "relative",
              layoutByOrientation[item.orientation].span,
            )}
          >
            <button
              type="button"
              onClick={() => setIndex(itemIndex)}
              aria-label={`Open image: ${item.alt}`}
              className="group relative block h-full w-full overflow-hidden rounded-2xl"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes={layoutByOrientation[item.orientation].sizes}
                className="object-cover transition-transform duration-700 ease-out-expo motion-safe:group-hover:scale-[1.05]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-forest-900/0 transition-colors duration-300 group-hover:bg-forest-900/30 group-focus-visible:bg-forest-900/30"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 grid place-items-center"
              >
                <span className="rounded-full bg-forest-900/60 p-3 text-cream-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-6 w-6" strokeWidth={1.5} />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Image viewer"
        onClose={close}
        onClick={handleBackdropClick}
        onKeyDown={handleKeyDown}
        className="m-0 h-dvh max-h-none w-full max-w-none items-center justify-center overscroll-contain border-0 bg-transparent p-0 backdrop:bg-forest-900/92 backdrop:backdrop-blur-sm open:flex"
      >
        {current !== null && index !== null ? (
          <div
            onClick={handleBackdropClick}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              swipeStart.current = null;
            }}
            className="relative flex h-full w-full touch-pan-y flex-col items-center justify-center pt-[max(1rem,env(safe-area-inset-top))] pr-[max(1rem,env(safe-area-inset-right))] pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] select-none sm:pt-[max(2rem,env(safe-area-inset-top))] sm:pr-[max(2rem,env(safe-area-inset-right))] sm:pb-[max(2rem,env(safe-area-inset-bottom))] sm:pl-[max(2rem,env(safe-area-inset-left))]"
          >
            <figure className="relative w-full max-w-6xl">
              <div className="relative h-[72svh] w-full">
                <Image
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="92vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-sand-200">
                <span className="min-w-0 truncate">{current.alt}</span>
                <span aria-live="polite" className="shrink-0 tabular-nums">
                  {index + 1} / {total}
                </span>
              </figcaption>
            </figure>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className={cn(
                controlButtonClass,
                "absolute top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] sm:top-[max(1.5rem,env(safe-area-inset-top))] sm:right-[max(1.5rem,env(safe-area-inset-right))]",
              )}
            >
              <X className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className={cn(
                controlButtonClass,
                "absolute top-1/2 left-[max(0.5rem,env(safe-area-inset-left))] -translate-y-1/2 sm:left-[max(1.5rem,env(safe-area-inset-left))]",
              )}
            >
              <ChevronLeft
                className="h-6 w-6"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className={cn(
                controlButtonClass,
                "absolute top-1/2 right-[max(0.5rem,env(safe-area-inset-right))] -translate-y-1/2 sm:right-[max(1.5rem,env(safe-area-inset-right))]",
              )}
            >
              <ChevronRight
                className="h-6 w-6"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
