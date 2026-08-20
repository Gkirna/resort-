import type { MetadataRoute } from "next";

import { resortData } from "@/data/resortData";

/** Single-page site: one canonical URL. Sections are anchors, not pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: resortData.site.url,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
