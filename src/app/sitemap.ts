import type { MetadataRoute } from "next";
import { ARTISTS } from "@/data/artists";
import { GUIDES } from "@/data/guides";
import { OG_IMAGE, SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`,          lastModified: now, changeFrequency: "weekly",  priority: 1.0, images: [`${SITE_URL}${OG_IMAGE}`] },
    { url: `${SITE_URL}/artists`,   lastModified: now, changeFrequency: "monthly", priority: 0.8, images: [`${SITE_URL}/og/artists.png`] },
    { url: `${SITE_URL}/services`,  lastModified: now, changeFrequency: "monthly", priority: 0.8, images: [`${SITE_URL}/og/services.png`] },
    { url: `${SITE_URL}/coverups`,  lastModified: now, changeFrequency: "monthly", priority: 0.85, images: [`${SITE_URL}/og/services.png`] },
    { url: `${SITE_URL}/portfolio`,  lastModified: now, changeFrequency: "weekly",  priority: 0.9,  images: [`${SITE_URL}/og/portfolio.png`] },
    { url: `${SITE_URL}/flash`,      lastModified: now, changeFrequency: "weekly",  priority: 0.85, images: [`${SITE_URL}/og/portfolio.png`] },
    { url: `${SITE_URL}/gift-cards`, lastModified: now, changeFrequency: "monthly", priority: 0.75, images: [`${SITE_URL}/og/services.png`] },
    { url: `${SITE_URL}/faq`,       lastModified: now, changeFrequency: "monthly", priority: 0.6, images: [`${SITE_URL}${OG_IMAGE}`] },
    { url: `${SITE_URL}/book`,      lastModified: now, changeFrequency: "monthly", priority: 0.9, images: [`${SITE_URL}/og/book.png`] },
    { url: `${SITE_URL}/contact`,   lastModified: now, changeFrequency: "yearly",  priority: 0.5, images: [`${SITE_URL}${OG_IMAGE}`] },
    { url: `${SITE_URL}/aftercare`, lastModified: now, changeFrequency: "monthly", priority: 0.7, images: [`${SITE_URL}/og/aftercare.png`] },
    { url: `${SITE_URL}/guides`,    lastModified: now, changeFrequency: "monthly", priority: 0.75, images: [`${SITE_URL}${OG_IMAGE}`] },
    { url: `${SITE_URL}/legal`,     lastModified: now, changeFrequency: "yearly",  priority: 0.3, images: [`${SITE_URL}${OG_IMAGE}`] },
    { url: `${SITE_URL}/pricing`,   lastModified: now, changeFrequency: "monthly", priority: 0.7, images: [`${SITE_URL}${OG_IMAGE}`] },
    { url: `${SITE_URL}/about`,     lastModified: now, changeFrequency: "yearly",  priority: 0.6, images: [`${SITE_URL}${OG_IMAGE}`] },
  ];

  const artistRoutes: MetadataRoute.Sitemap = ARTISTS.map((a) => ({
    url: `${SITE_URL}/artists/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
    images: [`${SITE_URL}/og/artists.png`],
  }));

  const guideRoutes: MetadataRoute.Sitemap = GUIDES.map((g) => ({
    url: `${SITE_URL}/guides/${g.slug}`,
    lastModified: new Date(g.modifiedDate),
    changeFrequency: "monthly",
    priority: 0.7,
    images: [`${SITE_URL}${g.image}`],
  }));

  return [...staticRoutes, ...artistRoutes, ...guideRoutes];
}
