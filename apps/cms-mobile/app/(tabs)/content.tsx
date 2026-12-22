import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../src/lib/auth-context";
import { colors, radius, spacing } from "../../src/lib/theme";
import { ScreenHeader } from "../../src/components/UI";

interface ContentSection {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  bg: string;
  route:
    | "/manage/products"
    | "/manage/services"
    | "/manage/blog"
    | "/manage/team"
    | "/manage/testimonials"
    | "/manage/live-users";
  superAdminOnly?: boolean;
}

const SECTIONS: ContentSection[] = [
  {
    title: "Products",
    subtitle: "Manage software products, taglines, features & demo URLs",
    icon: "cube-outline",
    color: colors.primary,
    bg: colors.primarySoft,
    route: "/manage/products",
  },
  {
    title: "Services",
    subtitle: "Edit service offerings, feature lists & display order",
    icon: "briefcase-outline",
    color: colors.purple,
    bg: colors.purpleSoft,
    route: "/manage/services",
  },
  {
    title: "Blog Posts",
    subtitle: "Write articles, manage drafts, tags & cover images",
    icon: "document-text-outline",
    color: colors.success,
    bg: colors.successSoft,
    route: "/manage/blog",
  },
  {
    title: "Team Members",
    subtitle: "Add or update team profiles, roles & social links",
    icon: "people-outline",
    color: "#38bdf8",
    bg: "rgba(56, 189, 248, 0.16)",
    route: "/manage/team",
  },
  {
    title: "Testimonials",
    subtitle: "Curate client reviews, ratings & active visibility",
    icon: "star-outline",
    color: colors.warning,
    bg: colors.warningSoft,
    route: "/manage/testimonials",
  },
  {
    title: "Live Vigil Users",
    subtitle: "Real-time Vigil desktop workstations & driver GPS telemetry",
    icon: "pulse-outline",
    color: colors.success,
    bg: colors.successSoft,
    route: "/manage/live-users",
    superAdminOnly: true,
  },
];

export default function ContentHubScreen() {
  const router = useRouter();
  const { admin } = useAuth();

  const visibleSections = SECTIONS.filter(
    (s) => !s.superAdminOnly || admin?.role === "SUPER_ADMIN"
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScreenHeader
        title="Content"
        subtitle="Manage every section of the Bitgard website"
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        {visibleSections.map((item) => (
          <Pressable
            key={item.route}
            onPress={() => router.push(item.route)}
            style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
          >
            <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
              <Ionicons name={item.icon} size={22} color={item.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textDim} />
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.lg, gap: spacing.md, paddingBottom: 32 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.lg,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 16, fontWeight: "700", color: colors.text },
  subtitle: { fontSize: 12, color: colors.textMuted, marginTop: 3 },
});
