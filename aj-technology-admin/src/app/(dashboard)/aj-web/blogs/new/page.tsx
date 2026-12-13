"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BlogEditor } from "@/components/blog-editor";
import { useAuth } from "@/contexts/auth-context";
import { createBlog } from "@/lib/api/blogs";
import { ApiError } from "@/lib/api/client";
import type { BlogPostInput } from "@/lib/types/blog";

export default function NewBlogPage() {
  const router = useRouter();
  const { token } = useAuth();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(body: BlogPostInput) {
    if (!token) return;
    setSaving(true);
    setError(null);
    try {
      const res = await createBlog(token, body);
      router.replace(`/aj-web/blogs/${res.data._id}?created=1`);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Create failed");
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl min-w-0 space-y-6">
      <div>
        <Link href="/aj-web/blogs" className="text-sm text-zinc-500 hover:underline">
          ← All posts
        </Link>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">New blog post</h1>
      </div>
      <BlogEditor saving={saving} error={error} onSubmit={(b) => void handleSubmit(b)} />
    </div>
  );
}
