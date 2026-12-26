/**
 * =============================================================================
 * DATABASE UTILITY - WEB APP DATA FETCHING (DB-FIRST + UPSTASH REDIS CACHE)
 * =============================================================================
 *
 * Server-side data fetching functions for @bitgard/web.
 * Reads live records from Supabase PostgreSQL via @bitgard/database and caches
 * them in Upstash Redis (with graceful fallback when Redis is unset).
 * CMS mutations immediately evict the matching Redis keys and revalidate ISR paths.
 */

import {
    prisma,
    withDistributedCache,
    type BlogPost,
    type HeroContent,
    type Product,
    type Service,
    type SiteSettings,
    type TeamMember,
    type Testimonial,
} from "@bitgard/database";

const WEB_CACHE_TTL_SECONDS = 300; // 5 min; evicted immediately on CMS edits

export const WEB_CACHE_KEYS = {
    services: "web:services:active",
    team: "web:team:active",
    testimonials: "web:testimonials:active",
    products: "web:products:active",
    hero: "web:hero:active",
    settings: "web:settings:main",
    blogs: "web:blogs:published",
    blogSlug: (slug: string) => `web:blog:${slug}`,
} as const;

export interface ProductPricingTier {
    name: string;
    desc: string;
    monthlyPrice: string;
    annualPrice: string;
    unit?: string;
    popular?: boolean;
    features: string[];
    ctaLabel: string;
    ctaHref: string;
}

export function parseStringList(value: unknown): string[] {
    if (!Array.isArray(value)) return [];
    return value
        .map((item) => {
            if (typeof item === "string") return item.trim();
            if (item && typeof item === "object") {
                const rec = item as Record<string, unknown>;
                const title = typeof rec.title === "string" ? rec.title.trim() : "";
                const desc = typeof rec.desc === "string" ? rec.desc.trim() : "";
                return title && desc ? `${title}: ${desc}` : title || desc;
            }
            return "";
        })
        .filter(Boolean);
}

export function parsePricingTiers(value: unknown): ProductPricingTier[] {
    if (!Array.isArray(value)) return [];
    const tiers: ProductPricingTier[] = [];
    for (const raw of value) {
        if (!raw || typeof raw !== "object") continue;
        const r = raw as Record<string, unknown>;
        const name = typeof r.name === "string" ? r.name.trim() : "";
        const monthlyPrice =
            typeof r.monthlyPrice === "string" || typeof r.monthlyPrice === "number"
                ? String(r.monthlyPrice)
                : "";
        const annualPrice =
            typeof r.annualPrice === "string" || typeof r.annualPrice === "number"
                ? String(r.annualPrice)
                : monthlyPrice;
        if (!name || !monthlyPrice) continue;
        tiers.push({
            name,
            desc: typeof r.desc === "string" ? r.desc : "",
            monthlyPrice,
            annualPrice,
            unit: typeof r.unit === "string" ? r.unit : undefined,
            popular: Boolean(r.popular),
            features: parseStringList(r.features),
            ctaLabel: typeof r.ctaLabel === "string" ? r.ctaLabel : `Choose ${name}`,
            ctaHref: typeof r.ctaHref === "string" ? r.ctaHref : "/contact",
        });
    }
    return tiers;
}

// =============================================================================
// SERVICES
// =============================================================================

export async function getActiveServices(): Promise<Service[]> {
    try {
        return await withDistributedCache(
            WEB_CACHE_KEYS.services,
            WEB_CACHE_TTL_SECONDS,
            () =>
                prisma.service.findMany({
                    where: { isActive: true },
                    orderBy: { order: "asc" },
                })
        );
    } catch (error) {
        console.error("Failed to fetch services:", error);
        return [];
    }
}

// =============================================================================
// TEAM MEMBERS
// =============================================================================

export async function getActiveTeamMembers(): Promise<TeamMember[]> {
    try {
        return await withDistributedCache(
            WEB_CACHE_KEYS.team,
            WEB_CACHE_TTL_SECONDS,
            () =>
                prisma.teamMember.findMany({
                    where: { isActive: true },
                    orderBy: { order: "asc" },
                })
        );
    } catch (error) {
        console.error("Failed to fetch team members:", error);
        return [];
    }
}

// =============================================================================
// TESTIMONIALS
// =============================================================================

export async function getActiveTestimonials(): Promise<Testimonial[]> {
    try {
        return await withDistributedCache(
            WEB_CACHE_KEYS.testimonials,
            WEB_CACHE_TTL_SECONDS,
            () =>
                prisma.testimonial.findMany({
                    where: { isActive: true },
                    orderBy: { createdAt: "desc" },
                })
        );
    } catch (error) {
        console.error("Failed to fetch testimonials:", error);
        return [];
    }
}

// =============================================================================
// PRODUCTS
// =============================================================================

export async function getActiveProducts(): Promise<Product[]> {
    try {
        return await withDistributedCache(
            WEB_CACHE_KEYS.products,
            WEB_CACHE_TTL_SECONDS,
            () =>
                prisma.product.findMany({
                    where: { isActive: true },
                    orderBy: { order: "asc" },
                })
        );
    } catch (error) {
        console.error("Failed to fetch products:", error);
        return [];
    }
}

// =============================================================================
// BLOG POSTS
// =============================================================================

export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
    try {
        return await withDistributedCache(
            WEB_CACHE_KEYS.blogs,
            WEB_CACHE_TTL_SECONDS,
            () =>
                prisma.blogPost.findMany({
                    where: { isPublished: true },
                    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
                })
        );
    } catch (error) {
        console.error("Failed to fetch blog posts:", error);
        return [];
    }
}

export async function getPublishedBlogPostBySlug(slug: string): Promise<BlogPost | null> {
    const cleanSlug = slug.trim();
    if (!cleanSlug) return null;
    try {
        return await withDistributedCache(
            WEB_CACHE_KEYS.blogSlug(cleanSlug),
            WEB_CACHE_TTL_SECONDS,
            () =>
                prisma.blogPost.findFirst({
                    where: { slug: cleanSlug, isPublished: true },
                })
        );
    } catch (error) {
        console.error("Failed to fetch blog post by slug:", error);
        return null;
    }
}

// =============================================================================
// HERO CONTENT
// =============================================================================

export async function getActiveHeroContent(): Promise<HeroContent | null> {
    try {
        return await withDistributedCache(
            WEB_CACHE_KEYS.hero,
            WEB_CACHE_TTL_SECONDS,
            () =>
                prisma.heroContent.findFirst({
                    where: { isActive: true },
                })
        );
    } catch (error) {
        console.error("Failed to fetch hero content:", error);
        return null;
    }
}

// =============================================================================
// SITE SETTINGS
// =============================================================================

export async function getSiteSettings(): Promise<SiteSettings | null> {
    try {
        return await withDistributedCache(
            WEB_CACHE_KEYS.settings,
            WEB_CACHE_TTL_SECONDS,
            () =>
                prisma.siteSettings.findFirst({
                    where: { id: "main" },
                })
        );
    } catch (error) {
        console.error("Failed to fetch site settings:", error);
        return null;
    }
}
