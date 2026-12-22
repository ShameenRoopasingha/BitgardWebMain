import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import { cmsApi } from "../../src/lib/api";
import { useAuth } from "../../src/lib/auth-context";
import { colors, radius, spacing } from "../../src/lib/theme";
import type { SubscriptionTier, VigilLicenseItem } from "../../src/lib/types";
import {
  Badge,
  Card,
  confirmAction,
  EmptyState,
  FormField,
  PrimaryButton,
  ScreenHeader,
  SearchBar,
} from "../../src/components/UI";
import { FormModal } from "../../src/components/FormModal";

const TIERS: SubscriptionTier[] = ["STARTER", "PROFESSIONAL", "ENTERPRISE"];

function statusTone(status: VigilLicenseItem["status"]) {
  if (status === "LIFETIME") return "purple";
  if (status === "ACTIVE" || status === "TRIALING") return "success";
  if (status === "PAST_DUE") return "warning";
  return "danger";
}

export default function LicensesScreen() {
  const { admin } = useAuth();
  const router = useRouter();
  const isSuperAdmin = admin?.role === "SUPER_ADMIN";

  const [licenses, setLicenses] = useState<VigilLicenseItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  // Grant modal
  const [grantOpen, setGrantOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [tier, setTier] = useState<SubscriptionTier>("PROFESSIONAL");
  const [grantMode, setGrantMode] = useState<"LIFETIME" | "COMPLIMENTARY_TERM">(
    "LIFETIME"
  );
  const [durationDays, setDurationDays] = useState("365");
  const [grantNote, setGrantNote] = useState("");
  const [initialAdminPassword, setInitialAdminPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(
    async (isRefresh = false) => {
      if (!isSuperAdmin) {
        setLoading(false);
        return;
      }
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      try {
        const res = await cmsApi.getLicenses();
        setLicenses(res.data);
      } catch (err) {
        Alert.alert(
          "Error",
          err instanceof Error ? err.message : "Failed to load licenses"
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [isSuperAdmin]
  );

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return licenses.filter(
      (l) =>
        l.companyName.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.licenseKey.toLowerCase().includes(q)
    );
  }, [licenses, search]);

  const copyKey = async (key: string) => {
    await Clipboard.setStringAsync(key);
    Alert.alert("Copied", `License key ${key} copied to clipboard.`);
  };

  const handlePatch = async (
    item: VigilLicenseItem,
    action: "REVOKE" | "REACTIVATE" | "RESYNC"
  ) => {
    setBusyId(item.id);
    try {
      const res = await cmsApi.patchLicense({ id: item.id, action });
      setLicenses((prev) => prev.map((l) => (l.id === item.id ? res.data : l)));
    } catch (err) {
      Alert.alert("Action Failed", err instanceof Error ? err.message : "Error");
    } finally {
      setBusyId(null);
    }
  };

  const handleGrant = async () => {
    if (!email.trim() || !companyName.trim()) {
      Alert.alert("Validation", "Client email and company name are required.");
      return;
    }
    setSaving(true);
    try {
      const res = await cmsApi.grantLicense({
        email: email.trim(),
        companyName: companyName.trim(),
        tier,
        grantMode,
        durationDays:
          grantMode === "COMPLIMENTARY_TERM"
            ? Math.max(1, parseInt(durationDays, 10) || 365)
            : 365,
        grantNote: grantNote.trim() || undefined,
        initialAdminPassword: initialAdminPassword.trim() || undefined,
      });
      setLicenses((prev) => {
        const idx = prev.findIndex((l) => l.id === res.data.id);
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = res.data;
          return copy;
        }
        return [res.data, ...prev];
      });
      setGrantOpen(false);
      setEmail("");
      setCompanyName("");
      setGrantNote("");
      setInitialAdminPassword("");
    } catch (err) {
      Alert.alert(
        "Grant Failed",
        err instanceof Error ? err.message : "Could not grant license"
      );
    } finally {
      setSaving(false);
    }
  };

  if (!isSuperAdmin) {
    return (
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <ScreenHeader title="Vigil Licenses" />
        <EmptyState
          icon="lock-closed-outline"
          title="Super Admin Required"
          subtitle="Only SUPER_ADMIN accounts can view or manage Vigil commercial licenses."
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScreenHeader
        title="Vigil Licenses"
        subtitle={`${licenses.length} client subscriptions`}
        actionLabel="Grant"
        onAction={() => setGrantOpen(true)}
      />

      <View style={styles.controls}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search company, email, license key..."
        />
        <Pressable
          onPress={() => router.push("/manage/live-users")}
          style={styles.liveBanner}
        >
          <Ionicons name="pulse" size={18} color={colors.success} />
          <Text style={styles.liveBannerText}>
            View Live Vigil Workstations & Driver GPS
          </Text>
          <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
        </Pressable>
      </View>

      {loading && licenses.length === 0 ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => load(true)}
              tintColor={colors.primary}
            />
          }
          ListEmptyComponent={
            <EmptyState
              icon="key-outline"
              title="No licenses found"
              subtitle="Grant a complimentary or lifetime Vigil license to get started."
            />
          }
          renderItem={({ item }) => (
            <Card>
              <View style={styles.rowBetween}>
                <Text style={styles.company} numberOfLines={1}>
                  {item.companyName}
                </Text>
                <Badge label={item.status} tone={statusTone(item.status)} />
              </View>
              <Text style={styles.email}>{item.email}</Text>

              <View style={styles.badgeRow}>
                <Badge label={item.tier} tone="primary" />
                <Badge label={item.billingCycle} tone="neutral" />
                <Badge
                  label={`Sync: ${item.lastSyncStatus || "PENDING"}`}
                  tone={
                    item.lastSyncStatus === "SYNCED"
                      ? "success"
                      : item.lastSyncStatus === "FAILED"
                      ? "danger"
                      : "warning"
                  }
                />
              </View>

              <Pressable
                onPress={() => copyKey(item.licenseKey)}
                style={styles.keyBox}
              >
                <Text style={styles.keyText} numberOfLines={1}>
                  {item.licenseKey}
                </Text>
                <Ionicons name="copy-outline" size={16} color={colors.primary} />
              </Pressable>

              {item.grantNote ? (
                <Text style={styles.note}>Note: {item.grantNote}</Text>
              ) : null}

              <View style={styles.actionRow}>
                <Pressable
                  disabled={busyId === item.id}
                  onPress={() => handlePatch(item, "RESYNC")}
                  style={styles.smallBtn}
                >
                  <Ionicons name="refresh" size={14} color={colors.text} />
                  <Text style={styles.smallBtnText}>Resync</Text>
                </Pressable>

                {item.status === "REVOKED" ? (
                  <Pressable
                    disabled={busyId === item.id}
                    onPress={() => handlePatch(item, "REACTIVATE")}
                    style={[styles.smallBtn, { borderColor: colors.success }]}
                  >
                    <Ionicons
                      name="checkmark-circle-outline"
                      size={14}
                      color={colors.success}
                    />
                    <Text style={[styles.smallBtnText, { color: colors.success }]}>
                      Reactivate
                    </Text>
                  </Pressable>
                ) : (
                  <Pressable
                    disabled={busyId === item.id}
                    onPress={() =>
                      confirmAction(
                        "Revoke License",
                        `Revoke Vigil license for ${item.companyName}?`,
                        () => handlePatch(item, "REVOKE"),
                        "Revoke"
                      )
                    }
                    style={[styles.smallBtn, { borderColor: colors.danger }]}
                  >
                    <Ionicons
                      name="ban-outline"
                      size={14}
                      color={colors.danger}
                    />
                    <Text style={[styles.smallBtnText, { color: colors.danger }]}>
                      Revoke
                    </Text>
                  </Pressable>
                )}
              </View>
            </Card>
          )}
        />
      )}

      <FormModal
        visible={grantOpen}
        title="Grant Vigil License"
        onClose={() => setGrantOpen(false)}
        footer={
          <PrimaryButton
            title="Grant & Sync License"
            onPress={handleGrant}
            loading={saving}
          />
        }
      >
        <FormField
          label="Client Email"
          required
          value={email}
          onChangeText={setEmail}
          placeholder="ops@company.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <FormField
          label="Company Name"
          required
          value={companyName}
          onChangeText={setCompanyName}
          placeholder="Acme Tours"
        />

        <Text style={styles.groupLabel}>Subscription Tier</Text>
        <View style={styles.segmentRow}>
          {TIERS.map((t) => (
            <Pressable
              key={t}
              onPress={() => setTier(t)}
              style={[styles.segment, tier === t && styles.segmentActive]}
            >
              <Text
                style={[
                  styles.segmentText,
                  tier === t && styles.segmentTextActive,
                ]}
              >
                {t}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.groupLabel}>Grant Mode</Text>
        <View style={styles.segmentRow}>
          {(["LIFETIME", "COMPLIMENTARY_TERM"] as const).map((m) => (
            <Pressable
              key={m}
              onPress={() => setGrantMode(m)}
              style={[styles.segment, grantMode === m && styles.segmentActive]}
            >
              <Text
                style={[
                  styles.segmentText,
                  grantMode === m && styles.segmentTextActive,
                ]}
              >
                {m === "LIFETIME" ? "Lifetime" : "Term (Days)"}
              </Text>
            </Pressable>
          ))}
        </View>

        {grantMode === "COMPLIMENTARY_TERM" && (
          <FormField
            label="Duration (Days)"
            value={durationDays}
            onChangeText={setDurationDays}
            keyboardType="number-pad"
            placeholder="365"
          />
        )}

        <FormField
          label="Initial Vigil Admin Password (optional)"
          value={initialAdminPassword}
          onChangeText={setInitialAdminPassword}
          placeholder="Min 6 chars for new tenant"
          secureTextEntry
          autoCapitalize="none"
        />
        <FormField
          label="Grant Note (optional)"
          value={grantNote}
          onChangeText={setGrantNote}
          placeholder="Partner / internal demo license"
        />
      </FormModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  controls: { padding: spacing.lg, paddingBottom: spacing.sm, gap: spacing.sm },
  liveBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  liveBannerText: { flex: 1, color: colors.text, fontSize: 13, fontWeight: "600" },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  list: { padding: spacing.lg, paddingTop: spacing.sm, gap: spacing.md },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.sm,
  },
  company: { fontSize: 16, fontWeight: "700", color: colors.text, flex: 1 },
  email: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  badgeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: spacing.sm,
  },
  keyBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  keyText: {
    flex: 1,
    fontFamily: "monospace",
    fontSize: 12,
    color: colors.text,
  },
  note: { fontSize: 12, color: colors.textDim, marginTop: spacing.sm },
  actionRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  smallBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: colors.surfaceElevated,
  },
  smallBtnText: { fontSize: 12, fontWeight: "600", color: colors.text },
  groupLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textMuted,
    marginBottom: 6,
  },
  segmentRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  segment: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.borderLight,
    alignItems: "center",
  },
  segmentActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  segmentText: { fontSize: 12, fontWeight: "600", color: colors.textMuted },
  segmentTextActive: { color: colors.primary },
});
