"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Cleared whenever the account changes, so nobody sees the last person's trips
  const queryClient = useQueryClient();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  // The server could not say whether this visitor is signed in
  const [authError, setAuthError] = useState(false);

  const loadUser = useCallback(
    () =>
      api
        .get("/auth/me")
        .then((res) => {
          setUser(res.data.data);
          setAuthError(false);
        })
        .catch((err) => {
          setUser(null);
          setAuthError(err.status !== 401);
        })
        .finally(() => setLoading(false)),
    []
  );

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const retry = useCallback(() => {
    setLoading(true);
    return loadUser();
  }, [loadUser]);

  const login = useCallback(async ({ email, password }) => {
    const res = await api.post("/auth/login", { email, password });
    const { user } = res.data.data;
    queryClient.clear();
    setUser(user);
    setAuthError(false);
    return user;
  }, [queryClient]);

  const register = useCallback(async ({ name, email, password }) => {
    const res = await api.post("/auth/register", { name, email, password });
    const { user } = res.data.data;
    queryClient.clear();
    setUser(user);
    setAuthError(false);
    return user;
  }, [queryClient]);

  const logout = useCallback(async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // Ignore errors — clear state regardless
    }
    queryClient.clear();
    setUser(null);
  }, [queryClient]);

  const updateUser = useCallback((updatedUser) => {
    setUser(updatedUser);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, authError, retry, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
