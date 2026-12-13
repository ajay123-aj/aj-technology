"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { use, useEffect, useState } from "react";
import { BlogEditor } from "@/components/blog-editor";
import { DeleteBlogDialog } from "@/components/delete-blog-dialog";
import { useAuth } from "@/contexts/auth-context";
import { getBlog, updateBlog } from "@/lib/api/blogs";
import { ApiError } from "@/lib/api/client";
import type { BlogPost, BlogPostInput } from "@/lib/types/blog";

export default function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { token } = useAuth();

  const [post, setPost] = useState<BlogPost | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(
    searchParams.get("created") ? "Post created." : null
  );
  const [deleteOpen, setDeleteOpen] = useState(false);
  /** Bumped after each save so the editor re-mounts with the server's normalised values. */
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    getBlog(token, id)
      .then((res) => {
        if (!cancelled) setPost(res.data);
      })
      .catch((e) => {
        if (!cancelled) setLoadError(e instanceof ApiError ? e.message : "Failed to load post");
      });
    return () => {
      cancelled = true;
    };
  }, [token, id]);

  async function handleSubmit(body: BlogPostInput) {
    if (!token) return;
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const res = await updateBlog(token, id, body);
      setPost(res.data);
      setRevision((r) => r + 1);
      setNotice("Changes saved.");
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl min-w-0 space-y-6">
      <div>
        <Link href="/aj-web/blogs" className="text-sm text-zinc-500 hover:underline">
          ← All posts
        </Link>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Edit blog post</h1>
        {post ? (
          <p className="mt-1 text-xs text-zinc-500">
            {post.views ?? 0} views · last updated {new Date(post.updatedAt).toLocaleString()}
          </p>
        ) : null}
      </div>

      {notice ? (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
          {notice}
        </p>
      ) : null}

      {loadError ? (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
          role="alert"
        >
          {loadError}
        </p>
      ) : !post ? (
        <p className="text-sm text-zinc-500">Loading…</p>
      ) : (
        <BlogEditor
          key={`${post._id}:${revision}`}
          initial={post}
          saving={saving}
          error={error}
          onSubmit={(b) => void handleSubmit(b)}
          extraActions={
            <button
              type="button"
              onClick={() => setDeleteOpen(true)}
              className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-700 dark:border-red-900 dark:text-red-300"
            >
              Delete
            </button>
          }
        />
      )}

      {deleteOpen && post && token ? (
        <DeleteBlogDialog
          token={token}
          post={post}
          onClose={() => setDeleteOpen(false)}
          onDeleted={() => router.replace("/aj-web/blogs")}
        />
      ) : null}
    </div>
  );
}
