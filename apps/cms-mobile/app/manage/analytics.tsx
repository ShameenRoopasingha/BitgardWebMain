import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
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
import { colors, radius, spacing } from "../../src/lib/theme";
import type { AnalyticsRange, WebsiteAnalyticsPayload } from "../../src/lib/types";
import { Badge, Card, EmptyState, ScreenHeader, StatCard } from "../../src/components/UI";

const RANGES: { value: AnalyticsRange; label: string }[] = [
  { value: "7d", label: "7D" },
  { value: "30d", label: "30D" },
  { value: "90d", label: "90D" },
  { value: "all", label: "All" },
];

function timeAgo(iso: string): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return "Just now";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function WebsiteAnalyticsScreen() {
  const router = useRouter();
  const [range, setRange] = useState<AnalyticsRange>("30d");
  const [data, setData] = useState<WebsiteAnalyticsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (targetRange: AnalyticsRange, isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await cmsApi.getAnalytics(targetRange);
      setData(res.data);
      setRange(targetRange);
    } catch (err) {
      Alert.alert(
        "Analytics Error",
        err instanceof Error ? err.message : "Failed to load website analytics"
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load("30d");
  }, [load]);

  const summary = data?.summary;

  const funnelSteps = summary
    ? [
        { label: "Unique Visitors", value: summary.uniqueVisitors, color: colors.primary },
        { label: "Service CTA Clicks", value: summary.serviceCtaClicks, color: colors.indigo },
        {
          label: "Inquiries & Checkouts",
          value: summary.serviceInquiries + summary.checkoutsStarted,
          color: colors.warning,
        },
        { label: "Services Taken", value: summary.totalServicesTaken, color: colors.success },
      ]
    : [];

  const funnelMax = Math.max(1, ...funnelSteps.map((s) => s.value));

  // Show up to the most recent 14 days in the compact bar chart
  const chartPoints = data ? data.dailyTrend.slice(-14) : [];
  const chartMax = Math.max(1, ...chartPoints.map((d) => d.pageViews));

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScreenHeader
        title="Website Analytics"
        subtitle={
          summary
            ? `${summary.liveVisitors} live now • ${summary.todayVisitors} visitors today`
            : "Visitors & service conversions"
        }
        onBack={() => router.back()}
      />

      <View style={styles.rangeBar}>
        {RANGES.map((item) => (
          <Pressable
            key={item.value}
            onPress={() => load(item.value)}
            style={[
              styles.rangeChip,
              range === item.value && styles.rangeChipActive,
            ]}
          >
            <Text
              style={[
                styles.rangeText,
                range === item.value && styles.rangeTextActive,
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {loading && !data ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : !data || !summary ? (
        <EmptyState
          icon="bar-chart-outline"
          title="No analytics available"
          subtitle="Pull down to retry loading website visitor metrics."
        />
      ) : (
        <ScrollView
          contentContainerStyle={styles.scroll}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => load(range, true)}
              tintColor={colors.primary}
            />
          }
        >
          {/* KPI Grid */}
          <View style={styles.grid}>
            <StatCard
              label="Unique Visitors"
              value={summary.uniqueVisitors}
              sublabel={`${summary.totalPageViews} page views`}
              icon="people-outline"
              tone="primary"
            />
            <StatCard
              label="Services Taken"
              value={summary.totalServicesTaken}
              sublabel={`${summary.activeSubscriptions} subs • ${summary.convertedInquiries} clients`}
              icon="checkmark-circle-outline"
              tone="success"
            />
          </View>

          <View style={[styles.grid, { marginTop: spacing.md }]}>
            <StatCard
              label="Service Inquiries"
              value={summary.serviceInquiries}
              sublabel={`${summary.serviceCtaClicks} CTA clicks`}
              icon="mail-outline"
              tone="warning"
              onPress={() => router.push("/(tabs)/contacts")}
            />
            <StatCard
              label="Conversion Rate"
              value={`${summary.visitorToServiceRate}%`}
              sublabel={`Inquiry: ${summary.visitorToInquiryRate}%`}
              icon="trending-up-outline"
              tone="purple"
            />
          </View>

          {/* Daily Traffic Mini Bar Chart */}
          <Card style={styles.sectionCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.sectionTitle}>Daily Page Views</Text>
              <Badge label={`Last ${chartPoints.length}d`} tone="primary" />
            </View>
            {chartPoints.length === 0 ? (
              <Text style={styles.emptyText}>No daily visits recorded yet.</Text>
            ) : (
              <View style={styles.barChart}>
                {chartPoints.map((pt) => {
                  const pct = Math.max(4, Math.round((pt.pageViews / chartMax) * 100));
                  const label = pt.date.slice(5);
                  return (
                    <View key={pt.date} style={styles.barCol}>
                      <Text style={styles.barValue}>
                        {pt.pageViews > 0 ? pt.pageViews : ""}
                      </Text>
                      <View style={styles.barTrack}>
                        <View
                          style={[
                            styles.barFill,
                            {
                              height: `${pt.pageViews === 0 ? 0 : pct}%`,
                            },
                          ]}
                        />
                      </View>
                      <Text style={styles.barLabel}>{label.slice(3)}</Text>
                    </View>
                  );
                })}
              </View>
            )}
          </Card>

          {/* Visitor -> Service Funnel */}
          <Card style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Visitor → Service Funnel</Text>
            <View style={{ gap: spacing.md, marginTop: spacing.md }}>
              {funnelSteps.map((step) => {
                const widthPct = Math.max(6, Math.round((step.value / funnelMax) * 100));
                return (
                  <View key={step.label}>
                    <View style={styles.rowBetween}>
                      <Text style={styles.funnelLabel}>{step.label}</Text>
                      <Text style={[styles.funnelVal, { color: step.color }]}>
                        {step.value}
                      </Text>
                    </View>
                    <View style={styles.funnelTrack}>
                      <View
                        style={[
                          styles.funnelFill,
                          {
                            backgroundColor: step.color,
                            width: `${step.value === 0 ? 0 : widthPct}%`,
                          },
                        ]}
                      />
                    </View>
                  </View>
                );
              })}
            </View>
          </Card>

          {/* Top Visited Pages */}
          <Card style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Top Visited Pages</Text>
            {data.topPages.length === 0 ? (
              <Text style={styles.emptyText}>No page visits recorded yet.</Text>
            ) : (
              <View style={{ gap: spacing.sm, marginTop: spacing.sm }}>
                {data.topPages.map((pg) => (
                  <View key={pg.path} style={styles.listRow}>
                    <Text style={styles.monoPath} numberOfLines={1}>
                      {pg.path}
                    </Text>
                    <Text style={styles.listMetric}>
                      {pg.uniqueVisitors} uniq · {pg.views} views
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </Card>

          {/* Top Services */}
          <Card style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Top Services &amp; Interests</Text>
            {data.topServices.length === 0 ? (
              <Text style={styles.emptyText}>No service clicks or inquiries tracked yet.</Text>
            ) : (
              <View style={{ gap: spacing.sm, marginTop: spacing.sm }}>
                {data.topServices.map((svc) => (
                  <View key={svc.name} style={styles.listRow}>
                    <Text style={styles.itemName} numberOfLines={1}>
                      {svc.name}
                    </Text>
                    <Text style={styles.listMetric}>
                      {svc.clicks} clicks · {svc.inquiries} inq
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </Card>

          {/* Devices & Referrers */}
          <View style={[styles.grid, { marginTop: spacing.md }]}>
            <Card style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>Devices</Text>
              {data.devices.length === 0 ? (
                <Text style={styles.emptyText}>No data</Text>
              ) : (
                <View style={{ gap: spacing.xs, marginTop: spacing.sm }}>
                  {data.devices.map((d) => (
                    <View key={d.device} style={styles.rowBetween}>
                      <Text style={styles.smallText}>{d.device}</Text>
                      <Text style={styles.smallDim}>{d.percent}%</Text>
                    </View>
                  ))}
                </View>
              )}
            </Card>

            <Card style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>Sources</Text>
              {data.referrers.length === 0 ? (
                <Text style={styles.emptyText}>No data</Text>
              ) : (
                <View style={{ gap: spacing.xs, marginTop: spacing.sm }}>
                  {data.referrers.slice(0, 4).map((r) => (
                    <View key={r.referrer} style={styles.rowBetween}>
                      <Text style={styles.smallText} numberOfLines={1}>
                        {r.referrer}
                      </Text>
                      <Text style={styles.smallDim}>{r.visits}</Text>
                    </View>
                  ))}
                </View>
              )}
            </Card>
          </View>

          {/* Recent Events */}
          <Card style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            {data.recentEvents.length === 0 ? (
              <Text style={styles.emptyText}>No recent events yet.</Text>
            ) : (
              <View style={{ gap: spacing.md, marginTop: spacing.sm }}>
                {data.recentEvents.map((ev) => {
                  const iconName: keyof typeof Ionicons.glyphMap =
                    ev.kind === "subscription"
                      ? "key-outline"
                      : ev.kind === "inquiry"
                      ? "mail-outline"
                      : ev.kind === "event"
                      ? "flash-outline"
                      : "eye-outline";
                  return (
                    <View key={ev.id} style={styles.eventRow}>
                      <View style={styles.eventIcon}>
                        <Ionicons name={iconName} size={16} color={colors.primary} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.eventLabel} numberOfLines={1}>
                          {ev.label}
                        </Text>
                        <Text style={styles.eventDetail} numberOfLines={1}>
                          {ev.detail}
                        </Text>
                      </View>
                      <Text style={styles.smallDim}>{timeAgo(ev.createdAt)}</Text>
                    </View>
                  );
                })}
              </View>
            )}
          </Card>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  rangeBar: {
    flexDirection: "row",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  rangeChip: {
    flex: 1,
    paddingVertical: 7,
    alignItems: "center",
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rangeChipActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  rangeText: { fontSize: 12, fontWeight: "700", color: colors.textMuted },
  rangeTextActive: { color: colors.primary },
  scroll: { padding: spacing.lg, paddingBottom: 40 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
  sectionCard: { marginTop: spacing.md },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: colors.text },
  emptyText: { fontSize: 13, color: colors.textDim, marginTop: spacing.sm },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.sm,
  },
  barChart: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    height: 110,
    marginTop: spacing.md,
    gap: 4,
  },
  barCol: { flex: 1, alignItems: "center", height: "100%", justifyContent: "flex-end" },
  barValue: { fontSize: 9, color: colors.textDim, marginBottom: 2 },
  barTrack: {
    width: "75%",
    height: 70,
    backgroundColor: colors.surfaceElevated,
    borderRadius: 4,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  barFill: { width: "100%", backgroundColor: colors.primary, borderRadius: 4 },
  barLabel: { fontSize: 9, color: colors.textDim, marginTop: 4 },
  funnelLabel: { fontSize: 13, color: colors.textMuted },
  funnelVal: { fontSize: 13, fontWeight: "700" },
  funnelTrack: {
    height: 8,
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.full,
    marginTop: 6,
    overflow: "hidden",
  },
  funnelFill: { height: "100%", borderRadius: radius.full },
  listRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  monoPath: { fontSize: 12, color: colors.text, fontWeight: "600", flex: 1 },
  itemName: { fontSize: 13, color: colors.text, flex: 1 },
  listMetric: { fontSize: 12, color: colors.textMuted },
  smallText: { fontSize: 12, color: colors.text, textTransform: "capitalize", flex: 1 },
  smallDim: { fontSize: 11, color: colors.textDim },
  eventRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  eventIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  eventLabel: { fontSize: 13, fontWeight: "600", color: colors.text },
  eventDetail: { fontSize: 11, color: colors.textMuted, marginTop: 1 },
});
