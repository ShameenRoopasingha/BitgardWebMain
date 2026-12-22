import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { cmsApi } from "../../src/lib/api";
import { colors, spacing } from "../../src/lib/theme";
import type { LiveUsersPayload } from "../../src/lib/types";
import {
  Badge,
  Card,
  EmptyState,
  ScreenHeader,
  StatCard,
} from "../../src/components/UI";

export default function LiveUsersScreen() {
  const router = useRouter();
  const [payload, setPayload] = useState<LiveUsersPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await cmsApi.getLiveUsers();
      setPayload(res);
    } catch (err) {
      Alert.alert(
        "Telemetry Unavailable",
        err instanceof Error ? err.message : "Failed to load live Vigil users"
      );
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
        title="Live Vigil Users"
        subtitle={
          payload?.fetchedAt
            ? `Updated ${new Date(payload.fetchedAt).toLocaleTimeString()}`
            : "Real-time telemetry"
        }
        onBack={() => router.back()}
      />

      {loading && !payload ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <FlatList
          data={payload?.sessions || []}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => load(true)}
              tintColor={colors.primary}
            />
          }
          ListHeaderComponent={
            payload ? (
              <View style={styles.grid}>
                <StatCard
                  label="Live Now"
                  value={payload.summary.liveNowCount}
                  icon="pulse-outline"
                  tone="success"
                />
                <StatCard
                  label="Workstations"
                  value={payload.summary.activeWorkstationCount}
                  icon="desktop-outline"
                  tone="primary"
                />
                <StatCard
                  label="Driver GPS"
                  value={payload.summary.liveDriverCount}
                  icon="navigate-outline"
                  tone="warning"
                />
                <StatCard
                  label="Companies"
                  value={payload.summary.liveCompanyCount}
                  icon="business-outline"
                  tone="purple"
                />
              </View>
            ) : undefined
          }
          ListEmptyComponent={
            <EmptyState
              icon="pulse-outline"
              title="No active sessions"
              subtitle="Pull down to refresh Vigil live workstation and driver GPS telemetry."
            />
          }
          renderItem={({ item }) => (
            <Card>
              <View style={styles.rowBetween}>
                <Text style={styles.user} numberOfLines={1}>
                  {item.userName}
                </Text>
                <Badge
                  label={item.isLiveNow ? "LIVE" : "RECENT"}
                  tone={item.isLiveNow ? "success" : "neutral"}
                />
              </View>
              <Text style={styles.company}>{item.companyName}</Text>
              <Text style={styles.meta}>
                {item.userEmail} • {item.userRole}
              </Text>
              <View style={styles.badges}>
                <Badge label={item.kind} tone="primary" />
                <Badge label={item.tier} tone="purple" />
                <Badge label={item.deviceLabel} tone="neutral" />
              </View>
            </Card>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  list: { padding: spacing.lg, gap: spacing.md, paddingBottom: 32 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.sm,
  },
  user: { fontSize: 15, fontWeight: "700", color: colors.text, flex: 1 },
  company: { fontSize: 13, color: colors.primary, marginTop: 3 },
  meta: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  badges: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: spacing.sm,
  },
});
