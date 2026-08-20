import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";

import { resortData } from "@/data/resortData";

import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-cormorant",
  display: "swap",
});

// True italics (weight 400) are only used for pull quotes, so this face is
// not preloaded: it is still fetched at first layout, but no longer competes
// with the hero image and main text faces in the preload window.
const cormorantItalic = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-cormorant-italic",
  display: "swap",
  preload: false,
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const title = `${resortData.name} | ${resortData.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(resortData.site.url),
  title: {
    default: title,
    template: `%s | ${resortData.name}`,
  },
  description: resortData.description,
  applicationName: resortData.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: resortData.site.locale,
    url: "/",
    siteName: resortData.name,
    title,
    description: resortData.description,
    images: [
      {
        url: resortData.site.ogImage.src,
        width: resortData.site.ogImage.width,
        height: resortData.site.ogImage.height,
        alt: resortData.site.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: resortData.description,
    images: [resortData.site.ogImage.src],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Lets the page extend under notches/home indicator; fixed elements use
  // env(safe-area-inset-*) to stay clear of them.
  viewportFit: "cover",
  themeColor: resortData.site.themeColor,
};

/** Structured data — only verified facts (no ratings, no invented amenities). */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: resortData.name,
  description: resortData.description,
  url: resortData.site.url,
  image: `${resortData.site.url}${resortData.site.ogImage.src}`,
  telephone: resortData.contact.phone.e164,
  email: resortData.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: resortData.contact.address.street,
    addressLocality: resortData.contact.address.locality,
    addressRegion: resortData.contact.address.region,
    addressCountry: resortData.contact.address.countryCode,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cormorantItalic.variable} ${manrope.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
