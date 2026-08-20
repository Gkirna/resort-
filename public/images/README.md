# Images

All images are referenced from `src/data/images.ts`. The files currently in
these folders are **generated placeholders** (abstract landscapes in the brand
palette) produced by `scripts/generate-placeholders.py`.

To use real photography, **overwrite each file with the same name** — no code
changes needed. If you rename a file, update its `src` in `src/data/images.ts`.

Recommended: export JPG (quality ~80) or WebP, sRGB, at the sizes below.
Next.js will generate responsive AVIF/WebP variants automatically.

| File | Used in | Suggested size | What to shoot |
| --- | --- | --- | --- |
| `hero/hero-main.jpg` | Hero (full-screen) | 1920 x 1200 (max ~2400 wide) | Best exterior / landscape shot, space for text in the middle; keep the subject centred — phones crop the sides |
| `about/about-main.jpg` | About (large portrait) | 1200 x 1500 | Gardens, greenery, the approach to the property |
| `about/about-detail.jpg` | About (small overlapping) | 900 x 1100 | A detail: veranda, seating, textures |
| `rooms/deluxe-room.jpg` | Stay card 1 | 1200 x 900 | Deluxe room interior |
| `rooms/premium-room.jpg` | Stay card 2 | 1200 x 900 | Premium room + outdoor space |
| `rooms/family-cottage.jpg` | Stay card 3 | 1200 x 900 | Family cottage exterior or living area |
| `experiences/swimming.jpg` | Experiences | 1200 x 900 | Pool |
| `experiences/nature-walks.jpg` | Experiences | 1200 x 900 | Walking paths, trees |
| `experiences/outdoor-activities.jpg` | Experiences | 1200 x 900 | Lawns, outdoor games |
| `experiences/indoor-games.jpg` | Experiences | 1200 x 900 | Games room / lounge |
| `experiences/family-time.jpg` | Experiences | 1200 x 900 | Guests relaxing (with consent) |
| `experiences/campfire.jpg` | Experiences | 1200 x 900 | Campfire / evening |
| `gallery/gallery-01.jpg` | Gallery (portrait) | 1200 x 1500 | — |
| `gallery/gallery-02.jpg` | Gallery (landscape) | 1200 x 900 | — |
| `gallery/gallery-03.jpg` | Gallery (landscape) | 1200 x 900 | — |
| `gallery/gallery-04.jpg` | Gallery (portrait) | 1200 x 1500 | — |
| `gallery/gallery-05.jpg` | Gallery (wide) | 1600 x 900 | — |
| `gallery/gallery-06.jpg` | Gallery (portrait) | 1200 x 1500 | — |
| `gallery/gallery-07.jpg` | Gallery (portrait) | 1200 x 1500 | — |
| `gallery/gallery-08.jpg` | Gallery (landscape) | 1200 x 900 | — |
| `gallery/gallery-09.jpg` | Gallery (landscape) | 1200 x 900 | — |
| `gallery/gallery-10.jpg` | Gallery (wide) | 1600 x 900 | — |
| `dining/dining-main.jpg` | Food & Dining | 1200 x 1000 | Food / dining area |
| `events/events-main.jpg` | Events | 1200 x 900 | Event lawn / decorated space |
| `cta/final-cta.jpg` | Final call-to-action | 1920 x 1080 | Atmospheric evening / night shot |
| `og/og-image.jpg` | Social sharing preview | 1200 x 630 | Hero shot with the name overlaid |

Tips
- Keep the orientation the same as the placeholder (portrait vs landscape) so
  the gallery rhythm stays intact. To change it, edit `orientation` in
  `src/data/images.ts`.
- Update the `alt` text in `src/data/images.ts` to describe the real photo.
- Regenerate placeholders any time with `python scripts/generate-placeholders.py`.
