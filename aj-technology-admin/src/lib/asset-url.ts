import { getApiFetchBase } from "@/lib/config";

/**
 * Turns a stored image URL into one the browser can load.
 * - Absolute URLs (https://…) are used as-is.
 * - Uploaded files are stored relative to the API base ("/uploads/blog-banners/…") and are
 *   served by the backend, so they resolve against the same base as API calls.
 */
export function resolveAssetUrl(url: string | null | undefined): string {
  const u = (url ?? "").trim();
  if (!u) return "";
  if (/^(https?:)?\/\//i.test(u) || u.startsWith("data:") || u.startsWith("blob:")) return u;
  if (u.startsWith("/uploads/")) return `${getApiFetchBase()}${u}`;
  return u;
}
