import type { MetadataRoute } from "next";

import { resortData } from "@/data/resortData";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${resortData.site.url}/sitemap.xml`,
  };
}
