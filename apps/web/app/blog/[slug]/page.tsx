import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPublishedBlogPostBySlug } from "@/lib/db";
import { BlogShareButtons } from "./BlogShareButtons";

export const revalidate = 60;

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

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

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("") || "BG";
}

function renderContentBlocks(content: string) {
  const blocks = content
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks.map((block, index) => {
    if (block.startsWith("### ")) {
      return (
        <h3 key={index} className="text-2xl font-heading font-bold text-white mt-8 mb-4">
          {block.slice(4).trim()}
        </h3>
      );
    }
    if (block.startsWith("## ")) {
      return (
        <h2 key={index} className="text-3xl font-heading font-bold text-white mt-12 mb-5">
          {block.slice(3).trim()}
        </h2>
      );
    }
    if (block.startsWith("> ")) {
      return (
        <div
          key={index}
          className="my-10 p-7 rounded-2xl bg-primary/5 border border-primary/20 border-l-4 border-l-primary"
        >
          <p className="text-white italic text-lg m-0 font-heading">
            {block.replace(/^>\s*/gm, "")}
          </p>
        </div>
      );
    }
    const lines = block.split("\n").map((l) => l.trim());
    if (lines.every((l) => l.startsWith("- ") || l.startsWith("* "))) {
      return (
        <ul key={index} className="list-disc pl-6 space-y-2 my-6 text-neutral-300 text-base leading-relaxed">
          {lines.map((line, li) => (
            <li key={li}>{line.slice(2).trim()}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={index} className="text-neutral-300 leading-relaxed text-lg mb-6 whitespace-pre-line">
        {block}
      </p>
    );
  });
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedBlogPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getPublishedBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const category = post.tags?.[0] || "Engineering";
  const dateLabel = formatDate(post.publishedAt ?? post.createdAt);

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 overflow-hidden relative font-body">
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      <div className="absolute top-0 left-[50%] -translate-x-1/2 w-[80vw] h-[40vw] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      {/* ARTICLE HERO */}
      <section className="relative pt-40 pb-16 z-10">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="mb-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-neutral-400 hover:text-primary transition-colors text-sm font-semibold group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to The Log
            </Link>
          </div>

          <div className="inline-block py-1 px-3 rounded-md bg-primary/10 border border-primary/20 text-xs font-bold tracking-wider text-primary uppercase mb-6">
            {category}
          </div>

          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-8 leading-tight drop-shadow-[0_0_15px_rgba(232,115,42,0.3)]">
            {post.title}
          </h1>

          <div className="flex items-center justify-center gap-4 text-sm">
            <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center overflow-hidden">
              <span className="font-bold text-primary text-xs">
                {getInitials(post.author)}
              </span>
            </div>
            <div className="text-left">
              <div className="text-white font-bold">{post.author}</div>
              <div className="text-neutral-500">
                {dateLabel}
                {post.tags?.length ? ` • ${post.tags.join(", ")}` : ""}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED IMAGE */}
      {post.coverImage ? (
        <section className="relative z-10 mb-16 px-6">
          <div className="container mx-auto max-w-5xl">
            <div className="w-full aspect-[21/9] md:aspect-[2.5/1] rounded-3xl overflow-hidden relative border border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]">
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* ARTICLE CONTENT */}
      <section className="relative z-10">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto flex flex-col lg:flex-row gap-12">
            {/* Share Sidebar (Desktop) */}
            <div className="hidden lg:flex flex-col gap-4 sticky top-32 h-fit">
              <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2">
                Share
              </span>
              <BlogShareButtons title={post.title} />
            </div>

            {/* Body */}
            <div className="flex-1 max-w-none">
              <p className="text-xl text-neutral-300 mb-8 font-medium leading-relaxed border-b border-white/10 pb-8">
                {post.excerpt}
              </p>
              {renderContentBlocks(post.content)}
            </div>
          </div>
        </div>
      </section>

      {/* Share Bottom (Mobile) */}
      <section className="lg:hidden relative z-10 mt-12 px-6">
        <div className="max-w-2xl mx-auto flex items-center justify-center gap-4 py-6 border-y border-white/10">
          <span className="text-sm font-bold text-neutral-500 uppercase tracking-wider mr-2">
            Share
          </span>
          <BlogShareButtons title={post.title} />
        </div>
      </section>
    </div>
  );
}
