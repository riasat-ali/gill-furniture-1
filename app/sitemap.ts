import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { categories } from "@/lib/site-config";
import { products } from "@/lib/products";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://gill-furniture.vercel.app";

const staticPaths = [
  "",
  "/catalogue",
  "/custom-furniture",
  "/gallery",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.8,
      });
    }
    for (const c of categories) {
      entries.push({
        url: `${SITE_URL}/${locale}/catalogue/${c.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
    for (const p of products) {
      entries.push({
        url: `${SITE_URL}/${locale}/product/${p.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
