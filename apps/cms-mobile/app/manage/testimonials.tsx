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
import type { TestimonialItem } from "../../src/lib/types";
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

export default function TestimonialsManageScreen() {
  const router = useRouter();
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<TestimonialItem | null>(null);
  const [clientName, setClientName] = useState("");
  const [clientTitle, setClientTitle] = useState("");
  const [company, setCompany] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [rating, setRating] = useState(5);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await cmsApi.getTestimonials();
      setItems(res.data);
    } catch (err) {
      Alert.alert(
        "Error",
        err instanceof Error ? err.message : "Failed to load testimonials"
      );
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
      (t) =>
        t.clientName.toLowerCase().includes(q) ||
        t.company.toLowerCase().includes(q) ||
        t.content.toLowerCase().includes(q)
    );
  }, [items, search]);

  const openCreate = () => {
    setEditing(null);
    setClientName("");
    setClientTitle("");
    setCompany("");
    setContent("");
    setImage("");
    setRating(5);
    setIsActive(true);
    setModalOpen(true);
  };

  const openEdit = (t: TestimonialItem) => {
    setEditing(t);
    setClientName(t.clientName);
    setClientTitle(t.clientTitle);
    setCompany(t.company);
    setContent(t.content);
    setImage(t.image || "");
    setRating(t.rating);
    setIsActive(t.isActive);
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!clientName.trim() || !clientTitle.trim() || !company.trim() || !content.trim()) {
      Alert.alert("Validation", "Client name, title, company, and quote are required.");
      return;
    }
    const payload = {
      clientName: clientName.trim(),
      clientTitle: clientTitle.trim(),
      company: company.trim(),
      content: content.trim(),
      image: image.trim() || undefined,
      rating,
      isActive,
    };

    setSaving(true);
    try {
      if (editing) {
        const res = await cmsApi.updateTestimonial(editing.id, payload);
        setItems((prev) => prev.map((x) => (x.id === editing.id ? res.data : x)));
      } else {
        const res = await cmsApi.createTestimonial(payload);
        setItems((prev) => [res.data, ...prev]);
      }
      setModalOpen(false);
    } catch (err) {
      Alert.alert("Save Failed", err instanceof Error ? err.message : "Error");
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (t: TestimonialItem) => {
    try {
      const res = await cmsApi.updateTestimonial(t.id, { action: "toggle" });
      setItems((prev) => prev.map((x) => (x.id === t.id ? res.data : x)));
    } catch (err) {
      Alert.alert("Error", err instanceof Error ? err.message : "Toggle failed");
    }
  };

  const handleDelete = (t: TestimonialItem) => {
    confirmAction("Delete Testimonial", `Remove quote from ${t.clientName}?`, async () => {
      try {
        await cmsApi.deleteTestimonial(t.id);
        setItems((prev) => prev.filter((x) => x.id !== t.id));
      } catch (err) {
        Alert.alert("Error", err instanceof Error ? err.message : "Delete failed");
      }
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScreenHeader
        title="Testimonials"
        subtitle={`${items.length} client reviews`}
        onBack={() => router.back()}
        actionLabel="New"
        onAction={openCreate}
      />
      <View style={styles.searchWrap}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search client or company..."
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
            <EmptyState icon="star-outline" title="No testimonials yet" />
          }
          renderItem={({ item }) => (
            <Card>
              <View style={styles.rowBetween}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{item.clientName}</Text>
                  <Text style={styles.sub}>
                    {item.clientTitle} • {item.company}
                  </Text>
                </View>
                <Badge
                  label={item.isActive ? "Active" : "Hidden"}
                  tone={item.isActive ? "success" : "neutral"}
                />
              </View>
              <View style={styles.stars}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Ionicons
                    key={n}
                    name={n <= item.rating ? "star" : "star-outline"}
                    size={14}
                    color={colors.warning}
                  />
                ))}
              </View>
              <Text style={styles.quote} numberOfLines={3}>
                &ldquo;{item.content}&rdquo;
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
        title={editing ? "Edit Testimonial" : "New Testimonial"}
        onClose={() => setModalOpen(false)}
        footer={
          <PrimaryButton
            title={editing ? "Save Testimonial" : "Create Testimonial"}
            onPress={handleSave}
            loading={saving}
          />
        }
      >
        <FormField
          label="Client Name"
          required
          value={clientName}
          onChangeText={setClientName}
        />
        <FormField
          label="Client Title"
          required
          value={clientTitle}
          onChangeText={setClientTitle}
        />
        <FormField label="Company" required value={company} onChangeText={setCompany} />
        <FormField
          label="Testimonial Quote"
          required
          value={content}
          onChangeText={setContent}
          multiline
        />

        <Text style={styles.ratingLabel}>Rating ({rating}/5)</Text>
        <View style={styles.ratingRow}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable
              key={n}
              onPress={() => setRating(n)}
              style={styles.starBtn}
            >
              <Ionicons
                name={n <= rating ? "star" : "star-outline"}
                size={26}
                color={colors.warning}
              />
            </Pressable>
          ))}
        </View>

        <ImagePickerField label="Client Avatar" value={image} onChange={setImage} />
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
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  title: { fontSize: 16, fontWeight: "700", color: colors.text },
  sub: { fontSize: 12, color: colors.primary, marginTop: 2 },
  stars: { flexDirection: "row", gap: 3, marginTop: spacing.sm },
  quote: { fontSize: 13, color: colors.textMuted, marginTop: 6, lineHeight: 19 },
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
  ratingLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textMuted,
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: "row",
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  starBtn: { padding: 4 },
});
