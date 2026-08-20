import type { LucideIcon } from "lucide-react";

/** A local image under /public. `width`/`height` are the intrinsic pixel size. */
export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type Orientation = "portrait" | "landscape" | "wide";

export interface GalleryImage extends ImageAsset {
  id: string;
  orientation: Orientation;
}

export interface NavLink {
  label: string;
  href: `#${string}`;
}

export type SocialPlatform = "instagram" | "facebook";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  /** Leave as "#" until the real profile URL is known. */
  url: string;
}

export interface IconLabel {
  icon: LucideIcon;
  label: string;
}

export interface Highlight {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  details: IconLabel[];
  /** Free text, e.g. "Enquire for Pricing" or "From Rs. 4,500 / night". */
  price: string;
  badge?: string;
  image: ImageAsset;
  ctaLabel: string;
  whatsappMessage: string;
}

export interface Experience {
  id: string;
  title: string;
  description: string;
  image: ImageAsset;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  /** e.g. "Family weekend" */
  context: string;
  /** true = demo placeholder. Replace with a verified review and set to false. */
  isSample: boolean;
}

export interface EventCategory {
  icon: LucideIcon;
  title: string;
  description: string;
}

/** A call-to-action that opens WhatsApp with a prefilled message. */
export interface WhatsAppCta {
  label: string;
  whatsappMessage: string;
}

/** A call-to-action that scrolls to a section. */
export interface AnchorCta {
  label: string;
  href: `#${string}`;
}

export interface ContactInfo {
  phone: {
    /** Human-readable, e.g. "+91 63613 44708" */
    display: string;
    /** E.164 for tel: links, e.g. "+916361344708" */
    e164: string;
  };
  whatsapp: {
    /** Digits only, international, no "+" — e.g. "916361344708" */
    number: string;
    /** What to show on screen for WhatsApp, e.g. "6361344708" */
    display: string;
  };
  email: string;
  address: {
    lines: readonly [string, string, string];
    full: string;
    street: string;
    locality: string;
    region: string;
    country: string;
    countryCode: string;
  };
}

export interface LocationInfo {
  /** Short locality label for the logo lockup, e.g. "Bidadi, Karnataka" */
  shortLabel: string;
  mapsUrl: string;
  directionsUrl: string;
  /** Set to null to show an elegant placeholder instead of an iframe. */
  embedUrl: string | null;
}

export interface SectionIntro {
  eyebrow: string;
  heading: string;
  description?: string;
}

/** Labels for the navbar's booking / call buttons. */
export interface NavCtaLabels {
  bookLabel: string;
  mobileBookLabel: string;
  /** Rendered as "<callLabelPrefix> <phone display>" */
  callLabelPrefix: string;
}

export interface EnquiryFieldCopy {
  label: string;
  placeholder?: string;
}

/** Copy for the enquiry form. The form itself opens WhatsApp or email. */
export interface EnquiryConfig extends SectionIntro {
  /** Small reassurance line under the form. */
  note: string;
  /** First line of the composed message. */
  intro: string;
  emailSubject: string;
  fields: {
    name: EnquiryFieldCopy;
    phone: EnquiryFieldCopy;
    checkIn: EnquiryFieldCopy;
    checkOut: EnquiryFieldCopy;
    guests: EnquiryFieldCopy;
    interest: EnquiryFieldCopy;
    message: EnquiryFieldCopy;
  };
  /** Added after the room names in the "interested in" dropdown. */
  extraInterests: string[];
  interestPlaceholder: string;
  submitWhatsAppLabel: string;
  submitEmailLabel: string;
  successWhatsApp: string;
  successEmail: string;
  fallbackLabel: string;
  errors: {
    required: string;
    phone: string;
    dates: string;
    guests: string;
  };
}

export interface ResortData {
  name: string;
  tagline: string;
  /** One-paragraph description used for SEO + structured data. */
  description: string;

  site: {
    /** Canonical production URL — update after Netlify gives you a domain. */
    url: string;
    locale: string;
    themeColor: string;
    ogImage: ImageAsset;
  };

  contact: ContactInfo;
  location: LocationInfo;
  social: SocialLink[];
  nav: NavLink[];
  navCta: NavCtaLabels;

  whatsapp: {
    /** Used by the floating button and the "WhatsApp Us" contact card. */
    defaultMessage: string;
    /** Used by every "Book" CTA (navbar, hero, contact, final CTA). */
    bookingMessage: string;
    /** Used by "Plan Your Visit" in About. */
    generalMessage: string;
  };

  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    image: ImageAsset;
    primaryCta: WhatsAppCta;
    secondaryCta: AnchorCta;
  };

  highlights: Highlight[];

  about: SectionIntro & {
    paragraphs: string[];
    mainImage: ImageAsset;
    detailImage: ImageAsset;
    highlightCard: { title: string; subtitle: string };
    primaryCta: WhatsAppCta;
    secondaryCta: AnchorCta;
  };

  features: SectionIntro & { items: Feature[] };
  rooms: SectionIntro & { items: Room[] };
  experiences: SectionIntro & { items: Experience[] };
  gallery: SectionIntro & { items: GalleryImage[] };

  dining: SectionIntro & {
    highlights: IconLabel[];
    image: ImageAsset;
    cta: WhatsAppCta;
  };

  events: SectionIntro & {
    categories: EventCategory[];
    image: ImageAsset;
    cta: WhatsAppCta;
  };

  testimonials: SectionIntro & {
    items: Testimonial[];
    /** Shown under the section while any testimonial has isSample: true. */
    sampleNotice: string;
  };

  locationSection: SectionIntro & {
    directionsLabel: string;
    /** Label for the fallback link shown when no map embed is configured. */
    openMapsLabel: string;
    /** Button label on the map placeholder (the embed loads on tap). */
    loadMapLabel: string;
  };

  enquiry: EnquiryConfig;

  contactSection: SectionIntro & {
    whatsappCta: WhatsAppCta;
    callCtaLabel: string;
  };

  finalCta: {
    heading: string;
    description: string;
    image: ImageAsset;
    primaryCta: WhatsAppCta;
    callCtaLabel: string;
  };

  footer: {
    description: string;
    closingLine: string;
  };
}
