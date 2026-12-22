import React from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../src/lib/theme";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textDim,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Overview",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="grid-outline" size={size} color={typeof color === "string" ? color : colors.primary} />
          ),
        }}
      />
      <Tabs.Screen
        name="content"
        options={{
          title: "Content",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="layers-outline" size={size} color={typeof color === "string" ? color : colors.primary} />
          ),
        }}
      />
      <Tabs.Screen
        name="contacts"
        options={{
          title: "Inbox",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="mail-outline" size={size} color={typeof color === "string" ? color : colors.primary} />
          ),
        }}
      />
      <Tabs.Screen
        name="licenses"
        options={{
          title: "Licenses",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="key-outline" size={size} color={typeof color === "string" ? color : colors.primary} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={typeof color === "string" ? color : colors.primary} />
          ),
        }}
      />
    </Tabs>
  );
}
