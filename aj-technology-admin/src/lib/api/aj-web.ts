import { apiRequest } from "@/lib/api/client";
import type {
  ContactSortBy,
  LeadSortBy,
  ListSortOrder,
} from "@/lib/constants/list-query";
import type { AjContactsListResponse } from "@/lib/types/aj-contact";
import type { AjWebLeadsListResponse } from "@/lib/types/aj-web-lead";

export type { ContactSortBy, LeadSortBy, ListSortOrder };

/** Backend may return { count }, { total }, or { data: number } */
export type AjWebLeadsCountResponse = {
  count?: number;
  total?: number;
  data?: number;
};

export function parseAjWebLeadsCount(
  res: AjWebLeadsCountResponse
): number | null {
  if (typeof res.count === "number" && Number.isFinite(res.count))
    return res.count;
  if (typeof res.total === "number" && Number.isFinite(res.total))
    return res.total;
  if (typeof res.data === "number" && Number.isFinite(res.data))
    return res.data;
  return null;
}

export function getAjWebLeadsCount(token: string, search?: string) {
  const q = new URLSearchParams();
  const s = search?.trim();
  if (s) q.set("search", s);
  const qs = q.toString();
  const path =
    qs.length > 0
      ? `/api/aj-web/leads/count?${qs}`
      : "/api/aj-web/leads/count";
  return apiRequest<AjWebLeadsCountResponse>(path, {
    method: "GET",
    token,
  });
}

export type LeadListParams = {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: LeadSortBy;
  sortOrder?: ListSortOrder;
};

export function listAjWebLeads(
  token: string,
  params: LeadListParams = {}
): Promise<AjWebLeadsListResponse> {
  const {
    page = 1,
    limit = 10,
    search,
    sortBy,
    sortOrder,
  } = params;
  const q = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });
  const s = search?.trim();
  if (s) q.set("search", s);
  if (sortBy) q.set("sortBy", sortBy);
  if (sortOrder) q.set("sortOrder", sortOrder);
  return apiRequest<AjWebLeadsListResponse>(`/api/aj-web/leads?${q}`, {
    method: "GET",
    token,
  });
}

/** Backend may return { count }, { total }, or { data: number } */
export type AjWebContactsCountResponse = {
  count?: number;
  total?: number;
  data?: number;
};

export function parseAjWebContactsCount(
  res: AjWebContactsCountResponse
): number | null {
  if (typeof res.count === "number" && Number.isFinite(res.count))
    return res.count;
  if (typeof res.total === "number" && Number.isFinite(res.total))
    return res.total;
  if (typeof res.data === "number" && Number.isFinite(res.data))
    return res.data;
  return null;
}

export function getAjWebContactsCount(token: string, search?: string) {
  const q = new URLSearchParams();
  const s = search?.trim();
  if (s) q.set("search", s);
  const qs = q.toString();
  const path =
    qs.length > 0
      ? `/api/aj-web/contacts/count?${qs}`
      : "/api/aj-web/contacts/count";
  return apiRequest<AjWebContactsCountResponse>(path, {
    method: "GET",
    token,
  });
}

export type ContactListParams = {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: ContactSortBy;
  sortOrder?: ListSortOrder;
};

export function listAjWebContacts(
  token: string,
  params: ContactListParams = {}
): Promise<AjContactsListResponse> {
  const {
    page = 1,
    limit = 10,
    search,
    sortBy,
    sortOrder,
  } = params;
  const q = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });
  const s = search?.trim();
  if (s) q.set("search", s);
  if (sortBy) q.set("sortBy", sortBy);
  if (sortOrder) q.set("sortOrder", sortOrder);
  return apiRequest<AjContactsListResponse>(`/api/aj-web/contacts?${q}`, {
    method: "GET",
    token,
  });
}
