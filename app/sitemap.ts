import type { MetadataRoute } from "next";
import { portfolio } from "@/data/portfolio";
import { getAllPosts } from "@/lib/blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = portfolio.profile.siteUrl.replace(/\/$/, "");
  const posts = await getAllPosts();
  return [
    ...["", "/projects", "/blog", "/contact"].map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const })),
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.date })),
  ];
}