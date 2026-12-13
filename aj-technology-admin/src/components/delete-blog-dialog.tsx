"use client";

import { useState } from "react";
import { deleteBlog } from "@/lib/api/blogs";
import { ApiError } from "@/lib/api/client";
import type { BlogPost } from "@/lib/types/blog";

const btnSecondaryClass =
  "rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium dark:border-zinc-700";

export function DeleteBlogDialog({
  token,
  post,
  onClose,
  onDeleted,
}: {
  token: string;
  post: Pick<BlogPost, "_id" | "title">;
  onClose: () => void;
  onDeleted: () => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function confirm() {
    setError(null);
    setSaving(true);
    try {
      await deleteBlog(token, post._id);
      onDeleted();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Delete failed");
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-blog-title"
        className="w-full max-w-md rounded-t-2xl border border-zinc-200 bg-white p-4 shadow-lg dark:border-zinc-800 dark:bg-zinc-900 sm:rounded-xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="delete-blog-title" className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Delete blog post
        </h2>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
          Delete <strong>{post.title}</strong>? This cannot be undone.
        </p>
        {error ? <p className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p> : null}
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className={btnSecondaryClass}>
            Cancel
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void confirm()}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
          >
            {saving ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
