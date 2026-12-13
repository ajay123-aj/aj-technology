import { apiUrl } from "@/lib/apiUrl";

export type BlogPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  /** Markdown. Not present on list rows. */
  content?: string;
  coverImageUrl: string;
  category: string;
  tags: string[];
  authorName: string;
  publishedAt: string | null;
  seoTitle: string;
  seoDescription: string;
  views: number;
  updatedAt: string;
};

export type BlogList = {
  data: BlogPost[];
  pagination: { total: number; page: number; limit: number; totalPages: number };
};

/** Seconds a fetched blog page stays cached before Next refetches from the backend. */
export const BLOG_REVALIDATE_SECONDS = 60;

/** Backend base for the blog API: NEXT_PUBLIC_API_URL + /api/aj-web/blogs */
export function getBlogApiBase(): string | null {
  return apiUrl("/api/aj-web/blogs");
}

const EMPTY_LIST: BlogList = { data: [], pagination: { total: 0, page: 1, limit: 12, totalPages: 1 } };

export async function getPublishedPosts(
  opts: { page?: number; limit?: number; tag?: string; category?: string } = {}
): Promise<BlogList> {
  const base = getBlogApiBase();
  if (!base) return EMPTY_LIST;
  const q = new URLSearchParams({ page: String(opts.page ?? 1), limit: String(opts.limit ?? 12) });
  if (opts.tag) q.set("tag", opts.tag);
  if (opts.category) q.set("category", opts.category);
  try {
    const res = await fetch(`${base}/published?${q}`, { next: { revalidate: BLOG_REVALIDATE_SECONDS } });
    if (!res.ok) return EMPTY_LIST;
    return (await res.json()) as BlogList;
  } catch {
    return EMPTY_LIST;
  }
}

/** Fetches one published post without bumping its view counter (views are tracked client-side). */
export async function getPublishedPost(slug: string): Promise<BlogPost | null> {
  const base = getBlogApiBase();
  if (!base || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  try {
    const res = await fetch(`${base}/published/${slug}?view=0`, {
      next: { revalidate: BLOG_REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data: BlogPost };
    return json.data;
  } catch {
    return null;
  }
}

/**
 * Banner URL the browser can load. Uploaded banners are stored relative to the API base
 * ("/uploads/blog-banners/…") and served by the backend; absolute URLs are used as-is.
 */
export function resolveBlogImage(url: string | null | undefined): string {
  const u = (url ?? "").trim();
  if (!u) return "";
  if (/^(https?:)?\/\//i.test(u)) return u;
  if (u.startsWith("/uploads/")) return apiUrl(u) ?? "";
  return u;
}

export function formatBlogDate(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function readingMinutes(markdown: string | undefined): number {
  const words = (markdown ?? "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
