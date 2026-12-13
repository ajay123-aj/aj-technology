import { apiRequest } from "@/lib/api/client";
import type { AdminSortBy, ListSortOrder } from "@/lib/constants/list-query";
import type { Admin, PaginationMeta } from "@/lib/types/admin";

export type { AdminSortBy, ListSortOrder };

export interface LoginResponse {
  message: string;
  token: string;
  data: Admin;
}

export interface AdminListResponse {
  data: Admin[];
  pagination: PaginationMeta;
}

export interface AdminOneResponse {
  data: Admin;
}

export interface MessageWithAdmin {
  message: string;
  data: Admin;
}

export function loginAdmin(email: string, password: string) {
  // Use `/api-backend/...` like other admin calls — proxied to `BACKEND_URL` on the server.
  return apiRequest<LoginResponse>("/api/admins/login", {
    method: "POST",
    token: null,
    jsonBody: { email, password },
  });
}

export type AdminListParams = {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: AdminSortBy;
  sortOrder?: ListSortOrder;
};

export function listAdmins(
  token: string,
  params: AdminListParams = {}
): Promise<AdminListResponse> {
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
  return apiRequest<AdminListResponse>(`/api/admins?${q}`, {
    method: "GET",
    token,
  });
}

export function getAdmin(token: string, id: string) {
  return apiRequest<AdminOneResponse>(`/api/admins/${id}`, {
    method: "GET",
    token,
  });
}

export function createAdmin(
  token: string,
  body: {
    email: string;
    mobile: string;
    password: string;
    name?: string;
    role?: "admin" | "super_admin";
    isActive?: boolean;
  }
) {
  return apiRequest<MessageWithAdmin>("/api/admins", {
    method: "POST",
    token,
    jsonBody: body,
  });
}

export function updateAdmin(
  token: string,
  id: string,
  body: Partial<{
    email: string;
    mobile: string;
    password: string;
    name: string;
    role: "admin" | "super_admin";
    isActive: boolean;
  }>
) {
  return apiRequest<MessageWithAdmin>(`/api/admins/${id}`, {
    method: "PATCH",
    token,
    jsonBody: body,
  });
}

export function deleteAdmin(token: string, id: string) {
  return apiRequest<{ message: string }>(`/api/admins/${id}`, {
    method: "DELETE",
    token,
  });
}
