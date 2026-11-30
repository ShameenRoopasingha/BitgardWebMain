import React from "react";
import type { Metadata } from "next";
import { prisma } from "@bitgard/database";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { STATIC_BLOG_POSTS } from "@/lib/blog-data";
import { buildPageMetadata, getSiteUrl } from "@/lib/seo";

async function resolvePostMeta(slug: string) {
  const staticMatch = STATIC_BLOG_POSTS.find((p) => p.slug === slug);
  if (staticMatch) {
    return {
      title: staticMatch.title,
      description: staticMatch.desc,
      author: staticMatch.author,
      publishedIso: staticMatch.publishedIso,
      image: staticMatch.img,
    };
  }

  try {
    const dbPost = await prisma.blogPost.findUnique({
      where: { slug },
      select: {
        title: true,
        excerpt: true,
        author: true,
        publishedAt: true,
        createdAt: true,
        coverImage: true,
        isPublished: true,
      },
    });
    if (dbPost && dbPost.isPublished) {
      return {
        title: dbPost.title,
        description: dbPost.excerpt,
        author: dbPost.author,
        publishedIso: (dbPost.publishedAt || dbPost.createdAt).toISOString(),
        image: dbPost.coverImage || `${getSiteUrl()}/opengraph-image`,
      };
    }
  } catch {
    // Graceful fallback when DB is unreachable during static generation
  }

  return {
    title: "Engineering Article",
    description:
      "Read technical engineering insights, product architecture notes, and security updates from the Bitgard team.",
    author: "Bitgard Engineering",
    publishedIso: "2026-10-12T00:00:00.000Z",
    image: `${getSiteUrl()}/opengraph-image`,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await resolvePostMeta(slug);
  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    type: "article",
  });
}

export default async function BlogArticleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const siteUrl = getSiteUrl();
  const post = await resolvePostMeta(slug);

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.image,
    datePublished: post.publishedIso,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${slug}`,
    },
  };

  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path: `/blog/${slug}` },
      ]}
      schemas={[blogPostingSchema]}
    >
      {children}
    </RouteSchemaShell>
  );
}
