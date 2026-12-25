export type CmsAdminRole = "SUPER_ADMIN" | "ADMIN" | "EDITOR";

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: CmsAdminRole;
  mfaEnabled?: boolean;
  backupCodesRemaining?: number;
}

export interface DashboardStats {
  productCount: number;
  serviceCount: number;
  teamCount: number;
  testimonialCount: number;
  contactCount: number;
  unreadContactCount: number;
  blogPostCount: number;
  publishedBlogCount: number;
  uniqueVisitorCount?: number;
  pageViewCount?: number;
  servicesTakenCount?: number;
}

export type HealthCheckStatus = "healthy" | "degraded" | "unconfigured";

export interface CmsHealthPayload {
  service: string;
  status: "healthy" | "degraded" | "rate_limited";
  timestamp: string;
  checks?: {
    database: "healthy" | "degraded";
    cache: HealthCheckStatus;
  };
  latencyMs?: number;
}

export interface RecentActivityItem {
  id: string;
  action: string;
  details: string;
  time: string;
  type: "contact" | "product" | "team" | "blog" | string;
}

export interface ProductItem {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  icon: string;
  features: string[];
  image: string | null;
  demoUrl: string | null;
  order: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  features: string[];
  order: number;
  isActive: boolean;
}

export interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  author: string;
  tags: string[];
  isPublished: boolean;
  publishedAt: string | null;
  createdAt: string;
}

export interface TeamMemberItem {
  id: string;
  name: string;
  position: string;
  bio: string | null;
  image: string | null;
  linkedin: string | null;
  twitter: string | null;
  github: string | null;
  order: number;
  isActive: boolean;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientTitle: string;
  company: string;
  content: string;
  image: string | null;
  rating: number;
  isActive: boolean;
  createdAt: string;
}

export interface ContactItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  subject: string;
  message: string;
  isRead: boolean;
  serviceTaken?: boolean;
  serviceName?: string | null;
  createdAt: string;
}

export interface SiteSettingsItem {
  id: string;
  siteName: string;
  tagline: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  socialFacebook: string | null;
  socialTwitter: string | null;
  socialLinkedin: string | null;
  socialGithub: string | null;
  socialInstagram: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  favicon: string | null;
  logo: string | null;
  logoDark: string | null;
}

export type SubscriptionTier = "STARTER" | "PROFESSIONAL" | "ENTERPRISE";
export type BillingCycle = "MONTHLY" | "ANNUAL" | "LIFETIME";
export type SubscriptionStatus =
  | "TRIALING"
  | "ACTIVE"
  | "LIFETIME"
  | "PAST_DUE"
  | "EXPIRED"
  | "CANCELLED"
  | "REVOKED";

export interface VigilLicenseItem {
  id: string;
  email: string;
  companyName: string;
  tier: SubscriptionTier;
  billingCycle: BillingCycle;
  status: SubscriptionStatus;
  source: "DODO_PAYMENTS" | "MANUAL_ADMIN";
  licenseKey: string;
  vehicleCount?: number;
  includedVehicles?: number;
  extraVehicles?: number;
  monthlyOverageUsd?: number;
  currentPeriodStart: string | null;
  currentPeriodEnd: string | null;
  grantNote: string | null;
  lastSyncedAt: string | null;
  lastSyncStatus: string | null;
  lastSyncError: string | null;
  grantedByAdmin: { name: string; email: string } | null;
}

export interface LiveUserSession {
  id: string;
  kind: "WORKSTATION" | "DRIVER_GPS";
  isLiveNow: boolean;
  isDesktopApp: boolean;
  userId: string;
  userName: string;
  userEmail: string;
  userRole: string;
  companyId: string;
  companyName: string;
  tier: string;
  subscriptionStatus: string;
  billingCycle: string | null;
  deviceLabel: string;
  platform: string | null;
  lastSeenAt: string;
}

export interface LiveUsersPayload {
  fetchedAt: string;
  summary: {
    liveNowCount: number;
    activeWorkstationCount: number;
    liveDriverCount: number;
    liveCompanyCount: number;
  };
  sessions: LiveUserSession[];
}

export type AnalyticsRange = "7d" | "30d" | "90d" | "all";

export interface WebsiteAnalyticsPayload {
  range: AnalyticsRange;
  generatedAt: string;
  summary: {
    uniqueVisitors: number;
    totalPageViews: number;
    liveVisitors: number;
    todayVisitors: number;
    todayPageViews: number;
    serviceCtaClicks: number;
    serviceInquiries: number;
    checkoutsStarted: number;
    convertedInquiries: number;
    activeSubscriptions: number;
    totalServicesTaken: number;
    visitorToInquiryRate: number;
    visitorToServiceRate: number;
  };
  dailyTrend: Array<{
    date: string;
    pageViews: number;
    uniqueVisitors: number;
    serviceEvents: number;
  }>;
  topPages: Array<{
    path: string;
    views: number;
    uniqueVisitors: number;
  }>;
  topServices: Array<{
    name: string;
    clicks: number;
    inquiries: number;
    total: number;
  }>;
  devices: Array<{
    device: string;
    count: number;
    percent: number;
  }>;
  referrers: Array<{
    referrer: string;
    visits: number;
  }>;
  recentEvents: Array<{
    id: string;
    kind: "pageview" | "event" | "inquiry" | "subscription";
    label: string;
    detail: string;
    createdAt: string;
  }>;
}
