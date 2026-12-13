"use client";

import { useEffect } from "react";

/** Counts one view per browser session per post (pages are cached, so the server can't count). */
export default function BlogViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    const key = `blog-viewed:${slug}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      // sessionStorage unavailable (private mode) — still count the view
    }
    void fetch(`/api/blog/${encodeURIComponent(slug)}/view`, { method: "POST", keepalive: true }).catch(() => {});
  }, [slug]);
  return null;
}
