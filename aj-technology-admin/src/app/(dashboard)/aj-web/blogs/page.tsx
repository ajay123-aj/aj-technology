"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { ListQueryToolbar } from "@/components/list-query-toolbar";
import { TableRefreshButton } from "@/components/table-refresh-button";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import {
  BLOG_SORT_FIELDS,
  BLOG_SORT_LABELS,
  type BlogSortBy,
  type ListSortOrder,
} from "@/lib/constants/list-query";
import { DeleteBlogDialog } from "@/components/delete-blog-dialog";
import { listBlogs, updateBlog } from "@/lib/api/blogs";
import type { BlogPost, BlogStatus } from "@/lib/types/blog";
import { ApiError } from "@/lib/api/client";
import { resolveAssetUrl } from "@/lib/asset-url";

const LIMIT = 10;

const sortOptions = BLOG_SORT_FIELDS.map((f) => ({ value: f, label: BLOG_SORT_LABELS[f] }));

function StatusBadge({ status }: { status: BlogStatus }) {
  return status === "published" ? (
    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
      Published
    </span>
  ) : (
    <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
      Draft
    </span>
  );
}

export default function BlogsPage() {
  const { token } = useAuth();
  const [rows, setRows] = useState<BlogPost[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BlogPost | null>(null);

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput.trim(), 400);
  const [statusFilter, setStatusFilter] = useState<"" | BlogStatus>("");
  const [sortBy, setSortBy] = useState<BlogSortBy>("createdAt");
  const [sortOrder, setSortOrder] = useState<ListSortOrder>("desc");

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, statusFilter, sortBy, sortOrder]);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setListError(null);
    try {
      const res = await listBlogs(token, {
        page,
        limit: LIMIT,
        search: debouncedSearch || undefined,
        status: statusFilter || undefined,
        sortBy,
        sortOrder,
      });
      setRows(res.data);
      setTotalPages(res.pagination.totalPages);
      setTotal(res.pagination.total);
    } catch (e) {
      setListError(e instanceof ApiError ? e.message : "Failed to load blog posts");
    } finally {
      setLoading(false);
    }
  }, [token, page, debouncedSearch, statusFilter, sortBy, sortOrder]);

  useEffect(() => {
    void load();
  }, [load]);

  async function toggleStatus(row: BlogPost) {
    if (!token) return;
    setBusyId(row._id);
    setListError(null);
    try {
      await updateBlog(token, row._id, {
        status: row.status === "published" ? "draft" : "published",
      });
      await load();
    } catch (e) {
      setListError(e instanceof ApiError ? e.message : "Status update failed");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl min-w-0 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Blogs</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Create, edit, publish and delete posts shown on the AJ Web blog.
          </p>
        </div>
        <Link
          href="/aj-web/blogs/new"
          className="w-full rounded-lg bg-zinc-900 px-4 py-2 text-center text-sm font-medium text-white sm:w-auto dark:bg-zinc-100 dark:text-zinc-900"
        >
          New post
        </Link>
      </div>

      {listError ? (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
          role="alert"
        >
          {listError}
        </p>
      ) : null}

      <ListQueryToolbar
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        searchPlaceholder="Search title, slug, excerpt, category, author, tag…"
        sortBy={sortBy}
        onSortByChange={(v) => setSortBy(v as BlogSortBy)}
        sortOptions={sortOptions}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
      />

      <div className="max-w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between gap-2 border-b border-zinc-200 px-3 py-1 dark:border-zinc-800">
          <div className="flex gap-1 text-xs" role="tablist" aria-label="Filter by status">
            {(
              [
                ["", "All"],
                ["published", "Published"],
                ["draft", "Drafts"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value || "all"}
                type="button"
                role="tab"
                aria-selected={statusFilter === value}
                onClick={() => setStatusFilter(value)}
                className={`rounded-md px-2.5 py-1 font-medium ${
                  statusFilter === value
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <TableRefreshButton onRefresh={() => void load()} loading={loading} />
        </div>
        <div className="max-w-full overflow-x-auto overscroll-x-contain">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs font-medium uppercase text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Published</th>
                <th className="px-4 py-3 text-right">Views</th>
                <th className="px-4 py-3">Updated</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-zinc-500">
                    Loading…
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-zinc-500">
                    No blog posts found.{" "}
                    <Link href="/aj-web/blogs/new" className="font-medium underline">
                      Write the first one
                    </Link>
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row._id} className="text-zinc-800 dark:text-zinc-200">
                    <td className="max-w-sm px-4 py-3">
                      <div className="flex items-center gap-3">
                        {row.coverImageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element -- banner may be on the website or any external host
                          <img
                            src={resolveAssetUrl(row.coverImageUrl)}
                            alt=""
                            loading="lazy"
                            className="h-10 w-[72px] shrink-0 rounded-md border border-zinc-200 object-cover dark:border-zinc-700"
                          />
                        ) : (
                          <div className="h-10 w-[72px] shrink-0 rounded-md bg-gradient-to-br from-zinc-200 to-zinc-100 dark:from-zinc-800 dark:to-zinc-900" />
                        )}
                        <div className="min-w-0">
                          <Link href={`/aj-web/blogs/${row._id}`} className="line-clamp-2 font-medium hover:underline">
                            {row.title}
                          </Link>
                          <div className="truncate font-mono text-xs text-zinc-500">/blog/{row.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{row.category || "—"}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="px-4 py-3 text-xs text-zinc-500">
                      {row.publishedAt ? new Date(row.publishedAt).toLocaleString() : "—"}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">{row.views ?? 0}</td>
                    <td className="px-4 py-3 text-xs text-zinc-500">{new Date(row.updatedAt).toLocaleString()}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/aj-web/blogs/${row._id}`}
                          className="rounded-md border border-zinc-200 px-2 py-1 text-xs font-medium dark:border-zinc-700"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          disabled={busyId === row._id}
                          onClick={() => void toggleStatus(row)}
                          className="rounded-md border border-zinc-200 px-2 py-1 text-xs font-medium disabled:opacity-50 dark:border-zinc-700"
                        >
                          {row.status === "published" ? "Unpublish" : "Publish"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(row)}
                          className="rounded-md border border-red-200 px-2 py-1 text-xs font-medium text-red-700 dark:border-red-900 dark:text-red-300"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 px-4 py-3 text-sm dark:border-zinc-800">
          <span className="text-zinc-500">
            {total} total · page {page} of {Math.max(totalPages, 1)}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-zinc-200 px-3 py-1.5 disabled:opacity-40 dark:border-zinc-700"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages || loading || totalPages < 1}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-lg border border-zinc-200 px-3 py-1.5 disabled:opacity-40 dark:border-zinc-700"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {deleteTarget && token ? (
        <DeleteBlogDialog
          token={token}
          post={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onDeleted={() => {
            setDeleteTarget(null);
            void load();
          }}
        />
      ) : null}
    </div>
  );
}
