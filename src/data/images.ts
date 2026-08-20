import type { GalleryImage, ImageAsset } from "@/types/resort";

/**
 * Central image manifest.
 *
 * Every image the site uses is listed here and lives under /public/images.
 * To swap a placeholder for a real photo, either:
 *   1. overwrite the file on disk with the same name (easiest), or
 *   2. change the `src` below to point at a new file.
 *
 * Keep `width`/`height` roughly proportional to the real photo so the layout
 * reserves the correct aspect ratio (prevents layout shift).
 * See public/images/README.md for the full list and recommended sizes.
 */
export const images = {
  hero: {
    main: {
      src: "/images/hero/hero-main.jpg",
      alt: "Rolling green hills at sunrise surrounding Elegant Retreat",
      width: 1920,
      height: 1200,
    },
  },
  about: {
    main: {
      src: "/images/about/about-main.jpg",
      alt: "Peaceful landscape around the retreat in soft morning light",
      width: 1200,
      height: 1500,
    },
    detail: {
      src: "/images/about/about-detail.jpg",
      alt: "Warm, calm interior detail at Elegant Retreat",
      width: 900,
      height: 1100,
    },
  },
  rooms: {
    deluxe: {
      src: "/images/rooms/deluxe-room.jpg",
      alt: "Deluxe Retreat Room, a calm and comfortable space",
      width: 1200,
      height: 900,
    },
    premium: {
      src: "/images/rooms/premium-room.jpg",
      alt: "Premium Nature View stay with outdoor seating",
      width: 1200,
      height: 900,
    },
    family: {
      src: "/images/rooms/family-cottage.jpg",
      alt: "Family Cottage at dusk, spacious and welcoming",
      width: 1200,
      height: 900,
    },
  },
  experiences: {
    swimming: {
      src: "/images/experiences/swimming.jpg",
      alt: "Pool and relaxation area",
      width: 1200,
      height: 900,
    },
    natureWalks: {
      src: "/images/experiences/nature-walks.jpg",
      alt: "Quiet walking path through greenery",
      width: 1200,
      height: 900,
    },
    outdoor: {
      src: "/images/experiences/outdoor-activities.jpg",
      alt: "Open lawns for outdoor activities",
      width: 1200,
      height: 900,
    },
    indoorGames: {
      src: "/images/experiences/indoor-games.jpg",
      alt: "Indoor games and lounge space",
      width: 1200,
      height: 900,
    },
    familyTime: {
      src: "/images/experiences/family-time.jpg",
      alt: "Families relaxing together in the evening",
      width: 1200,
      height: 900,
    },
    campfire: {
      src: "/images/experiences/campfire.jpg",
      alt: "Campfire evening under the stars",
      width: 1200,
      height: 900,
    },
  },
  dining: {
    main: {
      src: "/images/dining/dining-main.jpg",
      alt: "Dining area at Elegant Retreat",
      width: 1200,
      height: 1000,
    },
  },
  events: {
    main: {
      src: "/images/events/events-main.jpg",
      alt: "Outdoor celebration space at golden hour",
      width: 1200,
      height: 900,
    },
  },
  cta: {
    final: {
      src: "/images/cta/final-cta.jpg",
      alt: "Night sky over the hills at Elegant Retreat",
      width: 1920,
      height: 1080,
    },
  },
  og: {
    src: "/images/og/og-image.jpg",
    alt: "Elegant Retreat - Your Perfect Escape Into Nature",
    width: 1200,
    height: 630,
  },
} satisfies Record<string, ImageAsset | Record<string, ImageAsset>>;

/** Gallery order = display order. Mix portrait / landscape / wide for rhythm. */
export const galleryImages: GalleryImage[] = [
  {
    id: "g01",
    src: "/images/gallery/gallery-01.jpg",
    alt: "Morning light over the retreat grounds",
    width: 1200,
    height: 1500,
    orientation: "portrait",
  },
  {
    id: "g02",
    src: "/images/gallery/gallery-02.jpg",
    alt: "Pool area reflecting the sky",
    width: 1200,
    height: 900,
    orientation: "landscape",
  },
  {
    id: "g03",
    src: "/images/gallery/gallery-03.jpg",
    alt: "Warm interior seating corner",
    width: 1200,
    height: 900,
    orientation: "landscape",
  },
  {
    id: "g04",
    src: "/images/gallery/gallery-04.jpg",
    alt: "Tree-lined pathway",
    width: 1200,
    height: 1500,
    orientation: "portrait",
  },
  {
    id: "g05",
    src: "/images/gallery/gallery-05.jpg",
    alt: "Sunset across the hills",
    width: 1600,
    height: 900,
    orientation: "wide",
  },
  {
    id: "g06",
    src: "/images/gallery/gallery-06.jpg",
    alt: "Evening lights at the retreat",
    width: 1200,
    height: 1500,
    orientation: "portrait",
  },
  {
    id: "g07",
    src: "/images/gallery/gallery-07.jpg",
    alt: "Cottage veranda detail",
    width: 1200,
    height: 1500,
    orientation: "portrait",
  },
  {
    id: "g08",
    src: "/images/gallery/gallery-08.jpg",
    alt: "Open lawn at sunrise",
    width: 1200,
    height: 900,
    orientation: "landscape",
  },
  {
    id: "g09",
    src: "/images/gallery/gallery-09.jpg",
    alt: "Garden seating under the trees",
    width: 1200,
    height: 900,
    orientation: "landscape",
  },
  {
    id: "g10",
    src: "/images/gallery/gallery-10.jpg",
    alt: "Panoramic view of the surrounding greenery",
    width: 1600,
    height: 900,
    orientation: "wide",
  },
];
