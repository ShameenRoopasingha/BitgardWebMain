import {
  getStoredServerUrl,
  getStoredToken,
  normalizeServerUrl,
} from "./storage";
import type {
  AdminUser,
  AnalyticsRange,
  BlogPostItem,
  CmsHealthPayload,
  ContactItem,
  DashboardStats,
  LiveUsersPayload,
  ProductItem,
  RecentActivityItem,
  ServiceItem,
  SiteSettingsItem,
  TeamMemberItem,
  TestimonialItem,
  VigilLicenseItem,
  WebsiteAnalyticsPayload,
} from "./types";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

let unauthorizedListener: (() => void) | null = null;

export function setUnauthorizedListener(listener: (() => void) | null) {
  unauthorizedListener = listener;
}

async function requestJson<T>(
  path: string,
  options: RequestInit & { skipAuth?: boolean; serverUrlOverride?: string } = {}
): Promise<T> {
  const baseUrl = options.serverUrlOverride
    ? normalizeServerUrl(options.serverUrlOverride)
    : await getStoredServerUrl();

  const headers = new Headers(options.headers || {});
  headers.set("X-CMS-Client", "mobile");

  if (!options.skipAuth) {
    const token = await getStoredToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  if (options.body && !(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  let response: Response;
  try {
    response = await fetch(`${baseUrl}${path}`, {
      ...options,
      headers,
      signal: controller.signal,
    });
  } catch (err) {
    clearTimeout(timer);
    if (err instanceof Error && err.name === "AbortError") {
      throw new ApiError("Request timed out. Check your CMS server URL and connection.", 408);
    }
    throw new ApiError("Unable to reach CMS server. Verify the server URL and internet connection.", 0);
  }
  clearTimeout(timer);

  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401 && !options.skipAuth && unauthorizedListener) {
      unauthorizedListener();
    }
    const msg =
      (payload && typeof payload.error === "string" && payload.error) ||
      `Request failed (HTTP ${response.status})`;
    throw new ApiError(msg, response.status);
  }

  return payload as T;
}

export interface LoginResponse {
  success: boolean;
  mfaRequired?: boolean;
  challengeToken?: string;
  admin?: AdminUser;
  token?: string;
}

export interface MfaSetupBeginResponse {
  success: boolean;
  manualSecret: string;
  otpauthUri: string;
  qrDataUrl: string;
}

export const cmsApi = {
  // System Health
  async getHealth(serverUrlOverride?: string): Promise<CmsHealthPayload> {
    const startedAt = Date.now();
    const res = await requestJson<CmsHealthPayload>("/api/health", {
      method: "GET",
      skipAuth: true,
      serverUrlOverride,
    });
    return {
      ...res,
      latencyMs: Date.now() - startedAt,
    };
  },

  // Auth
  login(email: string, password: string, serverUrlOverride?: string) {
    return requestJson<LoginResponse>("/api/auth/login", {
      method: "POST",
      skipAuth: true,
      serverUrlOverride,
      body: JSON.stringify({ email, password }),
    });
  },

  verifyMfa(challengeToken: string, code: string, serverUrlOverride?: string) {
    return requestJson<LoginResponse>("/api/auth/mfa/verify", {
      method: "POST",
      skipAuth: true,
      serverUrlOverride,
      body: JSON.stringify({ challengeToken, code }),
    });
  },

  requestPasswordReset(email: string, serverUrlOverride?: string) {
    return requestJson<{ success: boolean; message: string; devCode?: string }>(
      "/api/auth/forgot-password",
      {
        method: "POST",
        skipAuth: true,
        serverUrlOverride,
        body: JSON.stringify({ action: "request", email }),
      }
    );
  },

  confirmPasswordReset(
    email: string,
    code: string,
    newPassword: string,
    serverUrlOverride?: string
  ) {
    return requestJson<{ success: boolean; message: string }>(
      "/api/auth/forgot-password",
      {
        method: "POST",
        skipAuth: true,
        serverUrlOverride,
        body: JSON.stringify({ action: "reset", email, code, newPassword }),
      }
    );
  },

  me() {
    return requestJson<{ success: boolean; admin: AdminUser }>("/api/auth/me");
  },

  logout() {
    return requestJson<{ success: boolean }>("/api/auth/logout", {
      method: "POST",
    });
  },

  changePassword(payload: {
    currentPassword: string;
    newPassword: string;
    mfaCode?: string;
  }) {
    return requestJson<{ success: boolean; message: string; token?: string }>(
      "/api/auth/password",
      {
        method: "PUT",
        body: JSON.stringify(payload),
      }
    );
  },

  getMfaStatus() {
    return requestJson<{
      success: boolean;
      mfaEnabled: boolean;
      backupCodesRemaining: number;
    }>("/api/auth/mfa/setup");
  },

  beginMfaSetup() {
    return requestJson<MfaSetupBeginResponse>("/api/auth/mfa/setup", {
      method: "POST",
      body: JSON.stringify({ action: "begin" }),
    });
  },

  enableMfa(code: string) {
    return requestJson<{
      success: boolean;
      mfaEnabled: boolean;
      backupCodes: string[];
    }>("/api/auth/mfa/setup", {
      method: "POST",
      body: JSON.stringify({ action: "enable", code }),
    });
  },

  regenerateBackupCodes(currentPassword: string, code: string) {
    return requestJson<{ success: boolean; backupCodes: string[] }>(
      "/api/auth/mfa/setup",
      {
        method: "POST",
        body: JSON.stringify({ action: "regenerate", currentPassword, code }),
      }
    );
  },

  disableMfa(currentPassword: string, code: string) {
    return requestJson<{ success: boolean; mfaEnabled: boolean }>(
      "/api/auth/mfa/setup",
      {
        method: "DELETE",
        body: JSON.stringify({ currentPassword, code }),
      }
    );
  },

  // Upload
  async uploadImage(uri: string, mimeType = "image/jpeg", fileName = "upload.jpg") {
    const form = new FormData();
    form.append("file", {
      uri,
      name: fileName,
      type: mimeType,
    } as unknown as Blob);

    const res = await requestJson<{ success: boolean; url: string; path: string }>(
      "/api/upload",
      {
        method: "POST",
        body: form,
      }
    );
    return res.url;
  },

  // Dashboard
  getDashboard() {
    return requestJson<{
      success: boolean;
      data: { stats: DashboardStats; recentActivity: RecentActivityItem[] };
    }>("/api/cms/dashboard");
  },

  // Products
  getProducts() {
    return requestJson<{ success: boolean; data: ProductItem[] }>("/api/cms/products");
  },
  createProduct(data: {
    name: string;
    slug: string;
    tagline: string;
    description: string;
    icon: string;
    features: string[];
    image?: string;
    demoUrl?: string;
    order?: number;
    isActive?: boolean;
  }) {
    return requestJson<{ success: boolean; data: ProductItem }>("/api/cms/products", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
  updateProduct(id: string, data: Partial<ProductItem> & { action?: "toggle" | "update" }) {
    return requestJson<{ success: boolean; data: ProductItem }>(`/api/cms/products/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },
  deleteProduct(id: string) {
    return requestJson<{ success: boolean }>(`/api/cms/products/${id}`, {
      method: "DELETE",
    });
  },

  // Services
  getServices() {
    return requestJson<{ success: boolean; data: ServiceItem[] }>("/api/cms/services");
  },
  createService(data: Omit<ServiceItem, "id">) {
    return requestJson<{ success: boolean; data: ServiceItem }>("/api/cms/services", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
  updateService(id: string, data: Partial<ServiceItem> & { action?: "toggle" | "update" }) {
    return requestJson<{ success: boolean; data: ServiceItem }>(`/api/cms/services/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },
  deleteService(id: string) {
    return requestJson<{ success: boolean }>(`/api/cms/services/${id}`, {
      method: "DELETE",
    });
  },

  // Blog
  getBlogPosts() {
    return requestJson<{ success: boolean; data: BlogPostItem[] }>("/api/cms/blog");
  },
  createBlogPost(data: {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    author: string;
    coverImage?: string;
    tags: string[];
    isPublished?: boolean;
  }) {
    return requestJson<{ success: boolean; data: BlogPostItem }>("/api/cms/blog", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
  updateBlogPost(id: string, data: Partial<BlogPostItem> & { action?: "toggle" | "update" }) {
    return requestJson<{ success: boolean; data: BlogPostItem }>(`/api/cms/blog/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },
  deleteBlogPost(id: string) {
    return requestJson<{ success: boolean }>(`/api/cms/blog/${id}`, {
      method: "DELETE",
    });
  },

  // Team
  getTeam() {
    return requestJson<{ success: boolean; data: TeamMemberItem[] }>("/api/cms/team");
  },
  createTeamMember(data: {
    name: string;
    position: string;
    bio?: string;
    image?: string;
    linkedin?: string;
    twitter?: string;
    github?: string;
    order?: number;
    isActive?: boolean;
  }) {
    return requestJson<{ success: boolean; data: TeamMemberItem }>("/api/cms/team", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
  updateTeamMember(
    id: string,
    data: Partial<TeamMemberItem> & { action?: "toggle" | "update" }
  ) {
    return requestJson<{ success: boolean; data: TeamMemberItem }>(`/api/cms/team/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },
  deleteTeamMember(id: string) {
    return requestJson<{ success: boolean }>(`/api/cms/team/${id}`, {
      method: "DELETE",
    });
  },

  // Testimonials
  getTestimonials() {
    return requestJson<{ success: boolean; data: TestimonialItem[] }>(
      "/api/cms/testimonials"
    );
  },
  createTestimonial(data: {
    clientName: string;
    clientTitle: string;
    company: string;
    content: string;
    image?: string;
    rating?: number;
    isActive?: boolean;
  }) {
    return requestJson<{ success: boolean; data: TestimonialItem }>(
      "/api/cms/testimonials",
      {
        method: "POST",
        body: JSON.stringify(data),
      }
    );
  },
  updateTestimonial(
    id: string,
    data: Partial<TestimonialItem> & { action?: "toggle" | "update" }
  ) {
    return requestJson<{ success: boolean; data: TestimonialItem }>(
      `/api/cms/testimonials/${id}`,
      {
        method: "PATCH",
        body: JSON.stringify(data),
      }
    );
  },
  deleteTestimonial(id: string) {
    return requestJson<{ success: boolean }>(`/api/cms/testimonials/${id}`, {
      method: "DELETE",
    });
  },

  // Contacts
  getContacts() {
    return requestJson<{ success: boolean; data: ContactItem[] }>("/api/cms/contacts");
  },
  markContactRead(id: string) {
    return requestJson<{ success: boolean; data: ContactItem }>(`/api/cms/contacts/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ action: "markRead" }),
    });
  },
  toggleContactServiceTaken(id: string, serviceName?: string) {
    return requestJson<{ success: boolean; data: ContactItem }>(`/api/cms/contacts/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ action: "toggleServiceTaken", serviceName }),
    });
  },
  deleteContact(id: string) {
    return requestJson<{ success: boolean }>(`/api/cms/contacts/${id}`, {
      method: "DELETE",
    });
  },

  // Website Analytics
  getAnalytics(range: AnalyticsRange = "30d") {
    return requestJson<{ success: boolean; data: WebsiteAnalyticsPayload }>(
      `/api/cms/analytics?range=${range}`
    );
  },

  // Settings
  getSettings() {
    return requestJson<{ success: boolean; data: SiteSettingsItem }>("/api/cms/settings");
  },
  saveSettings(data: Partial<SiteSettingsItem>) {
    return requestJson<{ success: boolean; data: SiteSettingsItem }>("/api/cms/settings", {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  // Licenses (Super Admin)
  getLicenses() {
    return requestJson<{ success: boolean; data: VigilLicenseItem[] }>("/api/licenses");
  },
  grantLicense(payload: {
    email: string;
    companyName: string;
    tier: "STARTER" | "PROFESSIONAL" | "ENTERPRISE";
    grantMode: "LIFETIME" | "COMPLIMENTARY_TERM";
    durationDays?: number;
    grantNote?: string;
    initialAdminPassword?: string;
  }) {
    return requestJson<{ success: boolean; data: VigilLicenseItem }>("/api/licenses", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  patchLicense(payload: {
    id: string;
    action: "UPDATE" | "REVOKE" | "REACTIVATE" | "RESYNC";
    tier?: "STARTER" | "PROFESSIONAL" | "ENTERPRISE";
    status?: string;
    durationDays?: number;
    grantNote?: string;
  }) {
    return requestJson<{ success: boolean; data: VigilLicenseItem }>("/api/licenses", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  // Live Users (Super Admin)
  getLiveUsers() {
    return requestJson<{ success: boolean } & LiveUsersPayload>("/api/live-users");
  },
};
