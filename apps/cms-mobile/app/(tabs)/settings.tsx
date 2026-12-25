import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";
import { cmsApi } from "../../src/lib/api";
import { useAuth } from "../../src/lib/auth-context";
import { setStoredToken } from "../../src/lib/storage";
import { colors, radius, spacing } from "../../src/lib/theme";
import type { CmsHealthPayload, SiteSettingsItem } from "../../src/lib/types";
import {
  Badge,
  Card,
  FormField,
  PrimaryButton,
  ScreenHeader,
} from "../../src/components/UI";
import { ImagePickerField } from "../../src/components/ImagePickerField";

export default function SettingsScreen() {
  const { admin, serverUrl, updateServerUrl, signOut } = useAuth();

  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settings, setSettings] = useState<SiteSettingsItem>({
    id: "main",
    siteName: "Bitgard",
    tagline: "",
    email: "",
    phone: "",
    address: "",
    socialFacebook: "",
    socialTwitter: "",
    socialLinkedin: "",
    socialGithub: "",
    socialInstagram: "",
    metaTitle: "",
    metaDescription: "",
    favicon: "",
    logo: "",
    logoDark: "",
  });

  // MFA
  const [mfaEnabled, setMfaEnabled] = useState(false);
  const [backupRemaining, setBackupRemaining] = useState(0);
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [manualSecret, setManualSecret] = useState("");
  const [mfaCode, setMfaCode] = useState("");
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [mfaCurrentPwd, setMfaCurrentPwd] = useState("");
  const [mfaDisableCode, setMfaDisableCode] = useState("");
  const [mfaBusy, setMfaBusy] = useState(false);

  // Password
  const [pwdCurrent, setPwdCurrent] = useState("");
  const [pwdNew, setPwdNew] = useState("");
  const [pwdConfirm, setPwdConfirm] = useState("");
  const [pwdMfaCode, setPwdMfaCode] = useState("");
  const [pwdBusy, setPwdBusy] = useState(false);

  // Server URL & Health
  const [serverInput, setServerInput] = useState(serverUrl);
  const [checkingHealth, setCheckingHealth] = useState(false);
  const [healthResult, setHealthResult] = useState<CmsHealthPayload | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [settingsRes, mfaRes] = await Promise.all([
        cmsApi.getSettings(),
        cmsApi.getMfaStatus(),
      ]);
      setSettings(settingsRes.data);
      setMfaEnabled(mfaRes.mfaEnabled);
      setBackupRemaining(mfaRes.backupCodesRemaining);
    } catch (err) {
      Alert.alert(
        "Error",
        err instanceof Error ? err.message : "Failed to load settings"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    setServerInput(serverUrl);
  }, [serverUrl]);

  const setField = (key: keyof SiteSettingsItem, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSaveSettings = async () => {
    setSavingSettings(true);
    try {
      const res = await cmsApi.saveSettings({
        siteName: settings.siteName,
        tagline: settings.tagline,
        email: settings.email || null,
        phone: settings.phone || null,
        address: settings.address || null,
        socialFacebook: settings.socialFacebook || null,
        socialTwitter: settings.socialTwitter || null,
        socialLinkedin: settings.socialLinkedin || null,
        socialGithub: settings.socialGithub || null,
        socialInstagram: settings.socialInstagram || null,
        metaTitle: settings.metaTitle || null,
        metaDescription: settings.metaDescription || null,
        favicon: settings.favicon || null,
        logo: settings.logo || null,
        logoDark: settings.logoDark || null,
      });
      setSettings(res.data);
      Alert.alert("Saved", "Site settings updated.");
    } catch (err) {
      Alert.alert("Save Failed", err instanceof Error ? err.message : "Error");
    } finally {
      setSavingSettings(false);
    }
  };

  const handleBeginMfa = async () => {
    setMfaBusy(true);
    try {
      const res = await cmsApi.beginMfaSetup();
      setQrDataUrl(res.qrDataUrl);
      setManualSecret(res.manualSecret);
      setMfaCode("");
    } catch (err) {
      Alert.alert("2FA Error", err instanceof Error ? err.message : "Error");
    } finally {
      setMfaBusy(false);
    }
  };

  const handleEnableMfa = async () => {
    if (!mfaCode.trim()) return;
    setMfaBusy(true);
    try {
      const res = await cmsApi.enableMfa(mfaCode.trim());
      setMfaEnabled(true);
      setBackupCodes(res.backupCodes);
      setBackupRemaining(res.backupCodes.length);
      setQrDataUrl("");
      setManualSecret("");
      setMfaCode("");
    } catch (err) {
      Alert.alert("2FA Error", err instanceof Error ? err.message : "Invalid code");
    } finally {
      setMfaBusy(false);
    }
  };

  const handleDisableMfa = async () => {
    if (!mfaCurrentPwd || !mfaDisableCode.trim()) {
      Alert.alert("Required", "Enter your current password and authenticator code.");
      return;
    }
    setMfaBusy(true);
    try {
      await cmsApi.disableMfa(mfaCurrentPwd, mfaDisableCode.trim());
      setMfaEnabled(false);
      setBackupRemaining(0);
      setBackupCodes([]);
      setMfaCurrentPwd("");
      setMfaDisableCode("");
      Alert.alert("2FA Disabled", "Two-factor authentication has been turned off.");
    } catch (err) {
      Alert.alert("2FA Error", err instanceof Error ? err.message : "Failed");
    } finally {
      setMfaBusy(false);
    }
  };

  const handleChangePassword = async () => {
    if (!pwdCurrent || !pwdNew) {
      Alert.alert("Required", "Enter your current and new password.");
      return;
    }
    if (pwdNew !== pwdConfirm) {
      Alert.alert("Mismatch", "New passwords do not match.");
      return;
    }
    setPwdBusy(true);
    try {
      const res = await cmsApi.changePassword({
        currentPassword: pwdCurrent,
        newPassword: pwdNew,
        mfaCode: mfaEnabled ? pwdMfaCode.trim() : undefined,
      });
      if (res.token) {
        await setStoredToken(res.token);
      }
      setPwdCurrent("");
      setPwdNew("");
      setPwdConfirm("");
      setPwdMfaCode("");
      Alert.alert("Password Updated", res.message);
    } catch (err) {
      Alert.alert("Password Error", err instanceof Error ? err.message : "Failed");
    } finally {
      setPwdBusy(false);
    }
  };

  const handleSaveServerUrl = async () => {
    const saved = await updateServerUrl(serverInput);
    setServerInput(saved);
    Alert.alert("Updated", `CMS Server URL set to ${saved}`);
  };

  const handleTestServerHealth = async () => {
    setCheckingHealth(true);
    setHealthError(null);
    try {
      const res = await cmsApi.getHealth(serverInput);
      setHealthResult(res);
    } catch (err) {
      setHealthResult(null);
      setHealthError(
        err instanceof Error ? err.message : "Unable to reach /api/health"
      );
    } finally {
      setCheckingHealth(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <ScreenHeader title="Settings" />
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScreenHeader
        title="Settings"
        subtitle={admin ? `${admin.email} (${admin.role})` : undefined}
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Site Settings */}
        <Card>
          <Text style={styles.sectionTitle}>General & Contact</Text>
          <FormField
            label="Site Name"
            value={settings.siteName}
            onChangeText={(v) => setField("siteName", v)}
          />
          <FormField
            label="Tagline"
            value={settings.tagline}
            onChangeText={(v) => setField("tagline", v)}
          />
          <FormField
            label="Email"
            value={settings.email || ""}
            onChangeText={(v) => setField("email", v)}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <FormField
            label="Phone"
            value={settings.phone || ""}
            onChangeText={(v) => setField("phone", v)}
          />
          <FormField
            label="Address"
            value={settings.address || ""}
            onChangeText={(v) => setField("address", v)}
            multiline
          />

          <Text style={[styles.sectionTitle, { marginTop: spacing.md }]}>
            SEO & Branding
          </Text>
          <FormField
            label="Meta Title"
            value={settings.metaTitle || ""}
            onChangeText={(v) => setField("metaTitle", v)}
          />
          <FormField
            label="Meta Description"
            value={settings.metaDescription || ""}
            onChangeText={(v) => setField("metaDescription", v)}
            multiline
          />
          <ImagePickerField
            label="Logo"
            value={settings.logo || ""}
            onChange={(v) => setField("logo", v)}
          />
          <ImagePickerField
            label="Favicon"
            value={settings.favicon || ""}
            onChange={(v) => setField("favicon", v)}
          />

          <Text style={[styles.sectionTitle, { marginTop: spacing.md }]}>
            Social Links
          </Text>
          <FormField
            label="LinkedIn"
            value={settings.socialLinkedin || ""}
            onChangeText={(v) => setField("socialLinkedin", v)}
            autoCapitalize="none"
          />
          <FormField
            label="GitHub"
            value={settings.socialGithub || ""}
            onChangeText={(v) => setField("socialGithub", v)}
            autoCapitalize="none"
          />
          <FormField
            label="Twitter / X"
            value={settings.socialTwitter || ""}
            onChangeText={(v) => setField("socialTwitter", v)}
            autoCapitalize="none"
          />

          <PrimaryButton
            title="Save Site Settings"
            onPress={handleSaveSettings}
            loading={savingSettings}
          />
        </Card>

        {/* Two-Factor Authentication */}
        <Card>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Two-Factor Auth (2FA)</Text>
            <Badge
              label={mfaEnabled ? "Enabled" : "Disabled"}
              tone={mfaEnabled ? "success" : "warning"}
            />
          </View>

          {!mfaEnabled && !manualSecret && (
            <PrimaryButton
              title="Set Up Authenticator App"
              onPress={handleBeginMfa}
              loading={mfaBusy}
            />
          )}

          {!mfaEnabled && !!manualSecret && (
            <View style={{ gap: spacing.md }}>
              {qrDataUrl ? (
                <Image
                  source={{ uri: qrDataUrl }}
                  style={styles.qr}
                  resizeMode="contain"
                />
              ) : null}
              <Pressable
                onPress={async () => {
                  await Clipboard.setStringAsync(manualSecret);
                  Alert.alert("Copied", "Authenticator secret copied.");
                }}
                style={styles.secretBox}
              >
                <Text style={styles.secretText}>{manualSecret}</Text>
                <Ionicons name="copy-outline" size={16} color={colors.primary} />
              </Pressable>
              <FormField
                label="Verify 6-digit Code"
                value={mfaCode}
                onChangeText={setMfaCode}
                keyboardType="number-pad"
                placeholder="123456"
              />
              <PrimaryButton
                title="Verify & Enable 2FA"
                onPress={handleEnableMfa}
                loading={mfaBusy}
              />
            </View>
          )}

          {backupCodes.length > 0 && (
            <View style={styles.backupBox}>
              <Text style={styles.backupTitle}>
                Save Your Backup Codes (shown once):
              </Text>
              <Text style={styles.backupList}>{backupCodes.join("   ")}</Text>
              <Pressable
                onPress={async () => {
                  await Clipboard.setStringAsync(backupCodes.join("\n"));
                  Alert.alert("Copied", "Backup codes copied to clipboard.");
                }}
              >
                <Text style={{ color: colors.primary, fontSize: 13, fontWeight: "600" }}>
                  Copy All Backup Codes
                </Text>
              </Pressable>
            </View>
          )}

          {mfaEnabled && (
            <View style={{ marginTop: spacing.sm }}>
              <Text style={styles.helperText}>
                Backup codes remaining: {backupRemaining}
              </Text>
              <FormField
                label="Current Password (to disable 2FA)"
                value={mfaCurrentPwd}
                onChangeText={setMfaCurrentPwd}
                secureTextEntry
                autoCapitalize="none"
              />
              <FormField
                label="6-digit Code"
                value={mfaDisableCode}
                onChangeText={setMfaDisableCode}
                placeholder="123456"
              />
              <PrimaryButton
                title="Disable 2FA"
                variant="danger"
                onPress={handleDisableMfa}
                loading={mfaBusy}
              />
            </View>
          )}
        </Card>

        {/* Change Password */}
        <Card>
          <Text style={styles.sectionTitle}>Change Password</Text>
          <FormField
            label="Current Password"
            value={pwdCurrent}
            onChangeText={setPwdCurrent}
            secureTextEntry
            autoCapitalize="none"
          />
          <FormField
            label="New Password (min 10 chars, upper/lower/number)"
            value={pwdNew}
            onChangeText={setPwdNew}
            secureTextEntry
            autoCapitalize="none"
          />
          <FormField
            label="Confirm New Password"
            value={pwdConfirm}
            onChangeText={setPwdConfirm}
            secureTextEntry
            autoCapitalize="none"
          />
          {mfaEnabled && (
            <FormField
              label="Authenticator Code"
              value={pwdMfaCode}
              onChangeText={setPwdMfaCode}
              placeholder="123456"
            />
          )}
          <PrimaryButton
            title="Update Password"
            onPress={handleChangePassword}
            loading={pwdBusy}
          />
        </Card>

        {/* Connection & Account */}
        <Card>
          <Text style={styles.sectionTitle}>Server Connection</Text>
          <FormField
            label="CMS API URL"
            value={serverInput}
            onChangeText={setServerInput}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <PrimaryButton
            title="Test Server Health (/api/health)"
            variant="secondary"
            onPress={handleTestServerHealth}
            loading={checkingHealth}
          />
          {healthResult ? (
            <View style={styles.healthBox}>
              <View style={styles.rowBetween}>
                <Text style={styles.healthTitle}>
                  Status: {healthResult.status.toUpperCase()}
                </Text>
                <Badge
                  label={`${healthResult.latencyMs ?? 0}ms`}
                  tone={healthResult.status === "healthy" ? "success" : "danger"}
                />
              </View>
              <Text style={styles.helperText}>
                DB: {healthResult.checks?.database ?? "unknown"} • Redis:{" "}
                {healthResult.checks?.cache ?? "unknown"}
              </Text>
            </View>
          ) : null}
          {healthError ? (
            <Text style={styles.healthErrorText}>{healthError}</Text>
          ) : null}
          <View style={{ height: spacing.sm }} />
          <PrimaryButton
            title="Save Server URL"
            variant="secondary"
            onPress={handleSaveServerUrl}
          />
          <View style={{ height: spacing.md }} />
          <PrimaryButton
            title="Sign Out"
            variant="danger"
            onPress={signOut}
          />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  scroll: { padding: spacing.lg, gap: spacing.lg, paddingBottom: 40 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: spacing.md,
  },
  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.sm,
  },
  helperText: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  qr: {
    width: 180,
    height: 180,
    alignSelf: "center",
    backgroundColor: "#fff",
    borderRadius: radius.sm,
  },
  secretBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: spacing.md,
  },
  secretText: {
    color: colors.text,
    fontFamily: "monospace",
    fontSize: 13,
  },
  backupBox: {
    backgroundColor: colors.warningSoft,
    borderRadius: radius.sm,
    padding: spacing.md,
    gap: 8,
    marginVertical: spacing.sm,
  },
  backupTitle: { color: colors.warning, fontWeight: "700", fontSize: 13 },
  backupList: { color: colors.text, fontFamily: "monospace", fontSize: 12 },
  healthBox: {
    marginTop: spacing.sm,
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: spacing.md,
  },
  healthTitle: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "700",
  },
  healthErrorText: {
    color: "#fca5a5",
    fontSize: 12,
    marginTop: spacing.sm,
  },
});
