import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { productPages, solutionPages } from "@/lib/pages";
import { articles } from "@/lib/insights";

// Bump when page content changes — a fixed date (not new Date()) so Google trusts lastmod.
const updated = new Date("2026-11-23");

// Home and the insights index change whenever an article is published or updated,
// so their lastmod follows the newest article instead of the fixed date.
const latestArticle = articles.reduce((max, a) => {
  const d = new Date(a.updated ?? a.published);
  return d > max ? d : max;
}, updated);

// Add inner pages here as they are built.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, lastModified: latestArticle, changeFrequency: "monthly", priority: 1 },
    ...["/solutions", ...solutionPages.map((p) => `/solutions/${p.slug}`), "/products", ...productPages.map((p) => `/products/${p.slug}`), "/projects", "/about", "/resources", "/contact", "/privacy"].map((p) => ({
      url: `${siteUrl}${p}`, lastModified: updated, changeFrequency: "monthly" as const, priority: 0.8,
    })),
    { url: `${siteUrl}/insights`, lastModified: latestArticle, changeFrequency: "weekly", priority: 0.7 },
    ...articles.map((a) => ({ url: `${siteUrl}/insights/${a.slug}`, lastModified: new Date(a.updated ?? a.published), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
