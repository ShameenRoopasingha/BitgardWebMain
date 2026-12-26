import React from "react";
import { getPublishedBlogPosts } from "@/lib/db";
import { BlogListClient, type BlogCardItem } from "./BlogListClient";

export const revalidate = 60;

function formatDate(date: Date | string | null | undefined): string {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function BlogIndexPage() {
  const dbPosts = await getPublishedBlogPosts();

  const posts: BlogCardItem[] = dbPosts.map((post) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    coverImage: post.coverImage,
    author: post.author,
    category: post.tags?.[0] || "Engineering",
    dateLabel: formatDate(post.publishedAt ?? post.createdAt),
  }));

  return <BlogListClient posts={posts} />;
}
