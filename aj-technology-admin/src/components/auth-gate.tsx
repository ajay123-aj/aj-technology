"use client";

import { useAuth, useRequireAuth } from "@/contexts/auth-context";
import { DashboardShell } from "@/components/dashboard-shell";

export function AuthGate({ children }: { children: React.ReactNode }) {
  useRequireAuth();
  const { loading, token } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--background)]">
        <p className="text-sm text-zinc-500">Loading…</p>
      </div>
    );
  }

  if (!token) return null;

  return <DashboardShell>{children}</DashboardShell>;
}
