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
import { Ionicons } from "@expo/vector-icons";
import { cmsApi } from "../../src/lib/api";
import { colors, radius, spacing } from "../../src/lib/theme";
import type { ServiceItem } from "../../src/lib/types";
import {
  Badge,
  Card,
  confirmAction,
  EmptyState,
  FormField,
  PrimaryButton,
  ScreenHeader,
  SearchBar,
  slugify,
  SwitchField,
} from "../../src/components/UI";
import { FormModal } from "../../src/components/FormModal";

export default function ServicesManageScreen() {
  const router = useRouter();
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ServiceItem | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("FiCode");
  const [featuresText, setFeaturesText] = useState("");
  const [order, setOrder] = useState("0");
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await cmsApi.getServices();
      setItems(res.data);
    } catch (err) {
      Alert.alert("Error", err instanceof Error ? err.message : "Failed to load services");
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
      (s) =>
        s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
    );
  }, [items, search]);

  const openCreate = () => {
    setEditing(null);
    setName("");
    setSlug("");
    setDescription("");
    setIcon("FiCode");
    setFeaturesText("");
    setOrder(String(items.length + 1));
    setIsActive(true);
    setModalOpen(true);
  };

  const openEdit = (s: ServiceItem) => {
    setEditing(s);
    setName(s.name);
    setSlug(s.slug);
    setDescription(s.description);
    setIcon(s.icon || "FiCode");
    setFeaturesText(Array.isArray(s.features) ? s.features.join(", ") : "");
    setOrder(String(s.order ?? 0));
    setIsActive(s.isActive);
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!name.trim() || !description.trim()) {
      Alert.alert("Validation", "Name and description are required.");
      return;
    }
    const payload = {
      name: name.trim(),
      slug: (slug.trim() || slugify(name)).trim(),
      description: description.trim(),
      icon: icon.trim() || "FiCode",
      features: featuresText
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
      order: Math.max(0, parseInt(order, 10) || 0),
      isActive,
    };
    setSaving(true);
    try {
      if (editing) {
        const res = await cmsApi.updateService(editing.id, payload);
        setItems((prev) => prev.map((x) => (x.id === editing.id ? res.data : x)));
      } else {
        const res = await cmsApi.createService(payload);
        setItems((prev) => [...prev, res.data]);
      }
      setModalOpen(false);
    } catch (err) {
      Alert.alert("Save Failed", err instanceof Error ? err.message : "Error");
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (s: ServiceItem) => {
    try {
      const res = await cmsApi.updateService(s.id, { action: "toggle" });
      setItems((prev) => prev.map((x) => (x.id === s.id ? res.data : x)));
    } catch (err) {
      Alert.alert("Error", err instanceof Error ? err.message : "Toggle failed");
    }
  };

  const handleDelete = (s: ServiceItem) => {
    confirmAction("Delete Service", `Delete "${s.name}"?`, async () => {
      try {
        await cmsApi.deleteService(s.id);
        setItems((prev) => prev.filter((x) => x.id !== s.id));
      } catch (err) {
        Alert.alert("Error", err instanceof Error ? err.message : "Delete failed");
      }
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScreenHeader
        title="Services"
        subtitle={`${items.length} services`}
        onBack={() => router.back()}
        actionLabel="New"
        onAction={openCreate}
      />
      <View style={styles.searchWrap}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search services..."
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
            <EmptyState icon="briefcase-outline" title="No services yet" />
          }
          renderItem={({ item }) => (
            <Card>
              <View style={styles.rowBetween}>
                <Text style={styles.title} numberOfLines={1}>
                  {item.name}
                </Text>
                <Badge
                  label={item.isActive ? "Active" : "Hidden"}
                  tone={item.isActive ? "success" : "neutral"}
                />
              </View>
              <Text style={styles.desc} numberOfLines={2}>
                {item.description}
              </Text>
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
        title={editing ? "Edit Service" : "New Service"}
        onClose={() => setModalOpen(false)}
        footer={
          <PrimaryButton
            title={editing ? "Save Changes" : "Create Service"}
            onPress={handleSave}
            loading={saving}
          />
        }
      >
        <FormField
          label="Name"
          required
          value={name}
          onChangeText={(v) => {
            setName(v);
            if (!editing) setSlug(slugify(v));
          }}
        />
        <FormField label="Slug" value={slug} onChangeText={setSlug} autoCapitalize="none" />
        <FormField
          label="Description"
          required
          value={description}
          onChangeText={setDescription}
          multiline
        />
        <FormField
          label="Features (comma-separated)"
          value={featuresText}
          onChangeText={setFeaturesText}
        />
        <FormField label="Icon" value={icon} onChangeText={setIcon} autoCapitalize="none" />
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
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.sm,
  },
  title: { fontSize: 16, fontWeight: "700", color: colors.text, flex: 1 },
  desc: { fontSize: 13, color: colors.textMuted, marginTop: 4, lineHeight: 18 },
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
