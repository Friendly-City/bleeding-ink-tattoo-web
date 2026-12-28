/**
 * Root layout - Obsidian Atelier fonts, metadata, JSON-LD LocalBusiness + TattooParlor schema.
 */

import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SHOP, SITE_URL, SITE_DESCRIPTION, OG_IMAGE, POLICIES } from "@/lib/constants";
import { mapsLink } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileStickyCTA from "@/components/MobileStickyCTA";
import Analytics from "@/components/Analytics";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SHOP.name} - Custom Tattoos in Johnstown, PA`,
    template: `%s | ${SHOP.name}`,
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
    title: `${SHOP.name} - Custom Tattoos in Johnstown, PA`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SHOP.name} - Custom tattoos in Johnstown, PA`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SHOP.name} - Custom Tattoos in Johnstown, PA`,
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
  themeColor: "#0B0B0E",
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
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-canvas text-ink-primary font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div aria-hidden="true" className="grain-overlay" />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="min-h-[60vh]">
          {children}
        </main>
        <Footer />
        <MobileStickyCTA />
        <Analytics />

        <noscript>
          <div className="fixed bottom-0 inset-x-0 z-[9999] bg-accent text-white px-4 py-3 text-center text-sm font-semibold">
            Bleeding Ink works best with JavaScript enabled. For bookings, call {SHOP.phone.display}.
          </div>
        </noscript>
      </body>
    </html>
  );
}
