"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { loginAdmin } from "@/lib/api/admins";
import { setStoredToken, getStoredToken } from "@/lib/api/client";
import type { Admin } from "@/lib/types/admin";

const USER_KEY = "aj_admin_user";

type AuthContextValue = {
  user: Admin | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshUser: (next: Admin) => void;
  isSuperAdmin: boolean;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredUser(): Admin | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Admin;
  } catch {
    return null;
  }
}

function persistSession(token: string, user: Admin) {
  setStoredToken(token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function clearSession() {
  setStoredToken(null);
  localStorage.removeItem(USER_KEY);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<Admin | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = getStoredToken();
    const u = readStoredUser();
    /* eslint-disable react-hooks/set-state-in-effect -- hydrate session from localStorage after mount */
    setToken(t);
    setUser(u);
    setLoading(false);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await loginAdmin(email.trim(), password);
    persistSession(res.token, res.data);
    setToken(res.token);
    setUser(res.data);
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setToken(null);
    setUser(null);
    router.replace("/login");
  }, [router]);

  const refreshUser = useCallback((next: Admin) => {
    localStorage.setItem(USER_KEY, JSON.stringify(next));
    setUser(next);
  }, []);

  const isSuperAdmin = user?.role === "super_admin";

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      logout,
      refreshUser,
      isSuperAdmin,
    }),
    [user, token, loading, login, logout, refreshUser, isSuperAdmin]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function useRedirectIfAuthed() {
  const { token, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (token) router.replace("/dashboard");
  }, [loading, token, router]);
}

export function useRequireAuth() {
  const { token, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;
    if (!token) {
      const next = encodeURIComponent(pathname || "/dashboard");
      router.replace(`/login?next=${next}`);
    }
  }, [loading, token, router, pathname]);
}
