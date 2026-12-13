const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

/**
 * Uploaded files live on the backend server's disk:
 *   <UPLOADS_DIR or aj-technology-backend/uploads>/blog-banners/<file>
 * and are served at  <API_PREFIX>/uploads/blog-banners/<file>.
 * The database stores the path relative to the API base, e.g. "/uploads/blog-banners/ab12….png",
 * so the same value works for every environment (localhost, live).
 */
const UPLOADS_ROOT = path.resolve(process.env.UPLOADS_DIR || path.join(__dirname, "..", "..", "uploads"));
const BLOG_BANNER_SUBDIR = "blog-banners";
const BLOG_BANNER_DIR = path.join(UPLOADS_ROOT, BLOG_BANNER_SUBDIR);
const BLOG_BANNER_URL_PREFIX = `/uploads/${BLOG_BANNER_SUBDIR}/`;

/** 5 MB per banner. */
const MAX_BANNER_BYTES = 5 * 1024 * 1024;

function ensureUploadDirs() {
  fs.mkdirSync(BLOG_BANNER_DIR, { recursive: true });
}

/**
 * Detects the real image type from the file bytes (never trusts the browser's mimetype or name).
 * Returns { ext, mime } or { error }.
 */
function detectBannerType(buffer) {
  if (!buffer || buffer.length < 8) return { error: "File is empty or too small" };
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) {
    return { ext: "png", mime: "image/png" };
  }
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: "jpg", mime: "image/jpeg" };
  }
  const head = buffer.subarray(0, 4096).toString("utf8").replace(/^﻿/, "").trimStart();
  if (/^(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*(<!DOCTYPE[^>]*>\s*)?<svg[\s>]/i.test(head)) {
    const text = buffer.toString("utf8");
    // SVG can carry scripts. Reject anything active so a banner can never run code.
    if (/<script|<foreignObject|<iframe|<embed|<object|\son[a-z]+\s*=|javascript:/i.test(text)) {
      return { error: "SVG contains scripts or event handlers, which are not allowed" };
    }
    return { ext: "svg", mime: "image/svg+xml" };
  }
  return { error: "Only SVG, PNG and JPG images are allowed" };
}

/** Writes a validated banner buffer to disk under a random name; returns its DB/URL path. */
function saveBanner(buffer, ext) {
  ensureUploadDirs();
  const name = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}.${ext}`;
  fs.writeFileSync(path.join(BLOG_BANNER_DIR, name), buffer);
  return `${BLOG_BANNER_URL_PREFIX}${name}`;
}

/** Absolute disk path for an uploaded banner URL, or null if the URL isn't one of ours. */
function bannerUrlToPath(url) {
  if (typeof url !== "string" || !url.startsWith(BLOG_BANNER_URL_PREFIX)) return null;
  const name = path.basename(url.slice(BLOG_BANNER_URL_PREFIX.length));
  if (!name || name.startsWith(".")) return null;
  return path.join(BLOG_BANNER_DIR, name);
}

/**
 * Deletes an uploaded banner file when no blog post references it any more.
 * Never throws: a failed cleanup must not fail the request.
 */
async function removeBannerIfUnused(BlogPost, url) {
  const filePath = bannerUrlToPath(url);
  if (!filePath) return;
  try {
    const stillUsed = await BlogPost.exists({ coverImageUrl: url });
    if (!stillUsed) await fs.promises.unlink(filePath);
  } catch (error) {
    if (error.code !== "ENOENT") console.warn("[uploads] Could not remove banner:", error.message);
  }
}

/** Static-file headers: images only, never executable, cached for a day. */
function setUploadHeaders(res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; img-src data:; sandbox");
  res.setHeader("Cache-Control", "public, max-age=86400");
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
}

module.exports = {
  UPLOADS_ROOT,
  BLOG_BANNER_DIR,
  BLOG_BANNER_URL_PREFIX,
  MAX_BANNER_BYTES,
  ensureUploadDirs,
  detectBannerType,
  saveBanner,
  bannerUrlToPath,
  removeBannerIfUnused,
  setUploadHeaders,
};
