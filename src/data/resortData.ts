/**
 * ============================================================================
 *  ELEGANT RETREAT — CENTRAL CONTENT FILE
 * ============================================================================
 *
 *  This is the ONE file to edit for content changes. Components read from it.
 *
 *  VERIFIED (real) information:
 *    - Resort name, phone, WhatsApp, email, address
 *
 *  SAMPLE / DEMO content (replace before going live):
 *    - Room names, capacities, amenities and prices
 *    - Experiences, dining highlights, event categories
 *    - Testimonials (all marked isSample: true)
 *    - Social media URLs ("#" until provided)
 *    - site.url (update once the Netlify domain is known)
 *
 *  Images are listed in ./images.ts — see public/images/README.md.
 * ============================================================================
 */

import {
  BedDouble,
  Briefcase,
  Cake,
  ChefHat,
  Coffee,
  Expand,
  Heart,
  Leaf,
  MapPin,
  PartyPopper,
  Salad,
  Snowflake,
  Sparkles,
  Sun,
  Trees,
  Users,
  UtensilsCrossed,
  Waves,
} from "lucide-react";

import { galleryImages, images } from "@/data/images";
import {
  googleMapsDirectionsUrl,
  googleMapsEmbedUrl,
  googleMapsSearchUrl,
} from "@/lib/links";
import type { ResortData } from "@/types/resort";

// ---------------------------------------------------------------------------
// Verified contact details
// ---------------------------------------------------------------------------
const NAME = "Elegant Retreat";
const ADDRESS_FULL = "Chikkakuntanahalli, B. Hosur, Bidadi, Karnataka, India";

// ---------------------------------------------------------------------------
// WhatsApp messages (prefilled when a visitor taps a CTA)
// ---------------------------------------------------------------------------
const DEFAULT_MESSAGE =
  "Hello! I'm interested in Elegant Retreat. Please share availability and pricing.";
const BOOKING_MESSAGE =
  "Hello! I'm interested in booking a stay at Elegant Retreat. Please share availability, pricing, and package details.";
const GENERAL_MESSAGE = "Hello! I'd like to know more about Elegant Retreat.";
const EVENT_MESSAGE =
  "Hello! I'd like to know more about hosting an event or celebration at Elegant Retreat.";
const PACKAGES_MESSAGE =
  "Hello! I'd like to know about food and stay packages available at Elegant Retreat.";

