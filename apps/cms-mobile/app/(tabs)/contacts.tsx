import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Linking,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { cmsApi } from "../../src/lib/api";
import { colors, radius, spacing } from "../../src/lib/theme";
import type { ContactItem } from "../../src/lib/types";
import {
  Badge,
  Card,
  confirmAction,
  EmptyState,
  PrimaryButton,
  ScreenHeader,
  SearchBar,
} from "../../src/components/UI";
import { FormModal } from "../../src/components/FormModal";

export default function ContactsScreen() {
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "unread" | "read" | "converted">("all");
  const [selected, setSelected] = useState<ContactItem | null>(null);
  const [togglingService, setTogglingService] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await cmsApi.getContacts();
      setContacts(res.data);
    } catch (err) {
      Alert.alert("Error", err instanceof Error ? err.message : "Failed to load contacts");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const unreadCount = useMemo(
    () => contacts.filter((c) => !c.isRead).length,
    [contacts]
  );

  const convertedCount = useMemo(
    () => contacts.filter((c) => Boolean(c.serviceTaken)).length,
    [contacts]
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return contacts.filter((c) => {
      const matchText =
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q);
      const matchFilter =
        filter === "all" ||
        (filter === "unread" && !c.isRead) ||
        (filter === "read" && c.isRead) ||
        (filter === "converted" && Boolean(c.serviceTaken));
      return matchText && matchFilter;
    });
  }, [contacts, search, filter]);

  const handleToggleServiceTaken = async (item: ContactItem) => {
    setTogglingService(true);
    try {
      const res = await cmsApi.toggleContactServiceTaken(item.id, item.subject);
      const updated = res.data;
      setContacts((prev) =>
        prev.map((c) =>
          c.id === item.id
            ? { ...c, serviceTaken: updated.serviceTaken, serviceName: updated.serviceName }
            : c
        )
      );
      setSelected((prev) =>
        prev && prev.id === item.id
          ? { ...prev, serviceTaken: updated.serviceTaken, serviceName: updated.serviceName }
          : prev
      );
    } catch (err) {
      Alert.alert("Error", err instanceof Error ? err.message : "Failed to update status");
    } finally {
      setTogglingService(false);
    }
  };

  const openContact = async (item: ContactItem) => {
    setSelected(item);
    if (!item.isRead) {
      try {
        await cmsApi.markContactRead(item.id);
        setContacts((prev) =>
          prev.map((c) => (c.id === item.id ? { ...c, isRead: true } : c))
        );
        setSelected((prev) => (prev ? { ...prev, isRead: true } : prev));
      } catch {
        // Keep modal open even if mark-read fails
      }
    }
  };

  const handleDelete = (item: ContactItem) => {
    confirmAction(
      "Delete Message",
      `Remove message from ${item.name}?`,
      async () => {
        try {
          await cmsApi.deleteContact(item.id);
          setContacts((prev) => prev.filter((c) => c.id !== item.id));
          setSelected(null);
        } catch (err) {
          Alert.alert("Error", err instanceof Error ? err.message : "Delete failed");
        }
      }
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScreenHeader
        title="Contacts"
        subtitle={`${unreadCount} unread of ${contacts.length} submissions`}
      />

      <View style={styles.controls}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search name, email, subject..."
        />
        <View style={styles.filterRow}>
          {(["all", "unread", "read", "converted"] as const).map((key) => (
            <Pressable
              key={key}
              onPress={() => setFilter(key)}
              style={[
                styles.filterChip,
                filter === key && styles.filterChipActive,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  filter === key && styles.filterTextActive,
                ]}
              >
                {key === "all"
                  ? `All (${contacts.length})`
                  : key === "unread"
                  ? `Unread (${unreadCount})`
                  : key === "read"
                  ? `Read (${contacts.length - unreadCount})`
                  : `Taken (${convertedCount})`}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {loading && contacts.length === 0 ? (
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
              icon="mail-open-outline"
              title="No contact submissions"
              subtitle="Messages submitted via the website contact form appear here."
            />
          }
          renderItem={({ item }) => (
            <Pressable onPress={() => openContact(item)}>
              <Card
                style={{
                  borderColor: item.isRead ? colors.border : colors.primary,
                }}
              >
                <View style={styles.rowBetween}>
                  <Text style={styles.name}>{item.name}</Text>
                  <View style={{ flexDirection: "row", gap: 6 }}>
                    {item.serviceTaken ? (
                      <Badge label="Service Taken" tone="success" />
                    ) : null}
                    <Badge
                      label={item.isRead ? "Read" : "Unread"}
                      tone={item.isRead ? "neutral" : "primary"}
                    />
                  </View>
                </View>
                <Text style={styles.subject} numberOfLines={1}>
                  {item.subject}
                </Text>
                <Text style={styles.preview} numberOfLines={2}>
                  {item.message}
                </Text>
                <View style={styles.metaRow}>
                  <Text style={styles.metaText}>{item.email}</Text>
                  <Text style={styles.metaText}>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </Text>
                </View>
              </Card>
            </Pressable>
          )}
        />
      )}

      <FormModal
        visible={!!selected}
        title="Contact Submission"
        onClose={() => setSelected(null)}
        footer={
          selected ? (
            <View style={{ gap: spacing.sm }}>
              <PrimaryButton
                title={selected.serviceTaken ? "Service Taken ✓ (Tap to Undo)" : "Mark Service Taken"}
                variant={selected.serviceTaken ? "secondary" : "primary"}
                loading={togglingService}
                onPress={() => handleToggleServiceTaken(selected)}
              />
              <View style={{ flexDirection: "row", gap: spacing.sm }}>
                <View style={{ flex: 1 }}>
                  <PrimaryButton
                    title="Reply via Email"
                    variant="secondary"
                    onPress={() =>
                      Linking.openURL(
                        `mailto:${selected.email}?subject=${encodeURIComponent(
                          `Re: ${selected.subject}`
                        )}`
                      )
                    }
                  />
                </View>
                <PrimaryButton
                  title="Delete"
                  variant="danger"
                  onPress={() => handleDelete(selected)}
                />
              </View>
            </View>
          ) : null
        }
      >
        {selected ? (
          <View style={{ gap: spacing.md }}>
            <Card>
              <Text style={styles.modalSubject}>{selected.subject}</Text>
              <Text style={styles.modalMeta}>From: {selected.name}</Text>
              <Text style={styles.modalMeta}>Email: {selected.email}</Text>
              {selected.phone ? (
                <Pressable
                  onPress={() => Linking.openURL(`tel:${selected.phone}`)}
                >
                  <Text style={[styles.modalMeta, { color: colors.primary }]}>
                    Phone: {selected.phone}
                  </Text>
                </Pressable>
              ) : null}
              {selected.company ? (
                <Text style={styles.modalMeta}>Company: {selected.company}</Text>
              ) : null}
              <Text style={styles.modalMeta}>
                Received: {new Date(selected.createdAt).toLocaleString()}
              </Text>
            </Card>
            <Card>
              <Text style={styles.messageBody}>{selected.message}</Text>
            </Card>
          </View>
        ) : null}
      </FormModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  controls: { padding: spacing.lg, paddingBottom: spacing.sm, gap: spacing.sm },
  filterRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  filterText: { fontSize: 12, fontWeight: "600", color: colors.textMuted },
  filterTextActive: { color: colors.primary },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
  list: { padding: spacing.lg, paddingTop: spacing.sm, gap: spacing.md },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.sm,
  },
  name: { fontSize: 15, fontWeight: "700", color: colors.text, flex: 1 },
  subject: { fontSize: 14, fontWeight: "600", color: "#cbd5e1", marginTop: 4 },
  preview: { fontSize: 13, color: colors.textMuted, marginTop: 4, lineHeight: 18 },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.sm,
  },
  metaText: { fontSize: 11, color: colors.textDim },
  modalSubject: { fontSize: 17, fontWeight: "700", color: colors.text, marginBottom: 8 },
  modalMeta: { fontSize: 13, color: colors.textMuted, marginTop: 3 },
  messageBody: { fontSize: 14, color: colors.text, lineHeight: 22 },
});
