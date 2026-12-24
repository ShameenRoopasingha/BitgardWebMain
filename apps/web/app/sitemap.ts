import type { MetadataRoute } from "next";
import { prisma } from "@bitgard/database";
import { STATIC_BLOG_POSTS } from "@/lib/blog-data";
import { getSiteUrl } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const coreRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/products/vigil", changeFrequency: "weekly", priority: 1.0 },
    { path: "/products/pos", changeFrequency: "weekly", priority: 0.9 },
    { path: "/products/hrm", changeFrequency: "monthly", priority: 0.75 },
    { path: "/products", changeFrequency: "weekly", priority: 0.85 },
    { path: "/pricing", changeFrequency: "weekly", priority: 0.9 },
    { path: "/solutions", changeFrequency: "monthly", priority: 0.8 },
    { path: "/case-studies", changeFrequency: "monthly", priority: 0.75 },
    { path: "/docs", changeFrequency: "weekly", priority: 0.75 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
    { path: "/careers", changeFrequency: "monthly", priority: 0.5 },
    { path: "/terms", changeFrequency: "monthly", priority: 0.5 },
    { path: "/pricing-policy", changeFrequency: "monthly", priority: 0.6 },
  ];

  const entries: MetadataRoute.Sitemap = coreRoutes.map((route) => ({
    url: `${siteUrl}${route.path === "/" ? "" : route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const seenSlugs = new Set<string>();
  for (const post of STATIC_BLOG_POSTS) {
    seenSlugs.add(post.slug);
    entries.push({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.publishedIso),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  try {
    const dbPosts = await prisma.blogPost.findMany({
      where: { isPublished: true },
      select: { slug: true, updatedAt: true },
      take: 200,
    });
    for (const post of dbPosts) {
      if (!seenSlugs.has(post.slug)) {
        entries.push({
          url: `${siteUrl}/blog/${post.slug}`,
          lastModified: post.updatedAt,
          changeFrequency: "monthly",
          priority: 0.7,
        });
      }
    }
  } catch {
    // Graceful fallback to static blog routes when DB is unreachable during build
  }

  return entries;
}
