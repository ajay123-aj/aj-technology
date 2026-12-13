const express = require("express");
const { body, param, query, validationResult } = require("express-validator");
const { mongoose } = require("../db/connectDb");
const EmailEditorContact = require("../models/EmailEditorContact");
const { requireAuth } = require("../middleware/auth");
const { buildSort, contactListFilter, CONTACT_SORT_FIELDS } = require("../utils/listQuery");

const router = express.Router();

function sendValidationError(req, res, next) {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  return res.status(400).json({ error: "Validation failed", details: errors.array() });
}

function getClientIp(req) {
  const xff = req.headers["x-forwarded-for"];
  if (xff && typeof xff === "string") {
    return xff.split(",")[0].trim();
  }
  if (Array.isArray(xff) && xff[0]) {
    return String(xff[0]).trim();
  }
  return req.ip || req.socket?.remoteAddress || "";
}

router.post(
  "/",
  [
    body("name").isString().trim().notEmpty().isLength({ max: 200 }),
    body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("phone").optional().isString().trim().isLength({ max: 40 }),
    body("subject").optional().isString().trim().isLength({ max: 500 }),
    body("message").isString().trim().notEmpty().isLength({ max: 10000 }),
    body("pageUrl").optional().isString().trim().isLength({ max: 2000 }),
    body("extra").optional().isObject(),
    sendValidationError,
  ],
  async (req, res) => {
    try {
      if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({ error: "Database unavailable" });
      }

      const ua = req.headers["user-agent"] || "";
      const doc = await EmailEditorContact.create({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone ?? "",
        subject: req.body.subject ?? "",
        message: req.body.message,
        pageUrl: req.body.pageUrl ?? "",
        ip: getClientIp(req),
        userAgent: ua,
        extra: req.body.extra && typeof req.body.extra === "object" ? req.body.extra : {},
      });

      return res.status(201).json({
        message: "Contact submitted",
        data: doc.toObject(),
      });
    } catch (error) {
      return res.status(500).json({ error: "Internal server error", details: error.message });
    }
  }
);

router.get(
  "/",
  requireAuth,
  [
    query("page").optional().isInt({ min: 1 }).toInt(),
    query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
    query("search").optional().isString().isLength({ max: 200 }).trim(),
    query("sortBy").optional().isString().trim(),
    query("sortOrder").optional().isIn(["asc", "desc"]),
    sendValidationError,
  ],
  async (req, res) => {
    try {
      if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({ error: "Database unavailable" });
      }
      const page = req.query.page || 1;
      const limit = req.query.limit || 10;
      const skip = (page - 1) * limit;
      const filter = contactListFilter(req.query.search);
      const sort = buildSort(req.query.sortBy, req.query.sortOrder, CONTACT_SORT_FIELDS, "createdAt", "desc");

      const [total, data] = await Promise.all([
        EmailEditorContact.countDocuments(filter),
        EmailEditorContact.find(filter).sort(sort).skip(skip).limit(limit).lean(),
      ]);

      return res.json({
        data,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit) || 1,
        },
      });
    } catch (error) {
      return res.status(500).json({ error: "Internal server error", details: error.message });
    }
  }
);

router.get(
  "/count",
  requireAuth,
  [query("search").optional().isString().isLength({ max: 200 }).trim(), sendValidationError],
  async (req, res) => {
    try {
      if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({ error: "Database unavailable" });
      }
      const filter = contactListFilter(req.query.search);
      const total = await EmailEditorContact.countDocuments(filter);
      return res.json({ total });
    } catch (error) {
      return res.status(500).json({ error: "Internal server error", details: error.message });
    }
  }
);

router.get(
  "/:id",
  requireAuth,
  [
    param("id")
      .custom((value) => mongoose.Types.ObjectId.isValid(value))
      .withMessage("Invalid contact id"),
    sendValidationError,
  ],
  async (req, res) => {
    try {
      if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({ error: "Database unavailable" });
      }
      const row = await EmailEditorContact.findById(req.params.id).lean();
      if (!row) {
        return res.status(404).json({ error: "Contact not found" });
      }
      return res.json({ data: row });
    } catch (error) {
      return res.status(500).json({ error: "Internal server error", details: error.message });
    }
  }
);

module.exports = router;
