"use client";

import { useRef, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { uploadBlogBanner } from "@/lib/api/blogs";
import { ApiError } from "@/lib/api/client";
import { resolveAssetUrl } from "@/lib/asset-url";

const ACCEPT = ".svg,.png,.jpg,.jpeg,image/svg+xml,image/png,image/jpeg";
const ALLOWED = ["image/svg+xml", "image/png", "image/jpeg"];
const MAX_BYTES = 5 * 1024 * 1024;

const inputClass =
  "mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:ring-2 focus:ring-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

/**
 * Blog banner picker: uploads an SVG / PNG / JPG to the backend server immediately and reports the
 * stored URL (relative to the API base) through onChange. The URL is saved with the post.
 */
export function BannerUpload({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const { token } = useAuth();
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [showUrl, setShowUrl] = useState(false);

  async function upload(file: File) {
    setError(null);
    if (!ALLOWED.includes(file.type) && !/\.(svg|png|jpe?g)$/i.test(file.name)) {
      setError("Choose an SVG, PNG or JPG image.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("Image must be 5 MB or smaller.");
      return;
    }
    if (!token) return;
    setUploading(true);
    try {
      const res = await uploadBlogBanner(token, file);
      onChange(res.url);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Upload failed");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  const preview = resolveAssetUrl(value);

  return (
    <div>
      <span className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Banner image</span>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const file = e.dataTransfer.files?.[0];
          if (file) void upload(file);
        }}
        className={`relative mt-1 overflow-hidden rounded-lg border-2 border-dashed transition-colors ${
          dragOver
            ? "border-zinc-500 bg-zinc-50 dark:border-zinc-400 dark:bg-zinc-800/60"
            : "border-zinc-200 dark:border-zinc-700"
        }`}
      >
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element -- uploaded banner served by the backend
          <img src={preview} alt="Banner preview" className="aspect-video w-full object-cover" />
        ) : (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex aspect-video w-full flex-col items-center justify-center gap-1 text-center text-sm text-zinc-500"
          >
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Upload banner</span>
            <span className="text-xs">Click or drop an image · SVG, PNG or JPG · max 5 MB</span>
            <span className="text-xs">Best size 1600 × 900 (16:9)</span>
          </button>
        )}
        {uploading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70 text-sm font-medium dark:bg-zinc-950/70">
            Uploading…
          </div>
        ) : null}
      </div>

      <input
        ref={fileRef}
        type="file"
        accept={ACCEPT}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void upload(file);
        }}
      />

      <div className="mt-2 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={uploading}
          onClick={() => fileRef.current?.click()}
          className="rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium disabled:opacity-50 dark:border-zinc-700"
        >
          {value ? "Replace image" : "Choose image"}
        </button>
        {value ? (
          <button
            type="button"
            disabled={uploading}
            onClick={() => onChange("")}
            className="rounded-md border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 disabled:opacity-50 dark:border-red-900 dark:text-red-300"
          >
            Remove
          </button>
        ) : null}
        <button
          type="button"
          onClick={() => setShowUrl((s) => !s)}
          className="px-1 text-xs text-zinc-500 underline-offset-2 hover:underline"
        >
          {showUrl ? "Hide URL" : "Use image URL"}
        </button>
      </div>

      {showUrl ? (
        <input
          type="text"
          inputMode="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} font-mono text-xs`}
          placeholder="https://… or /uploads/blog-banners/…"
        />
      ) : null}

      {error ? (
        <p className="mt-2 text-xs text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      ) : (
        <p className="mt-1 text-xs text-zinc-500">The image is saved with the post when you click Save.</p>
      )}
    </div>
  );
}
