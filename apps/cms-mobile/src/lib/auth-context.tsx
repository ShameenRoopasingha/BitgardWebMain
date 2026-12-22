import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { cmsApi, setUnauthorizedListener } from "./api";
import {
  DEFAULT_CMS_API_URL,
  getStoredServerUrl,
  getStoredToken,
  setStoredServerUrl,
  setStoredToken,
} from "./storage";
import type { AdminUser } from "./types";

interface AuthContextValue {
  admin: AdminUser | null;
  isLoading: boolean;
  serverUrl: string;
  updateServerUrl: (url: string) => Promise<string>;
  signInWithToken: (token: string, admin: AdminUser) => Promise<void>;
  refreshSession: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [serverUrl, setServerUrl] = useState(DEFAULT_CMS_API_URL);

  const handleUnauthorized = useCallback(() => {
    setStoredToken(null).catch(() => undefined);
    setAdmin(null);
  }, []);

  useEffect(() => {
    setUnauthorizedListener(handleUnauthorized);
    return () => setUnauthorizedListener(null);
  }, [handleUnauthorized]);

  const refreshSession = useCallback(async () => {
    try {
      const savedUrl = await getStoredServerUrl();
      setServerUrl(savedUrl);
      const token = await getStoredToken();
      if (!token) {
        setAdmin(null);
        return;
      }
      const res = await cmsApi.me();
      setAdmin(res.admin);
    } catch {
      await setStoredToken(null);
      setAdmin(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const updateServerUrl = useCallback(async (url: string) => {
    const normalized = await setStoredServerUrl(url);
    setServerUrl(normalized);
    return normalized;
  }, []);

  const signInWithToken = useCallback(async (token: string, nextAdmin: AdminUser) => {
    await setStoredToken(token);
    setAdmin(nextAdmin);
  }, []);

  const signOut = useCallback(async () => {
    try {
      await cmsApi.logout();
    } catch {
      // Ignore network errors on sign-out
    } finally {
      await setStoredToken(null);
      setAdmin(null);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        admin,
        isLoading,
        serverUrl,
        updateServerUrl,
        signInWithToken,
        refreshSession,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
