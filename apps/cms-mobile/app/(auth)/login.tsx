import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { cmsApi } from "../../src/lib/api";
import { useAuth } from "../../src/lib/auth-context";
import { DEFAULT_CMS_API_URL } from "../../src/lib/storage";
import { colors, radius, spacing } from "../../src/lib/theme";
import { Card, FormField, PrimaryButton } from "../../src/components/UI";

export default function LoginScreen() {
  const { serverUrl, updateServerUrl, signInWithToken } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [challengeToken, setChallengeToken] = useState<string | null>(null);
  const [mfaCode, setMfaCode] = useState("");

  // Forgot password flow state
  const [resetStep, setResetStep] = useState<"none" | "request" | "confirm">("none");
  const [resetEmail, setResetEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [resetNewPassword, setResetNewPassword] = useState("");
  const [resetConfirmPassword, setResetConfirmPassword] = useState("");
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const [showServerConfig, setShowServerConfig] = useState(false);
  const [serverInput, setServerInput] = useState(serverUrl);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setServerInput(serverUrl);
  }, [serverUrl]);

  const handleLogin = async () => {
    setError(null);
    if (!email.trim() || !password) {
      setError("Enter both your admin email and password.");
      return;
    }

    setBusy(true);
    try {
      const activeUrl = await updateServerUrl(serverInput);
      const res = await cmsApi.login(email.trim(), password, activeUrl);

      if (res.mfaRequired && res.challengeToken) {
        setChallengeToken(res.challengeToken);
        setMfaCode("");
        return;
      }

      if (res.token && res.admin) {
        await signInWithToken(res.token, res.admin);
      } else {
        setError("Server did not return a mobile session token.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed");
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyMfa = async () => {
    if (!challengeToken) return;
    setError(null);
    if (!mfaCode.trim()) {
      setError("Enter your 6-digit authenticator code or backup code.");
      return;
    }

    setBusy(true);
    try {
      const activeUrl = await updateServerUrl(serverInput);
      const res = await cmsApi.verifyMfa(challengeToken, mfaCode.trim(), activeUrl);
      if (res.token && res.admin) {
        await signInWithToken(res.token, res.admin);
      } else {
        setError("MFA verification succeeded, but no session token was returned.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "MFA verification failed");
    } finally {
      setBusy(false);
    }
  };

  const handleRequestReset = async () => {
    setError(null);
    setInfoMessage(null);
    if (!resetEmail.trim()) {
      setError("Enter your admin email address.");
      return;
    }

    setBusy(true);
    try {
      const activeUrl = await updateServerUrl(serverInput);
      const res = await cmsApi.requestPasswordReset(resetEmail.trim(), activeUrl);
      setInfoMessage(
        res.devCode
          ? `${res.message} (Dev code: ${res.devCode})`
          : res.message
      );
      setResetCode("");
      setResetNewPassword("");
      setResetConfirmPassword("");
      setResetStep("confirm");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send reset code");
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmReset = async () => {
    setError(null);
    setInfoMessage(null);
    if (!resetCode.trim()) {
      setError("Enter the 6-digit code sent to your email.");
      return;
    }
    if (resetNewPassword.length < 8) {
      setError("New password must be at least 8 characters long.");
      return;
    }
    if (resetNewPassword !== resetConfirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    setBusy(true);
    try {
      const activeUrl = await updateServerUrl(serverInput);
      const res = await cmsApi.confirmPasswordReset(
        resetEmail.trim(),
        resetCode.trim(),
        resetNewPassword,
        activeUrl
      );
      setEmail(resetEmail.trim());
      setPassword("");
      setResetStep("none");
      setInfoMessage(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Password reset failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.brandWrap}>
            <View style={styles.logoBox}>
              <Ionicons name="shield-checkmark" size={30} color="#fff" />
            </View>
            <Text style={styles.brandTitle}>Bitgard CMS</Text>
            <Text style={styles.brandSub}>
              Mobile admin console for content, contacts & Vigil licensing
            </Text>
          </View>

          <Card>
            {resetStep !== "none" ? (
              resetStep === "request" ? (
                <>
                  <Text style={styles.cardTitle}>Forgot Password</Text>
                  <Text style={styles.mfaHint}>
                    Enter your admin email to receive a 6-digit password reset code.
                  </Text>
                  <FormField
                    label="Admin Email"
                    required
                    value={resetEmail}
                    onChangeText={setResetEmail}
                    placeholder="admin@bitgard.com"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />

                  {error ? (
                    <View style={styles.errorBox}>
                      <Ionicons name="alert-circle" size={16} color={colors.danger} />
                      <Text style={styles.errorText}>{error}</Text>
                    </View>
                  ) : null}

                  <PrimaryButton
                    title="Send Reset Code"
                    onPress={handleRequestReset}
                    loading={busy}
                  />
                  <View style={{ height: spacing.sm }} />
                  <PrimaryButton
                    title="Back to Sign In"
                    variant="secondary"
                    onPress={() => {
                      setResetStep("none");
                      setError(null);
                      setInfoMessage(null);
                    }}
                  />
                </>
              ) : (
                <>
                  <Text style={styles.cardTitle}>Reset Password</Text>
                  {infoMessage ? (
                    <View style={styles.infoBox}>
                      <Ionicons name="mail-outline" size={16} color={colors.success} />
                      <Text style={styles.infoText}>{infoMessage}</Text>
                    </View>
                  ) : null}
                  <FormField
                    label="6-Digit Email Code"
                    required
                    value={resetCode}
                    onChangeText={setResetCode}
                    placeholder="123456"
                    keyboardType="number-pad"
                    maxLength={6}
                  />
                  <FormField
                    label="New Password"
                    required
                    value={resetNewPassword}
                    onChangeText={setResetNewPassword}
                    placeholder="Minimum 8 characters"
                    secureTextEntry
                    autoCapitalize="none"
                  />
                  <FormField
                    label="Confirm New Password"
                    required
                    value={resetConfirmPassword}
                    onChangeText={setResetConfirmPassword}
                    placeholder="Re-enter new password"
                    secureTextEntry
                    autoCapitalize="none"
                  />

                  {error ? (
                    <View style={styles.errorBox}>
                      <Ionicons name="alert-circle" size={16} color={colors.danger} />
                      <Text style={styles.errorText}>{error}</Text>
                    </View>
                  ) : null}

                  <PrimaryButton
                    title="Reset Password"
                    onPress={handleConfirmReset}
                    loading={busy}
                  />
                  <View style={{ height: spacing.sm }} />
                  <PrimaryButton
                    title="Back to Sign In"
                    variant="secondary"
                    onPress={() => {
                      setResetStep("none");
                      setError(null);
                      setInfoMessage(null);
                    }}
                  />
                </>
              )
            ) : !challengeToken ? (
              <>
                <Text style={styles.cardTitle}>Admin Sign In</Text>
                {infoMessage ? (
                  <View style={styles.infoBox}>
                    <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                    <Text style={styles.infoText}>{infoMessage}</Text>
                  </View>
                ) : null}
                <FormField
                  label="Admin Email"
                  required
                  value={email}
                  onChangeText={setEmail}
                  placeholder="admin@bitgard.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <FormField
                  label="Password"
                  required
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  secureTextEntry
                  autoCapitalize="none"
                />

                <Pressable
                  onPress={() => {
                    setResetEmail(email.trim());
                    setResetStep("request");
                    setError(null);
                    setInfoMessage(null);
                  }}
                  style={styles.forgotLink}
                >
                  <Text style={styles.forgotLinkText}>Forgot password?</Text>
                </Pressable>

                {error ? (
                  <View style={styles.errorBox}>
                    <Ionicons name="alert-circle" size={16} color={colors.danger} />
                    <Text style={styles.errorText}>{error}</Text>
                  </View>
                ) : null}

                <PrimaryButton
                  title="Sign In"
                  onPress={handleLogin}
                  loading={busy}
                />
              </>
            ) : (
              <>
                <Text style={styles.cardTitle}>Two-Factor Verification</Text>
                <Text style={styles.mfaHint}>
                  Enter the 6-digit code from your authenticator app or a recovery backup code.
                </Text>
                <FormField
                  label="Authenticator or Backup Code"
                  required
                  value={mfaCode}
                  onChangeText={setMfaCode}
                  placeholder="123456"
                  autoCapitalize="characters"
                  autoCorrect={false}
                />

                {error ? (
                  <View style={styles.errorBox}>
                    <Ionicons name="alert-circle" size={16} color={colors.danger} />
                    <Text style={styles.errorText}>{error}</Text>
                  </View>
                ) : null}

                <PrimaryButton
                  title="Verify & Continue"
                  onPress={handleVerifyMfa}
                  loading={busy}
                />
                <View style={{ height: spacing.sm }} />
                <PrimaryButton
                  title="Back to Email & Password"
                  variant="secondary"
                  onPress={() => {
                    setChallengeToken(null);
                    setError(null);
                  }}
                />
              </>
            )}
          </Card>

          <Pressable
            onPress={() => setShowServerConfig((v) => !v)}
            style={styles.serverToggle}
          >
            <Ionicons name="server-outline" size={15} color={colors.textMuted} />
            <Text style={styles.serverToggleText}>
              CMS Server: {serverInput}
            </Text>
            <Ionicons
              name={showServerConfig ? "chevron-up" : "chevron-down"}
              size={15}
              color={colors.textMuted}
            />
          </Pressable>

          {showServerConfig ? (
            <Card style={{ marginTop: spacing.sm }}>
              <FormField
                label="CMS API Base URL"
                value={serverInput}
                onChangeText={setServerInput}
                placeholder="https://bitgard-web-main-cms.vercel.app"
                autoCapitalize="none"
                autoCorrect={false}
              />
              <View style={styles.presetRow}>
                <Pressable
                  onPress={() => setServerInput(DEFAULT_CMS_API_URL)}
                  style={styles.presetChip}
                >
                  <Text style={styles.presetText}>Vercel Default</Text>
                </Pressable>
                <Pressable
                  onPress={() => setServerInput("http://10.0.2.2:3001")}
                  style={styles.presetChip}
                >
                  <Text style={styles.presetText}>Android Localhost</Text>
                </Pressable>
                <Pressable
                  onPress={() => setServerInput("http://localhost:3001")}
                  style={styles.presetChip}
                >
                  <Text style={styles.presetText}>iOS Sim Localhost</Text>
                </Pressable>
              </View>
            </Card>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    padding: spacing.xl,
  },
  brandWrap: {
    alignItems: "center",
    marginBottom: spacing.xxl,
  },
  logoBox: {
    width: 60,
    height: 60,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  brandTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: colors.text,
  },
  brandSub: {
    fontSize: 13,
    color: colors.textMuted,
    textAlign: "center",
    marginTop: 6,
    maxWidth: 280,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: spacing.md,
  },
  mfaHint: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: spacing.md,
    lineHeight: 19,
  },
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.dangerSoft,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  errorText: {
    flex: 1,
    color: "#fca5a5",
    fontSize: 13,
  },
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.successSoft,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  infoText: {
    flex: 1,
    color: "#6ee7b7",
    fontSize: 13,
  },
  forgotLink: {
    alignSelf: "flex-end",
    marginTop: -4,
    marginBottom: spacing.md,
    paddingVertical: 4,
  },
  forgotLinkText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "600",
  },
  serverToggle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: spacing.lg,
    paddingVertical: spacing.sm,
  },
  serverToggleText: {
    fontSize: 12,
    color: colors.textMuted,
    maxWidth: 260,
  },
  presetRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  presetChip: {
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  presetText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: "500",
  },
});