export const resortData: ResortData = {
  name: NAME,
  tagline: "Your Perfect Escape Into Nature",
  description:
    "Discover Elegant Retreat near Bidadi, Karnataka — a peaceful getaway for relaxing stays, memorable moments, and time spent together.",

  site: {
    // TODO: replace with the final domain (e.g. https://www.elegantretreat.in)
    url: "https://elegant-retreat.netlify.app",
    locale: "en_IN",
    themeColor: "#1b3426",
    ogImage: images.og,
  },

  contact: {
    phone: {
      display: "+91 63613 44708",
      e164: "+916361344708",
    },
    whatsapp: {
      number: "916361344708",
      display: "6361344708",
    },
    email: "elegantfarms2@gmail.com",
    address: {
      lines: [NAME, "Chikkakuntanahalli, B. Hosur", "Bidadi, Karnataka, India"],
      full: ADDRESS_FULL,
      street: "Chikkakuntanahalli, B. Hosur",
      locality: "Bidadi",
      region: "Karnataka",
      country: "India",
      countryCode: "IN",
    },
  },

  location: {
    shortLabel: "Bidadi, Karnataka",
    mapsUrl: googleMapsSearchUrl(ADDRESS_FULL),
    directionsUrl: googleMapsDirectionsUrl(ADDRESS_FULL),
    // Keyless Google Maps embed. Set to null to show a placeholder panel instead.
    embedUrl: googleMapsEmbedUrl(ADDRESS_FULL),
  },

  // Replace "#" with the real profile URLs when available.
  social: [
    { platform: "instagram", label: "Instagram", url: "#" },
    { platform: "facebook", label: "Facebook", url: "#" },
  ],

  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Stay", href: "#stay" },
    { label: "Experiences", href: "#experiences" },
    { label: "Gallery", href: "#gallery" },
    { label: "Location", href: "#location" },
    { label: "Enquire", href: "#enquire" },
    { label: "Contact", href: "#contact" },
  ],

  navCta: {
    bookLabel: "Book Now",
    mobileBookLabel: "Book on WhatsApp",
    callLabelPrefix: "Call",
  },

  whatsapp: {
    defaultMessage: DEFAULT_MESSAGE,
    bookingMessage: BOOKING_MESSAGE,
    generalMessage: GENERAL_MESSAGE,
  },

  hero: {
    eyebrow: "Elegant Retreat",
    heading: "Your Perfect Escape Into Nature",
    description:
      "Escape the everyday and discover peaceful moments, beautiful surroundings, and memorable experiences at Elegant Retreat.",
    image: images.hero.main,
    primaryCta: { label: "Book Your Stay", whatsappMessage: BOOKING_MESSAGE },
    secondaryCta: { label: "Explore the Retreat", href: "#about" },
  },

  // SAMPLE — no numeric claims on purpose.
  highlights: [
    {
      icon: Trees,
      title: "Peaceful Natural Surroundings",
      description: "Greenery, fresh air and quiet mornings.",
    },
    {
      icon: BedDouble,
      title: "Comfortable Stays",
      description: "Thoughtfully designed spaces to unwind.",
    },
    {
      icon: Users,
      title: "Family & Group Friendly",
      description: "Room for everyone to relax together.",
    },
    {
      icon: MapPin,
      title: "Easy to Reach",
      description: "A short drive from Bengaluru via Bidadi.",
    },
  ],

  about: {
    eyebrow: "About Elegant Retreat",
    heading: "A Place to Slow Down and Reconnect",
    paragraphs: [
      "Nestled near Bidadi in peaceful surroundings, Elegant Retreat is a place to step away from the rush of everyday life. Whether you are planning a relaxing getaway with family, a memorable trip with friends, or a special celebration, our retreat offers space to unwind, connect, and create lasting memories.",
    ],
    mainImage: images.about.main,
    detailImage: images.about.detail,
    highlightCard: {
      title: "Peaceful Surroundings",
      subtitle: "Made for memorable escapes",
    },
    primaryCta: { label: "Plan Your Visit", whatsappMessage: GENERAL_MESSAGE },
    secondaryCta: { label: "Explore Our Stays", href: "#stay" },
  },

  // SAMPLE content
  features: {
    eyebrow: "Why Choose Us",
    heading: "Everything You Need for a Memorable Escape",
    items: [
      {
        icon: BedDouble,
        title: "Comfortable Stays",
        description: "Relax in thoughtfully designed spaces.",
      },
      {
        icon: Leaf,
        title: "Peaceful Surroundings",
        description: "Take a break and reconnect with nature.",
      },
      {
        icon: Waves,
        title: "Swimming & Relaxation",
        description: "Enjoy refreshing moments and quality time together.",
      },
      {
        icon: UtensilsCrossed,
        title: "Delicious Food",
        description: "Enjoy comforting meals and memorable dining experiences.",
      },
      {
        icon: Sparkles,
        title: "Activities & Fun",
        description:
          "Make your stay more memorable with experiences for everyone.",
      },
      {
        icon: PartyPopper,
        title: "Events & Celebrations",
        description:
          "Create special memories with family, friends, or colleagues.",
      },
    ],
  },

  // SAMPLE content — room names, capacities and amenities are placeholders.
  rooms: {
    eyebrow: "Stay With Us",
    heading: "Find Your Perfect Stay",
    description:
      "Choose the space that suits your getaway — every option is designed for rest, comfort and time together.",
    items: [
      {
        id: "deluxe-retreat-room",
        name: "Deluxe Retreat Room",
        description:
          "A comfortable and peaceful space designed for a relaxing getaway.",
        details: [
          { icon: Users, label: "Up to 2 Guests" },
          { icon: BedDouble, label: "Comfortable Bed" },
          { icon: Snowflake, label: "Air Conditioned" },
          { icon: Coffee, label: "Breakfast Option" },
        ],
        price: "Enquire for Pricing",
        image: images.rooms.deluxe,
        ctaLabel: "Enquire Now",
        whatsappMessage:
          "Hello! I'm interested in the Deluxe Retreat Room at Elegant Retreat. Please share availability and pricing.",
      },
      {
        id: "premium-nature-view",
        name: "Premium Nature View",
        badge: "Popular Choice",
        description:
          "Spacious comfort with beautiful surroundings for a memorable stay.",
        details: [
          { icon: Users, label: "Up to 3 Guests" },
          { icon: Sparkles, label: "Premium Comfort" },
          { icon: Sun, label: "Private Outdoor Space" },
          { icon: Coffee, label: "Breakfast Option" },
        ],
        price: "Enquire for Pricing",
        image: images.rooms.premium,
        ctaLabel: "Enquire Now",
        whatsappMessage:
          "Hello! I'm interested in the Premium Nature View stay at Elegant Retreat. Please share availability and pricing.",
      },
      {
        id: "family-cottage",
        name: "Family Cottage",
        description:
          "A spacious option for families and groups looking to spend quality time together.",
        details: [
          { icon: Users, label: "Up to 5 Guests" },
          { icon: Expand, label: "Spacious Layout" },
          { icon: Heart, label: "Family Friendly" },
          { icon: Coffee, label: "Breakfast Option" },
        ],
        price: "Enquire for Pricing",
        image: images.rooms.family,
        ctaLabel: "Enquire Now",
        whatsappMessage:
          "Hello! I'm interested in the Family Cottage at Elegant Retreat. Please share availability and pricing.",
      },
    ],
  },

  // SAMPLE content — confirm each experience is actually offered.
  experiences: {
    eyebrow: "Experiences",
    heading: "More Than Just a Stay",
    description: "Create moments you'll remember long after your visit.",
    items: [
      {
        id: "swimming",
        title: "Swimming & Relaxation",
        description: "Cool off, float a while, and let the afternoon drift by.",
        image: images.experiences.swimming,
      },
      {
        id: "nature-walks",
        title: "Nature Walks",
        description: "Slow strolls through greenery, birdsong and fresh air.",
        image: images.experiences.natureWalks,
      },
      {
        id: "outdoor-activities",
        title: "Outdoor Activities",
        description: "Open lawns and fresh air for games and good company.",
        image: images.experiences.outdoor,
      },
      {
        id: "indoor-games",
        title: "Indoor Games",
        description: "Easy-going fun for rainy afternoons and lazy evenings.",
        image: images.experiences.indoorGames,
      },
      {
        id: "family-time",
        title: "Family Time",
        description:
          "Unhurried hours together, away from screens and schedules.",
        image: images.experiences.familyTime,
      },
      {
        id: "campfire-evenings",
        title: "Campfire Evenings",
        description:
          "Warm light, starry skies and stories worth staying up for.",
        image: images.experiences.campfire,
      },
    ],
  },

  gallery: {
    eyebrow: "Gallery",
    heading: "Experience Elegant Retreat",
    description: "A glimpse of the moments waiting for you.",
    items: galleryImages,
  },

  // SAMPLE content — confirm dining services before publishing.
  dining: {
    eyebrow: "Food & Dining",
    heading: "Good Food, Better Memories",
    description:
      "Good food is an important part of every great getaway. From relaxed meals with family to memorable moments shared with friends, dining at Elegant Retreat is designed to bring people together.",
    highlights: [
      { icon: Coffee, label: "Breakfast Options" },
      { icon: ChefHat, label: "Freshly Prepared Meals" },
      { icon: Salad, label: "Vegetarian Options" },
      { icon: Users, label: "Group Dining" },
    ],
    image: images.dining.main,
    cta: { label: "Ask About Our Packages", whatsappMessage: PACKAGES_MESSAGE },
  },

  // SAMPLE content — confirm event services before publishing.
  events: {
    eyebrow: "Events & Celebrations",
    heading: "Celebrate Your Special Moments",
    description:
      "From intimate celebrations to group gatherings, Elegant Retreat offers a peaceful setting for creating memorable experiences.",
    categories: [
      {
        icon: Cake,
        title: "Birthday Celebrations",
        description: "Intimate parties in a setting that feels special.",
      },
      {
        icon: Heart,
        title: "Family Gatherings",
        description: "Reunions and get-togethers with room to relax.",
      },
      {
        icon: Briefcase,
        title: "Corporate Offsites",
        description: "A calm change of scene for teams and workshops.",
      },
      {
        icon: PartyPopper,
        title: "Special Events",
        description: "Anniversaries, milestones and small celebrations.",
      },
    ],
    image: images.events.main,
    cta: { label: "Plan Your Event", whatsappMessage: EVENT_MESSAGE },
  },

  // ---------------------------------------------------------------------
  // SAMPLE TESTIMONIALS
  // Replace these sample testimonials with verified guest reviews before
  // production use, and set `isSample: false` on each real review.
  // While any item has isSample: true, `sampleNotice` is displayed.
  // ---------------------------------------------------------------------
  testimonials: {
    eyebrow: "Guest Stories",
    heading: "What Guests Love About Their Stay",
    sampleNotice:
      "Sample reviews shown for demonstration. Verified guest reviews will appear here.",
    items: [
      {
        id: "t1",
        quote:
          "The quiet mornings and green surroundings were exactly what we needed. We left feeling completely refreshed.",
        name: "Sample Guest",
        context: "Weekend getaway",
        isSample: true,
      },
      {
        id: "t2",
        quote:
          "Plenty of space for the kids to run around, comfortable rooms, and warm, attentive hosts.",
        name: "Sample Family",
        context: "Family stay",
        isSample: true,
      },
      {
        id: "t3",
        quote:
          "We hosted a small celebration here and everything felt effortless. The evening by the fire was the highlight.",
        name: "Sample Group",
        context: "Celebration with friends",
        isSample: true,
      },
    ],
  },

  locationSection: {
    eyebrow: "Location",
    heading: "Find Your Way to Elegant Retreat",
    description:
      "Tucked away near Bidadi, Karnataka — close enough for a spontaneous weekend, far enough to feel like an escape.",
    directionsLabel: "Get Directions",
    openMapsLabel: "Open in Google Maps",
    loadMapLabel: "Show Map",
  },

  // Enquiry form — submissions open WhatsApp or the visitor's email app with
  // the details filled in (no server, nothing stored).
  enquiry: {
    eyebrow: "Enquire",
    heading: "Tell Us About Your Stay",
    description:
      "Share a few details and we'll continue the conversation on WhatsApp or email — whichever you prefer.",
    note: "Your details are only used to reply to this enquiry.",
    intro: "Hello! I'd like to enquire about a stay at Elegant Retreat.",
    emailSubject: "Stay enquiry — Elegant Retreat",
    fields: {
      name: { label: "Your name", placeholder: "Full name" },
      phone: {
        label: "Phone / WhatsApp number",
        placeholder: "+91 98765 43210",
      },
      checkIn: { label: "Check-in" },
      checkOut: { label: "Check-out" },
      guests: { label: "Guests", placeholder: "2" },
      interest: { label: "I'm interested in" },
      message: {
        label: "Anything else?",
        placeholder: "Occasion, preferences, questions…",
      },
    },
    // Room names are added automatically before these options.
    extraInterests: [
      "An event or celebration",
      "A day visit or group outing",
      "Not sure yet",
    ],
    interestPlaceholder: "Choose an option",
    submitWhatsAppLabel: "Send on WhatsApp",
    submitEmailLabel: "Send by Email",
    successWhatsApp: "Opening WhatsApp with your enquiry…",
    successEmail: "Opening your email app with your enquiry…",
    fallbackLabel: "Didn't open? Tap here",
    errors: {
      required: "Please fill in this field.",
      phone: "Please enter a valid phone number.",
      dates: "Check-out must be on or after check-in.",
      guests: "Please enter a number between 1 and 50.",
    },
  },

  contactSection: {
    eyebrow: "Contact",
    heading: "Let's Plan Your Perfect Getaway",
    description:
      "Reach out on WhatsApp for the quickest reply, or call us — we're happy to help you plan your visit.",
    whatsappCta: {
      label: "Book on WhatsApp",
      whatsappMessage: BOOKING_MESSAGE,
    },
    callCtaLabel: "Call Now",
  },

  finalCta: {
    heading: "Your Escape Is Waiting",
    description:
      "Step away from the everyday and spend time surrounded by comfort, peaceful moments, and the people who matter most.",
    image: images.cta.final,
    primaryCta: { label: "Book Your Stay", whatsappMessage: BOOKING_MESSAGE },
    callCtaLabel: "Call Us",
  },

  footer: {
    description:
      "Your peaceful escape for relaxing stays, memorable moments, and time well spent together.",
    closingLine: "Made for memorable escapes.",
  },
};
