import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { cmsApi } from "../../src/lib/api";
import { colors, radius, spacing } from "../../src/lib/theme";
import type { TeamMemberItem } from "../../src/lib/types";
import {
  Badge,
  Card,
  confirmAction,
  EmptyState,
  FormField,
  PrimaryButton,
  ScreenHeader,
  SearchBar,
  SwitchField,
} from "../../src/components/UI";
import { ImagePickerField } from "../../src/components/ImagePickerField";
import { FormModal } from "../../src/components/FormModal";

export default function TeamManageScreen() {
  const router = useRouter();
  const [items, setItems] = useState<TeamMemberItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<TeamMemberItem | null>(null);
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [twitter, setTwitter] = useState("");
  const [github, setGithub] = useState("");
  const [order, setOrder] = useState("0");
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await cmsApi.getTeam();
      setItems(res.data);
    } catch (err) {
      Alert.alert("Error", err instanceof Error ? err.message : "Failed to load team");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return items.filter(
      (m) =>
        m.name.toLowerCase().includes(q) || m.position.toLowerCase().includes(q)
    );
  }, [items, search]);

  const openCreate = () => {
    setEditing(null);
    setName("");
    setPosition("");
    setBio("");
    setImage("");
    setLinkedin("");
    setTwitter("");
    setGithub("");
    setOrder(String(items.length + 1));
    setIsActive(true);
    setModalOpen(true);
  };

  const openEdit = (m: TeamMemberItem) => {
    setEditing(m);
    setName(m.name);
    setPosition(m.position);
    setBio(m.bio || "");
    setImage(m.image || "");
    setLinkedin(m.linkedin || "");
    setTwitter(m.twitter || "");
    setGithub(m.github || "");
    setOrder(String(m.order ?? 0));
    setIsActive(m.isActive);
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!name.trim() || !position.trim()) {
      Alert.alert("Validation", "Name and position are required.");
      return;
    }
    const payload = {
      name: name.trim(),
      position: position.trim(),
      bio: bio.trim() || undefined,
      image: image.trim() || undefined,
      linkedin: linkedin.trim() || undefined,
      twitter: twitter.trim() || undefined,
      github: github.trim() || undefined,
      order: Math.max(0, parseInt(order, 10) || 0),
      isActive,
    };

    setSaving(true);
    try {
      if (editing) {
        const res = await cmsApi.updateTeamMember(editing.id, payload);
        setItems((prev) => prev.map((x) => (x.id === editing.id ? res.data : x)));
      } else {
        const res = await cmsApi.createTeamMember(payload);
        setItems((prev) => [...prev, res.data]);
      }
      setModalOpen(false);
    } catch (err) {
      Alert.alert("Save Failed", err instanceof Error ? err.message : "Error");
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (m: TeamMemberItem) => {
    try {
      const res = await cmsApi.updateTeamMember(m.id, { action: "toggle" });
      setItems((prev) => prev.map((x) => (x.id === m.id ? res.data : x)));
    } catch (err) {
      Alert.alert("Error", err instanceof Error ? err.message : "Toggle failed");
    }
  };

  const handleDelete = (m: TeamMemberItem) => {
    confirmAction("Delete Member", `Remove ${m.name}?`, async () => {
      try {
        await cmsApi.deleteTeamMember(m.id);
        setItems((prev) => prev.filter((x) => x.id !== m.id));
      } catch (err) {
        Alert.alert("Error", err instanceof Error ? err.message : "Delete failed");
      }
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScreenHeader
        title="Team"
        subtitle={`${items.length} members`}
        onBack={() => router.back()}
        actionLabel="New"
        onAction={openCreate}
      />
      <View style={styles.searchWrap}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search name or position..."
        />
      </View>

      {loading && items.length === 0 ? (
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
            <EmptyState icon="people-outline" title="No team members yet" />
          }
          renderItem={({ item }) => (
            <Card>
              <View style={styles.rowTop}>
                {item.image ? (
                  <Image source={{ uri: item.image }} style={styles.avatar} />
                ) : (
                  <View style={styles.avatarFallback}>
                    <Ionicons name="person" size={20} color={colors.textMuted} />
                  </View>
                )}
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{item.name}</Text>
                  <Text style={styles.role}>{item.position}</Text>
                </View>
                <Badge
                  label={item.isActive ? "Active" : "Hidden"}
                  tone={item.isActive ? "success" : "neutral"}
                />
              </View>
              {item.bio ? (
                <Text style={styles.bio} numberOfLines={2}>
                  {item.bio}
                </Text>
              ) : null}
              <View style={styles.actions}>
                <Pressable onPress={() => openEdit(item)} style={styles.actionBtn}>
                  <Ionicons name="create-outline" size={15} color={colors.text} />
                  <Text style={styles.actionText}>Edit</Text>
                </Pressable>
                <Pressable onPress={() => handleToggle(item)} style={styles.actionBtn}>
                  <Ionicons
                    name={item.isActive ? "eye-off-outline" : "eye-outline"}
                    size={15}
                    color={colors.primary}
                  />
                  <Text style={[styles.actionText, { color: colors.primary }]}>
                    {item.isActive ? "Hide" : "Show"}
                  </Text>
                </Pressable>
                <Pressable onPress={() => handleDelete(item)} style={styles.actionBtn}>
                  <Ionicons name="trash-outline" size={15} color={colors.danger} />
                  <Text style={[styles.actionText, { color: colors.danger }]}>
                    Delete
                  </Text>
                </Pressable>
              </View>
            </Card>
          )}
        />
      )}

      <FormModal
        visible={modalOpen}
        title={editing ? "Edit Team Member" : "New Team Member"}
        onClose={() => setModalOpen(false)}
        footer={
          <PrimaryButton
            title={editing ? "Save Member" : "Add Member"}
            onPress={handleSave}
            loading={saving}
          />
        }
      >
        <FormField label="Full Name" required value={name} onChangeText={setName} />
        <FormField
          label="Position / Title"
          required
          value={position}
          onChangeText={setPosition}
        />
        <FormField label="Bio" value={bio} onChangeText={setBio} multiline />
        <ImagePickerField label="Profile Photo" value={image} onChange={setImage} />
        <FormField
          label="LinkedIn URL"
          value={linkedin}
          onChangeText={setLinkedin}
          autoCapitalize="none"
        />
        <FormField
          label="Twitter / X URL"
          value={twitter}
          onChangeText={setTwitter}
          autoCapitalize="none"
        />
        <FormField
          label="GitHub URL"
          value={github}
          onChangeText={setGithub}
          autoCapitalize="none"
        />
        <FormField
          label="Display Order"
          value={order}
          onChangeText={setOrder}
          keyboardType="number-pad"
        />
        <SwitchField
          label="Active on Website"
          value={isActive}
          onValueChange={setIsActive}
        />
      </FormModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  searchWrap: { padding: spacing.lg, paddingBottom: spacing.sm },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  list: { padding: spacing.lg, paddingTop: spacing.sm, gap: spacing.md },
  rowTop: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  avatar: { width: 44, height: 44, borderRadius: radius.full },
  avatarFallback: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceElevated,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 16, fontWeight: "700", color: colors.text },
  role: { fontSize: 13, color: colors.primary, marginTop: 2 },
  bio: { fontSize: 13, color: colors.textMuted, marginTop: spacing.sm, lineHeight: 18 },
  actions: { flexDirection: "row", gap: spacing.sm, marginTop: spacing.md },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  actionText: { fontSize: 12, fontWeight: "600", color: colors.text },
});
