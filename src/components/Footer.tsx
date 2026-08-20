import { Mail, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { resortData } from "@/data/resortData";
import { cn } from "@/lib/cn";
import { mailtoHref, telHref } from "@/lib/links";
import type { SocialLink } from "@/types/resort";

const socialIconClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream-50/20 text-cream-50";

/**
 * Social profile icon. Until a real URL replaces the "#" placeholder in
 * resortData it renders as a non-interactive badge (a "#" link would jump the
 * visitor back to the top of the page).
 */
function SocialProfile({ item }: { item: SocialLink }) {
  if (item.url === "#") {
    return (
      <span
        role="img"
        aria-label={`${item.label} (coming soon)`}
        title="Coming soon"
        className={cn(socialIconClass, "opacity-60")}
      >
        <SocialIcon platform={item.platform} className="h-5 w-5" />
      </span>
    );
  }
  return (
    <a
      href={item.url}
      aria-label={item.label}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        socialIconClass,
        "transition hover:border-gold-400 hover:text-gold-300 active:text-gold-300",
      )}
    >
      <SocialIcon platform={item.platform} className="h-5 w-5" />
    </a>
  );
}

export function Footer() {
  const { name, location, footer, nav, contact, social } = resortData;
  // Line 1 of the address is the resort name, already shown in the logo.
  const [, addressStreet, addressLocality] = contact.address.lines;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-900 text-cream-50">
      <div
        aria-hidden="true"
        className="h-px w-full bg-linear-to-r from-transparent via-gold-400/60 to-transparent"
      />

      <div className="container-x py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="min-w-0 lg:col-span-5">
            <Logo name={name} subtitle={location.shortLabel} tone="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand-200">
              {footer.description}
            </p>
            <ul role="list" className="mt-6 flex gap-3">
              {social.map((item) => (
                <li key={item.platform}>
                  <SocialProfile item={item} />
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <nav
            aria-labelledby="footer-explore"
            className="min-w-0 lg:col-span-3"
          >
            <h2 id="footer-explore" className="eyebrow text-gold-300">
              Explore
            </h2>
            <ul role="list" className="mt-3 space-y-0.5">
              {nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="flex min-h-11 items-center text-sm text-cream-100/85 transition-colors hover:text-gold-300 active:text-gold-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="min-w-0 lg:col-span-4">
            <h2 id="footer-contact" className="eyebrow text-gold-300">
              Contact
            </h2>
            <ul
              role="list"
              aria-labelledby="footer-contact"
              className="mt-5 space-y-4 text-sm"
            >
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-gold-400"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <a
                  href={telHref(contact.phone.e164)}
                  className="inline-flex min-h-11 min-w-0 items-center text-cream-100/85 transition-colors hover:text-gold-300"
                >
                  {contact.phone.display}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-gold-400"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <a
                  href={mailtoHref(contact.email)}
                  className="inline-flex min-h-11 min-w-0 items-center break-all text-cream-100/85 transition-colors hover:text-gold-300"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <address className="min-w-0 leading-relaxed text-cream-100/85 not-italic">
                  {addressStreet}
                  <br />
                  {addressLocality}
                </address>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream-50/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 pb-[calc(6rem+env(safe-area-inset-bottom))] text-center text-xs text-cream-100/60 sm:flex-row sm:pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:pr-24 sm:text-left min-[1400px]:pr-12">
          <p>
            &copy; {year} {name}. All rights reserved.
          </p>
          <p className="font-display-italic text-sm text-gold-300 italic">
            {footer.closingLine}
          </p>
        </div>
      </div>
    </footer>
  );
}
