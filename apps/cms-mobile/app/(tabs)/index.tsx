import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { cmsApi } from "../../src/lib/api";
import { useAuth } from "../../src/lib/auth-context";
import { colors, radius, spacing } from "../../src/lib/theme";
import type {
  CmsHealthPayload,
  DashboardStats,
  RecentActivityItem,
} from "../../src/lib/types";
import { Badge, Card, ScreenHeader, StatCard } from "../../src/components/UI";

function timeAgo(iso: string): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return "Just now";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

const ACTIVITY_ICON: Record<string, keyof typeof Ionicons.glyphMap> = {
  contact: "mail-outline",
  product: "cube-outline",
  team: "people-outline",
  blog: "document-text-outline",
};

export default function OverviewScreen() {
  const { admin } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activity, setActivity] = useState<RecentActivityItem[]>([]);
  const [health, setHealth] = useState<CmsHealthPayload | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);
    setHealthError(null);
    try {
      const [dashResult, healthResult] = await Promise.allSettled([
        cmsApi.getDashboard(),
        cmsApi.getHealth(),
      ]);

      if (dashResult.status === "fulfilled") {
        setStats(dashResult.value.data.stats);
        setActivity(dashResult.value.data.recentActivity);
      } else {
        throw dashResult.reason;
      }

      if (healthResult.status === "fulfilled") {
        setHealth(healthResult.value);
      } else {
        setHealth(null);
        setHealthError(
          healthResult.reason instanceof Error
            ? healthResult.reason.message
            : "Health check unavailable"
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScreenHeader
        title="Bitgard CMS"
        subtitle={admin ? `${admin.name} • ${admin.role}` : undefined}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => load(true)}
            tintColor={colors.primary}
          />
        }
      >
        {error ? (
          <Card style={styles.errorCard}>
            <Text style={styles.errorText}>{error}</Text>
          </Card>
        ) : null}

        {loading && !stats ? (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : (
          <>
            <View style={styles.grid}>
              <StatCard
                label="Web Visitors"
                value={stats?.uniqueVisitorCount ?? 0}
                sublabel={`${stats?.pageViewCount ?? 0} page views`}
                icon="bar-chart-outline"
                tone="primary"
                onPress={() => router.push("/manage/analytics")}
              />
              <StatCard
                label="Services Taken"
                value={stats?.servicesTakenCount ?? 0}
                sublabel={`${stats?.contactCount ?? 0} inquiries`}
                icon="checkmark-circle-outline"
                tone="success"
                onPress={() => router.push("/manage/analytics")}
              />
            </View>

            <View style={[styles.grid, { marginTop: spacing.md }]}>
              <StatCard
                label="Products"
                value={stats?.productCount ?? 0}
                icon="cube-outline"
                tone="primary"
                onPress={() => router.push("/manage/products")}
              />
              <StatCard
                label="Services"
                value={stats?.serviceCount ?? 0}
                icon="briefcase-outline"
                tone="purple"
                onPress={() => router.push("/manage/services")}
              />
              <StatCard
                label="Blog Posts"
                value={stats?.blogPostCount ?? 0}
                sublabel={`${stats?.publishedBlogCount ?? 0} published`}
                icon="document-text-outline"
                tone="success"
                onPress={() => router.push("/manage/blog")}
              />
              <StatCard
                label="Contacts"
                value={stats?.contactCount ?? 0}
                sublabel={`${stats?.unreadContactCount ?? 0} unread`}
                icon="mail-unread-outline"
                tone="warning"
                onPress={() => router.push("/(tabs)/contacts")}
              />
            </View>

            <View style={[styles.grid, { marginTop: spacing.md }]}>
              <StatCard
                label="Team Members"
                value={stats?.teamCount ?? 0}
                icon="people-outline"
                tone="primary"
                onPress={() => router.push("/manage/team")}
              />
              <StatCard
                label="Testimonials"
                value={stats?.testimonialCount ?? 0}
                icon="star-outline"
                tone="warning"
                onPress={() => router.push("/manage/testimonials")}
              />
            </View>

            {/* System Health Card (/api/health) */}
            <Card style={{ marginTop: spacing.lg }}>
              <View style={styles.rowBetween}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.sectionTitle}>System Health</Text>
                  <Text style={styles.sectionSub}>
                    {health?.latencyMs !== undefined
                      ? `CMS API responded in ${health.latencyMs}ms`
                      : healthError || "Checking CMS API, Postgres, and Redis"}
                  </Text>
                </View>
                <Badge
                  label={
                    health?.status === "healthy"
                      ? "Healthy"
                      : health?.status === "degraded"
                      ? "Degraded"
                      : healthError
                      ? "Offline"
                      : "Checking"
                  }
                  tone={
                    health?.status === "healthy"
                      ? "success"
                      : health?.status === "degraded" || healthError
                      ? "danger"
                      : "warning"
                  }
                />
              </View>
              {health?.checks ? (
                <View style={styles.healthChecksRow}>
                  <View style={styles.healthCheckPill}>
                    <Ionicons
                      name="server-outline"
                      size={14}
                      color={
                        health.checks.database === "healthy"
                          ? colors.success
                          : colors.danger
                      }
                    />
                    <Text style={styles.healthCheckText}>
                      DB: {health.checks.database}
                    </Text>
                  </View>
                  <View style={styles.healthCheckPill}>
                    <Ionicons
                      name="flash-outline"
                      size={14}
                      color={
                        health.checks.cache === "healthy"
                          ? colors.success
                          : health.checks.cache === "unconfigured"
                          ? colors.warning
                          : colors.danger
                      }
                    />
                    <Text style={styles.healthCheckText}>
                      Redis: {health.checks.cache}
                    </Text>
                  </View>
                </View>
              ) : null}
            </Card>

            {admin?.role === "SUPER_ADMIN" && (
              <Card style={{ marginTop: spacing.lg }}>
                <View style={styles.rowBetween}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.sectionTitle}>Vigil Platform</Text>
                    <Text style={styles.sectionSub}>
                      Manage client licenses and live Vigil workstation/GPS sessions
                    </Text>
                  </View>
                  <Badge label="SUPER_ADMIN" tone="purple" />
                </View>
                <View style={styles.quickBtnRow}>
                  <Pressable
                    onPress={() => router.push("/(tabs)/licenses")}
                    style={styles.quickBtn}
                  >
                    <Ionicons name="key-outline" size={16} color={colors.primary} />
                    <Text style={styles.quickBtnText}>Licenses</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => router.push("/manage/live-users")}
                    style={styles.quickBtn}
                  >
                    <Ionicons name="pulse-outline" size={16} color={colors.success} />
                    <Text style={styles.quickBtnText}>Live Users</Text>
                  </Pressable>
                </View>
              </Card>
            )}

            <View style={{ marginTop: spacing.xl }}>
              <Text style={styles.sectionHeader}>Recent Activity</Text>
              {activity.length === 0 ? (
                <Card>
                  <Text style={styles.emptyText}>No recent activity yet.</Text>
                </Card>
              ) : (
                <Card style={{ paddingVertical: spacing.sm }}>
                  {activity.map((item, idx) => (
                    <View
                      key={`${item.type}-${item.id}-${idx}`}
                      style={[
                        styles.activityRow,
                        idx < activity.length - 1 && styles.activityBorder,
                      ]}
                    >
                      <View style={styles.activityIcon}>
                        <Ionicons
                          name={ACTIVITY_ICON[item.type] || "ellipse-outline"}
                          size={16}
                          color={colors.primary}
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.activityTitle}>{item.action}</Text>
                        <Text style={styles.activityDetails} numberOfLines={1}>
                          {item.details}
                        </Text>
                      </View>
                      <Text style={styles.activityTime}>{timeAgo(item.time)}</Text>
                    </View>
                  ))}
                </Card>
              )}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.lg, paddingBottom: 40 },
  loader: { paddingVertical: 60, alignItems: "center" },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  errorCard: {
    backgroundColor: colors.dangerSoft,
    borderColor: colors.danger,
    marginBottom: spacing.md,
  },
  errorText: { color: "#fca5a5", fontSize: 13 },
  rowBetween: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: colors.text },
  sectionSub: { fontSize: 12, color: colors.textMuted, marginTop: 3 },
  quickBtnRow: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.md,
  },
  quickBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: radius.sm,
    paddingVertical: 10,
  },
  quickBtnText: { color: colors.text, fontSize: 13, fontWeight: "600" },
  healthChecksRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  healthCheckPill: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: radius.sm,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  healthCheckText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: spacing.sm,
  },
  emptyText: { color: colors.textMuted, fontSize: 13, textAlign: "center" },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  activityBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  activityIcon: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  activityTitle: { fontSize: 13, fontWeight: "600", color: colors.text },
  activityDetails: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  activityTime: { fontSize: 11, color: colors.textDim },
});
