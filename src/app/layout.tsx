/**
 * Root layout — fonts, metadata, JSON-LD LocalBusiness + TattooParlor schema.
 */

import type { Metadata, Viewport } from "next";
import { Anton, Inter, Permanent_Marker } from "next/font/google";
import { SHOP, SITE_URL, SITE_DESCRIPTION, OG_IMAGE, POLICIES } from "@/lib/constants";
import { mapsLink } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileStickyCTA from "@/components/MobileStickyCTA";
import Analytics from "@/components/Analytics";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const permanentMarker = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-permanent-marker",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SHOP.name} — Custom Tattoos in Johnstown, PA`,
    template: `%s · ${SHOP.name}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "tattoo shop johnstown pa",
    "custom tattoos johnstown",
    "coverup tattoo johnstown",
    "color tattoo johnstown",
    "walk-in tattoo johnstown",
    "bleeding ink",
    "johnstown galleria tattoo",
    "tattoo artist johnstown",
  ],
  authors: [{ name: SHOP.owner }],
  creator: SHOP.owner,
  publisher: SHOP.legal,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SHOP.name,
    title: `${SHOP.name} — Custom Tattoos in Johnstown, PA`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SHOP.name} — Custom tattoos in Johnstown, PA`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SHOP.name} — Custom Tattoos in Johnstown, PA`,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export const viewport: Viewport = {
  themeColor: "#8B0000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["TattooParlor", "LocalBusiness"],
  "@id": `${SITE_URL}#business`,
  name: SHOP.legal,
  alternateName: SHOP.name,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  telephone: SHOP.phone.display,
  image: `${SITE_URL}${OG_IMAGE}`,
  logo: `${SITE_URL}/icons/logo.png`,
  hasMap: mapsLink(),
  priceRange: "$$",
  paymentAccepted: POLICIES.paymentMethods,
  areaServed: [
    "Johnstown, PA",
    "Cambria County, PA",
    "Richland, PA",
    "Westmont, PA",
    "Windber, PA",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: SHOP.address.street,
    addressLocality: SHOP.address.city,
    addressRegion: SHOP.address.state,
    postalCode: SHOP.address.zip,
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SHOP.address.geo.latitude,
    longitude: SHOP.address.geo.longitude,
  },
  openingHoursSpecification: SHOP.hours
    .filter((h) => h.hours !== "Closed")
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: "11:00",
      closes: "19:00",
    })),
  sameAs: [SHOP.social.facebook, SHOP.social.instagram, SHOP.social.threads],
  founder: {
    "@type": "Person",
    name: SHOP.owner,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${permanentMarker.variable}`}
    >
      <body
        className="font-body"
        style={{ background: "var(--color-ink-black)", color: "var(--color-bone-white)" }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main" style={{ minHeight: "60vh" }}>
          {children}
        </main>
        <Footer />
        <MobileStickyCTA />
        <Analytics />

        <noscript>
          <div
            style={{
              position: "fixed",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "12px 16px",
              background: "var(--color-bleed-red)",
              color: "var(--color-bone-white)",
              textAlign: "center",
              zIndex: 9999,
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Bleeding Ink works best with JavaScript enabled. For bookings, call {SHOP.phone.display}.
          </div>
        </noscript>
      </body>
    </html>
  );
}
