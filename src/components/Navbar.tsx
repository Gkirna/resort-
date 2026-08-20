"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";

import { navigateToAnchor } from "@/components/SmoothAnchors";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";
import { useScrollLock } from "@/lib/useScrollLock";
import type { NavCtaLabels, NavLink } from "@/types/resort";

const NAV_HEIGHT_CLASS = "h-20"; // keep in sync with scroll-padding-top in globals.css

interface NavbarProps {
  name: string;
  subtitle: string;
  nav: NavLink[];
  /** Prebuilt WhatsApp booking URL (built on the server). */
  bookHref: string;
  /** tel: link (built on the server). */
  callHref: string;
  phoneDisplay: string;
  labels: NavCtaLabels;
}

/**
 * Presentational client component: everything it shows arrives as props from
 * the server page, so the content file never enters the client bundle.
 */
export function Navbar({
  name,
  subtitle,
  nav,
  bookHref,
  callHref,
  phoneDisplay,
  labels,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // Anchor chosen inside the mobile menu; navigated to once the menu has closed
  // and the scroll lock has been released (a locked body cannot scroll).
  const pendingHref = useRef<string | null>(null);

  useScrollLock(open);

  // Transparent over the hero, solid once the page scrolls.
  useEffect(() => {
    const onScroll = () => {
      // While an overlay has locked the page (body is fixed) scrollY reads 0;
      // ignore those events so the header state doesn't flicker on unlock.
      if (document.body.style.position === "fixed") return;
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu open: make the rest of the page inert (so Tab and screen
  // readers can't reach content behind the panel), close on Escape or when the
  // viewport grows to desktop.
  useEffect(() => {
    if (!open) return;

    // Flag the open state on <body> (the floating WhatsApp button hides itself
    // via CSS while this is set, so its React-owned `inert` is never touched
    // here) and make the page content behind the panel inert.
    document.body.dataset.menuOpen = "";
    const background = Array.from(document.body.children).filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement &&
        !el.hasAttribute("inert") &&
        !el.matches(
          "header, #mobile-menu, [data-fab], script, style, noscript",
        ),
    );
    background.forEach((el) => el.setAttribute("inert", ""));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onMediaChange);
    return () => {
      delete document.body.dataset.menuOpen;
      background.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onMediaChange);
    };
  }, [open]);

  // After the menu closes: resync the header state (the lock hid real
  // scroll events) and smooth-scroll to the section that was tapped, if any.
  useEffect(() => {
    if (open) return;
    const resync = requestAnimationFrame(() =>
      setScrolled(window.scrollY > 24),
    );
    const href = pendingHref.current;
    if (!href) return () => cancelAnimationFrame(resync);
    pendingHref.current = null;

    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;

    // Next frame: the scroll lock has released and layout has settled.
    requestAnimationFrame(() => navigateToAnchor(target, href));
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  /** While the menu is open, defer anchor navigation until it has closed. */
  const handleAnchorClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!open) return;
      event.preventDefault();
      pendingHref.current = href;
      setOpen(false);
    },
    [open],
  );

  const solid = scrolled || open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
          solid
            ? "border-stone-200/70 bg-cream-100 shadow-[0_1px_0_0_rgb(28_26_23_/_0.04)] supports-[backdrop-filter]:bg-cream-100/92 supports-[backdrop-filter]:backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <nav
          aria-label="Primary"
          className={cn(
            "container-x flex items-center justify-between gap-3 sm:gap-6",
            NAV_HEIGHT_CLASS,
          )}
        >
          <a
            href="#home"
            onClick={(event) => handleAnchorClick(event, "#home")}
            className="inline-flex min-h-11 min-w-0 items-center rounded-full"
            aria-label={`${name} — back to top`}
          >
            <Logo
              name={name}
              subtitle={subtitle}
              tone={solid ? "dark" : "light"}
            />
          </a>

          <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
            {nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    "relative inline-flex min-h-11 items-center px-1 text-sm font-medium tracking-wide transition-colors duration-200",
                    "after:absolute after:inset-x-1 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100",
                    solid
                      ? "text-stone-700 hover:text-forest-700"
                      : "text-cream-50/90 hover:text-white",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Button
              href={bookHref}
              external
              variant={solid ? "primary" : "light"}
              size="sm"
              className="max-sm:hidden"
            >
              {labels.bookLabel}
            </Button>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 lg:hidden",
                solid
                  ? "text-charcoal hover:bg-sand-100 active:bg-sand-100"
                  : "text-cream-50 hover:bg-cream-50/10 active:bg-cream-50/10",
              )}
            >
              {open ? (
                <X className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu
                  className="h-6 w-6"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/*
        Mobile menu panel — rendered as a sibling of <header>, not a child:
        the header's backdrop-blur creates a containing block, which would make
        this fixed panel size itself to the 80px header instead of the viewport.
        Height uses dvh so it tracks iOS/Android dynamic toolbars.
      */}
      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "fixed inset-x-0 top-20 z-[45] h-[calc(100dvh-5rem)] bg-cream-100 transition-[opacity,transform] duration-300 ease-(--ease-out-expo) lg:hidden",
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        <div className="container-x flex h-full flex-col overflow-y-auto overscroll-contain pt-6 pb-[max(2rem,env(safe-area-inset-bottom))]">
          <ul className="flex flex-col divide-y divide-stone-200/80">
            {nav.map((link, index) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(event) => handleAnchorClick(event, link.href)}
                  className={cn(
                    "flex items-center justify-between py-4 font-display text-3xl text-charcoal transition-[opacity,transform] duration-500 ease-(--ease-out-expo) active:text-forest-700",
                    open
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0",
                  )}
                  style={{
                    transitionDelay: open ? `${60 + index * 40}ms` : "0ms",
                  }}
                >
                  {link.label}
                  <ArrowUpRight
                    className="h-5 w-5 text-gold-500"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-col gap-3 pt-8">
            <Button
              href={bookHref}
              external
              variant="primary"
              size="lg"
              onClick={close}
            >
              {labels.mobileBookLabel}
            </Button>
            <Button
              href={callHref}
              variant="secondary"
              size="lg"
              onClick={close}
            >
              {labels.callLabelPrefix} {phoneDisplay}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
