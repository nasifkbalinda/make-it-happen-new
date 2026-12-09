import type { MetadataRoute } from "next";
import { createClient } from "next-sanity";
import { cleanSlug } from "@/lib/slug";

export const dynamic = "force-static";

const SITE_URL = "https://makeithappen.ug";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "kusrdi3w",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});

type SitemapPost = {
  slug: string | null;
  publishedAt: string | null;
  _updatedAt: string | null;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/projects`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "daily", priority: 0.85 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  let posts: SitemapPost[] = [];
  try {
    posts = await client.fetch<SitemapPost[]>(
      `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
        "slug": slug.current,
        publishedAt,
        _updatedAt
      }`,
    );
  } catch {
    posts = [];
  }

  const seen = new Set<string>();
  const postRoutes: MetadataRoute.Sitemap = [];
  for (const post of posts) {
    if (!post.slug) continue;
    const cleaned = cleanSlug(post.slug);
    if (!cleaned || seen.has(cleaned)) continue;
    seen.add(cleaned);
    const updated = post._updatedAt || post.publishedAt;
    postRoutes.push({
      url: `${SITE_URL}/blog/${cleaned}`,
      lastModified: updated ? new Date(updated) : now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return [...staticRoutes, ...postRoutes];
}
