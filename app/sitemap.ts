import type { MetadataRoute } from "next";
import { cars, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/fleet", "/weddings", "/tours", "/rates", "/faq", "/reviews", "/about", "/contact", "/privacy", "/terms"];
  const now = new Date();
  return [
    ...pages.map(p => ({ url: SITE_URL + p, lastModified: now, priority: p === "" ? 1 : 0.8 })),
    ...cars.map(c => ({ url: `${SITE_URL}/fleet/${c.slug}`, lastModified: now, priority: 0.6 })),
  ];
}
