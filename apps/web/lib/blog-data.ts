export interface StaticBlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  publishedIso: string;
  author: string;
  desc: string;
  img: string;
}

export const STATIC_BLOG_POSTS: StaticBlogPost[] = [
  {
    slug: "vigil-telematics",
    title: "Vigil Tour & Fleet OS: Integrating Live GPS Telematics into Rental Fleets",
    category: "Product Update",
    date: "Oct 28, 2026",
    publishedIso: "2026-10-28T00:00:00.000Z",
    author: "Bitgard Technologies Engineering",
    desc: "How Vigil by Bitgard Technologies unifies live 20s driver GPS radar, OSRM tour itineraries, and automated multi-currency billing with zero revenue leakage.",
    img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1200",
  },
  {
    slug: "future-of-retail-pos",
    title: "The Future of Retail: Offline-Resilient POS Systems",
    category: "Engineering",
    date: "Oct 12, 2026",
    publishedIso: "2026-10-12T00:00:00.000Z",
    author: "Elena Rodriguez",
    desc: "How moving away from fragile cloud-only cashiers is saving retailers millions in IT costs and preventing downtime during peak hours.",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1200",
  },
  {
    slug: "hrm-payroll-automation",
    title: "Why Automated Payroll is Non-Negotiable",
    category: "Business",
    date: "Sep 15, 2026",
    publishedIso: "2026-09-15T00:00:00.000Z",
    author: "Bitgard Operations",
    desc: "Manual payroll calculations are prone to human error. Here is how our new HRM module guarantees 100% accuracy.",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200",
  },
  {
    slug: "securing-customer-data",
    title: "Zero-Trust Architecture in Bitgard Core",
    category: "Security",
    date: "Aug 30, 2026",
    publishedIso: "2026-08-30T00:00:00.000Z",
    author: "Bitgard Security Team",
    desc: "A deep dive into how we encrypt your data at rest and in transit, ensuring maximum compliance with global standards.",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
  },
  {
    slug: "scaling-to-10k-locations",
    title: "Case Study: Scaling to 10,000 Locations",
    category: "Case Study",
    date: "Aug 12, 2026",
    publishedIso: "2026-08-12T00:00:00.000Z",
    author: "Bitgard Research",
    desc: "How a national supermarket chain migrated to Bitgard without dropping a single transaction.",
    img: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&q=80&w=1200",
  },
  {
    slug: "q3-engineering-update",
    title: "Q3 Engineering Update & Roadmap",
    category: "Engineering",
    date: "Jul 25, 2026",
    publishedIso: "2026-07-25T00:00:00.000Z",
    author: "Bitgard Engineering",
    desc: "A look back at what we shipped in Q3 and a sneak peek into the major UI overhaul coming in Q4.",
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200",
  },
];
