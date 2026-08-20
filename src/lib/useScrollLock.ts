"use client";

import { useEffect } from "react";

/**
 * Locks page scrolling while `active` is true.
 *
 * Uses the position:fixed technique rather than `overflow: hidden` because iOS
 * Safari ignores overflow on <body> for touch scrolling. The current scroll
 * offset is preserved and restored (instantly, bypassing smooth scrolling).
 * A counter lets several overlays (menu, lightbox) share the lock safely.
 */

interface SavedState {
  scrollY: number;
  styles: Record<
    "position" | "top" | "left" | "right" | "width" | "overflow",
    string
  >;
}

let lockCount = 0;
let saved: SavedState | null = null;

function lock() {
  const body = document.body;
  const scrollY = window.scrollY;
  saved = {
    scrollY,
    styles: {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    },
  };
  body.style.position = "fixed";
  body.style.top = `-${scrollY}px`;
  body.style.left = "0";
  body.style.right = "0";
  body.style.width = "100%";
  body.style.overflow = "hidden";
}

function unlock() {
  if (!saved) return;
  const body = document.body;
  Object.assign(body.style, saved.styles);
  window.scrollTo({ top: saved.scrollY, behavior: "instant" });
  saved = null;
}

export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    lockCount += 1;
    if (lockCount === 1) lock();
    return () => {
      lockCount -= 1;
      if (lockCount === 0) unlock();
    };
  }, [active]);
}
