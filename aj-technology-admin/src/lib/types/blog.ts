export type BlogStatus = "draft" | "published";

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  /** Markdown. Omitted from list responses. */
  content?: string;
  coverImageUrl: string;
  category: string;
  tags: string[];
  authorName: string;
  status: BlogStatus;
  publishedAt: string | null;
  seoTitle: string;
  seoDescription: string;
  views: number;
  createdAt: string;
  updatedAt: string;
}

export type BlogPostInput = {
  title: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  coverImageUrl?: string;
  category?: string;
  tags?: string[];
  authorName?: string;
  status?: BlogStatus;
  publishedAt?: string | null;
  seoTitle?: string;
  seoDescription?: string;
};
