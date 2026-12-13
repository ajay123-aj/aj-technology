"use client";

import Link from "next/link";
import { marked } from "marked";
import { useMemo, useState } from "react";
import type { BlogPost, BlogPostInput, BlogStatus } from "@/lib/types/blog";

const inputClass =
  "mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:ring-2 focus:ring-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

const btnPrimaryClass =
  "rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900";

const btnSecondaryClass =
  "rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium dark:border-zinc-700";

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 200);
}

/** ISO string → value for <input type="datetime-local"> in the browser's timezone. */
function isoToLocalInput(iso: string | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function localInputToIso(value: string): string | null {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

type BlogEditorProps = {
  initial?: BlogPost;
  saving: boolean;
  error: string | null;
  onSubmit: (body: BlogPostInput) => void;
  /** Extra buttons rendered in the action bar (e.g. Delete). */
  extraActions?: React.ReactNode;
};

export function BlogEditor({ initial, saving, error, onSubmit, extraActions }: BlogEditorProps) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial));
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [coverImageUrl, setCoverImageUrl] = useState(initial?.coverImageUrl ?? "");
  const [category, setCategory] = useState(initial?.category ?? "");
  const [tags, setTags] = useState((initial?.tags ?? []).join(", "));
  const [authorName, setAuthorName] = useState(initial?.authorName ?? "");
  const [status, setStatus] = useState<BlogStatus>(initial?.status ?? "draft");
  const [publishedAt, setPublishedAt] = useState(isoToLocalInput(initial?.publishedAt));
  const [seoTitle, setSeoTitle] = useState(initial?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(initial?.seoDescription ?? "");
  const [tab, setTab] = useState<"write" | "preview">("write");

  const previewHtml = useMemo(
    () => (tab === "preview" ? (marked.parse(content || "_Nothing to preview yet._", { async: false }) as string) : ""),
    [tab, content]
  );

  function handleTitle(value: string) {
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  function buildBody(nextStatus: BlogStatus): BlogPostInput {
    return {
      title: title.trim(),
      slug: slug.trim() || undefined,
      excerpt: excerpt.trim(),
      content,
      coverImageUrl: coverImageUrl.trim(),
      category: category.trim(),
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      authorName: authorName.trim(),
      status: nextStatus,
      publishedAt: localInputToIso(publishedAt),
      seoTitle: seoTitle.trim(),
      seoDescription: seoDescription.trim(),
    };
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(buildBody(status));
  }

  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0 space-y-4">
        <Field label="Title" required>
          <input
            required
            maxLength={200}
            value={title}
            onChange={(e) => handleTitle(e.target.value)}
            className={`${inputClass} text-base font-medium`}
            placeholder="Post title"
          />
        </Field>

        <Field label="Excerpt" hint="Short summary shown on the blog list and in search results (max 500).">
          <textarea
            maxLength={500}
            rows={2}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className={inputClass}
          />
        </Field>

        <div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Content (Markdown)</span>
            <div className="inline-flex rounded-lg border border-zinc-200 p-0.5 text-xs dark:border-zinc-700">
              {(["write", "preview"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`rounded-md px-3 py-1 font-medium capitalize ${
                    tab === t
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                      : "text-zinc-600 dark:text-zinc-400"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          {tab === "write" ? (
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={24}
              className={`${inputClass} font-mono text-[13px] leading-6`}
              placeholder={"## Heading\n\nWrite your post in **Markdown**…"}
            />
          ) : (
            <div
              className="blog-prose mt-1 min-h-[24rem] rounded-lg border border-zinc-200 bg-white px-5 py-4 dark:border-zinc-700 dark:bg-zinc-950"
              dangerouslySetInnerHTML={{ __html: previewHtml }}
            />
          )}
        </div>
      </div>

      <aside className="space-y-4">
        <Panel title="Publish">
          <Field label="Status">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as BlogStatus)}
              className={inputClass}
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </Field>
          <Field label="Publish date" hint="Leave empty to use the moment it is first published.">
            <input
              type="datetime-local"
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
              className={inputClass}
            />
          </Field>
          {error ? (
            <p className="text-sm text-red-600 dark:text-red-400" role="alert">
              {error}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-2 pt-1">
            <button type="submit" disabled={saving} className={btnPrimaryClass}>
              {saving ? "Saving…" : initial ? "Save changes" : "Create post"}
            </button>
            <Link href="/aj-web/blogs" className={btnSecondaryClass}>
              Cancel
            </Link>
            {extraActions}
          </div>
        </Panel>

        <Panel title="Details">
          <Field label="Slug" hint="URL: /blog/your-slug. Auto-generated from the title.">
            <input
              value={slug}
              maxLength={200}
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              title="Lowercase letters, numbers and single hyphens"
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value.toLowerCase());
              }}
              onBlur={() => setSlug((s) => slugify(s))}
              className={`${inputClass} font-mono text-xs`}
            />
          </Field>
          <Field label="Category">
            <input value={category} maxLength={100} onChange={(e) => setCategory(e.target.value)} className={inputClass} />
          </Field>
          <Field label="Tags" hint="Comma separated, up to 20.">
            <input value={tags} onChange={(e) => setTags(e.target.value)} className={inputClass} placeholder="saas, iot" />
          </Field>
          <Field label="Author">
            <input value={authorName} maxLength={200} onChange={(e) => setAuthorName(e.target.value)} className={inputClass} />
          </Field>
          <Field label="Cover image URL">
            <input
              type="url"
              value={coverImageUrl}
              onChange={(e) => setCoverImageUrl(e.target.value)}
              className={inputClass}
              placeholder="https://…"
            />
          </Field>
          {coverImageUrl.trim() ? (
            // eslint-disable-next-line @next/next/no-img-element -- arbitrary external URL preview
            <img
              src={coverImageUrl.trim()}
              alt=""
              className="aspect-video w-full rounded-lg border border-zinc-200 object-cover dark:border-zinc-700"
            />
          ) : null}
        </Panel>

        <Panel title="SEO">
          <Field label="SEO title" hint="Defaults to the post title.">
            <input value={seoTitle} maxLength={200} onChange={(e) => setSeoTitle(e.target.value)} className={inputClass} />
          </Field>
          <Field label="SEO description" hint="Defaults to the excerpt.">
            <textarea
              rows={3}
              maxLength={500}
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              className={inputClass}
            />
          </Field>
        </Panel>
      </aside>
    </form>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{title}</h2>
      {children}
    </section>
  );
}

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {label}
        {required ? <span className="text-red-500"> *</span> : null}
      </span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-zinc-500">{hint}</span> : null}
    </label>
  );
}
