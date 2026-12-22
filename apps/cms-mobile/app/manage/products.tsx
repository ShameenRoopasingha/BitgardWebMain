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
import type { ProductItem } from "../../src/lib/types";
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
import { ImagePickerField } from "../../src/components/ImagePickerField";
import { FormModal } from "../../src/components/FormModal";

export default function ProductsManageScreen() {
  const router = useRouter();
  const [items, setItems] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ProductItem | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("FiMonitor");
  const [featuresText, setFeaturesText] = useState("");
  const [image, setImage] = useState("");
  const [demoUrl, setDemoUrl] = useState("");
  const [order, setOrder] = useState("0");
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await cmsApi.getProducts();
      setItems(res.data);
    } catch (err) {
      Alert.alert("Error", err instanceof Error ? err.message : "Failed to load products");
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
      (p) =>
        p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q)
    );
  }, [items, search]);

  const openCreate = () => {
    setEditing(null);
    setName("");
    setSlug("");
    setTagline("");
    setDescription("");
    setIcon("FiMonitor");
    setFeaturesText("");
    setImage("");
    setDemoUrl("");
    setOrder(String(items.length + 1));
    setIsActive(true);
    setModalOpen(true);
  };

  const openEdit = (p: ProductItem) => {
    setEditing(p);
    setName(p.name);
    setSlug(p.slug);
    setTagline(p.tagline);
    setDescription(p.description);
    setIcon(p.icon || "FiMonitor");
    setFeaturesText(Array.isArray(p.features) ? p.features.join(", ") : "");
    setImage(p.image || "");
    setDemoUrl(p.demoUrl || "");
    setOrder(String(p.order ?? 0));
    setIsActive(p.isActive);
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!name.trim() || !tagline.trim() || !description.trim()) {
      Alert.alert("Validation", "Name, tagline, and description are required.");
      return;
    }
    const finalSlug = (slug.trim() || slugify(name)).trim();
    const features = featuresText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        slug: finalSlug,
        tagline: tagline.trim(),
        description: description.trim(),
        icon: icon.trim() || "FiMonitor",
        features,
        image: image.trim() || undefined,
        demoUrl: demoUrl.trim() || undefined,
        order: Math.max(0, parseInt(order, 10) || 0),
        isActive,
      };
      if (editing) {
        const res = await cmsApi.updateProduct(editing.id, payload);
        setItems((prev) => prev.map((x) => (x.id === editing.id ? res.data : x)));
      } else {
        const res = await cmsApi.createProduct(payload);
        setItems((prev) => [...prev, res.data]);
      }
      setModalOpen(false);
    } catch (err) {
      Alert.alert("Save Failed", err instanceof Error ? err.message : "Error");
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (p: ProductItem) => {
    try {
      const res = await cmsApi.updateProduct(p.id, { action: "toggle" });
      setItems((prev) => prev.map((x) => (x.id === p.id ? res.data : x)));
    } catch (err) {
      Alert.alert("Error", err instanceof Error ? err.message : "Toggle failed");
    }
  };

  const handleDelete = (p: ProductItem) => {
    confirmAction("Delete Product", `Delete "${p.name}"?`, async () => {
      try {
        await cmsApi.deleteProduct(p.id);
        setItems((prev) => prev.filter((x) => x.id !== p.id));
      } catch (err) {
        Alert.alert("Error", err instanceof Error ? err.message : "Delete failed");
      }
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScreenHeader
        title="Products"
        subtitle={`${items.length} products`}
        onBack={() => router.back()}
        actionLabel="New"
        onAction={openCreate}
      />
      <View style={styles.searchWrap}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search products..."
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
            <EmptyState icon="cube-outline" title="No products yet" />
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
              <Text style={styles.tagline}>{item.tagline}</Text>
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
        title={editing ? "Edit Product" : "New Product"}
        onClose={() => setModalOpen(false)}
        footer={
          <PrimaryButton
            title={editing ? "Save Changes" : "Create Product"}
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
        <FormField label="Tagline" required value={tagline} onChangeText={setTagline} />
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
          placeholder="Offline Sync, GPS Tracking, Multi-currency"
        />
        <ImagePickerField label="Product Image" value={image} onChange={setImage} />
        <FormField
          label="Demo URL"
          value={demoUrl}
          onChangeText={setDemoUrl}
          autoCapitalize="none"
          placeholder="https://..."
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
  tagline: { fontSize: 13, color: colors.primary, marginTop: 4 },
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
