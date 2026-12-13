"use client";

import { useCallback, useEffect, useState } from "react";
import { ListQueryToolbar } from "@/components/list-query-toolbar";
import { TableRefreshButton } from "@/components/table-refresh-button";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import {
  CONTACT_SORT_FIELDS,
  contactSortLabel,
  type ContactSortBy,
  type ListSortOrder,
} from "@/lib/constants/list-query";
import type { ContactListParams } from "@/lib/api/aj-web";
import type { AjContact, AjContactsListResponse } from "@/lib/types/aj-contact";
import { useAuth } from "@/contexts/auth-context";
import { ApiError } from "@/lib/api/client";

const LIMIT = 10;

function fmt(v: string | number | boolean | undefined | null): string {
  if (v === undefined || v === null || v === "") return "—";
  return String(v);
}

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export type ContactLeadsViewProps = {
  sectionLabel: string;
  pageTitle: string;
  loadList: (
    token: string,
    params: ContactListParams
  ) => Promise<AjContactsListResponse>;
};

export function ContactLeadsView({
  sectionLabel,
  pageTitle,
  loadList,
}: ContactLeadsViewProps) {
  const { token } = useAuth();
  const [rows, setRows] = useState<AjContact[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [selected, setSelected] = useState<AjContact | null>(null);

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput.trim(), 400);
  const [sortBy, setSortBy] = useState<ContactSortBy>("createdAt");
  const [sortOrder, setSortOrder] = useState<ListSortOrder>("desc");

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, sortBy, sortOrder]);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setListError(null);
    try {
      const res = await loadList(token, {
        page,
        limit: LIMIT,
        search: debouncedSearch || undefined,
        sortBy,
        sortOrder,
      });
      setRows(res.data);
      setTotalPages(Math.max(1, res.pagination.totalPages));
      setTotal(res.pagination.total);
    } catch (e) {
      setListError(
        e instanceof ApiError ? e.message : "Failed to load contacts"
      );
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [token, page, debouncedSearch, sortBy, sortOrder, loadList]);

  useEffect(() => {
    void load();
  }, [load]);

  const sortOptions = CONTACT_SORT_FIELDS.map((f) => ({
    value: f,
    label: contactSortLabel(f),
  }));

  return (
    <div className="mx-auto w-full max-w-[1600px] min-w-0 space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          {sectionLabel}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {pageTitle}
        </h1>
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
        searchPlaceholder="Search name, email, phone, subject, message, URL…"
        sortBy={sortBy}
        onSortByChange={(v) => setSortBy(v as ContactSortBy)}
        sortOptions={sortOptions}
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
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs font-medium uppercase text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3">Page</th>
                <th className="px-4 py-3">Created</th>
                <th className="w-14 px-2 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-8 text-center text-zinc-500"
                  >
                    Loading…
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-8 text-center text-zinc-500"
                  >
                    No contacts found.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr
                    key={row._id}
                    className="text-zinc-800 dark:text-zinc-200"
                  >
                    <td className="max-w-[140px] truncate px-4 py-3">
                      {fmt(row.name)}
                    </td>
                    <td className="max-w-[180px] truncate px-4 py-3 text-xs">
                      {fmt(row.email)}
                    </td>
                    <td className="max-w-[120px] truncate px-4 py-3 font-mono text-xs">
                      {fmt(row.phone)}
                    </td>
                    <td className="max-w-[160px] truncate px-4 py-3">
                      {fmt(row.subject)}
                    </td>
                    <td className="max-w-[200px] truncate px-4 py-3 text-xs">
                      {fmt(row.pageUrl)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-zinc-500">
                      {row.createdAt
                        ? new Date(row.createdAt).toLocaleString()
                        : "—"}
                    </td>
                    <td className="px-2 py-2 text-center">
                      <button
                        type="button"
                        onClick={() => setSelected(row)}
                        className="inline-flex rounded-lg p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                        aria-label="View contact details"
                        title="View details"
                      >
                        <EyeIcon className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 px-4 py-3 text-sm dark:border-zinc-800">
          <span className="text-zinc-500">
            {total} total · page {page} of {totalPages}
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
              disabled={page >= totalPages || loading}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-lg border border-zinc-200 px-3 py-1.5 disabled:opacity-40 dark:border-zinc-700"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {selected ? (
        <ContactDetailModal
          contact={selected}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </div>
  );
}

const detailFields: { key: keyof AjContact; label: string }[] = [
  { key: "_id", label: "ID" },
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "subject", label: "Subject" },
  { key: "message", label: "Message" },
  { key: "pageUrl", label: "Page URL" },
  { key: "ip", label: "IP" },
  { key: "userAgent", label: "User agent" },
  { key: "createdAt", label: "Created" },
  { key: "updatedAt", label: "Updated" },
];

function formatField(contact: AjContact, key: keyof AjContact): string {
  const v = contact[key];
  if (v === undefined || v === null) return "—";
  if (typeof v === "object") return JSON.stringify(v);
  if (
    typeof v === "string" &&
    /^\d{4}-\d{2}-\d{2}T/.test(v) &&
    !Number.isNaN(Date.parse(v))
  ) {
    return new Date(v).toLocaleString();
  }
  return String(v);
}

function ContactDetailModal({
  contact,
  onClose,
}: {
  contact: AjContact;
  onClose: () => void;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-detail-title"
        className="flex max-h-[min(92dvh,100vh)] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-800 dark:bg-zinc-900 sm:max-h-[90vh] sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3 sm:gap-4 sm:px-5 sm:py-4 dark:border-zinc-800">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
              <EyeIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2
                id="contact-detail-title"
                className="truncate text-lg font-semibold text-zinc-900 dark:text-zinc-50"
              >
                Contact details
              </h2>
              <p className="truncate font-mono text-xs text-zinc-500">
                {contact.email || contact.name || contact._id}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            {detailFields.map(({ key, label }) => (
              <div
                key={key}
                className={
                  key === "message" ? "min-w-0 sm:col-span-2" : "min-w-0"
                }
              >
                <p className="text-xs font-medium text-zinc-500">{label}</p>
                <p className="mt-0.5 break-words text-sm text-zinc-900 dark:text-zinc-100">
                  {formatField(contact, key)}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <p className="mb-2 text-xs font-medium text-zinc-500">extra</p>
            <pre className="max-h-48 overflow-auto rounded-lg bg-zinc-50 p-3 text-xs text-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
              {contact.extra && Object.keys(contact.extra).length > 0
                ? JSON.stringify(contact.extra, null, 2)
                : "{}"}
            </pre>
          </div>
          <div className="mt-6 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <p className="mb-2 text-xs font-medium text-zinc-500">
              Full record (JSON)
            </p>
            <pre className="max-h-56 overflow-auto rounded-lg bg-zinc-50 p-3 text-xs text-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
              {JSON.stringify(contact, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
