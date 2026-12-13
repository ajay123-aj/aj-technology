const express = require("express");
const multer = require("multer");
const { body, param, query, validationResult } = require("express-validator");
const { mongoose } = require("../db/connectDb");
const BlogPost = require("../models/BlogPost");
const { BLOG_STATUSES } = require("../models/BlogPost");
const { requireAuth } = require("../middleware/auth");
const { buildSort, blogListFilter, BLOG_SORT_FIELDS } = require("../utils/listQuery");
const { MAX_BANNER_BYTES, detectBannerType, saveBanner, removeBannerIfUnused } = require("../utils/uploads");

const router = express.Router();

/** Banner upload: kept in memory, validated by content, then written to disk by saveBanner(). */
const bannerUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_BANNER_BYTES, files: 1 },
});

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PUBLIC_FIELDS = "-createdBy -updatedBy";
const PUBLIC_LIST_FIELDS = "-content -createdBy -updatedBy";

function sendValidationError(req, res, next) {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  return res.status(400).json({ error: "Validation failed", details: errors.array() });
}

function requireDb(_req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: "Database unavailable" });
  }
  return next();
}

function handleServerError(res, error) {
  if (error && error.code === 11000) {
    return res.status(409).json({ error: "A blog post with this slug already exists" });
  }
  if (error && error.name === "ValidationError") {
    return res.status(400).json({ error: "Validation failed", details: error.message });
  }
  return res.status(500).json({ error: "Internal server error", details: error.message });
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 200);
}

function normalizeTags(raw) {
  if (raw === undefined) return undefined;
  const list = Array.isArray(raw) ? raw : String(raw).split(",");
  const seen = new Set();
  const out = [];
  for (const t of list) {
    const tag = String(t).trim().slice(0, 50);
    const key = tag.toLowerCase();
    if (tag && !seen.has(key)) {
      seen.add(key);
      out.push(tag);
    }
  }
  return out.slice(0, 20);
}

/** Picks a free slug: base, base-2, base-3 … (only used when the caller did not pass a slug). */
async function uniqueSlug(base, excludeId) {
  const root = base || "post";
  for (let i = 1; i < 1000; i += 1) {
    const candidate = i === 1 ? root : `${root}-${i}`.slice(0, 200);
    const filter = { slug: candidate };
    if (excludeId) filter._id = { $ne: excludeId };
    // eslint-disable-next-line no-await-in-loop
    const exists = await BlogPost.exists(filter);
    if (!exists) return candidate;
  }
  return `${root}-${Date.now()}`;
}

const idParam = param("id")
  .custom((value) => mongoose.Types.ObjectId.isValid(value))
  .withMessage("Invalid blog id");

const listQueryValidators = [
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
  query("search").optional().isString().isLength({ max: 200 }).trim(),
  query("category").optional().isString().isLength({ max: 100 }).trim(),
  query("tag").optional().isString().isLength({ max: 50 }).trim(),
];

function writeValidators(isCreate) {
  const opt = (chain) => (isCreate ? chain : chain.optional());
  return [
    opt(body("title")).isString().trim().notEmpty().withMessage("Title is required").isLength({ max: 200 }),
    body("slug")
      .optional({ values: "falsy" })
      .isString()
      .trim()
      .toLowerCase()
      .matches(SLUG_RE)
      .withMessage("Slug may only contain lowercase letters, numbers and single hyphens")
      .isLength({ max: 200 }),
    body("excerpt").optional().isString().trim().isLength({ max: 500 }),
    body("content").optional().isString().isLength({ max: 200000 }),
    body("coverImageUrl").optional().isString().trim().isLength({ max: 2000 }),
    body("category").optional().isString().trim().isLength({ max: 100 }),
    body("tags").optional().custom((v) => Array.isArray(v) || typeof v === "string"),
    body("authorName").optional().isString().trim().isLength({ max: 200 }),
    body("status").optional().isIn(BLOG_STATUSES),
    body("publishedAt").optional({ values: "null" }).isISO8601().toDate(),
    body("seoTitle").optional().isString().trim().isLength({ max: 200 }),
    body("seoDescription").optional().isString().trim().isLength({ max: 500 }),
  ];
}

const WRITABLE_FIELDS = [
  "title",
  "excerpt",
  "content",
  "coverImageUrl",
  "category",
  "authorName",
  "status",
  "seoTitle",
  "seoDescription",
];

function paginate(req) {
  const page = req.query.page || 1;
  const limit = req.query.limit || 10;
  return { page, limit, skip: (page - 1) * limit };
}

function paginationMeta(total, page, limit) {
  return { total, page, limit, totalPages: Math.ceil(total / limit) || 1 };
}

// ---------------------------------------------------------------------------
// Public (website) — published posts only
// ---------------------------------------------------------------------------

router.get("/published", [...listQueryValidators, sendValidationError], requireDb, async (req, res) => {
  try {
    const { page, limit, skip } = paginate(req);
    const filter = { ...blogListFilter(req.query.search), status: "published" };
    if (req.query.category) filter.category = req.query.category;
    if (req.query.tag) filter.tags = req.query.tag;

    const [total, data] = await Promise.all([
      BlogPost.countDocuments(filter),
      BlogPost.find(filter, PUBLIC_LIST_FIELDS).sort({ publishedAt: -1 }).skip(skip).limit(limit).lean(),
    ]);
    return res.json({ data, pagination: paginationMeta(total, page, limit) });
  } catch (error) {
    return handleServerError(res, error);
  }
});

