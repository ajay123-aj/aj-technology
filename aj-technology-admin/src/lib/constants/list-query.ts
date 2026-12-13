/** Matches backend SortByAdmin / listQuery for GET /api/admins */
export const ADMIN_SORT_FIELDS = [
  "_id",
  "name",
  "email",
  "mobile",
  "role",
  "isActive",
  "createdAt",
  "updatedAt",
] as const;

export type AdminSortBy = (typeof ADMIN_SORT_FIELDS)[number];

export const ADMIN_SORT_LABELS: Record<AdminSortBy, string> = {
  _id: "ID",
  name: "Name",
  email: "Email",
  mobile: "Mobile",
  role: "Role",
  isActive: "Active",
  createdAt: "Created",
  updatedAt: "Updated",
};

/** Matches backend LEAD_SORT_FIELDS for lead list APIs */
export const LEAD_SORT_FIELDS = [
  "_id",
  "deviceId",
  "visitCount",
  "lastSyncedAt",
  "firstSeenAt",
  "latitude",
  "longitude",
  "locationAccuracy",
  "ip",
  "forwardedFor",
  "userAgent",
  "browserName",
  "browserVersion",
  "engineName",
  "engineVersion",
  "osName",
  "osVersion",
  "deviceVendor",
  "deviceModel",
  "deviceType",
  "cpuArchitecture",
  "language",
  "languages",
  "timezone",
  "screenWidth",
  "screenHeight",
  "colorDepth",
  "pixelRatio",
  "viewportWidth",
  "viewportHeight",
  "referrer",
  "pageUrl",
  "fcmToken",
  "fcmPermissionGranted",
  "lifetimeOpenCount",
  "createdAt",
  "updatedAt",
] as const;

export type LeadSortBy = (typeof LEAD_SORT_FIELDS)[number];

export function leadSortLabel(field: LeadSortBy): string {
  if (field === "_id") return "ID";
  return field
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

export type ListSortOrder = "asc" | "desc";

/** Matches backend contact list sort fields (aj-web / aj-email-editor contacts) */
export const CONTACT_SORT_FIELDS = [
  "_id",
  "name",
  "email",
  "phone",
  "subject",
  "message",
  "pageUrl",
  "ip",
  "userAgent",
  "createdAt",
  "updatedAt",
] as const;

export type ContactSortBy = (typeof CONTACT_SORT_FIELDS)[number];

export function contactSortLabel(field: ContactSortBy): string {
  if (field === "_id") return "ID";
  return field
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

/** Matches backend BLOG_SORT_FIELDS for GET /api/aj-web/blogs */
export const BLOG_SORT_FIELDS = [
  "_id",
  "title",
  "slug",
  "category",
  "status",
  "authorName",
  "publishedAt",
  "views",
  "createdAt",
  "updatedAt",
] as const;

export type BlogSortBy = (typeof BLOG_SORT_FIELDS)[number];

export const BLOG_SORT_LABELS: Record<BlogSortBy, string> = {
  _id: "ID",
  title: "Title",
  slug: "Slug",
  category: "Category",
  status: "Status",
  authorName: "Author",
  publishedAt: "Published",
  views: "Views",
  createdAt: "Created",
  updatedAt: "Updated",
};
