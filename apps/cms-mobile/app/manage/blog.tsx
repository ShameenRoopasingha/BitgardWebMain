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
import { useAuth } from "../../src/lib/auth-context";
import { colors, radius, spacing } from "../../src/lib/theme";
import type { BlogPostItem } from "../../src/lib/types";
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

export default function BlogManageScreen() {
  const router = useRouter();
  const { admin } = useAuth();
  const [posts, setPosts] = useState<BlogPostItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<BlogPostItem | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [isPublished, setIsPublished] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await cmsApi.getBlogPosts();
      setPosts(res.data);
    } catch (err) {
      Alert.alert("Error", err instanceof Error ? err.message : "Failed to load posts");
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
    return posts.filter((p) => {
      const matchText =
        p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      const matchFilter =
        filter === "all" ||
        (filter === "published" && p.isPublished) ||
        (filter === "draft" && !p.isPublished);
      return matchText && matchFilter;
    });
  }, [posts, search, filter]);

  const openCreate = () => {
    setEditing(null);
    setTitle("");
    setSlug("");
    setExcerpt("");
    setContent("");
    setAuthor(admin?.name || "Bitgard Team");
    setCoverImage("");
    setTagsText("");
    setIsPublished(false);
    setModalOpen(true);
  };

  const openEdit = (post: BlogPostItem) => {
    setEditing(post);
    setTitle(post.title);
    setSlug(post.slug);
    setExcerpt(post.excerpt);
    setContent(post.content);
    setAuthor(post.author);
    setCoverImage(post.coverImage || "");
    setTagsText(post.tags.join(", "));
    setIsPublished(post.isPublished);
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!title.trim() || !excerpt.trim() || !content.trim() || !author.trim()) {
      Alert.alert("Validation", "Title, author, excerpt, and content are required.");
      return;
    }
    const payload = {
      title: title.trim(),
      slug: (slug.trim() || slugify(title)).trim(),
      excerpt: excerpt.trim(),
      content: content.trim(),
      author: author.trim(),
      coverImage: coverImage.trim() || undefined,
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      isPublished,
    };

    setSaving(true);
    try {
      if (editing) {
        const res = await cmsApi.updateBlogPost(editing.id, payload);
        setPosts((prev) => prev.map((x) => (x.id === editing.id ? res.data : x)));
      } else {
        const res = await cmsApi.createBlogPost(payload);
        setPosts((prev) => [res.data, ...prev]);
      }
      setModalOpen(false);
    } catch (err) {
      Alert.alert("Save Failed", err instanceof Error ? err.message : "Error");
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (post: BlogPostItem) => {
    try {
      const res = await cmsApi.updateBlogPost(post.id, { action: "toggle" });
      setPosts((prev) => prev.map((x) => (x.id === post.id ? res.data : x)));
    } catch (err) {
      Alert.alert("Error", err instanceof Error ? err.message : "Toggle failed");
    }
  };

  const handleDelete = (post: BlogPostItem) => {
    confirmAction("Delete Post", `Delete "${post.title}"?`, async () => {
      try {
        await cmsApi.deleteBlogPost(post.id);
        setPosts((prev) => prev.filter((x) => x.id !== post.id));
      } catch (err) {
        Alert.alert("Error", err instanceof Error ? err.message : "Delete failed");
      }
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScreenHeader
        title="Blog Posts"
        subtitle={`${posts.filter((p) => p.isPublished).length} published`}
        onBack={() => router.back()}
        actionLabel="New"
        onAction={openCreate}
      />

      <View style={styles.controls}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search posts..."
        />
        <View style={styles.filterRow}>
          {(["all", "published", "draft"] as const).map((key) => (
            <Pressable
              key={key}
              onPress={() => setFilter(key)}
              style={[styles.chip, filter === key && styles.chipActive]}
            >
              <Text
                style={[styles.chipText, filter === key && styles.chipTextActive]}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {loading && posts.length === 0 ? (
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
            <EmptyState icon="document-text-outline" title="No blog posts yet" />
          }
          renderItem={({ item }) => (
            <Card>
              <View style={styles.rowBetween}>
                <Text style={styles.title} numberOfLines={1}>
                  {item.title}
                </Text>
                <Badge
                  label={item.isPublished ? "Published" : "Draft"}
                  tone={item.isPublished ? "success" : "warning"}
                />
              </View>
              <Text style={styles.meta}>By {item.author}</Text>
              <Text style={styles.desc} numberOfLines={2}>
                {item.excerpt}
              </Text>
              <View style={styles.actions}>
                <Pressable onPress={() => openEdit(item)} style={styles.actionBtn}>
                  <Ionicons name="create-outline" size={15} color={colors.text} />
                  <Text style={styles.actionText}>Edit</Text>
                </Pressable>
                <Pressable onPress={() => handleToggle(item)} style={styles.actionBtn}>
                  <Ionicons
                    name={item.isPublished ? "eye-off-outline" : "send-outline"}
                    size={15}
                    color={colors.primary}
                  />
                  <Text style={[styles.actionText, { color: colors.primary }]}>
                    {item.isPublished ? "Unpublish" : "Publish"}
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
        title={editing ? "Edit Post" : "New Blog Post"}
        onClose={() => setModalOpen(false)}
        footer={
          <PrimaryButton
            title={editing ? "Save Post" : "Create Post"}
            onPress={handleSave}
            loading={saving}
          />
        }
      >
        <FormField
          label="Title"
          required
          value={title}
          onChangeText={(v) => {
            setTitle(v);
            if (!editing) setSlug(slugify(v));
          }}
        />
        <FormField label="Slug" value={slug} onChangeText={setSlug} autoCapitalize="none" />
        <FormField label="Author" required value={author} onChangeText={setAuthor} />
        <FormField
          label="Excerpt"
          required
          value={excerpt}
          onChangeText={setExcerpt}
          multiline
        />
        <FormField
          label="Content"
          required
          value={content}
          onChangeText={setContent}
          multiline
          style={{ minHeight: 160 }}
        />
        <ImagePickerField
          label="Cover Image"
          value={coverImage}
          onChange={setCoverImage}
        />
        <FormField
          label="Tags (comma-separated)"
          value={tagsText}
          onChangeText={setTagsText}
          placeholder="vigil, fleet, engineering"
        />
        <SwitchField
          label="Published"
          value={isPublished}
          onValueChange={setIsPublished}
        />
      </FormModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  controls: { padding: spacing.lg, paddingBottom: spacing.sm, gap: spacing.sm },
  filterRow: { flexDirection: "row", gap: spacing.sm },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  chipText: { fontSize: 12, fontWeight: "600", color: colors.textMuted },
  chipTextActive: { color: colors.primary },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  list: { padding: spacing.lg, paddingTop: spacing.sm, gap: spacing.md },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.sm,
  },
  title: { fontSize: 16, fontWeight: "700", color: colors.text, flex: 1 },
  meta: { fontSize: 12, color: colors.textDim, marginTop: 3 },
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
