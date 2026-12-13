"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { ListQueryToolbar } from "@/components/list-query-toolbar";
import { TableRefreshButton } from "@/components/table-refresh-button";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import {
  ADMIN_SORT_FIELDS,
  ADMIN_SORT_LABELS,
  type AdminSortBy,
  type ListSortOrder,
} from "@/lib/constants/list-query";
import {
  listAdmins,
  createAdmin,
  updateAdmin,
  deleteAdmin,
} from "@/lib/api/admins";
import type { Admin, AdminRole } from "@/lib/types/admin";
import { ApiError } from "@/lib/api/client";

const LIMIT = 10;

const inputClass =
  "mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:ring-2 focus:ring-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

const btnPrimaryClass =
  "rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900";

const btnSecondaryClass =
  "rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium dark:border-zinc-700";

export default function AdminsPage() {
  const { token, user, isSuperAdmin, refreshUser } = useAuth();
  const [rows, setRows] = useState<Admin[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Admin | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Admin | null>(null);

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput.trim(), 400);
  const [sortBy, setSortBy] = useState<AdminSortBy>("createdAt");
  const [sortOrder, setSortOrder] = useState<ListSortOrder>("desc");

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, sortBy, sortOrder]);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setListError(null);
    try {
      const res = await listAdmins(token, {
        page,
        limit: LIMIT,
        search: debouncedSearch || undefined,
        sortBy,
        sortOrder,
      });
      setRows(res.data);
      setTotalPages(res.pagination.totalPages);
      setTotal(res.pagination.total);
    } catch (e) {
      setListError(e instanceof ApiError ? e.message : "Failed to load admins");
    } finally {
      setLoading(false);
    }
  }, [token, page, debouncedSearch, sortBy, sortOrder]);

  useEffect(() => {
    void load();
  }, [load]);

  const adminSortOptions = ADMIN_SORT_FIELDS.map((f) => ({
    value: f,
    label: ADMIN_SORT_LABELS[f],
  }));

  function canEditRow(row: Admin) {
    return isSuperAdmin || user?._id === row._id;
  }

  return (
    <div className="mx-auto w-full max-w-6xl min-w-0 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Admin management
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            List, create, and update administrators. Super admins have full access.
          </p>
        </div>
        {isSuperAdmin ? (
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="w-full rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white sm:w-auto dark:bg-zinc-100 dark:text-zinc-900"
          >
            Add admin
          </button>
        ) : null}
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
        searchPlaceholder="Search name, email, mobile, role, active…"
        sortBy={sortBy}
        onSortByChange={(v) => setSortBy(v as AdminSortBy)}
        sortOptions={adminSortOptions}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
      />

      <div className="max-w-full overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-end border-b border-zinc-200 px-2 py-1 dark:border-zinc-800">
          <TableRefreshButton
            onRefresh={() => void load()}
            loading={loading}
          />
        </div>
        <div className="max-w-full overflow-x-auto overscroll-x-contain">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs font-medium uppercase text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Mobile</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Active</th>
                <th className="px-4 py-3">Created</th>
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
                    No admins found.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row._id} className="text-zinc-800 dark:text-zinc-200">
                    <td className="px-4 py-3">{row.name?.trim() || "—"}</td>
                    <td className="px-4 py-3 font-mono text-xs">{row.email}</td>
                    <td className="px-4 py-3">{row.mobile}</td>
                    <td className="px-4 py-3 capitalize">
                      {row.role.replace("_", " ")}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          row.isActive
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-zinc-400"
                        }
                      >
                        {row.isActive ? "Yes" : "No"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-zinc-500">
                      {new Date(row.createdAt).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        {canEditRow(row) ? (
                          <button
                            type="button"
                            onClick={() => setEditTarget(row)}
                            className="rounded-md border border-zinc-200 px-2 py-1 text-xs font-medium dark:border-zinc-700"
                          >
                            Edit
                          </button>
                        ) : null}
                        {isSuperAdmin && row._id !== user?._id ? (
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(row)}
                            className="rounded-md border border-red-200 px-2 py-1 text-xs font-medium text-red-700 dark:border-red-900 dark:text-red-300"
                          >
                            Delete
                          </button>
                        ) : null}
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

      {createOpen && token ? (
        <CreateAdminModal
          token={token}
          onClose={() => setCreateOpen(false)}
          onCreated={() => {
            setCreateOpen(false);
            void load();
          }}
        />
      ) : null}

      {editTarget && token ? (
        <EditAdminModal
          token={token}
          admin={editTarget}
          currentUserId={user?._id ?? ""}
          isSuperAdmin={isSuperAdmin}
          onClose={() => setEditTarget(null)}
          onSaved={(updated) => {
            setEditTarget(null);
            if (updated._id === user?._id) refreshUser(updated);
            void load();
          }}
        />
      ) : null}

      {deleteTarget && token ? (
        <DeleteAdminModal
          token={token}
          admin={deleteTarget}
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

function CreateAdminModal({
  token,
  onClose,
  onCreated,
}: {
  token: string;
  onClose: () => void;
  onCreated: () => void;
}) {
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<AdminRole>("admin");
  const [isActive, setIsActive] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await createAdmin(token, {
        email: email.trim(),
        mobile: mobile.trim(),
        password,
        name: name.trim() || undefined,
        role,
        isActive,
      });
      onCreated();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Create failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title="Add admin" onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <Field label="Email" required>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Mobile (8–20 chars)" required>
          <input
            required
            minLength={8}
            maxLength={20}
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Password (min 6)" required>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Name">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Role">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as AdminRole)}
            className={inputClass}
          >
            <option value="admin">admin</option>
            <option value="super_admin">super_admin</option>
          </select>
        </Field>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
          />
          Active
        </label>
        {error ? <p className="text-sm text-red-600 dark:text-red-400">{error}</p> : null}
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className={btnSecondaryClass}>
            Cancel
          </button>
          <button type="submit" disabled={saving} className={btnPrimaryClass}>
            {saving ? "Creating…" : "Create"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function EditAdminModal({
  token,
  admin,
  currentUserId,
  isSuperAdmin,
  onClose,
  onSaved,
}: {
  token: string;
  admin: Admin;
  currentUserId: string;
  isSuperAdmin: boolean;
  onClose: () => void;
  onSaved: (a: Admin) => void;
}) {
  const [email, setEmail] = useState(admin.email);
  const [mobile, setMobile] = useState(admin.mobile);
  const [name, setName] = useState(admin.name ?? "");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<AdminRole>(admin.role);
  const [isActive, setIsActive] = useState(admin.isActive);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const isSelf = admin._id === currentUserId;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const body: Parameters<typeof updateAdmin>[2] = {
      email: email.trim(),
      mobile: mobile.trim(),
      name: name.trim() || undefined,
    };
    if (password.length > 0) {
      if (password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
      }
      body.password = password;
    }
    if (isSuperAdmin) {
      body.role = role;
      body.isActive = isActive;
    }

    setSaving(true);
    try {
      const res = await updateAdmin(token, admin._id, body);
      onSaved(res.data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Update failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title="Edit admin" onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <Field label="Email" required>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Mobile" required>
          <input
            required
            minLength={8}
            maxLength={20}
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Name">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="New password (optional, min 6)">
          <input
            type="password"
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
            placeholder="Leave blank to keep current"
          />
        </Field>
        {isSuperAdmin ? (
          <>
            <Field label="Role">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as AdminRole)}
                className={inputClass}
              >
                <option value="admin">admin</option>
                <option value="super_admin">super_admin</option>
              </select>
            </Field>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              Active
            </label>
          </>
        ) : (
          <p className="text-xs text-zinc-500">
            {isSelf
              ? "Only a super admin can change role or active status."
              : null}
          </p>
        )}
        {error ? <p className="text-sm text-red-600 dark:text-red-400">{error}</p> : null}
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className={btnSecondaryClass}>
            Cancel
          </button>
          <button type="submit" disabled={saving} className={btnPrimaryClass}>
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function DeleteAdminModal({
  token,
  admin,
  onClose,
  onDeleted,
}: {
  token: string;
  admin: Admin;
  onClose: () => void;
  onDeleted: () => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function confirm() {
    setError(null);
    setSaving(true);
    try {
      await deleteAdmin(token, admin._id);
      onDeleted();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Delete failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal title="Delete admin" onClose={onClose}>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Remove <strong>{admin.email}</strong>? This cannot be undone.
      </p>
      {error ? (
        <p className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>
      ) : null}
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
    </Modal>
  );
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="max-h-[min(92dvh,100vh)] w-full max-w-md overflow-y-auto overscroll-contain rounded-t-2xl border border-zinc-200 bg-white p-4 shadow-lg dark:border-zinc-800 dark:bg-zinc-900 sm:max-h-[90vh] sm:rounded-xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 id="modal-title" className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </label>
      {children}
    </div>
  );
}