router.get(
  "/published/:slug",
  [param("slug").isString().trim().matches(SLUG_RE).withMessage("Invalid slug"), sendValidationError],
  requireDb,
  async (req, res) => {
    try {
      const filter = { slug: req.params.slug, status: "published" };
      const countView = req.query.view !== "0";
      const row = countView
        ? await BlogPost.findOneAndUpdate(filter, { $inc: { views: 1 } }, { new: true, projection: PUBLIC_FIELDS }).lean()
        : await BlogPost.findOne(filter, PUBLIC_FIELDS).lean();
      if (!row) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      return res.json({ data: row });
    } catch (error) {
      return handleServerError(res, error);
    }
  }
);

// ---------------------------------------------------------------------------
// Admin — all posts, full CRUD
// ---------------------------------------------------------------------------

router.get(
  "/",
  requireAuth,
  [
    ...listQueryValidators,
    query("status").optional().isIn(BLOG_STATUSES),
    query("sortBy").optional().isString().trim(),
    query("sortOrder").optional().isIn(["asc", "desc"]),
    sendValidationError,
  ],
  requireDb,
  async (req, res) => {
    try {
      const { page, limit, skip } = paginate(req);
      const filter = blogListFilter(req.query.search);
      if (req.query.status) filter.status = req.query.status;
      if (req.query.category) filter.category = req.query.category;
      if (req.query.tag) filter.tags = req.query.tag;
      const sort = buildSort(req.query.sortBy, req.query.sortOrder, BLOG_SORT_FIELDS, "createdAt", "desc");

      const [total, data] = await Promise.all([
        BlogPost.countDocuments(filter),
        BlogPost.find(filter, "-content").sort(sort).skip(skip).limit(limit).lean(),
      ]);
      return res.json({ data, pagination: paginationMeta(total, page, limit) });
    } catch (error) {
      return handleServerError(res, error);
    }
  }
);

/**
 * POST /upload-banner  (multipart/form-data, field "file": SVG, PNG or JPG, max 5 MB)
 * Returns { url } — a path relative to the API base, to store as the post's coverImageUrl.
 */
router.post("/upload-banner", requireAuth, (req, res) => {
  bannerUpload.single("file")(req, res, (err) => {
    if (err) {
      const message =
        err.code === "LIMIT_FILE_SIZE" ? `Image is larger than ${MAX_BANNER_BYTES / (1024 * 1024)} MB` : err.message;
      return res.status(400).json({ error: message });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Attach an image in the "file" field' });
    }
    const type = detectBannerType(req.file.buffer);
    if (type.error) {
      return res.status(400).json({ error: type.error });
    }
    try {
      const url = saveBanner(req.file.buffer, type.ext);
      return res.status(201).json({ message: "Banner uploaded", url, type: type.mime, size: req.file.size });
    } catch (error) {
      return handleServerError(res, error);
    }
  });
});

router.get("/:id", requireAuth, [idParam, sendValidationError], requireDb, async (req, res) => {
  try {
    const row = await BlogPost.findById(req.params.id).lean();
    if (!row) {
      return res.status(404).json({ error: "Blog post not found" });
    }
    return res.json({ data: row });
  } catch (error) {
    return handleServerError(res, error);
  }
});

router.post("/", requireAuth, [...writeValidators(true), sendValidationError], requireDb, async (req, res) => {
  try {
    const doc = { createdBy: req.admin.id, updatedBy: req.admin.id };
    for (const key of WRITABLE_FIELDS) {
      if (req.body[key] !== undefined) doc[key] = req.body[key];
    }
    const tags = normalizeTags(req.body.tags);
    if (tags) doc.tags = tags;

    if (req.body.slug) {
      if (await BlogPost.exists({ slug: req.body.slug })) {
        return res.status(409).json({ error: "A blog post with this slug already exists" });
      }
      doc.slug = req.body.slug;
    } else {
      doc.slug = await uniqueSlug(slugify(req.body.title));
    }

    if (req.body.publishedAt !== undefined) doc.publishedAt = req.body.publishedAt;
    if (doc.status === "published" && !doc.publishedAt) doc.publishedAt = new Date();

    const created = await BlogPost.create(doc);
    return res.status(201).json({ message: "Blog post created", data: created.toObject() });
  } catch (error) {
    return handleServerError(res, error);
  }
});

router.patch("/:id", requireAuth, [idParam, ...writeValidators(false), sendValidationError], requireDb, async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: "Blog post not found" });
    }
    const previousCover = post.coverImageUrl;

    for (const key of WRITABLE_FIELDS) {
      if (req.body[key] !== undefined) post[key] = req.body[key];
    }
    const tags = normalizeTags(req.body.tags);
    if (tags) post.tags = tags;

    if (req.body.slug && req.body.slug !== post.slug) {
      if (await BlogPost.exists({ slug: req.body.slug, _id: { $ne: post._id } })) {
        return res.status(409).json({ error: "A blog post with this slug already exists" });
      }
      post.slug = req.body.slug;
    }

    if (req.body.publishedAt !== undefined) post.publishedAt = req.body.publishedAt;
    if (post.status === "published" && !post.publishedAt) post.publishedAt = new Date();

    post.updatedBy = req.admin.id;
    await post.save();
    if (previousCover && previousCover !== post.coverImageUrl) {
      await removeBannerIfUnused(BlogPost, previousCover);
    }
    return res.json({ message: "Blog post updated", data: post.toObject() });
  } catch (error) {
    return handleServerError(res, error);
  }
});

router.delete("/:id", requireAuth, [idParam, sendValidationError], requireDb, async (req, res) => {
  try {
    const deleted = await BlogPost.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Blog post not found" });
    }
    await removeBannerIfUnused(BlogPost, deleted.coverImageUrl);
    return res.json({ message: "Blog post deleted" });
  } catch (error) {
    return handleServerError(res, error);
  }
});

module.exports = router;
