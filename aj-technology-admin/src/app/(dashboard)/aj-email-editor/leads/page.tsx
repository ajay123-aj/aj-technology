"use client";

import { useCallback, useEffect, useState } from "react";
import { ListQueryToolbar } from "@/components/list-query-toolbar";
import { TableRefreshButton } from "@/components/table-refresh-button";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import {
  LEAD_SORT_FIELDS,
  leadSortLabel,
  type LeadSortBy,
  type ListSortOrder,
} from "@/lib/constants/list-query";
import { useAuth } from "@/contexts/auth-context";
import { listAjEmailEditorLeads } from "@/lib/api/aj-email-editor";
import type { AjWebLead } from "@/lib/types/aj-web-lead";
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

function MapPinIcon({ className }: { className?: string }) {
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
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function googleMapsUrl(lat: number, lon: number) {
  return `https://www.google.com/maps?q=${encodeURIComponent(`${lat},${lon}`)}`;
}

function hasMapCoords(lead: AjWebLead): boolean {
  return (
    typeof lead.latitude === "number" &&
    typeof lead.longitude === "number" &&
    Number.isFinite(lead.latitude) &&
    Number.isFinite(lead.longitude)
  );
}

function GoogleMapsLink({
  lat,
  lon,
  className,
}: {
  lat: number;
  lon: number;
  className?: string;
}) {
  return (
    <a
      href={googleMapsUrl(lat, lon)}
      target="_blank"
      rel="noopener noreferrer"
      className={
        className ??
        "inline-flex shrink-0 rounded-lg p-1.5 text-emerald-600 transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:text-emerald-400 dark:hover:bg-emerald-950/50 dark:hover:text-emerald-300"
      }
      aria-label="Open location in Google Maps"
      title="Google Maps"
    >
      <MapPinIcon className="h-5 w-5" />
    </a>
  );
}

export default function AjEmailEditorLeadsPage() {
  const { token } = useAuth();
  const [rows, setRows] = useState<AjWebLead[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [selected, setSelected] = useState<AjWebLead | null>(null);

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput.trim(), 400);
  const [sortBy, setSortBy] = useState<LeadSortBy>("updatedAt");
  const [sortOrder, setSortOrder] = useState<ListSortOrder>("desc");

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, sortBy, sortOrder]);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setListError(null);
    try {
      const res = await listAjEmailEditorLeads(token, {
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
        e instanceof ApiError ? e.message : "Failed to load leads"
      );
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [token, page, debouncedSearch, sortBy, sortOrder]);

  useEffect(() => {
    void load();
  }, [load]);

  const leadSortOptions = LEAD_SORT_FIELDS.map((f) => ({
    value: f,
    label: leadSortLabel(f),
  }));

  return (
    <div className="mx-auto w-full max-w-[1600px] min-w-0 space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          AJ Email Editor
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Leads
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
        searchPlaceholder="Search device, IP, browser, URL, counts, location…"
        sortBy={sortBy}
        onSortByChange={(v) => setSortBy(v as LeadSortBy)}
        sortOptions={leadSortOptions}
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
                <th className="px-4 py-3">Device</th>
                <th className="px-4 py-3">IP</th>
                <th className="px-4 py-3">Browser</th>
                <th className="px-4 py-3">OS</th>
                <th className="px-4 py-3">Page</th>
                <th className="px-4 py-3">Visits</th>
                <th className="px-4 py-3">Last synced</th>
                <th className="w-14 px-2 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {loading ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-8 text-center text-zinc-500"
                  >
                    Loading…
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-8 text-center text-zinc-500"
                  >
                    No leads found.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr
                    key={row._id}
                    className="text-zinc-800 dark:text-zinc-200"
                  >
                    <td className="max-w-[140px] truncate px-4 py-3 font-mono text-xs">
                      {fmt(row.deviceId)}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">{fmt(row.ip)}</td>
                    <td className="max-w-[120px] truncate px-4 py-3">
                      {fmt(row.browserName)} {row.browserVersion}
                    </td>
                    <td className="max-w-[120px] truncate px-4 py-3">
                      {fmt(row.osName)} {row.osVersion}
                    </td>
                    <td className="max-w-[200px] truncate px-4 py-3 text-xs">
                      {fmt(row.pageUrl)}
                    </td>
                    <td className="px-4 py-3 tabular-nums">{row.visitCount}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-zinc-500">
                      {row.lastSyncedAt
                        ? new Date(row.lastSyncedAt).toLocaleString()
                        : "—"}
                    </td>
                    <td className="px-2 py-2 text-center">
                      <button
                        type="button"
                        onClick={() => setSelected(row)}
                        className="inline-flex rounded-lg p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                        aria-label="View all lead details"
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
        <LeadDetailModal lead={selected} onClose={() => setSelected(null)} />
      ) : null}
    </div>
  );
}

