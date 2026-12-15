import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://jobdost.in";
  return ["", "/latest-jobs", "/results", "/about", "/contact", "/privacy-policy", "/editorial-policy"].map(path => ({ url: `${base}${path}`, lastModified: new Date() }));
}
