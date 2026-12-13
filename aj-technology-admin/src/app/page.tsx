"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getStoredToken } from "@/lib/api/client";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const t = getStoredToken();
    router.replace(t ? "/dashboard" : "/login");
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--background)]">
      <p className="text-sm text-zinc-500 dark:text-zinc-400">Redirecting…</p>
    </div>
  );
}
