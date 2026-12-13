import { apiRequest } from "@/lib/api/client";
import type { BlogSortBy, ListSortOrder } from "@/lib/constants/list-query";
import type { PaginationMeta } from "@/lib/types/admin";
import type { BlogPost, BlogPostInput, BlogStatus } from "@/lib/types/blog";

const BASE = "/api/aj-web/blogs";

export interface BlogListResponse {
  data: BlogPost[];
  pagination: PaginationMeta;
}

export interface BlogOneResponse {
  message?: string;
  data: BlogPost;
}

export type BlogListParams = {
  page?: number;
  limit?: number;
  search?: string;
  status?: BlogStatus;
  sortBy?: BlogSortBy;
  sortOrder?: ListSortOrder;
};

export function listBlogs(token: string, params: BlogListParams = {}) {
  const { page = 1, limit = 10, search, status, sortBy, sortOrder } = params;
  const q = new URLSearchParams({ page: String(page), limit: String(limit) });
  const s = search?.trim();
  if (s) q.set("search", s);
  if (status) q.set("status", status);
  if (sortBy) q.set("sortBy", sortBy);
  if (sortOrder) q.set("sortOrder", sortOrder);
  return apiRequest<BlogListResponse>(`${BASE}?${q}`, { method: "GET", token });
}

export function getBlog(token: string, id: string) {
  return apiRequest<BlogOneResponse>(`${BASE}/${encodeURIComponent(id)}`, {
    method: "GET",
    token,
  });
}

export function createBlog(token: string, body: BlogPostInput) {
  return apiRequest<BlogOneResponse>(BASE, { method: "POST", token, jsonBody: body });
}

export function updateBlog(token: string, id: string, body: Partial<BlogPostInput>) {
  return apiRequest<BlogOneResponse>(`${BASE}/${encodeURIComponent(id)}`, {
    method: "PATCH",
    token,
    jsonBody: body,
  });
}

export interface BannerUploadResponse {
  message: string;
  /** Path relative to the API base, e.g. "/uploads/blog-banners/…png" — store as coverImageUrl. */
  url: string;
  type: string;
  size: number;
}

/** Uploads an SVG, PNG or JPG banner (max 5 MB) to the backend server. */
export function uploadBlogBanner(token: string, file: File) {
  const form = new FormData();
  form.append("file", file);
  return apiRequest<BannerUploadResponse>(`${BASE}/upload-banner`, {
    method: "POST",
    token,
    body: form,
  });
}

export function deleteBlog(token: string, id: string) {
  return apiRequest<{ message: string }>(`${BASE}/${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}
