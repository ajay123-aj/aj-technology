import { apiRequest } from "@/lib/api/client";
import type { ContactListParams, LeadListParams } from "@/lib/api/aj-web";
import type { AjContactsListResponse } from "@/lib/types/aj-contact";
import type { AjWebLeadsListResponse } from "@/lib/types/aj-web-lead";

/** Same count shapes as other module lead APIs */
export type AjEmailEditorLeadsCountResponse = {
  count?: number;
  total?: number;
  data?: number;
};

export function parseAjEmailEditorLeadsCount(
  res: AjEmailEditorLeadsCountResponse
): number | null {
  if (typeof res.count === "number" && Number.isFinite(res.count))
    return res.count;
  if (typeof res.total === "number" && Number.isFinite(res.total))
    return res.total;
  if (typeof res.data === "number" && Number.isFinite(res.data))
    return res.data;
  return null;
}

export function getAjEmailEditorLeadsCount(token: string, search?: string) {
  const q = new URLSearchParams();
  const s = search?.trim();
  if (s) q.set("search", s);
  const qs = q.toString();
  const path =
    qs.length > 0
      ? `/api/aj-email-editor/leads/count?${qs}`
      : "/api/aj-email-editor/leads/count";
  return apiRequest<AjEmailEditorLeadsCountResponse>(path, {
    method: "GET",
    token,
  });
}

export function listAjEmailEditorLeads(
  token: string,
  params: LeadListParams = {}
) {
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
  return apiRequest<AjWebLeadsListResponse>(
    `/api/aj-email-editor/leads?${q}`,
    {
      method: "GET",
      token,
    }
  );
}

export type AjEmailEditorContactsCountResponse = {
  count?: number;
  total?: number;
  data?: number;
};

export function parseAjEmailEditorContactsCount(
  res: AjEmailEditorContactsCountResponse
): number | null {
  if (typeof res.count === "number" && Number.isFinite(res.count))
    return res.count;
  if (typeof res.total === "number" && Number.isFinite(res.total))
    return res.total;
  if (typeof res.data === "number" && Number.isFinite(res.data))
    return res.data;
  return null;
}

export function getAjEmailEditorContactsCount(token: string, search?: string) {
  const q = new URLSearchParams();
  const s = search?.trim();
  if (s) q.set("search", s);
  const qs = q.toString();
  const path =
    qs.length > 0
      ? `/api/aj-email-editor/contacts/count?${qs}`
      : "/api/aj-email-editor/contacts/count";
  return apiRequest<AjEmailEditorContactsCountResponse>(path, {
    method: "GET",
    token,
  });
}

export function listAjEmailEditorContacts(
  token: string,
  params: ContactListParams = {}
) {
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
  return apiRequest<AjContactsListResponse>(
    `/api/aj-email-editor/contacts?${q}`,
    {
      method: "GET",
      token,
    }
  );
}