function LeadDetailModal({
  lead,
  onClose,
}: {
  lead: AjWebLead;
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
        aria-labelledby="email-editor-lead-detail-title"
        className="flex max-h-[min(92dvh,100vh)] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-800 dark:bg-zinc-900 sm:max-h-[90vh] sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3 sm:gap-4 sm:px-5 sm:py-4 dark:border-zinc-800">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
              <EyeIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2
                id="email-editor-lead-detail-title"
                className="truncate text-lg font-semibold text-zinc-900 dark:text-zinc-50"
              >
                Lead details
              </h2>
              <p className="truncate font-mono text-xs text-zinc-500">
                {lead.deviceId || lead._id}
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
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="grid min-w-0 grid-cols-1 items-end gap-4 sm:col-span-2 sm:grid-cols-[1fr_1fr_auto] lg:col-span-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-zinc-500">Latitude</p>
                <p className="mt-0.5 break-all font-mono text-sm tabular-nums text-zinc-900 dark:text-zinc-100">
                  {hasMapCoords(lead) ? String(lead.latitude) : "—"}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-zinc-500">Longitude</p>
                <p className="mt-0.5 break-all font-mono text-sm tabular-nums text-zinc-900 dark:text-zinc-100">
                  {hasMapCoords(lead) ? String(lead.longitude) : "—"}
                </p>
              </div>
              <div className="flex justify-start sm:justify-end sm:pb-0.5">
                {hasMapCoords(lead) ? (
                  <GoogleMapsLink lat={lead.latitude} lon={lead.longitude} />
                ) : null}
              </div>
            </div>
            {detailFields.map(({ key, label }) => (
              <div key={key} className="min-w-0">
                <p className="text-xs font-medium text-zinc-500">{label}</p>
                <p className="mt-0.5 break-all text-sm text-zinc-900 dark:text-zinc-100">
                  {formatField(lead, key)}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <p className="mb-2 text-xs font-medium text-zinc-500">extra</p>
            <pre className="max-h-48 overflow-auto rounded-lg bg-zinc-50 p-3 text-xs text-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
              {Object.keys(lead.extra ?? {}).length > 0
                ? JSON.stringify(lead.extra, null, 2)
                : "{}"}
            </pre>
          </div>
          <div className="mt-6 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <p className="mb-2 text-xs font-medium text-zinc-500">
              Full record (JSON)
            </p>
            <pre className="max-h-56 overflow-auto rounded-lg bg-zinc-50 p-3 text-xs text-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
              {JSON.stringify(lead, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

const detailFields: { key: keyof AjWebLead; label: string }[] = [
  { key: "_id", label: "ID" },
  { key: "deviceId", label: "Device ID" },
  { key: "visitCount", label: "Visit count" },
  { key: "lifetimeOpenCount", label: "Lifetime opens" },
  { key: "lastSyncedAt", label: "Last synced" },
  { key: "firstSeenAt", label: "First seen" },
  { key: "createdAt", label: "Created" },
  { key: "updatedAt", label: "Updated" },
  { key: "locationAccuracy", label: "Location accuracy" },
  { key: "ip", label: "IP" },
  { key: "forwardedFor", label: "Forwarded for" },
  { key: "userAgent", label: "User agent" },
  { key: "browserName", label: "Browser" },
  { key: "browserVersion", label: "Browser version" },
  { key: "engineName", label: "Engine" },
  { key: "engineVersion", label: "Engine version" },
  { key: "osName", label: "OS" },
  { key: "osVersion", label: "OS version" },
  { key: "deviceVendor", label: "Device vendor" },
  { key: "deviceModel", label: "Device model" },
  { key: "deviceType", label: "Device type" },
  { key: "cpuArchitecture", label: "CPU arch" },
  { key: "language", label: "Language" },
  { key: "languages", label: "Languages" },
  { key: "timezone", label: "Timezone" },
  { key: "screenWidth", label: "Screen (W×H)" },
  { key: "colorDepth", label: "Color depth" },
  { key: "pixelRatio", label: "Pixel ratio" },
  { key: "viewportWidth", label: "Viewport (W×H)" },
  { key: "referrer", label: "Referrer" },
  { key: "pageUrl", label: "Page URL" },
  { key: "fcmToken", label: "FCM token" },
  { key: "fcmPermissionGranted", label: "FCM permission" },
];

function formatField(lead: AjWebLead, key: keyof AjWebLead): string {
  const v = lead[key];
  if (v === undefined || v === null) return "—";
  if (key === "screenWidth")
    return `${lead.screenWidth} × ${lead.screenHeight}`;
  if (key === "viewportWidth")
    return `${lead.viewportWidth} × ${lead.viewportHeight}`;
  if (Array.isArray(v)) return v.join(", ") || "—";
  if (typeof v === "object") return JSON.stringify(v);
  if (typeof v === "boolean") return v ? "Yes" : "No";
  if (
    typeof v === "string" &&
    /^\d{4}-\d{2}-\d{2}T/.test(v) &&
    !Number.isNaN(Date.parse(v))
  ) {
    return new Date(v).toLocaleString();
  }
  return String(v);
}
