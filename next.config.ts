import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Quality values used across the site (Next 16 requires them to be listed).
    qualities: [75, 85],
  },
};

export default nextConfig;
